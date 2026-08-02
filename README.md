# Sang & Sucre — portfolio

Site statique (HTML/CSS/JS, sans build) prêt pour **GitHub Pages**.
Thème **mix** (mignon + gore fondus), accueil sur **grande photo**, et surtout un
**lecteur PDF intégré** pour feuilleter ton book directement sur la page.

Tout est **auto-suffisant** : les librairies sont embarquées dans `lib/`, aucun
CDN requis (marche même hors-ligne).

## Contenu du dossier
- `index.html`, `styles.css`, `script.js` — le site
- `images/hero.jpg` — **photo d'accueil (placeholder à remplacer)**
- `portfolio.pdf` — **le PDF affiché dans le lecteur (remplace-le par le tien)**
- `lib/lucide.min.js` — icônes **Lucide** (licence ISC, libre)
- `lib/pdfjs/pdf.min.js` + `pdf.worker.min.js` — **PDF.js** de Mozilla (Apache-2.0, libre)

> Garde le dossier `lib/` (et `images/`) à côté de `index.html` en ligne.

## Mettre en ligne (GitHub Pages)
1. Pousse **tout le dossier** à la racine d'un dépôt.
2. **Settings → Pages** → « Deploy from a branch », branche `main`, dossier `/root`.
3. Sortie : `https://<pseudo>.github.io/<depot>/`.

## Le lecteur PDF (« Le book »)
- Remplace **`portfolio.pdf`** par ton PDF (même nom), ou change l'attribut
  `data-pdf="portfolio.pdf"` sur `<div id="reader">` dans `index.html`.
- Commandes : page précédente / suivante (aussi ← → au clavier), zoom +/−,
  télécharger, ouvrir dans un onglet.
- Si le PDF ne peut pas s'afficher, un lien de secours « Ouvrir le PDF » apparaît.
- ⚠️ Le lecteur charge le PDF en HTTP : teste **en ligne** (ou via un petit
  serveur local `python3 -m http.server`), pas en double-cliquant le fichier
  `index.html` (le mode `file://` bloque le chargement du PDF).

## La grande photo d'accueil
Remplace `images/hero.jpg` par ta photo (même nom, ou change le `src` de
`<img class="hero__img">`). Idéale : large et plutôt sombre en bas (le titre passe
par-dessus, avec un voile dégradé réglable via `.hero__scrim`).

## Icônes (Lucide)
Chaque icône est un `<i data-lucide="nom"></i>` (ex. `heart`, `droplet`, `skull`,
`ghost`, `sparkles`, `flame`…). Catalogue complet : https://lucide.dev/icons
Mets la classe `deco-pink` (rose) ou `deco-red` (rouge sang) pour la couleur.
Tu peux remplacer une icône de la galerie par ton visuel :
```html
<div class="card__slot"><img class="card__img" src="images/projet.png" alt="…"></div>
```

## Couleurs
Variables dans `:root` en haut de `styles.css` : `--pink`, `--red`, `--bg`, etc.

## Bonus : exporter le site en PDF
Un `@media print` propre est inclus : depuis le navigateur, « Imprimer → Enregistrer
au format PDF » produit une plaquette (couverture, bestiaire, à propos, contact ;
le lecteur est masqué). C'est comme ça que `portfolio.pdf` a été généré.

## Note
`images/hero.jpg`, `portfolio.pdf` et les icônes sont des **placeholders** — à
remplacer par tes œuvres. Aucun personnage sous licence n'est inclus.
