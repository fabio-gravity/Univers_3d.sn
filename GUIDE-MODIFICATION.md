# Univers 3D SN – Guide de modification du site

Tout le contenu modifiable (coordonnées, catégories, produits, réalisations, bandeau) est dans **`data.js`**. Les pages se mettent à jour toutes seules.

## Ajouter ou modifier un produit

Dans `data.js`, liste `PRODUITS`, copiez une ligne et changez le texte :

```js
{ cat: "goodies", nom: "Porte-clés logo", phrase: "Votre marque dans toutes les poches.", ideal: "salons, lancements, cadeaux clients", icone: "key-round", photo: "img/porte-cles-logo.webp" },
```

- `cat` : `goodies`, `signaletique`, `trophees`, `senegal`, `prototypes` ou `decoration`
- `photo` : chemin de la photo dans le dossier `img/` (laisser `""` pour afficher l'illustration)
- `icone` : nom d'une icône présente dans `icons.js` (ex. `trophy`, `gift`, `lamp`)

Le bouton « Demander un devis » ouvre WhatsApp avec le nom du produit déjà écrit.

## Ajouter des photos

1. Format conseillé : **WebP**, 800 px de large maximum, fond propre et bonne lumière.
2. Déposez le fichier dans `img/`.
3. Indiquez son chemin dans `photo` (produit ou catégorie).

Les photos actuelles de 5 produits sont des visuels provisoires : à remplacer par de vraies photos de vos impressions.

## Ajouter une réalisation

Dans `REALISATIONS` :

```js
const REALISATIONS = [
  { photo: "img/real-trophees-tournoi.webp", titre: "Trophées de tournoi", client: "Événement d'entreprise" },
  { video: "img/impression.mp4", photo: "img/impression.webp", titre: "Impression en cours", client: "Atelier" }
];
```

Tant que la liste est vide, la page affiche un message d'attente avec un lien Instagram.

## Bandeau saisonnier

Dans `SITE.bandeau` : modifiez `texte` (et `devis`, le texte envoyé sur WhatsApp). Pour le masquer : `texte: ""`.

## Formulaire de devis (FormSubmit)

- Les demandes arrivent sur l'adresse indiquée dans `SITE.formulaire`.
- **Première utilisation** : envoyez une demande test depuis le site en ligne, puis cliquez sur le lien d'activation reçu par FormSubmit dans la boîte univers3dsn@gmail.com.
- FormSubmit fournit ensuite un identifiant aléatoire : vous pouvez le mettre dans `SITE.formulaire` à la place de l'e-mail pour le masquer.
- Si l'envoi échoue, le visiteur est automatiquement redirigé vers WhatsApp avec sa demande.

## Statistiques

- Google Analytics : collez l'identifiant (ex. `G-XXXXXXX`) dans `SITE.googleAnalytics`.
- Pixel Meta : collez l'identifiant dans `SITE.metaPixel`.
- Un bandeau de consentement apparaît alors automatiquement. Événements suivis : `whatsapp_click`, `call_click`, `email_click`, `form_submit`, `pdf_download`, `instagram_click`.

## Catalogue PDF

Remplacez `catalogue-univers3dsn.pdf` par la version finale en gardant le même nom (ou changez `SITE.cataloguePdf`).

## Nom de domaine

Si vous passez à un domaine du type `univers3dsn.com`, remplacez `https://fabio-gravity.github.io/Univers_3d.sn/` par la nouvelle adresse dans les 6 fichiers `.html` (balises `canonical`, `og:`), `sitemap.xml` et `robots.txt`.
