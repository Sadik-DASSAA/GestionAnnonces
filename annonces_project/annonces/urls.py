# backend/annonces/urls.py

from django.urls import path, include
from rest_framework.routers import DefaultRouter
from rest_framework_simplejwt.views import (
    TokenObtainPairView,
    TokenRefreshView,
)
from . import views

# Créer le routeur pour les ViewSets
router = DefaultRouter()
router.register(r'users', views.UserViewSet)
router.register(r'categories', views.CategorieViewSet)
router.register(r'annonces', views.AnnonceViewSet)
router.register(r'images', views.AnnonceImageViewSet)
router.register(r'notifications', views.NotificationViewSet)

urlpatterns = [
    # Routes pour l'authentification JWT
    path('token/', TokenObtainPairView.as_view(), name='token_obtain_pair'),
    path('token/refresh/', TokenRefreshView.as_view(), name='token_refresh'),
    
    # Route pour l'inscription
    path('register/', views.RegisterView.as_view(), name='register'),
    
    # Routes générées par le routeur
    path('', include(router.urls)),
]