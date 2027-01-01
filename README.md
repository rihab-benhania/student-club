# Student Club – Application MERN

Application web de gestion d'un club étudiant, avec les membres, les adhésions, les événements, les inscriptions, les ateliers et les avis.

## Liens en ligne
- Frontend (Vercel) : 
- API (Render) : 

## Structure du dépôt
```
student-club/
├── backend/    API Express + MongoDB (voir backend/README.md)
└── frontend/   Interface React + Vite (voir frontend/README.md)
```

## Lancer le projet en local
```bash
# Terminal 1
cd backend
npm install
npm run dev

# Terminal 2
cd frontend
npm install
npm run dev
```
Avant le premier lancement, crée les fichiers `.env` à partir des fichiers `.env.example` (un dans chaque dossier).

## Rôles
- **Étudiant** : consulte les événements, s'inscrit et se désinscrit, consulte les ateliers et son adhésion, donne des avis et modifie son profil.
- **Admin** : gère les membres, les adhésions, les événements, les ateliers et les avis.


## Liens en ligne
- Frontend (Vercel) : https://student-club-tan.vercel.app
- API (Render) : https://student-club-api-zks6.onrender.com
- Sonde santé : https://student-club-api-zks6.onrender.com/api/health