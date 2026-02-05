# ZK-BOT 🤖

Bot Discord français avec fonctionnalités de modération et rôles par réaction.

## 📋 Fonctionnalités

### 🔰 Commandes Basiques
- `!ping` - Vérifie la latence du bot
- `!help` / `!aide` - Affiche la liste des commandes
- `!serveur` / `!server` - Affiche les informations du serveur

### 🛡️ Commandes de Modération
- `!kick @utilisateur [raison]` - Expulse un membre du serveur
- `!ban @utilisateur [raison]` - Bannit un membre du serveur
- `!unban ID [raison]` - Débannit un membre (nécessite l'ID Discord)
- `!timeout @utilisateur <durée> [raison]` - Met un membre en timeout (ex: 10m, 1h, 1d)
- `!clear <nombre>` - Supprime un nombre de messages (1-100)

### 🎭 Rôles par Réaction
- `!reactionrole <emoji> <@role>` - Configure un rôle par réaction sur un message
- `!listroles` - Liste tous les rôles par réaction configurés

## 🚀 Installation

### Prérequis
- [Node.js](https://nodejs.org/) version 16.9.0 ou supérieure
- Un compte Discord et un bot créé sur le [Discord Developer Portal](https://discord.com/developers/applications)

### Étapes d'installation

1. **Clonez le repository**
   ```bash
   git clone https://github.com/Zkwai/ZK-BOT.git
   cd ZK-BOT
   ```

2. **Installez les dépendances**
   ```bash
   npm install
   ```

3. **Configurez le bot**
   - Copiez le fichier `.env.example` en `.env`
   ```bash
   cp .env.example .env
   ```
   - Ouvrez le fichier `.env` et ajoutez votre token Discord:
   ```env
   DISCORD_TOKEN=votre_token_ici
   CLIENT_ID=votre_client_id_ici
   ```

4. **Créez votre bot Discord**
   - Allez sur [Discord Developer Portal](https://discord.com/developers/applications)
   - Cliquez sur "New Application" et donnez un nom à votre bot
   - Allez dans l'onglet "Bot" et cliquez sur "Add Bot"
   - Copiez le token et collez-le dans votre fichier `.env`
   - Activez les "Privileged Gateway Intents":
     - ✅ Presence Intent
     - ✅ Server Members Intent
     - ✅ Message Content Intent

5. **Invitez le bot sur votre serveur**
   - Dans le Developer Portal, allez dans "OAuth2" > "URL Generator"
   - Sélectionnez les scopes: `bot`
   - Sélectionnez les permissions du bot:
     - Kick Members
     - Ban Members
     - Moderate Members
     - Manage Roles
     - Manage Messages
     - Read Messages/View Channels
     - Send Messages
     - Manage Messages
     - Add Reactions
   - Copiez l'URL générée et ouvrez-la dans votre navigateur pour inviter le bot

6. **Lancez le bot**
   ```bash
   npm start
   ```

## 🔧 Configuration

### Permissions Requises

Pour que le bot fonctionne correctement, assurez-vous qu'il possède les permissions suivantes:

- **Modération**: Kick Members, Ban Members, Moderate Members
- **Messages**: Send Messages, Manage Messages, Read Message History
- **Rôles**: Manage Roles, Add Reactions
- **Autres**: View Channels

### Rôles par Réaction

Pour configurer un rôle par réaction:

1. Envoyez un message dans un salon
2. Utilisez la commande `!reactionrole <emoji> <@role>` en répondant à ce message
3. Le bot ajoutera automatiquement la réaction
4. Les utilisateurs pourront cliquer sur la réaction pour obtenir/retirer le rôle

**Exemple:**
```
!reactionrole 🎮 @Gamer
```

## 📝 Exemples d'Utilisation

### Modération

```bash
# Expulser un membre
!kick @Utilisateur#1234 Spam

# Bannir un membre
!ban @Utilisateur#1234 Comportement inapproprié

# Timeout de 10 minutes
!timeout @Utilisateur#1234 10m Flood dans le chat

# Supprimer 50 messages
!clear 50
```

### Rôles par Réaction

```bash
# Configurer un rôle
!reactionrole 🎮 @Gamer

# Lister tous les rôles configurés
!listroles
```

## 🛠️ Technologies Utilisées

- [Discord.js](https://discord.js.org/) v14 - Bibliothèque Discord pour Node.js
- [dotenv](https://github.com/motdotla/dotenv) - Gestion des variables d'environnement

## 📄 Licence

MIT License - Voir le fichier LICENSE pour plus de détails

## 👤 Auteur

**ZK**

## 🤝 Contribution

Les contributions sont les bienvenues! N'hésitez pas à ouvrir une issue ou une pull request.

## ⚠️ Avertissement

Ce bot est fourni tel quel. Assurez-vous de respecter les [Terms of Service Discord](https://discord.com/terms) lors de l'utilisation de ce bot.
