"""
URL configuration for annonces_project project.

The `urlpatterns` list routes URLs to views. For more information please see:
    https://docs.djangoproject.com/en/5.2/topics/http/urls/
Examples:
Function views
    1. Add an import:  from my_app import views
    2. Add a URL to urlpatterns:  path('', views.home, name='home')
Class-based views
    1. Add an import:  from other_app.views import Home
    2. Add a URL to urlpatterns:  path('', Home.as_view(), name='home')
Including another URLconf
    1. Import the include() function: from django.urls import include, path
    2. Add a URL to urlpatterns:  path('blog/', include('blog.urls'))
"""
# annonces_project/annonces_project/urls.py

from django.contrib import admin
from django.urls import path, include
from rest_framework_simplejwt.views import (
    TokenObtainPairView,  # Vue pour obtenir un token d'accès et de rafraîchissement
    TokenRefreshView,     # Vue pour rafraîchir un token d'accès expiré
)

urlpatterns = [
    # URL pour l'interface d'administration de Django
    path('admin/', admin.site.urls),

    # Inclut les URLs de votre application 'annonces' sous le préfixe '/api/'
    # Par exemple, les annonces seront accessibles via /api/annonces/
    path('api/', include('annonces.urls')),

    # URLs pour l'authentification JWT (Django REST Framework Simple JWT)
    # Les utilisateurs feront des requêtes POST à ces URLs pour se connecter et rafraîchir leur token.
    path('api/token/', TokenObtainPairView.as_view(), name='token_obtain_pair'),
    path('api/token/refresh/', TokenRefreshView.as_view(), name='token_refresh'),
    path('api-auth/', include('rest_framework.urls')),  # ✅ AJOUT ICI
    # Vous pouvez ajouter ici d'autres URLs globales si nécessaire.
    # Par exemple, une URL pour l'inscription si elle n'est pas gérée par un ViewSet existant.
    # path('api/register/', your_registration_view.as_view(), name='register'),
]
