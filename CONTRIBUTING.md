# 🤝 Guide de Contribution

Merci de votre intérêt pour contribuer à Meal Planner !

## 🎯 Comment contribuer

### 1. Fork & Clone
```bash
# Fork le projet sur GitHub
git clone https://github.com/votre-username/meal-planner.git
cd meal-planner
```

### 2. Créer une branche
```bash
git checkout -b feature/ma-nouvelle-fonctionnalite
# ou
git checkout -b fix/correction-bug
```

### 3. Faire vos modifications

Suivez les conventions du projet :

#### Backend (NestJS)
- Utiliser TypeScript strict
- Suivre les patterns NestJS (modules, services, controllers)
- Ajouter des DTOs avec validation
- Documenter avec Swagger/OpenAPI
- Écrire des tests unitaires

#### Frontend (Angular)
- Utiliser TypeScript strict
- Suivre les best practices Angular
- Respecter le design system (cell-shading)
- Composants réactifs avec RxJS
- Écrire des tests unitaires

### 4. Tester localement
```bash
# Backend
cd backend
npm test
npm run lint

# Frontend
cd frontend
npm test
npm run lint
```

### 5. Commit
```bash
git add .
git commit -m "feat: description de la fonctionnalité"
```

**Format des commits :**
- `feat:` Nouvelle fonctionnalité
- `fix:` Correction de bug
- `docs:` Documentation
- `style:` Formatage, points-virgules manquants, etc.
- `refactor:` Refactoring du code
- `test:` Ajout de tests
- `chore:` Maintenance

### 6. Push & Pull Request
```bash
git push origin feature/ma-nouvelle-fonctionnalite
```

Puis créez une Pull Request sur GitHub avec :
- Description claire des changements
- Screenshots si UI
- Tests passants
- Documentation à jour

## 📋 Checklist PR

- [ ] Code testé localement
- [ ] Tests unitaires ajoutés/mis à jour
- [ ] Linter passant
- [ ] Documentation mise à jour
- [ ] Commits bien formatés
- [ ] Pas de conflits avec main

## 🎨 Standards de Code

### TypeScript
```typescript
// ✅ Bon
interface User {
  id: string;
  email: string;
}

// ❌ Mauvais
interface user {
  Id: string;
  Email: string;
}
```

### Nommage
- Variables/fonctions: `camelCase`
- Classes/Interfaces: `PascalCase`
- Constants: `UPPER_CASE`
- Fichiers: `kebab-case`

### Style
- Indentation: 2 espaces
- Pas de point-virgule oublié
- Utiliser Prettier (config incluse)

## 🐛 Reporter un Bug

Utilisez les GitHub Issues avec :
- Description claire du bug
- Étapes pour reproduire
- Comportement attendu vs actuel
- Screenshots si applicable
- Environnement (OS, navigateur, versions)

## 💡 Proposer une Fonctionnalité

1. Vérifier qu'elle n'existe pas déjà dans les Issues/Roadmap
2. Créer une Issue "Feature Request"
3. Expliquer le cas d'usage
4. Attendre validation avant de commencer le code

## 📝 Documentation

Toute nouvelle fonctionnalité doit être documentée :
- README.md si nécessaire
- Commentaires dans le code
- Swagger pour les endpoints API
- JSDoc pour les fonctions complexes

## 🚀 Roadmap

Consultez [ROADMAP.md](./ROADMAP.md) pour voir les fonctionnalités planifiées.

Les contributions alignées avec la roadmap seront prioritaires.

## ❓ Questions

Si vous avez des questions :
- Ouvrez une Discussion GitHub
- Commentez sur une Issue existante
- Contactez les mainteneurs

## 📜 Code of Conduct

Soyez respectueux et constructif dans toutes vos interactions.

---

Merci pour votre contribution ! 🎉

