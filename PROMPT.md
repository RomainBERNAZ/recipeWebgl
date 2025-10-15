🎯 Objectif général

Développer une application de gestion de repas intelligente, permettant de :

Créer, planifier et partager des menus.

Gérer les ingrédients disponibles.

Générer des recettes ou des suggestions automatiques grâce à une IA (intégrée dans les versions ultérieures).

Offrir une expérience fluide, agréable et visuellement inspirée d’une DA cell-shading / illustrée (type flat 3D WebGL minimaliste).

🚀 Version 0.1 — MVP stable
🎯 Objectif de la V0.1

Fournir une application fonctionnelle, légère et sans dépendance externe, avec une base technique propre (auth, CRUD, affichage).

✅ Fonctionnalités incluses
🔐 Authentification

Page de login / register (mockée côté front dans un premier temps).

JWT + rôle utilisateur de base.

Gestion des erreurs / 401 redirection automatique.

Page de login avec POC WebGL (petite animation 3D illustrée suivant la DA).

🍽️ Recettes

CRUD basique : titre, description, durée, ingrédients, image locale.

Upload local d’images (stockées en dossier /uploads via Multer).

Stockage en base PostgreSQL.

📅 Planning / Menus

CRUD des repas planifiés (jour, repas du midi/soir, recette associée).

Vue calendrier simple.

🧱 Architecture

Frontend : Angular 18

Routing, guards, services.

Components générés au format complet : .html, .scss, .ts, .spec.ts.

Intégration WebGL sur la page de login (POC minimal : un ou deux objets 3D).

Style : cell-shading / flat 3D / couleurs douces.

Backend : NestJS

Modules : auth, recipes, menus, users.

Validation (class-validator), DTOs, services, entities.

PostgreSQL (via TypeORM).

Docker Compose avec Postgres + API + front.

Swagger pour documentation d’API.

Sécurité & bonnes pratiques

Helmet, CORS, validation globale.

Variables d’environnement (fichier .env).

🔜 Version 0.2 — IA & suggestions
🎯 Objectif

Introduire l’IA sans impacter les performances : suggestions et améliorations locales des recettes.

⚙️ Nouvelles features

Intégration API OpenAI :

Génération du prix moyen d’un plat.

Évaluation “healthy / gourmand”.

Génération d’une image stylisée à partir de la description de la recette.

Section “Améliorer ma recette” dans l’interface.

Stockage des résultats IA en base pour éviter les appels redondants.

Cache côté serveur pour les requêtes OpenAI.

⚙️ Version 0.3 — Collaboration & anti-gaspi
🎯 Objectif

Donner un aspect communautaire et pratique.

⚙️ Features

Mode collaboratif : menus partagés entre plusieurs utilisateurs.

“Mode anti-gaspi” : suggestions à partir des ingrédients disponibles.

Gestion du frigo : CRUD d’ingrédients possédés.

Système de notifications locales (push / toast / e-mail).

🧩 Version 0.4 — Gamification & stats
🎯 Objectif

Créer une rétention utilisateur et une expérience plus ludique.

⚙️ Features

Système de points / niveaux (XP par recette, par semaine équilibrée, etc.).

Succès / badges.

Statistiques utilisateur :

Temps passé à cuisiner.

Budget estimé.

Proportion healthy/gourmand.

Mode “objectifs” : manger plus de légumes, réduire le budget, etc.

🌍 Version 0.5 — i18n & optimisation
🎯 Objectif

Ouverture à l’international et industrialisation.

⚙️ Features

i18n (Angular + NestJS).

Optimisation des assets (CDN pour les images).

CI/CD (GitHub Actions ou GitLab CI) :

Build + tests + déploiement automatique (Docker / Render / Railway).

Mode “offline” via PWA.

🧱 Architecture globale