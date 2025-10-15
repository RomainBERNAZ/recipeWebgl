# ⚡ Quick Start - Meal Planner

Guide ultra-rapide pour démarrer avec Meal Planner en 5 minutes.

## 🚀 Démarrage en 3 étapes

### 1. Prérequis
- Docker Desktop installé et en cours d'exécution
- Git

### 2. Installation
```bash
# Cloner le projet
git clone <repository-url>
cd webgl

# Lancer l'application
docker-compose up --build
```

### 3. Utiliser l'application
- Ouvrez http://localhost:4200
- Créez un compte (S'inscrire)
- Commencez à créer vos recettes !

## 📱 Première utilisation

### Créer votre premier compte
1. Sur http://localhost:4200, cliquez sur **"S'inscrire"**
2. Remplissez le formulaire :
   - Email: `demo@example.com`
   - Mot de passe: `demo123` (min 6 caractères)
   - Prénom/Nom (optionnel)
3. Cliquez sur **"S'inscrire"**
4. Vous êtes automatiquement connecté !

### Créer votre première recette
1. Cliquez sur **"➕ Nouvelle recette"** sur le dashboard
2. Remplissez :
   - **Titre**: `Pâtes à la carbonara`
   - **Description**: `Délicieuse recette italienne`
   - **Durée**: `30` minutes
   - **Ingrédients**: Ajoutez ligne par ligne
     - `200g de pâtes`
     - `100g de lardons`
     - `2 œufs`
3. (Optionnel) Ajoutez une image
4. Cliquez sur **"Créer la recette"**

### Planifier un repas
1. Allez dans **"Planning"** (menu du haut)
2. Cliquez sur **"➕ Ajouter"** sous un jour et un repas
3. Sélectionnez votre recette
4. Votre repas est planifié ! 🎉

## 🎨 Fonctionnalités clés

### 🔐 Authentification
- **Login**: Page avec animation WebGL 3D
- **Register**: Création de compte en quelques clics
- **Auto-logout**: Si la session expire

### 🍽️ Recettes
- **Créer**: Titre, description, durée, ingrédients, image
- **Modifier**: Éditer n'importe quelle recette
- **Supprimer**: Confirmation avant suppression
- **Images**: Upload jusqu'à 5MB (JPG, PNG, GIF, WebP)

### 📅 Planning
- **Vue hebdomadaire**: 7 jours visibles
- **Déjeuner & Dîner**: 2 repas par jour
- **Navigation**: Semaine précédente/suivante
- **Quick add**: Modal de sélection rapide

### 📊 Dashboard
- **Vue d'ensemble**: Vos 3 dernières recettes
- **Repas à venir**: Vos 5 prochains repas planifiés
- **Actions rapides**: Créer recette, planifier repas

## 🔗 URLs importantes

| Service | URL | Description |
|---------|-----|-------------|
| **Frontend** | http://localhost:4200 | Application web |
| **Backend** | http://localhost:3000 | API REST |
| **Swagger** | http://localhost:3000/api/docs | Documentation API |
| **PostgreSQL** | localhost:5432 | Base de données |

## 🛠️ Commandes Docker utiles

```bash
# Démarrer
docker-compose up

# Démarrer en arrière-plan
docker-compose up -d

# Arrêter
docker-compose down

# Voir les logs
docker-compose logs -f

# Redémarrer un service
docker-compose restart backend
```

## 🐛 Problèmes courants

### "Port already in use"
```bash
# Vérifier quel processus utilise le port
lsof -i :4200  # ou :3000 ou :5432

# Ou changer les ports dans docker-compose.yml
```

### "Cannot connect to backend"
1. Vérifiez que tous les containers sont lancés: `docker-compose ps`
2. Vérifiez les logs: `docker-compose logs backend`
3. Redémarrez: `docker-compose restart backend`

### "Database connection error"
```bash
# Redémarrer PostgreSQL
docker-compose restart postgres

# Ou réinitialiser (⚠️ supprime les données)
docker-compose down -v
docker-compose up
```

## 📚 En savoir plus

- **Documentation complète**: Voir [README.md](./README.md)
- **Guide de configuration**: Voir [SETUP.md](./SETUP.md)
- **Documentation API**: Voir [API.md](./API.md)
- **Contribuer**: Voir [CONTRIBUTING.md](./CONTRIBUTING.md)

## 🎯 Prochaines étapes

1. ✅ Créer plusieurs recettes
2. ✅ Planifier vos repas de la semaine
3. ✅ Explorer le POC WebGL sur la page de login
4. 📖 Lire la [Roadmap](./ROADMAP.md) pour voir les futures fonctionnalités
5. 🤝 Contribuer au projet

---

**Besoin d'aide ?** Ouvrez une issue sur GitHub ou consultez la documentation complète.

Bon appétit ! 🍽️

