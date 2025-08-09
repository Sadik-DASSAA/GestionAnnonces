# annonces_project/annonces/views.py

from rest_framework import viewsets, status
from rest_framework.permissions import IsAuthenticated, AllowAny, IsAdminUser
from rest_framework.response import Response
from rest_framework.decorators import action
from rest_framework.views import APIView
from django.contrib.auth.models import User

from rest_framework.serializers import ValidationError

from .models import Categorie, Annonce, AnnonceImage, Notification
from .serializers import (
    CategorieSerializer, AnnonceSerializer, AnnonceImageSerializer,
    NotificationSerializer, UserSerializer, UserRegistrationSerializer
)
from .permissions import IsOwnerOrReadOnly

# Vue d'API pour l'inscription d'utilisateur
class RegisterView(APIView):
    permission_classes = [AllowAny]

    def post(self, request, *args, **kwargs):
        serializer = UserRegistrationSerializer(data=request.data)
        if serializer.is_valid():
            user = serializer.save()
            if user:
                response = {
                    'message': 'Inscription réussie.',
                    'user': UserSerializer(user).data
                }
                return Response(response, status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

# ViewSet pour le modèle User
class UserViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = User.objects.all().order_by('username')
    serializer_class = UserSerializer
    permission_classes = [AllowAny]  # ✅ Temporaire pour tester

    @action(detail=False, methods=['get'], permission_classes=[IsAuthenticated])
    def me(self, request):
        serializer = self.get_serializer(request.user)
        return Response(serializer.data)

# ✅ CORRIGÉ : ViewSet pour le modèle Categorie
class CategorieViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = Categorie.objects.all().order_by('nom')
    serializer_class = CategorieSerializer
    permission_classes = [AllowAny]  # ✅ Lecture libre pour tous

# ✅ CORRIGÉ : ViewSet pour le modèle Annonce
class AnnonceViewSet(viewsets.ModelViewSet):
    queryset = Annonce.objects.all()
    serializer_class = AnnonceSerializer

    def get_permissions(self):
        """
        ✅ Permissions simplifiées pour le debugging
        """
        if self.action in ['list', 'retrieve']:
            # Lecture libre pour tout le monde
            permission_classes = [AllowAny]
        elif self.action == 'create':
            # Création nécessite authentification
            permission_classes = [IsAuthenticated]
        else:
            # Modification/suppression pour le propriétaire
            permission_classes = [IsAuthenticated, IsOwnerOrReadOnly]
        
        return [permission() for permission in permission_classes]

    def get_queryset(self):
        queryset = self.queryset
        vendeur_id = self.request.query_params.get('vendeur')
        if vendeur_id:
            queryset = queryset.filter(vendeur__id=vendeur_id)
        
        categorie_id = self.request.query_params.get('categorie')
        if categorie_id:
            queryset = queryset.filter(categorie__id=categorie_id)
        
        # ✅ Simplification : toujours montrer les annonces actives pour la liste
        if self.action == 'list':
            if self.request.user.is_authenticated and self.request.query_params.get('my_ads') == 'true':
                queryset = queryset.filter(vendeur=self.request.user)
            else:
                queryset = queryset.filter(est_active=True)

        return queryset.order_by('-date_creation')

    def perform_create(self, serializer):
        serializer.save(vendeur=self.request.user)

# ✅ CORRIGÉ : ViewSet pour le modèle AnnonceImage
class AnnonceImageViewSet(viewsets.ModelViewSet):
    queryset = AnnonceImage.objects.all()
    serializer_class = AnnonceImageSerializer
    
    def get_permissions(self):
        """
        ✅ Permissions selon l'action
        """
        if self.action in ['list', 'retrieve']:
            permission_classes = [AllowAny]  # Lecture libre
        else:
            permission_classes = [IsAuthenticated]  # Écriture authentifiée
        
        return [permission() for permission in permission_classes]

    def get_queryset(self):
        queryset = self.queryset
        annonce_id = self.request.query_params.get('annonce')
        if annonce_id:
            queryset = queryset.filter(annonce__id=annonce_id)
        return queryset

    def perform_create(self, serializer):
        annonce_id = self.request.data.get('annonce')
        if annonce_id:
            try:
                annonce = Annonce.objects.get(id=annonce_id)
                # ✅ Vérification du propriétaire seulement si utilisateur authentifié
                if self.request.user.is_authenticated and annonce.vendeur != self.request.user:
                    raise ValidationError({"annonce": "Vous n'êtes pas le propriétaire de cette annonce."})
                serializer.save(annonce=annonce)
            except Annonce.DoesNotExist:
                raise ValidationError({"annonce": "Annonce non trouvée."})
        else:
            raise ValidationError({"annonce": "L'ID de l'annonce est requis pour ajouter une image."})

# ViewSet pour le modèle Notification
class NotificationViewSet(viewsets.ModelViewSet):
    queryset = Notification.objects.all()
    serializer_class = NotificationSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        return Notification.objects.filter(utilisateur=self.request.user).order_by('-date')

    def perform_create(self, serializer):
        serializer.save(utilisateur=self.request.user)

    @action(detail=True, methods=['post'])
    def mark_as_read(self, request, pk=None):
        notification = self.get_object()
        notification.lu = True
        notification.save()
        serializer = self.get_serializer(notification)
        return Response(serializer.data)

    @action(detail=False, methods=['post'])
    def mark_all_as_read(self, request):
        notifications = self.get_queryset().filter(lu=False)
        count = notifications.update(lu=True)
        return Response({'message': f'{count} notifications marquées comme lues.'})
