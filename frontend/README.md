# Student Club – Frontend

Interface React de l'application Student Club, connectée à l'API Express.

## Technologies
React 18, Vite, React Router DOM, Redux Toolkit, React Redux, Axios et CSS (thème Bordeaux / Rose).

## Installation
```bash
cd frontend
npm install
cp .env.example .env     # Windows : copy .env.example .env
```
Contenu du fichier `.env` :
```
VITE_API_URL=http://localhost:3000/api
```

## Lancement
```bash
npm run dev      # http://localhost:5173
npm run build    # version de production (dossier dist/)
```
Le backend doit être lancé en même temps.

## Organisation
```
src/
├── main.jsx          Provider Redux + BrowserRouter
├── App.jsx           Toutes les routes
├── layouts/          RootLayout (Navbar + Outlet + Footer)
├── components/       Navbar, Footer, ProtectedRoute, cartes, formulaires, Message
├── pages/            Pages publiques et étudiant
├── pages/admin/      Pages d'administration
├── redux/            store.js + authSlice.js (session)
├── services/api.js   Axios + intercepteurs (token JWT, erreur 401)
└── styles/           CSS avec variables de couleurs
```

## Pages
| Accès | Pages |
|---|---|
| Visiteur | Accueil, Le club, Connexion, Inscription |
| Étudiant | Tableau de bord, Événements, Détail d'un événement (inscription, avis), Mes événements, Ateliers, Mon adhésion, Profil |
| Admin | Tableau de bord, Membres, Événements, Ateliers, Adhésions, Avis |

## Techniques du cours utilisées
Composants réutilisables, useState, useEffect, Redux Toolkit (useSelector, useDispatch), React Router (routes protégées, useParams, useNavigate), formulaires contrôlés, Axios avec intercepteurs, session avec localStorage et affichage conditionnel selon le rôle.

## Déploiement
- Le fichier `vercel.json` redirige toutes les routes vers `index.html`, ce qui évite l'erreur 404 quand on fait F5.
- Sur Vercel, il faut définir `VITE_API_URL` avec l'URL Render : `https://<api>.onrender.com/api`.
- La section `overrides` du `package.json` utilise les versions WebAssembly de rollup et esbuild, pour éviter le blocage par Windows Smart App Control.
