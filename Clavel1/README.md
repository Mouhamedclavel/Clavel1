
# 🚀 Mckalla Portfolio Fullstack - Manuel Technique

Ce projet est une infrastructure haut de gamme connectée à **Supabase (PostgreSQL)**. Voici comment chaque module fonctionne et comment les maintenir.

## 🔗 Architecture Supabase (`gebfzxipbhmhahowygzo`)

### 1. Authentification (Login)
- **Fonctionnement** : Utilise `supabase.auth.signInWithPassword`.
- **Où le trouver** : Dashboard Supabase > [Authentication](https://supabase.com/dashboard/project/gebfzxipbhmhahowygzo/auth/users).
- **Action** : Vous devez créer votre compte administrateur là-bas pour accéder au panel `/admin-mckalla`.

### 2. Base de Données (PostgreSQL)
L'application repose sur deux tables principales :
- `posts` : Stocke les articles du blog (id, title, content, tag, created_at).
- `reviews` : Stocke les avis clients (id, name, comment, rating, is_approved).
- **Documentation SQL** : [Supabase SQL Editor](https://supabase.com/docs/guides/database/sql-editor).

### 3. Modération des Avis
- Par défaut, chaque nouvel avis via la page `Contact` arrive avec `is_approved = false`.
- **Sécurité (RLS)** : Seul un utilisateur authentifié (vous) peut modifier cette valeur via le dashboard admin.
- [En savoir plus sur le RLS](https://supabase.com/docs/guides/auth/row-level-security).

### 4. Storage (Documents)
- Pour les téléchargements de CV/VCard, utilisez le **Storage Supabase**.
- Créez un bucket public nommé `mckalla_assets`.
- [Doc Storage](https://supabase.com/docs/guides/storage).

## 🛠️ Maintenance du Code
Chaque fichier `components/*.tsx` utilise la bibliothèque `@supabase/supabase-js`.
- `createClient(URL, KEY)` : Initialise la connexion.
- `.from('table').select('*')` : Récupère les données.
- `.from('table').insert([...])` : Envoie des données.

## 👤 Auteur & Support
**Mouhamed Clavel KALLA DIELE**
- Architecte Fullstack & Étudiant Ingénieur ISI.
- Expertise : React, TypeScript, PostgreSQL, UI/UX Premium.
