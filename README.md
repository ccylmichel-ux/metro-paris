# Métro de Paris

Une app pour apprendre les 321 stations du métro de Paris, lignes 1 à 14 (3bis et 7bis comprises) : leur nom, leur emplacement et leur ordre.

**Ouvrir l'app : https://ccylmichel-ux.github.io/metro-paris/**

<p>
<img src="docs/explorer.jpg" width="24%" alt="La ligne 4 sur la carte">
<img src="docs/jouer.jpg" width="24%" alt="Le choix de la ligne et du jeu">
<img src="docs/question.jpg" width="24%" alt="Une question, avec la bonne réponse en vert">
<img src="docs/score.jpg" width="24%" alt="Le score et les stations à revoir">
</p>

## Comment ça marche

- **Explorer** : choisis une ligne pour voir son tracé, ses stations dans l'ordre et les correspondances. Tu peux cacher les noms, puis toucher une station pour la révéler.
- **Jouer** (« S'entraîner » sur ordinateur) : choisis une ligne ou tout le réseau, puis un jeu.
- **Progrès** : le pourcentage de stations acquises par ligne. Une station est acquise après deux bonnes réponses d'affilée, à la fois pour son emplacement et pour son nom.

| Jeu | But |
|---|---|
| Où est-elle ? | Placer la station sur la carte |
| Quel est son nom ? | La reconnaître parmi quatre noms |
| La station d'après ? | Suivre l'ordre de la ligne |
| Réciter la ligne | Écrire toutes les stations de mémoire (accents facultatifs, petites fautes acceptées) |

Sur téléphone, une partie dure 10 questions au maximum. À la fin, tu vois ton score et tu peux rejouer tes erreurs. Les stations ratées reviennent plus souvent.

Sur ordinateur, la carte et le panneau sont côte à côte, et les questions s'enchaînent sans limite :

![L'app sur ordinateur](docs/ordinateur.jpg)

## Installer l'app sur son téléphone

Il n'y a rien à télécharger depuis l'App Store ou le Play Store.

### iPhone (iOS)

1. Ouvre https://ccylmichel-ux.github.io/metro-paris/ dans **Safari**.
2. Touche **Partager** (le carré avec une flèche vers le haut). Selon la version d'iOS, il peut être derrière le bouton **•••**.
3. Touche **Sur l'écran d'accueil**, puis **Ajouter**.

### Android

1. Ouvre https://ccylmichel-ux.github.io/metro-paris/ dans **Chrome**.
2. Touche le menu **⋮** en haut à droite.
3. Touche **Ajouter à l'écran d'accueil** ou **Installer l'application** (le nom dépend de la version), puis confirme.

Ouvre l'app une première fois avec du réseau : elle fonctionne ensuite hors connexion.

La progression reste sur l'appareil. Elle n'est ni envoyée, ni synchronisée avec un autre téléphone ou un ordinateur.

## Comment l'installation fonctionne dans le code

Ce n'est pas un widget au sens d'iOS ou d'Android, c'est-à-dire un encart qui affiche des informations sur l'écran d'accueil. C'est une **application web progressive** ([PWA](https://developer.mozilla.org/fr/docs/Web/Progressive_web_apps)) : un site que le téléphone sait présenter comme une app. Il faut trois éléments.

**1. Une carte d'identité : [`manifest.webmanifest`](manifest.webmanifest)**

Elle donne le nom, les icônes et l'adresse de départ. `standalone` demande une ouverture sans la barre d'adresse du navigateur.

```json
{
  "name": "Métro de Paris",
  "short_name": "Métro",
  "start_url": "./",
  "display": "standalone",
  "icons": [{ "src": "icon-192.png", "sizes": "192x192", "type": "image/png" }]
}
```

**2. Des balises dans [`index.html`](index.html)**

La première relie la page au manifeste. Les autres servent surtout à l'iPhone : icône, plein écran et nom sous l'icône.

```html
<link rel="manifest" href="manifest.webmanifest">
<link rel="apple-touch-icon" href="icon-180.png">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-title" content="Métro">
```

**3. Le hors connexion : [`sw.js`](sw.js)**

C'est un *service worker*, un petit script que le navigateur garde à côté de la page. À la première visite, il enregistre les fichiers. Ensuite, il répond avec sa copie et télécharge la nouvelle version en arrière-plan. C'est pourquoi une mise à jour n'apparaît qu'à la deuxième ouverture.

`index.html` l'active avec cette ligne (les extraits de cette partie sont raccourcis) :

```js
navigator.serviceWorker.register('sw.js')
```


## Les fichiers

| Fichier | Rôle |
|---|---|
| `index.html` | Toute l'app : données, style, carte, jeux et progression |
| `sw.js` | Fonctionnement hors connexion |
| `manifest.webmanifest`, `icon-*.png` | Nom et icônes de l'app installée |
| `docs/` | Images de ce README |

L'app est écrite en HTML, CSS et JavaScript, sans bibliothèque ni serveur. La carte est dessinée dans un `<canvas>`, et la progression est enregistrée dans le `localStorage` du navigateur. Les données ont été préparées avec des scripts Python, qui ne sont pas dans ce dépôt.

Pour l'essayer sur un ordinateur, il suffit d'ouvrir `index.html` dans un navigateur.

## Sources

| Élément | Source | Licence |
|---|---|---|
| Noms et positions des stations | [Gares et stations du réseau ferré d'Île-de-France](https://data.iledefrance-mobilites.fr/explore/dataset/emplacement-des-gares-idf/), Île-de-France Mobilités | Licence Ouverte 2.0 |
| Tracés et couleurs des lignes | [Tracés du réseau de transport ferré](https://data.iledefrance-mobilites.fr/explore/dataset/traces-du-reseau-ferre-idf/), Île-de-France Mobilités | Licence Ouverte 2.0 |
| Arrondissements | [Arrondissements](https://opendata.paris.fr/explore/dataset/arrondissements/), Paris Data | ODbL |
| Seine, Marne et îles | [© les contributeurs d'OpenStreetMap](https://www.openstreetmap.org/copyright), via [Overpass API](https://overpass-api.de/) | ODbL |
| Police de caractères | [Cabin](https://fonts.google.com/specimen/Cabin), Google Fonts | OFL |

L'ordre des stations sur les fourches et les boucles a été vérifié avec Wikipédia : lignes [7](https://fr.wikipedia.org/wiki/Ligne_7_du_m%C3%A9tro_de_Paris), [7bis](https://fr.wikipedia.org/wiki/Ligne_7_bis_du_m%C3%A9tro_de_Paris) et [10](https://fr.wikipedia.org/wiki/Ligne_10_du_m%C3%A9tro_de_Paris).

Les données ont été simplifiées pour l'affichage. Projet personnel, sans lien avec la RATP ni Île-de-France Mobilités.
