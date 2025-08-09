# annonces_project/annonces/permissions.py

from rest_framework import permissions

class IsOwnerOrReadOnly(permissions.BasePermission):
    """
    Permission personnalisée pour autoriser les propriétaires d'objets à les modifier ou les supprimer.
    Les requêtes en lecture seule (GET, HEAD, OPTIONS) sont autorisées pour tout le monde.
    """

    def has_object_permission(self, request, view, obj):
        # Les permissions en lecture sont autorisées pour toute requête.
        # (GET, HEAD, OPTIONS)
        if request.method in permissions.SAFE_METHODS:
            return True

        # Les permissions d'écriture ne sont autorisées qu'au propriétaire de l'objet.
        # L'objet doit avoir un attribut 'vendeur' (pour Annonce) ou 'user' (pour Notification)
        # qui pointe vers l'utilisateur.
        # Assurez-vous que l'attribut de l'objet correspond à l'utilisateur de la requête.
        if hasattr(obj, 'vendeur'):
            return obj.vendeur == request.user
        elif hasattr(obj, 'user'):
            return obj.user == request.user
        
        # Si l'objet n'a pas d'attribut de propriétaire connu ou si l'utilisateur n'est pas le propriétaire,
        # on refuse l'accès en écriture.
        return False
