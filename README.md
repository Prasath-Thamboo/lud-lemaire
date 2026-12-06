# Ludovic Lemaire — site vitrine

Site statique (HTML / CSS / JavaScript natif, sans framework ni jQuery).
Il suffit de déposer les fichiers sur l'hébergement (OVH) : aucune compilation n'est nécessaire.

## Structure

```
index.html              Page d'accueil (accueil, services, à propos, réalisations, conseils, contact)
mention.html            Mentions légales
assets/
  css/
    tokens.css          Couleurs, typographies, espacements… (identité visuelle — modifier ici)
    base.css            Reset, éléments HTML, utilitaires (.container, .section…)
    components.css      Boutons, en-tête, pied de page, onglets, formulaires, modales…
    sections.css        Styles propres à chaque section de page
  js/                   Un fichier par fonctionnalité, chargé avec `defer`
    header.js           En-tête au défilement, menu mobile, lien actif, retour en haut
    reveal.js           Apparition des éléments [data-reveal] au défilement
    typing.js           Effet machine à écrire ([data-typing])
    tabs.js             Onglets accessibles des services
    dialogs.js          Lecture des articles + visionneuse photo
    contact-form.js     Envoi du formulaire (Formspree) sans rechargement
    cookie-notice.js    Bandeau cookies non bloquant
  img/                  Images WebP optimisées (générées — ne pas éditer à la main)
  fonts/                Polices auto-hébergées (Inter, Fraunces)
img/                    Photos originales (sources)
scripts/                Outils de génération (images, polices)
```

## Tâches courantes

**Ajouter une photo** : la déposer dans `img/`, puis lancer

```bash
npm install      # une seule fois
npm run images   # génère assets/img/<nom>-640.webp et <nom>-1280.webp
```

Les noms sont normalisés : `chantier (16).jpg` → `chantier-16-640.webp`.

**Ajouter une photo à la galerie** : dans `index.html`, dupliquer un `<button class="gallery__item">` de la section Réalisations.

**Ajouter un article de conseil** : dupliquer un `<article class="article-card">` dans la section Conseils. Le texte complet s'affiche automatiquement dans la fenêtre de lecture.

**Changer les couleurs ou les polices** : modifier uniquement `assets/css/tokens.css`.

**Prévisualiser en local** : ouvrir `index.html` dans le navigateur, ou `npm start`.
