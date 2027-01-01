# Student Club – Backend

API REST (Node.js + Express + MongoDB) pour gérer un club étudiant : membres, adhésions, événements, ateliers et avis.

## Technologies
Node.js, Express, MongoDB Atlas, Mongoose, bcryptjs, JSON Web Token, dotenv, cors.

## Installation
```bash
cd backend
npm install
cp .env.example .env     # Windows : copy .env.example .env
```
Remplir le fichier `.env` :
```
PORT=3000
MONGODB_URI=mongodb+srv://<utilisateur>:<mot_de_passe>@<cluster>.mongodb.net/student_club
JWT_SECRET=une_longue_phrase_secrete
CORS_ORIGINS=http://localhost:5173
```

## Lancement
```bash
npm run dev     # développement (redémarre à chaque modification)
npm start       # production (Render)
```
Vérification : http://localhost:3000/api/health doit renvoyer `{ "status": "OK", "database": "connected" }`.

## Les 5 modèles
| Modèle | Champs | Relation |
|---|---|---|
| User | name, email, password (haché), role (admin / student) | – |
| Membership | membershipNumber, joinDate, user | 1:1 avec User |
| Event | title, description, date, location, participants | **Many-to-Many** avec User |
| Workshop | title, description, event | 1:N avec Event |
| Review | rating (1 à 5), comment, user, event | liée à User et Event |

## Routes principales
| Ressource | Routes |
|---|---|
| `/api/users` | `POST /register`, `POST /login`, `GET /profile`, `PUT /profile`, et pour l'admin : `GET /`, `GET /:id`, `PUT /:id`, `PUT /:id/role`, `DELETE /:id` |
| `/api/memberships` | `GET /my-membership`, et le CRUD complet pour l'admin |
| `/api/events` | `GET /`, `GET /my-events`, `GET /:id`, `POST /:id/register`, `DELETE /:id/register`, et `POST`, `PUT` et `DELETE` pour l'admin |
| `/api/workshops` | `GET /` (filtre `?event=ID`), `GET /:id`, et `POST`, `PUT` et `DELETE` pour l'admin |
| `/api/reviews` | `GET /` (filtre `?event=ID`), `GET /:id`, `POST /` (participants), et `PUT` et `DELETE` pour l'auteur ou l'admin |

Toutes les routes, sauf register et login, demandent le header `Authorization: Bearer <token>`.

## Sécurité
- Les mots de passe sont hachés avec **bcrypt** (sel de 10).
- Un **JWT** valable 1 jour est créé à la connexion.
- Le middleware **protect** vérifie le token, et **adminOnly** vérifie le rôle admin.
- **CORS** : seuls les sites listés dans `CORS_ORIGINS` peuvent appeler l'API.

## Premier compte admin
L'inscription crée toujours un `student`. Pour créer le premier admin, il faut modifier son champ `role` en `admin` dans MongoDB Atlas (Browse Collections → users).
