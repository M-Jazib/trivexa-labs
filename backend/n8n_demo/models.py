from django.db import models


class N8nWorkflow(models.Model):
    slug = models.SlugField(unique=True)
    title = models.CharField(max_length=255)
    description = models.TextField()
    workflow_json = models.JSONField(help_text='Paste n8n workflow JSON here')
    screenshot = models.URLField(blank=True, help_text="Paste image URL (e.g., https://images.unsplash.com/...)")
    demo_video = models.URLField(blank=True, help_text='Loom/YouTube video URL')
    technologies = models.JSONField(default=list, blank=True)
    steps = models.JSONField(default=list, blank=True)
    featured = models.BooleanField(default=False)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['-created_at']
        verbose_name = 'n8n Workflow Demo'
        verbose_name_plural = 'n8n Workflow Demos'

    def __str__(self):
        return self.title