from django.urls import path
from .views import ProjectListCreateView, ProjectDetailView

urlpatterns = [
    path('', ProjectListCreateView.as_view(), name='project-list'),
    path('<slug:id>/', ProjectDetailView.as_view(), name='project-detail'),
]