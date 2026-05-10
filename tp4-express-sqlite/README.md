# TP4 - Création d'une API RESTful avec Express JS

**Matière :** SoA et Microservices | **Enseignant :** Dr. Salah Gontara | **Classe :** 4Info

## Objectifs
- Création d'une API REST avec Express JS
- Utilisation des bonnes pratiques pour les API Restful

## Stack
- Node.js + Express.js
- SQLite3 (persistance locale)
- Swagger UI (documentation interactive)

## Installation

```bash
npm install
node index.js
```

## Endpoints

| Méthode | Route | Description |
|---|---|---|
| GET | `/personnes` | Lister toutes les personnes |
| GET | `/personnes/:id` | Lire une personne |
| POST | `/personnes` | Créer une personne |
| PUT | `/personnes/:id` | Modifier une personne |
| DELETE | `/personnes/:id` | Supprimer une personne |
| GET | `/api-docs` | Swagger UI |

## Exemple Postman

```json
POST /personnes
{ "nom": "Mohamed Ali", "adresse": "12 Rue Habib Bourguiba, Tunis" }
```

## Structure

```
tp4-express-sqlite/
├── index.js         # Serveur Express + routes CRUD
├── database.js      # Config SQLite3
├── openapi.yaml     # Spec OpenAPI/Swagger
└── package.json
```
