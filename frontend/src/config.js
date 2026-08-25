export const config = {
  agencyName: "Trivexa Labs",
  tagline: "AI • AUTOMATION • SOFTWARE ENGINEERING",
  secondaryTagline: "Building Smarter Digital Solutions.",
  
  email: "hello@trivexalabs.com",
  github: "https://github.com/trivexalabs",
  linkedin: "https://linkedin.com/company/trivexalabs",
  whatsapp: "https://wa.me/1234567890",
  
 // backendApiUrl: import.meta.env.VITE_BACKEND_API_URL || "https://trivexa-labs.onrender.com/api",
  backendApiUrl: "https://trivexa-labs.onrender.com/api",
  n8nWebhookUrl: import.meta.env.VITE_N8N_WEBHOOK_URL || "https://your-n8n-instance.webhook.url",
  
  social: {
    github: "https://github.com/trivexalabs",
    linkedin: "https://linkedin.com/company/trivexalabs",
    whatsapp: "https://wa.me/1234567890"
  },
  
  navLinks: [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Services", path: "/services" },
    { name: "Projects", path: "/projects" },
    { name: "Blog", path: "/blog" },
    { name: "n8n Demos", path: "/n8n-demos" },
    { name: "Team", path: "/team" },
    { name: "Contact", path: "/contact" }
  ],
  
  footer: {
    quickLinks: [
      { name: "Home", path: "/" },
      { name: "About", path: "/about" },
      { name: "Services", path: "/services" },
      { name: "Projects", path: "/projects" },
      { name: "Blog", path: "/blog" },
      { name: "n8n Demos", path: "/n8n-demos" },
      { name: "Team", path: "/team" },
      { name: "Contact", path: "/contact" }
    ],
    services: [
      { name: "AI Development", path: "/services" },
      { name: "Automation", path: "/services" },
      { name: "Django Backend", path: "/services" },
      { name: "Web Development", path: "/services" },
      { name: "API Development", path: "/services" },
      { name: "Testing", path: "/services" }
    ],
    copyright: "© 2026 Trivexa Labs. All rights reserved."
  }
};

export default config;