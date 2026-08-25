from django.db import models


class BlogPost(models.Model):
    slug = models.SlugField(unique=True)
    title = models.CharField(max_length=255)
    excerpt = models.TextField()
    content = models.TextField()
    author = models.CharField(max_length=100, default='Trivexa Labs')
    image = models.ImageField(upload_to='blog/', blank=True, null=True)
    tags = models.JSONField(default=list, blank=True)
    published = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ['-created_at']

    def __str__(self):
        return self.title