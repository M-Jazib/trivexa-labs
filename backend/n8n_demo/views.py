from rest_framework import generics
from .models import N8nWorkflow
from .serializers import N8nWorkflowSerializer


class N8nWorkflowListView(generics.ListAPIView):
    queryset = N8nWorkflow.objects.all()
    serializer_class = N8nWorkflowSerializer


class N8nWorkflowDetailView(generics.RetrieveAPIView):
    queryset = N8nWorkflow.objects.all()
    serializer_class = N8nWorkflowSerializer
    lookup_field = 'slug'