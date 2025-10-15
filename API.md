# 📖 Documentation API - Meal Planner

API REST pour la gestion de recettes et de menus.

**Base URL:** `http://localhost:3000`  
**Documentation Swagger:** `http://localhost:3000/api/docs`

## 🔐 Authentification

Toutes les routes (sauf `/auth/login` et `/auth/register`) nécessitent un token JWT.

**Header requis:**
```
Authorization: Bearer <votre-token-jwt>
```

---

## Auth

### POST /auth/register
Créer un nouveau compte utilisateur.

**Request:**
```json
{
  "email": "user@example.com",
  "password": "password123",
  "firstName": "John",
  "lastName": "Doe"
}
```

**Response 201:**
```json
{
  "access_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "uuid",
    "email": "user@example.com",
    "firstName": "John",
    "lastName": "Doe",
    "role": "user"
  }
}
```

### POST /auth/login
Se connecter.

**Request:**
```json
{
  "email": "user@example.com",
  "password": "password123"
}
```

**Response 200:**
```json
{
  "access_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "uuid",
    "email": "user@example.com",
    "firstName": "John",
    "lastName": "Doe",
    "role": "user"
  }
}
```

### GET /auth/profile
Récupérer le profil de l'utilisateur connecté.

**Headers:**
```
Authorization: Bearer <token>
```

**Response 200:**
```json
{
  "id": "uuid",
  "email": "user@example.com",
  "firstName": "John",
  "lastName": "Doe",
  "role": "user",
  "createdAt": "2024-01-01T00:00:00.000Z",
  "updatedAt": "2024-01-01T00:00:00.000Z"
}
```

---

## Recettes

### GET /recipes
Récupérer toutes les recettes de l'utilisateur.

**Response 200:**
```json
[
  {
    "id": "uuid",
    "title": "Spaghetti Carbonara",
    "description": "Recette italienne classique",
    "duration": 30,
    "ingredients": [
      "200g spaghetti",
      "100g pancetta",
      "2 oeufs",
      "50g parmesan"
    ],
    "imageUrl": "/uploads/image.jpg",
    "userId": "uuid",
    "createdAt": "2024-01-01T00:00:00.000Z",
    "updatedAt": "2024-01-01T00:00:00.000Z"
  }
]
```

### GET /recipes/:id
Récupérer une recette par son ID.

**Response 200:**
```json
{
  "id": "uuid",
  "title": "Spaghetti Carbonara",
  "description": "Recette italienne classique",
  "duration": 30,
  "ingredients": ["200g spaghetti", "100g pancetta"],
  "imageUrl": "/uploads/image.jpg",
  "user": {
    "id": "uuid",
    "email": "user@example.com"
  },
  "createdAt": "2024-01-01T00:00:00.000Z"
}
```

### POST /recipes
Créer une nouvelle recette.

**Request:**
```json
{
  "title": "Spaghetti Carbonara",
  "description": "Recette italienne classique",
  "duration": 30,
  "ingredients": [
    "200g spaghetti",
    "100g pancetta",
    "2 oeufs"
  ]
}
```

**Response 201:**
```json
{
  "id": "uuid",
  "title": "Spaghetti Carbonara",
  "description": "Recette italienne classique",
  "duration": 30,
  "ingredients": ["200g spaghetti", "100g pancetta", "2 oeufs"],
  "userId": "uuid",
  "createdAt": "2024-01-01T00:00:00.000Z",
  "updatedAt": "2024-01-01T00:00:00.000Z"
}
```

### PATCH /recipes/:id
Modifier une recette existante.

**Request:**
```json
{
  "title": "Spaghetti Carbonara Améliorée",
  "duration": 25
}
```

**Response 200:**
```json
{
  "id": "uuid",
  "title": "Spaghetti Carbonara Améliorée",
  "description": "Recette italienne classique",
  "duration": 25,
  "ingredients": ["200g spaghetti", "100g pancetta"],
  "updatedAt": "2024-01-02T00:00:00.000Z"
}
```

### POST /recipes/:id/image
Upload une image pour une recette.

**Request:**
```
Content-Type: multipart/form-data

file: <image-file>
```

**Contraintes:**
- Formats: JPG, JPEG, PNG, GIF, WebP
- Taille max: 5MB

**Response 200:**
```json
{
  "id": "uuid",
  "title": "Spaghetti Carbonara",
  "imageUrl": "/uploads/abc123.jpg",
  "updatedAt": "2024-01-02T00:00:00.000Z"
}
```

### DELETE /recipes/:id
Supprimer une recette.

**Response 200:**
```
(No content)
```

---

## Menus

### GET /menus
Récupérer tous les menus de l'utilisateur.

**Query Parameters:**
- `startDate` (optional): Date de début (ISO 8601)
- `endDate` (optional): Date de fin (ISO 8601)

**Example:**
```
GET /menus?startDate=2024-01-01&endDate=2024-01-07
```

**Response 200:**
```json
[
  {
    "id": "uuid",
    "date": "2024-01-01",
    "mealType": "lunch",
    "recipeId": "uuid",
    "recipe": {
      "id": "uuid",
      "title": "Spaghetti Carbonara",
      "duration": 30,
      "imageUrl": "/uploads/image.jpg"
    },
    "notes": "Ajouter des légumes",
    "userId": "uuid",
    "createdAt": "2024-01-01T00:00:00.000Z"
  }
]
```

### GET /menus/:id
Récupérer un menu par son ID.

**Response 200:**
```json
{
  "id": "uuid",
  "date": "2024-01-01",
  "mealType": "dinner",
  "recipe": {
    "id": "uuid",
    "title": "Poulet rôti",
    "duration": 60
  },
  "notes": "Prévoir accompagnement",
  "user": {
    "id": "uuid",
    "email": "user@example.com"
  }
}
```

### POST /menus
Créer un nouveau menu.

**Request:**
```json
{
  "date": "2024-01-01",
  "mealType": "lunch",
  "recipeId": "uuid-de-la-recette",
  "notes": "Optionnel"
}
```

**mealType values:**
- `lunch` - Déjeuner
- `dinner` - Dîner

**Response 201:**
```json
{
  "id": "uuid",
  "date": "2024-01-01",
  "mealType": "lunch",
  "recipeId": "uuid",
  "notes": "Optionnel",
  "userId": "uuid",
  "createdAt": "2024-01-01T00:00:00.000Z"
}
```

### PATCH /menus/:id
Modifier un menu existant.

**Request:**
```json
{
  "mealType": "dinner",
  "notes": "Nouvelles notes"
}
```

**Response 200:**
```json
{
  "id": "uuid",
  "date": "2024-01-01",
  "mealType": "dinner",
  "notes": "Nouvelles notes",
  "updatedAt": "2024-01-02T00:00:00.000Z"
}
```

### DELETE /menus/:id
Supprimer un menu.

**Response 200:**
```
(No content)
```

---

## Codes d'erreur

### 400 Bad Request
Données invalides dans la requête.
```json
{
  "statusCode": 400,
  "message": ["email must be an email"],
  "error": "Bad Request"
}
```

### 401 Unauthorized
Token JWT manquant ou invalide.
```json
{
  "statusCode": 401,
  "message": "Unauthorized"
}
```

### 403 Forbidden
Accès refusé (ex: modifier la recette d'un autre utilisateur).
```json
{
  "statusCode": 403,
  "message": "You can only update your own recipes",
  "error": "Forbidden"
}
```

### 404 Not Found
Ressource non trouvée.
```json
{
  "statusCode": 404,
  "message": "Recipe with ID xxx not found",
  "error": "Not Found"
}
```

### 409 Conflict
Conflit (ex: email déjà utilisé).
```json
{
  "statusCode": 409,
  "message": "Email already exists",
  "error": "Conflict"
}
```

### 500 Internal Server Error
Erreur serveur.
```json
{
  "statusCode": 500,
  "message": "Internal server error"
}
```

---

## Exemples avec curl

### S'inscrire et se connecter
```bash
# Register
curl -X POST http://localhost:3000/auth/register \
  -H "Content-Type: application/json" \
  -d '{"email":"user@example.com","password":"password123","firstName":"John"}'

# Login
curl -X POST http://localhost:3000/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"user@example.com","password":"password123"}'
```

### Créer une recette
```bash
curl -X POST http://localhost:3000/recipes \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{
    "title":"Spaghetti Carbonara",
    "description":"Délicieuse recette italienne",
    "duration":30,
    "ingredients":["200g spaghetti","100g pancetta"]
  }'
```

### Upload une image
```bash
curl -X POST http://localhost:3000/recipes/RECIPE_ID/image \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -F "file=@/path/to/image.jpg"
```

### Créer un menu
```bash
curl -X POST http://localhost:3000/menus \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{
    "date":"2024-01-15",
    "mealType":"lunch",
    "recipeId":"RECIPE_UUID"
  }'
```

---

## Rate Limiting

Actuellement aucune limite de taux. Sera implémenté dans les prochaines versions.

## Pagination

Actuellement non implémentée. Toutes les recettes/menus sont retournés.  
Sera ajoutée dans une version future avec `?page=1&limit=10`.

---

Pour plus de détails, consultez la **documentation Swagger interactive** sur http://localhost:3000/api/docs

