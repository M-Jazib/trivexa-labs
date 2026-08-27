from django.contrib import admin
from django.urls import path, include
from django.conf import settings
from django.conf.urls.static import static

urlpatterns = [
    path('admin/', admin.site.urls),
    path('api/', include('contact.urls')),
    path('api/projects/', include('projects.urls')),
    path('api/blog/', include('blog.urls')),
    #path('api/n8n/', include('n8n_demo.urls')),
    path('api/n8n-demos/', include('n8n_demo.urls')),
]

if settings.DEBUG:
    urlpatterns += static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)