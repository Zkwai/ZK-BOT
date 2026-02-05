# Examples d'Utilisation du Bot ZK

## Configuration des Rôles par Réaction

### Méthode 1: Créer un nouveau message
```
!reactionrole 🎮 @Gamer
```
Le bot créera automatiquement un message avec l'emoji et ajoutera la réaction.

### Méthode 2: Ajouter à un message existant
1. Envoyez un message (par exemple: "Réagissez pour obtenir vos rôles!")
2. Répondez à ce message avec la commande:
```
!reactionrole 🎮 @Gamer
```

### Exemple Complet - Message Multi-Rôles

1. Créez un message:
```
🎭 **Choisissez vos rôles**
Réagissez pour obtenir vos rôles!
```

2. Répondez à ce message plusieurs fois avec différents emojis:
```
!reactionrole 🎮 @Gamer
!reactionrole 🎨 @Artiste
!reactionrole 🎵 @Musicien
!reactionrole 📚 @Lecteur
```

Le bot ajoutera toutes les réactions et les utilisateurs pourront cliquer pour obtenir leurs rôles!

## Commandes de Modération

### Expulser un membre
```
!kick @Utilisateur Raison de l'expulsion
```

### Bannir un membre
```
!ban @Utilisateur Comportement inapproprié
```

### Débannir un membre
```
!unban 123456789012345678 Seconde chance
```
Note: Vous avez besoin de l'ID Discord de l'utilisateur

### Timeout (Mute temporaire)
```
!timeout @Utilisateur 10m Spam
!timeout @Utilisateur 1h Comportement agressif
!timeout @Utilisateur 1d Violation des règles
```
Formats acceptés: s (secondes), m (minutes), h (heures), d (jours)

### Supprimer des messages
```
!clear 10    # Supprime les 10 derniers messages
!clear 50    # Supprime les 50 derniers messages
!clear 100   # Supprime les 100 derniers messages (maximum)
```

## Commandes d'Information

### Vérifier la latence
```
!ping
```

### Obtenir de l'aide
```
!help
# ou
!aide
```

### Informations du serveur
```
!serveur
# ou
!server
```

### Lister les rôles par réaction
```
!listroles
# ou
!listrr
```

## Permissions Requises

### Pour utiliser les commandes de modération:
- **!kick**: Permission "Expulser des membres"
- **!ban/!unban**: Permission "Bannir des membres"
- **!timeout**: Permission "Timeout des membres"
- **!clear**: Permission "Gérer les messages"

### Pour configurer les rôles par réaction:
- **!reactionrole**: Permission "Gérer les rôles"

## Conseils

1. **Organisez vos rôles**: Assurez-vous que le rôle du bot est au-dessus des rôles qu'il doit attribuer
2. **Testez d'abord**: Testez les rôles par réaction dans un salon privé avant de les déployer
3. **Documentez**: Créez un message expliquant à quoi sert chaque réaction
4. **Modération**: N'oubliez pas d'ajouter une raison à vos actions de modération pour la traçabilité
