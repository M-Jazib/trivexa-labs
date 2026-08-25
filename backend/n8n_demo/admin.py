from django.contrib import admin
from .models import N8nWorkflow


@admin.register(N8nWorkflow)
class N8nWorkflowAdmin(admin.ModelAdmin):
    list_display = ['title', 'featured', 'created_at']
    list_filter = ['featured', 'created_at']
    search_fields = ['title', 'description']
    prepopulated_fields = {'slug': ('title',)}