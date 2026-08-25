from django.db import models


class Project(models.Model):
    CATEGORY_CHOICES = [
        ('ai-automation', 'AI & Automation'),
        ('n8n', 'n8n Automation'),
        ('web-dev', 'Web Development'),
        ('backend', 'Backend'),
        ('django', 'Django'),
        ('api', 'API'),
        ('testing', 'Software Testing'),
    ]

    id = models.SlugField(primary_key=True)
    title = models.CharField(max_length=255)
    category = models.CharField(max_length=50, choices=CATEGORY_CHOICES)
    description = models.TextField()
    overview = models.TextField(blank=True)
    problem = models.TextField(blank=True)
    solution = models.TextField(blank=True)
    features = models.JSONField(default=list, blank=True)
    technologies = models.JSONField(default=list, blank=True)
    image = models.ImageField(upload_to='projects/', blank=True, null=True)
    github = models.URLField(blank=True)
    demo = models.URLField(blank=True)
    featured = models.BooleanField(default=False)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['-created_at']

    def __str__(self):
        return self.title