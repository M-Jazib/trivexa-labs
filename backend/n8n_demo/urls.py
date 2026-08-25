from django.urls import path
from .views import N8nWorkflowListView, N8nWorkflowDetailView

urlpatterns = [
    path('', N8nWorkflowListView.as_view(), name='n8n-list'),
    path('<slug:slug>/', N8nWorkflowDetailView.as_view(), name='n8n-detail'),
]