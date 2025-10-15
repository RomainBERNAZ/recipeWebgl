# 🚀 Guide de Configuration - Meal Planner

Ce guide vous accompagne pas à pas dans l'installation et la configuration de l'application.

## Table des matières
1. [Installation rapide avec Docker](#installation-rapide-avec-docker)
2. [Installation pour le développement](#installation-pour-le-développement)
3. [Configuration de la base de données](#configuration-de-la-base-de-données)
4. [Variables d'environnement](#variables-denvironnement)
5. [Commandes utiles](#commandes-utiles)

## Installation rapide avec Docker

### Prérequis
- Docker Desktop installé et en cours d'exécution
- Ports 3000, 4200 et 5432 disponibles

### Étapes

1. **Cloner le repository**
```bash
git clone <repository-url>
cd webgl
```

2. **Lancer l'application**
```bash
docker-compose up --build
```

3. **Accéder à l'application**
- Frontend: http://localhost:4200
- Backend API: http://localhost:3000
- Swagger: http://localhost:3000/api/docs
- PostgreSQL: localhost:5432

4. **Créer votre premier compte**
- Ouvrez http://localhost:4200
- Cliquez sur "S'inscrire"
- Remplissez le formulaire
- Vous êtes redirigé vers le dashboard

## Installation pour le développement

Cette méthode permet d'avoir le hot-reload et un meilleur debugging.

### Backend

1. **Installer les dépendances**
```bash
cd backend
npm install
```

2. **Créer le fichier .env**
```bash
# Copier depuis .env.example si disponible
DATABASE_HOST=localhost
DATABASE_PORT=5432
DATABASE_USER=postgres
DATABASE_PASSWORD=postgres
DATABASE_NAME=meal_planner
JWT_SECRET=your-super-secret-key-change-this
JWT_EXPIRATION=7d
PORT=3000
```

3. **Démarrer PostgreSQL seul**
```bash
# Depuis la racine du projet
docker-compose up postgres -d
```

4. **Lancer le serveur**
```bash
npm run start:dev
```

Le backend sera accessible sur http://localhost:3000

### Frontend

1. **Installer les dépendances**
```bash
cd frontend
npm install
```

2. **Configurer l'environnement**
Le fichier `src/environments/environment.ts` doit pointer vers votre backend:
```typescript
export const environment = {
  production: false,
  apiUrl: 'http://localhost:3000'
};
```

3. **Lancer le serveur de développement**
```bash
npm start
```

Le frontend sera accessible sur http://localhost:4200

## Configuration de la base de données

### Avec Docker (Recommandé)

La base de données PostgreSQL est automatiquement configurée par Docker Compose.

### Sans Docker

1. **Installer PostgreSQL**
```bash
# macOS
brew install postgresql

# Ubuntu/Debian
sudo apt-get install postgresql

# Windows
# Télécharger depuis https://www.postgresql.org/download/windows/
```

2. **Créer la base de données**
```bash
psql -U postgres

CREATE DATABASE meal_planner;
\q
```

3. **Les tables sont créées automatiquement**
TypeORM avec `synchronize: true` crée automatiquement les tables au démarrage.

⚠️ **En production, désactiver `synchronize` et utiliser les migrations**

## Variables d'environnement

### Backend (.env)

```bash
# Base de données
DATABASE_HOST=postgres          # ou localhost si hors Docker
DATABASE_PORT=5432
DATABASE_USER=postgres
DATABASE_PASSWORD=postgres
DATABASE_NAME=meal_planner

# JWT
JWT_SECRET=changez-cette-cle-en-production
JWT_EXPIRATION=7d               # 7 jours

# Application
NODE_ENV=development
PORT=3000

# Frontend (optionnel)
FRONTEND_URL=http://localhost:4200
```

### Frontend (environment.ts)

```typescript
export const environment = {
  production: false,
  apiUrl: 'http://localhost:3000'
};
```

## Commandes utiles

### Docker Compose

```bash
# Démarrer tous les services
docker-compose up

# Démarrer en arrière-plan
docker-compose up -d

# Reconstruire les images
docker-compose up --build

# Arrêter les services
docker-compose down

# Supprimer les volumes (⚠️ supprime les données)
docker-compose down -v

# Voir les logs
docker-compose logs -f

# Logs d'un service spécifique
docker-compose logs -f backend
```

### Backend

```bash
# Développement avec hot-reload
npm run start:dev

# Build production
npm run build

# Démarrer en production
npm run start:prod

# Linter
npm run lint

# Tests
npm run test

# Tests e2e
npm run test:e2e
```

### Frontend

```bash
# Développement
npm start

# Build production
npm run build

# Tests
npm test

# Linter
npm run lint
```

## Résolution de problèmes

### Le container PostgreSQL ne démarre pas

```bash
# Vérifier les logs
docker-compose logs postgres

# Supprimer le volume et redémarrer
docker-compose down -v
docker-compose up postgres
```

### Erreur "Port already in use"

```bash
# Trouver le processus utilisant le port (ex: 3000)
# macOS/Linux
lsof -i :3000

# Windows
netstat -ano | findstr :3000

# Tuer le processus ou changer le port dans docker-compose.yml
```

### Le frontend ne peut pas se connecter au backend

1. Vérifier que le backend est démarré
2. Vérifier l'URL dans `environment.ts`
3. Vérifier la console navigateur pour les erreurs CORS
4. Vérifier que les ports ne sont pas bloqués par un firewall

### Les migrations TypeORM ne s'appliquent pas

```bash
# Générer une migration
npm run typeorm migration:generate -- -n MigrationName

# Exécuter les migrations
npm run typeorm migration:run

# Reverter la dernière migration
npm run typeorm migration:revert
```

### Réinitialiser complètement le projet

```bash
# Arrêter et supprimer tout
docker-compose down -v

# Supprimer node_modules
rm -rf backend/node_modules frontend/node_modules

# Réinstaller
cd backend && npm install
cd ../frontend && npm install

# Redémarrer
docker-compose up --build
```

## Performance

### Optimisation Docker

Pour améliorer les performances de Docker sous Windows/macOS:

1. Allouer plus de RAM à Docker (Préférences → Resources)
2. Utiliser WSL2 sous Windows
3. Activer le cache de build Docker

### Hot Reload lent

Si le hot-reload est lent, utiliser polling:

**Angular:**
```json
// angular.json
"serve": {
  "options": {
    "poll": 2000
  }
}
```

**NestJS:**
```bash
npm run start:dev -- --watch
```

## Sécurité

### En développement
- Les clés JWT par défaut sont acceptables
- CORS est ouvert pour localhost

### En production
⚠️ **Avant de déployer:**

1. Changer `JWT_SECRET` par une clé forte aléatoire
2. Désactiver `synchronize: true` dans TypeORM
3. Utiliser des variables d'environnement sécurisées
4. Activer HTTPS
5. Configurer CORS strictement
6. Utiliser un service de stockage cloud pour les images

---

**Besoin d'aide ?** Consultez la documentation complète dans README.md ou ouvrez une issue sur GitHub.

