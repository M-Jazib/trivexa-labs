from django.db.models.signals import post_save
from django.dispatch import receiver
from django.core.mail import send_mail
from django.conf import settings
from .models import ContactMessage


@receiver(post_save, sender=ContactMessage)
def send_notification_email(sender, instance, created, **kwargs):
    if created:
        subject = f"New Contact Form Submission - {instance.project_type}"
        message = f"""
Hello Trivexa Labs Team,

A new contact form has been submitted:

Name: {instance.name}
Email: {instance.email}
Company: {instance.company or 'N/A'}
Project Type: {instance.project_type}
Message:
{instance.message}

Submitted at: {instance.created_at}

---
Trivexa Labs Notification System
"""
        from_email = settings.DEFAULT_FROM_EMAIL
        recipient_list = ['jazibishtiaq20@gmail.com']  # Yahan apni email daalo
        
        try:
            send_mail(
                subject=subject,
                message=message,
                from_email=from_email,
                recipient_list=recipient_list,
                fail_silently=False,
            )
            print(f"Notification email sent for {instance.name}")
        except Exception as e:
            print(f"Failed to send email: {e}")