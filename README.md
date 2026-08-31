# Le Mois Du Pneu — site vitrine

Site vitrine pour le commerce de pneus **Le Mois Du Pneu**, construit avec [Astro.js](https://astro.build) (rendu 100% statique) et [Tailwind CSS](https://tailwindcss.com).

## ✨ Fonctionnalités

- ⚡️ **Astro.js** — pages statiques (SSG), zéro JavaScript envoyé au navigateur sauf le strict nécessaire (menu mobile, horaires en direct, carte, cookies).
- 🎨 **Design responsive mobile-first**, palette bleu marine `#1a2a3a` / orange `#e86a1a`, polices Montserrat (titres) et Inter (texte) via Google Fonts.
- 🧱 **Sections** : Hero, Services (montage / équilibrage / géométrie / réparation), Marques, Promotions, Horaires, Contact.
- 📬 **Formulaire de contact fonctionnel** via [Netlify Forms](https://docs.netlify.com/forms/setup/) (aucun backend à gérer).
- 🗺️ **Carte Google Maps** intégrée sans clé API, chargée uniquement après consentement cookies (RGPD).
- 🕒 **Statut "Ouvert / Fermé" en temps réel**, calculé côté client dans le fuseau horaire du magasin (indépendant du fuseau du visiteur), avec mise en avant du jour courant dans le tableau des horaires.
- 🍪 **Bandeau de consentement cookies RGPD** (Accepter / Refuser, mémorisé en local, aucun tiers chargé avant accord).
- 🔍 **SEO** : meta tags, Open Graph, Twitter Card, sitemap XML automatique, `robots.txt`, données structurées **Schema.org `AutomotiveBusiness`** (horaires, adresse, géolocalisation).
- ♿️ **Accessibilité** : navigation clavier complète, focus visibles, lien d'évitement, contrastes de couleurs vérifiés AA, `aria-live` sur les statuts dynamiques, HTML sémantique.
- 🚀 **Déploiement continu sur Netlify** préconfiguré (`netlify.toml`), avec en-têtes de sécurité et cache.

## 🗂️ Structure du projet

```
le-mois-du-pneu/
├── public/                    # Fichiers statiques copiés tels quels
│   ├── favicon.svg
│   ├── og-image.jpg           # Image de partage réseaux sociaux
│   └── robots.txt
├── scripts/
│   └── generate_og_image.py   # Script ayant généré og-image.jpg (facultatif)
├── src/
│   ├── components/
│   │   ├── icons/ServiceIcon.astro
│   │   ├── Header.astro / Footer.astro
│   │   ├── Hero.astro
│   │   ├── Services.astro
│   │   ├── Brands.astro       # Section "Marques"
│   │   ├── Promotions.astro
│   │   ├── Hours.astro        # Tableau horaires + mise en avant du jour
│   │   ├── OpeningHoursBadge.astro  # Pastille "Ouvert / Fermé"
│   │   ├── Contact.astro
│   │   ├── ContactForm.astro  # Formulaire Netlify Forms
│   │   ├── GoogleMap.astro    # Carte avec consentement RGPD
│   │   └── CookieBanner.astro
│   ├── config/
│   │   └── site.ts            # ⚙️ Toutes les infos du commerce (à personnaliser)
│   ├── layouts/
│   │   └── Layout.astro       # <head> SEO + Schema.org + structure de page
│   ├── pages/
│   │   ├── index.astro        # Page d'accueil (assemble toutes les sections)
│   │   ├── mentions-legales.astro
│   │   ├── politique-de-confidentialite.astro
│   │   └── merci.astro        # Redirection après envoi du formulaire
│   ├── scripts/
│   │   └── opening-hours.ts   # Logique du calcul Ouvert/Fermé (partagée)
│   └── styles/
│       └── global.css         # Directives Tailwind + styles de base
├── astro.config.mjs
├── tailwind.config.mjs
├── netlify.toml                # Configuration de build & déploiement Netlify
└── package.json
```

## 🚀 Lancer le projet en local

**Prérequis** : [Node.js](https://nodejs.org) version 18 ou supérieure, et npm.

```bash
# 1. Installer les dépendances
npm install

# 2. Lancer le serveur de développement
npm run dev
```

Le site est alors accessible sur **http://localhost:4321**. Les modifications de fichiers sont répercutées instantanément.

> ℹ️ Cet environnement d'exécution (le sandbox Cowork) n'a pas d'accès au registre npm : je n'ai donc pas pu exécuter `npm install` moi-même pour vérifier la compilation. Le code a été écrit avec la plus grande rigueur (structure Astro standard, imports vérifiés), mais lancez `npm install && npm run build` en local dès réception pour confirmer que tout compile — et signalez-moi tout message d'erreur, je le corrigerai immédiatement.

Autres commandes utiles :

```bash
npm run build      # Vérifie les types (astro check) puis génère le site statique dans dist/
npm run build:fast # Génère le site sans vérification de types (plus rapide, utilisé par Netlify)
npm run preview    # Prévisualise le build de production en local
```

## ⚙️ Personnaliser le site

Toutes les informations du commerce sont centralisées dans **`src/config/site.ts`** :

- Nom, slogan, description
- Téléphone, e-mail, adresse (+ coordonnées GPS pour la carte et le référencement local)
- Réseaux sociaux
- **Horaires d'ouverture** (utilisés à la fois par le tableau et par la pastille "Ouvert/Fermé")
- Fuseau horaire du magasin

Il suffit de modifier ce fichier — tous les composants (Hero, tableau d'horaires, footer, Schema.org, carte…) se mettent à jour automatiquement.

### Couleurs et polices

Définies dans `tailwind.config.mjs` (`colors.navy`, `colors.orange`) et importées dans `src/layouts/Layout.astro` (balises `<link>` Google Fonts). Les nuances d'orange utilisées pour le texte/boutons (`orange-700`) ont été choisies pour respecter un contraste AA sur fond blanc ; gardez `orange-500` pour un usage décoratif (icônes, grands titres) uniquement.

### Logos des marques de pneus

La section "Marques" utilise des badges typographiques génériques (Michelin, Continental, Bridgestone…) plutôt que les logos officiels, pour éviter tout usage non autorisé de marques déposées. Si vous disposez des droits d'utilisation des logos, remplacez le contenu de `src/components/Brands.astro` par de vraies images SVG placées dans `public/images/brands/`, importées via [`astro:assets`](https://docs.astro.build/en/guides/images/) pour bénéficier de l'optimisation automatique (WebP, dimensions).

### Photos réelles

Aucune photo externe n'a été utilisée (aucun accès réseau dans cet environnement, et pour éviter toute dépendance à un hébergeur d'images tiers qui ralentirait le site). Le hero et les icônes sont en CSS/SVG. Pour ajouter vos propres photos du garage :

1. Placez vos images dans `src/assets/`.
2. Importez-les avec `import maPhoto from '@/assets/ma-photo.jpg'` puis utilisez le composant `<Image src={maPhoto} alt="…" />` d'`astro:assets` — la conversion WebP et le lazy loading sont automatiques.

### Carte Google Maps

`src/config/site.ts` génère automatiquement une URL d'intégration à partir de l'adresse (aucune clé API requise). Pour un rendu plus précis, vous pouvez remplacer `mapEmbedUrl` par une URL copiée depuis Google Maps → **Partager → Intégrer une carte**.

## 📬 Activer le formulaire de contact (Netlify Forms)

Le formulaire (`src/components/ContactForm.astro`) est déjà prêt : attribut `data-netlify="true"`, champ anti-spam (honeypot), redirection vers `/merci` après envoi. **Netlify Forms se déclenche à la détection du formulaire lors du build** — donc :

1. Déployez le site sur Netlify (voir ci-dessous).
2. Après le premier déploiement, allez dans **Site settings → Forms** sur Netlify : le formulaire "contact" doit apparaître automatiquement.
3. Configurez une notification (e-mail, Slack…) dans **Forms → Form notifications** pour être alerté à chaque nouvelle demande.

Le formulaire ne fonctionne **pas** en local avec `npm run dev` (Netlify Forms n'existe que sur l'infrastructure Netlify) — c'est normal, testez-le une fois déployé.

## 🍪 RGPD & cookies

- Un bandeau apparaît au premier chargement (`src/components/CookieBanner.astro`), avec un choix binaire clair "Tout accepter" / "Refuser", mémorisé dans le `localStorage` du visiteur.
- La carte Google Maps (qui dépose des cookies tiers) ne se charge qu'après acceptation — sinon un bouton "Afficher la carte" permet de la charger ponctuellement.
- Les pages `/mentions-legales` et `/politique-de-confidentialite` sont des **modèles à compléter** avec vos informations réelles (SIRET, forme juridique, etc.) avant mise en ligne — elles contiennent des espaces réservés clairement signalés.

## ☁️ Déploiement automatique sur Netlify

### Option A — via l'interface Netlify (recommandé)

1. Poussez ce projet sur un dépôt GitHub / GitLab / Bitbucket.
2. Sur [app.netlify.com](https://app.netlify.com), cliquez sur **Add new site → Import an existing project**.
3. Sélectionnez votre dépôt. Netlify détecte automatiquement `netlify.toml` :
   - Build command : `npm run build:fast`
   - Publish directory : `dist`
4. Cliquez sur **Deploy**. Chaque `git push` sur la branche principale redéploiera automatiquement le site (déploiement continu).
5. Dans **Site settings → Domain management**, ajoutez votre nom de domaine, puis mettez à jour la constante `SITE_URL` dans `astro.config.mjs` et l'URL dans `public/robots.txt` avec votre domaine définitif.

### Option B — via la CLI Netlify

```bash
npm install -g netlify-cli
netlify login
netlify init      # relie le dossier à un site Netlify
netlify deploy --prod
```

## 🏆 Performance & Lighthouse

Le site a été construit en suivant les bonnes pratiques qui déterminent un score Lighthouse élevé :

- Aucun framework JS côté client (Astro livre du HTML pur ; les rares scripts — menu mobile, horaires, carte, cookies — sont de petits scripts natifs sans dépendance).
- Aucune requête vers des CDN tiers autres que Google Fonts (préconnectée, `font-display: swap`).
- Images/illustrations en CSS/SVG inline (pas de poids d'image, pas de Cumulative Layout Shift).
- HTML sémantique, hiérarchie de titres correcte, attributs `alt`/`aria-*`, focus clavier visibles, contrastes AA.
- Meta description, Open Graph, sitemap, `robots.txt`, données structurées Schema.org valides.
- En-têtes de sécurité (`netlify.toml`) pour le score "Bonnes pratiques".

**Je n'ai pas pu exécuter Lighthouse moi-même** dans cet environnement (pas d'accès réseau pour installer les dépendances ni lancer un navigateur sur le build). Pour vérifier le score une fois déployé :

- Ouvrez le site déployé dans Chrome → onglet **Lighthouse** des outils de développement (`F12`), ou
- Activez l'audit automatique à chaque déploiement en décommentant ce bloc dans `netlify.toml` :
  ```toml
  [[plugins]]
    package = "@netlify/plugin-lighthouse"
  ```
  Les résultats apparaîtront dans l'onglet **Plugins** de chaque déploiement Netlify.

Si un score reste en dessous de 95, les points les plus fréquents à vérifier sont : le poids des photos que vous ajouterez (toujours passer par `astro:assets`), et l'ajout éventuel de scripts tiers (widgets, chat…) qui alourdissent la page.

## 📄 Licence

Code fourni pour l'usage exclusif du commerce "Le Mois Du Pneu". Personnalisez et déployez librement.
