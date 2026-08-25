// Contact Form Service
// This service handles contact form submissions

import { config } from '../config';

/**
 * Submit contact form data to Django REST API
 * @param {Object} data - Form data object
 * @returns {Promise<Object>} - Response object
 */
export const submitContactForm = async (data) => {
  try {
    const response = await fetch(`${config.backendApiUrl}/contact/`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        name: data.name,
        email: data.email,
        company: data.company || '',
        project_type: data.project_type,
        message: data.message
      })
    });
    
    const result = await response.json();
    
    if (!response.ok) {
      throw new Error(result.errors ? JSON.stringify(result.errors) : 'Failed to submit form');
    }
    
    return result;
  } catch (error) {
    console.error('Contact form submission error:', error);
    
    if (error.message.includes('Failed to fetch') || error.message.includes('NetworkError')) {
      throw new Error('Backend server is not running. Please start Django server on port 8000.');
    }
    
    throw error;
  }
};

export default submitContactForm;