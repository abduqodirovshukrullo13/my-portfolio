from django.contrib import admin
from django.urls import path, include

urlpatterns = [
    path('admin/', admin.site.urls),

    # Language switching
    path('i18n/', include('django.conf.urls.i18n')),

    # Portfolio
    path('', include('portfolio.urls')),
]