# 🍽️ Meal Planner - Version 0.1 (MVP)

Application de gestion de repas intelligente avec interface cell-shading / flat 3D et POC WebGL.

## 📋 Vue d'ensemble

Meal Planner est une application full-stack permettant de :
- ✅ Créer et gérer des recettes
- ✅ Planifier des menus hebdomadaires
- ✅ Télécharger des images de recettes
- ✅ Authentification JWT sécurisée
- ✅ Interface moderne avec POC WebGL sur la page de login

## 🛠️ Stack Technique

### Backend
- **NestJS** - Framework Node.js avec TypeScript
- **PostgreSQL** - Base de données relationnelle
- **TypeORM** - ORM pour la gestion de la base de données
- **JWT** - Authentification sécurisée
- **Swagger** - Documentation API automatique
- **Multer** - Upload d'images

### Frontend
- **Angular 18** - Framework frontend moderne
- **Three.js** - POC WebGL sur la page de login
- **SCSS** - Styles avec thème cell-shading
- **RxJS** - Programmation réactive

### Infrastructure
- **Docker & Docker Compose** - Conteneurisation
- **PostgreSQL** - Base de données en container

## 🚀 Installation et Démarrage

### Prérequis
- Node.js 20+
- Docker et Docker Compose
- npm ou yarn

### 1. Cloner le projet
```bash
git clone <repository-url>
cd webgl
```

### 2. Lancer avec Docker Compose (Recommandé)

```bash
# Lancer tous les services (PostgreSQL + Backend + Frontend)
docker-compose up --build

# L'application sera disponible sur:
# - Frontend: http://localhost:4200
# - Backend API: http://localhost:3000
# - Swagger Documentation: http://localhost:3000/api/docs
```

### 3. Développement local (sans Docker)

#### Backend
```bash
cd backend
npm install
# Créer un fichier .env avec les variables nécessaires
npm run start:dev
```

#### Frontend
```bash
cd frontend
npm install
npm start
```

## 📁 Structure du Projet

```
webgl/
├── backend/                 # API NestJS
│   ├── src/
│   │   ├── auth/           # Module d'authentification
│   │   ├── users/          # Module utilisateurs
│   │   ├── recipes/        # Module recettes
│   │   ├── menus/          # Module planning
│   │   ├── main.ts
│   │   └── app.module.ts
│   ├── uploads/            # Images uploadées
│   ├── Dockerfile
│   └── package.json
│
├── frontend/               # Application Angular
│   ├── src/
│   │   ├── app/
│   │   │   ├── core/      # Services, guards, interceptors
│   │   │   ├── features/  # Composants par fonctionnalité
│   │   │   │   ├── auth/     # Login, Register (avec WebGL)
│   │   │   │   ├── dashboard/
│   │   │   │   ├── recipes/  # CRUD recettes
│   │   │   │   └── menus/    # Calendrier planning
│   │   │   └── shared/    # Composants partagés
│   │   ├── environments/
│   │   └── styles.scss
│   ├── Dockerfile
│   └── package.json
│
└── docker-compose.yml
```

## 🔐 Authentification

### S'inscrire
```
POST /auth/register
{
  "email": "user@example.com",
  "password": "password123",
  "firstName": "John",
  "lastName": "Doe"
}
```

### Se connecter
```
POST /auth/login
{
  "email": "user@example.com",
  "password": "password123"
}
```

Retourne un token JWT à utiliser dans le header `Authorization: Bearer <token>`

## 📖 API Endpoints

### Recettes
- `GET /recipes` - Liste des recettes
- `GET /recipes/:id` - Détail d'une recette
- `POST /recipes` - Créer une recette
- `PATCH /recipes/:id` - Modifier une recette
- `DELETE /recipes/:id` - Supprimer une recette
- `POST /recipes/:id/image` - Upload image

### Menus
- `GET /menus` - Liste des menus (avec filtres dates)
- `GET /menus/:id` - Détail d'un menu
- `POST /menus` - Créer un menu
- `PATCH /menus/:id` - Modifier un menu
- `DELETE /menus/:id` - Supprimer un menu

### Documentation complète
Swagger UI disponible sur: http://localhost:3000/api/docs

## 🎨 Design System

### Couleurs
- Primary: `#6B7FD7` (Bleu doux)
- Secondary: `#FF9A8D` (Corail)
- Accent: `#FFD97D` (Jaune chaud)
- Background: `#F5F7FA`
- Success: `#68D391`
- Error: `#FC8181`

### Style
- Cell-shading / Flat 3D
- Bordures arrondies (border-radius: 12-16px)
- Ombres douces
- Animations fluides

## 🎮 Fonctionnalités de la V0.1

### ✅ Complété
1. **Authentification**
   - Login/Register avec validation
   - JWT tokens
   - Auth guards et interceptors
   - POC WebGL sur page de login (cube et torus animés)

2. **Recettes**
   - CRUD complet
   - Upload d'images (max 5MB)
   - Liste avec grille responsive
   - Vue détaillée

3. **Planning/Menus**
   - Calendrier hebdomadaire
   - Déjeuner et dîner par jour
   - Association avec recettes
   - Vue d'ensemble

4. **Dashboard**
   - Vue récapitulative
   - Recettes récentes
   - Repas à venir

## 🔜 Prochaines Versions

### V0.2 - IA & Suggestions
- Intégration OpenAI
- Génération de prix moyens
- Évaluation healthy/gourmand
- Génération d'images stylisées

### V0.3 - Collaboration
- Menus partagés
- Mode anti-gaspi
- Gestion du frigo
- Notifications

### V0.4 - Gamification
- Système de points/niveaux
- Badges et succès
- Statistiques détaillées

### V0.5 - i18n & Optimisation
- Internationalisation
- CDN pour images
- CI/CD
- Mode PWA offline

## 🐛 Dépannage

### Le frontend ne se connecte pas au backend
Vérifiez que `environment.ts` pointe vers `http://localhost:3000`

### Erreur de connexion PostgreSQL
Vérifiez que le container PostgreSQL est bien démarré:
```bash
docker-compose ps
```

### Erreur d'upload d'images
Vérifiez que le dossier `backend/uploads` existe et a les bonnes permissions

## 📚 Documentation

- [Guide de configuration détaillé](./SETUP.md)
- [Roadmap du projet](./ROADMAP.md)
- [Changelog](./CHANGELOG.md)
- [Prompt du projet](./PROMPT.md)

## 📝 Licence

MIT

## 👥 Contribution

Ce projet est en développement actif. Les contributions sont les bienvenues !

---

**Version**: 0.1.0  
**Date**: Octobre 2025
