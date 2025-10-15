# Changelog

All notable changes to this project will be documented in this file.

This changelog follows the principles of [Keep a Changelog](https://keepachangelog.com/en/1.0.0/)
and adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

---

## [0.1.0] - 2025-10-14

### 🎉 Version initiale - MVP stable

#### Added - Backend
- ✅ **API NestJS complète** avec TypeScript
- ✅ **Module d'authentification** JWT avec Passport
  - Login et Register avec validation
  - Stratégies JWT et Local
  - Guards et interceptors
  - Gestion des rôles utilisateurs
- ✅ **Module Recettes (Recipes)**
  - CRUD complet
  - Upload d'images avec Multer (max 5MB)
  - Support des formats: JPG, PNG, GIF, WebP
  - Validation des données avec class-validator
- ✅ **Module Menus/Planning**
  - Planification des repas (déjeuner/dîner)
  - Association avec les recettes
  - Filtrage par plage de dates
- ✅ **Base de données PostgreSQL** avec TypeORM
  - Entités: Users, Recipes, Menus
  - Relations optimisées
  - Migrations automatiques (dev)
- ✅ **Documentation Swagger** complète
  - Tous les endpoints documentés
  - Schémas et exemples
  - Interface interactive
- ✅ **Sécurité**
  - Helmet pour headers HTTP
  - CORS configuré
  - Validation globale des requêtes
  - Hash bcrypt des mots de passe

#### Added - Frontend
- ✅ **Application Angular 18**
- ✅ **Authentification complète**
  - Pages Login et Register
  - Formulaires réactifs avec validation
  - Gestion du token JWT
  - Auth guards pour routes protégées
  - Auto-logout en cas de 401
- ✅ **POC WebGL sur page de login** 🎨
  - Scène Three.js avec cube et torus animés
  - Matériaux cell-shading (MeshToonMaterial)
  - Animation fluide
- ✅ **Module Recettes**
  - Liste avec grille responsive
  - Vue détaillée
  - Formulaire de création/édition
  - Upload d'images
  - Suppression
- ✅ **Module Planning/Menus**
  - Calendrier hebdomadaire
  - Navigation entre semaines
  - Modal de sélection de recettes
  - Ajout/suppression de repas
  - Distinction déjeuner/dîner
- ✅ **Dashboard**
  - Vue d'ensemble
  - Recettes récentes
  - Repas à venir
  - Actions rapides
- ✅ **Design System Cell-Shading**
  - Palette de couleurs douces
  - Bordures arrondies
  - Ombres subtiles
  - Animations fluides
  - Interface responsive

#### Added - Infrastructure
- ✅ **Docker Compose** complet
  - PostgreSQL en container
  - Backend NestJS
  - Frontend Angular
  - Volumes persistants
  - Network isolé
- ✅ **Configuration de développement**
  - Hot-reload backend et frontend
  - Variables d'environnement
  - Scripts npm
- ✅ **Documentation**
  - README complet
  - Guide SETUP détaillé
  - Documentation API (API.md)
  - Guide de contribution (CONTRIBUTING.md)
  - Quick Start guide
  - Roadmap des versions futures

#### Technical Details
- **Backend**: NestJS 10, TypeORM 0.3, PostgreSQL 15, JWT, Multer, Swagger
- **Frontend**: Angular 18, Three.js, RxJS 7, TypeScript 5.4
- **Dev Tools**: Docker, ESLint, Prettier, Jest, Karma
- **Architecture**: Clean architecture, modules séparés, services réutilisables

---

## [Unreleased]

### Planned for v0.2 - IA & Suggestions
- Intégration OpenAI API
- Génération du prix moyen des plats
- Évaluation healthy/gourmand
- Génération d'images stylisées
- Cache des résultats IA

### Planned for v0.3 - Collaboration
- Menus partagés entre utilisateurs
- Mode anti-gaspi
- Gestion du frigo/stock
- Système de notifications

### Planned for v0.4 - Gamification
- Système de points/XP
- Badges et succès
- Statistiques utilisateur
- Objectifs personnalisés

### Planned for v0.5 - Production Ready
- Internationalisation (i18n)
- CDN pour les images
- CI/CD (GitHub Actions)
- Mode PWA offline
- Tests E2E complets

---

## Version History
- **0.1.0** (2025-10-14) - MVP initial - Authentification, Recettes, Planning, POC WebGL
