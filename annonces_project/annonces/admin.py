    # annonces_project/annonces/admin.py

from django.contrib import admin
from .models import Categorie, Annonce, AnnonceImage, Notification

@admin.register(Categorie)
class CategorieAdmin(admin.ModelAdmin):
    list_display = ('nom', 'description')
    search_fields = ('nom',)

    # Inline pour AnnonceImage
class AnnonceImageInline(admin.TabularInline):
    model = AnnonceImage
    extra = 1
        # Assurez-vous que c'est 'image_url' qui est listé si vous avez un 'fields' ou 'readonly_fields'
        # Si vous n'avez pas de 'fields' ici, il prendra tous les champs du modèle (donc image_url)
        # fields = ('image_url',) # Optionnel : si vous voulez être explicite
        # read_only_fields = ('image_url',) # Si vous ne voulez pas modifier les URLs ici

@admin.register(Annonce)
class AnnonceAdmin(admin.ModelAdmin):
    list_display = ('titre', 'prix', 'categorie', 'vendeur', 'est_active', 'date_creation')
    list_filter = ('est_active', 'categorie', 'vendeur')
    search_fields = ('titre', 'description')
    raw_id_fields = ('vendeur', 'categorie')
    inlines = [AnnonceImageInline] # C'est cette ligne qui ajoute la section images


@admin.register(Notification)
class NotificationAdmin(admin.ModelAdmin):
    raw_id_fields = ['utilisateur']
    list_display = ['utilisateur', 'message', 'lu', 'date']
    list_filter = ['lu', 'date', 'utilisateur']
