    # annonces_project/annonces/models.py

from django.db import models
from django.contrib.auth.models import User

class Categorie(models.Model):
    nom = models.CharField(max_length=100, unique=True)
    description = models.TextField(blank=True)

    class Meta:
        verbose_name = "Catégorie"
        verbose_name_plural = "Catégories"
        ordering = ['nom']

    def __str__(self):
        return self.nom

class Annonce(models.Model):
    titre = models.CharField(max_length=200)
    description = models.TextField()
    prix = models.DecimalField(max_digits=10, decimal_places=2)
    date_creation = models.DateTimeField(auto_now_add=True)
    date_mise_a_jour = models.DateTimeField(auto_now=True)
    est_active = models.BooleanField(default=True)
    categorie = models.ForeignKey(Categorie, on_delete=models.SET_NULL, null=True, related_name='annonces')
    vendeur = models.ForeignKey(User, on_delete=models.CASCADE, related_name='annonces_creees')

    class Meta:
        verbose_name = "Annonce"
        verbose_name_plural = "Annonces"
        ordering = ['-date_creation']

    def __str__(self):
        return self.titre

class AnnonceImage(models.Model):
    annonce = models.ForeignKey(Annonce, on_delete=models.CASCADE, related_name='images')
    # CHANGEMENT ICI : Utilisez TextField pour stocker de longues chaînes Base64
    image_url = models.TextField() 

    class Meta:
        verbose_name = "Image d'Annonce"
        verbose_name_plural = "Images d'Annonces"

    def __str__(self):
        # Affiche l'URL de l'image
        return f"Image pour {self.annonce.titre} - {self.image_url[:50]}..." # Affiche les 50 premiers caractères

class Notification(models.Model):
    utilisateur = models.ForeignKey(User, on_delete=models.CASCADE, related_name='notifications')
    message = models.TextField()
    lu = models.BooleanField(default=False)
    date = models.DateTimeField(auto_now_add=True)

    class Meta:
        verbose_name = "Notification"
        verbose_name_plural = "Notifications"
        ordering = ['-date']

    def __str__(self):
        return f"Notification pour {self.utilisateur.username}: {self.message[:50]}..."
    