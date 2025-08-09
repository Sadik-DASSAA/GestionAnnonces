    # annonces_project/annonces/serializers.py

from rest_framework import serializers
from .models import Categorie, Annonce, AnnonceImage
from django.contrib.auth.models import User
from .models import Notification


class UserSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ['id', 'username', 'email']

class UserRegistrationSerializer(serializers.ModelSerializer):
    password = serializers.CharField(write_only=True, required=True, style={'input_type': 'password'})
    password2 = serializers.CharField(write_only=True, required=True, style={'input_type': 'password'})

    class Meta:
        model = User
        fields = ['username', 'email', 'password', 'password2']
        extra_kwargs = {'password': {'write_only': True}}

    def validate(self, data):
        if data['password'] != data['password2']:
            raise serializers.ValidationError({"password": "Les deux champs de mot de passe doivent correspondre."})
        return data

    def create(self, validated_data):
        validated_data.pop('password2')
        user = User.objects.create_user(**validated_data)
        return user

class CategorieSerializer(serializers.ModelSerializer):
    class Meta:
        model = Categorie
        fields = '__all__'

class AnnonceImageSerializer(serializers.ModelSerializer):
    class Meta:
        model = AnnonceImage
        fields = '__all__'
        extra_kwargs = {
            'annonce': {'required': True}
        }

class NotificationSerializer(serializers.ModelSerializer):
    class Meta:
        model = Notification
        fields = '__all__'
        read_only_fields = ['utilisateur', 'date']

class AnnonceSerializer(serializers.ModelSerializer):
    categorie = CategorieSerializer(read_only=True)
    categorie_id = serializers.PrimaryKeyRelatedField(queryset=Categorie.objects.all(), source='categorie', write_only=True)
    vendeur = UserSerializer(read_only=True)
    images = AnnonceImageSerializer(many=True, read_only=True)

    class Meta:
        model = Annonce
        fields = [
            'id', 'titre', 'description', 'prix', 'date_creation',
            'date_mise_a_jour', 'est_active', 'categorie', 'categorie_id',
            'vendeur', 'images'
        ]
        read_only_fields = ['date_creation', 'date_mise_a_jour', 'vendeur']

    def create(self, validated_data):
        validated_data['vendeur'] = self.context['request'].user
        return super().create(validated_data)

    def update(self, instance, validated_data):
        return super().update(instance, validated_data)
    