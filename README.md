# Mijote

[![CI](https://github.com/Piloumzz/Mijote-Recette-planificateur/actions/workflows/ci.yml/badge.svg)](https://github.com/Piloumzz/Mijote-Recette-planificateur/actions/workflows/ci.yml)

Planificateur de repas qui apprend à cuisiner : planning de la semaine, liste de courses, catalogue de 346 recettes (318 plats, 10 entrées, 6 petits-déjeuners, 12 desserts), progression et mode cuisine.

## Lancer l'application

- **Sur ton ordinateur, sans rien installer** : ouvre `index.html` dans Chrome, Edge, Firefox ou Safari. Tout fonctionne, sauf l'installation sur téléphone et le mode hors ligne.
- **Avec un petit serveur local** (pour tester l'installation) : dans le dossier, lance `python3 -m http.server 8000`, puis ouvre http://localhost:8000.

## L'installer sur téléphone (PWA)

Une application web installable doit être servie en HTTPS. Le plus simple et gratuit :

1. Crée un dépôt GitHub et envoies-y le contenu de ce dossier.
2. Dans Settings > Pages, choisis la branche `main` et le dossier racine.
3. Ouvre l'adresse `https://<ton-pseudo>.github.io/<depot>/` sur ton téléphone.
   - Android (Chrome) : bouton « Installer » dans l'en-tête, ou menu > Installer l'application.
   - iPhone (Safari) : bouton Partager > « Sur l'écran d'accueil ».

Netlify ou Cloudflare Pages fonctionnent aussi (glisser-déposer du dossier).

## Où sont les données

| Fichier | Contenu |
| --- | --- |
| `data/recipes.js` | Les recettes, plus les temps de repos, préparations à l'avance et compatibilité restes (`RECIPE_META`, `NO_LEFTOVER`), variantes (`VARIANTS`) et plats adaptés au batch cooking (`BATCH`) |
| `data/catalog.js` | Prix par ingrédient (`PRICES`), formats vendus (`PACKS`), placard (`PANTRY_RE`), saisons (`SEASONS`) |
| `data/allergens.js` | Les 14 allergènes à déclaration obligatoire, les familles (porc, fromage...) et les ingrédients qu'ils écartent |
| `data/origins.js` | Pays et région d'origine des plats (style « Cuisine du monde », filtre « Cuisine » du catalogue) |
| `data/stores.js` | Enseignes (Aldi, Lidl, Carrefour, Auchan, Intermarché) : disponibilité estimée à la main (`STORE_STOCK`) et remplacements (`SUBSTITUTES`) |
| `data/store-prices.js` | Prix relevés par enseigne. Généré par `tools/store-prices.mjs`, sous licence ODbL |
| `js/engine.js` | Filtres, génération du planning, coûts, liste de courses, quantités des étapes, validation des sauvegardes importées |
| `js/*.js` | Interface, un fichier par écran : `base` (animations, icônes), `state` (sauvegarde, onglets), `wizard`, `plan`, `catalog`, `progress`, `recipe`, `shopping`, `cook`, `events` (événements, import, démarrage). Scripts classiques chargés dans cet ordre, pas de modules ES : ils ne fonctionneraient pas en ouvrant `index.html` depuis le disque |
| `css/app.css` | Styles (hors de `index.html` pour permettre une CSP stricte) |
| `theme.js` | Thème clair/sombre appliqué avant le premier rendu |
| `img/` | Images des recettes : `img/s/<id>.webp` (vignette 320 px) et `img/l/<id>.webp` (fiche 800 px). Générées par `tools/generate-images.mjs` |
| `tools/` | Outils hors ligne (génération des images, prix des enseignes, version du cache). Non utilisés par le site |
| `tests/` | Tests du moteur, des données et garde-fous de sécurité (`node:test`, aucune dépendance) |
| `sw.js` | Cache hors ligne. `VERSION` et `IMG_CACHE` sont des empreintes du contenu, calculées par `node tools/sw-version.mjs` : ne pas les modifier à la main |

Le coût de chaque recette est calculé à partir de `PRICES` : modifier un prix met à jour toutes les recettes.

Le budget, lui, s'applique au **ticket estimé** (`planTicket`) : les quantités de la semaine sont cumulées, puis arrondies aux paquets entiers de `PACKS`. Un paquet entamé par une recette sert aux suivantes. Le coût des quantités utilisées (`planCost`) reste affiché à côté.

## Choisir son magasin

En haut du planning, à l'étape budget ou dans la liste de courses : « Moyenne » (par défaut), Aldi, Lidl, Carrefour, Auchan ou Intermarché. Le choix change le coût des recettes, donc le budget du planning. Changer de magasin ne modifie pas un planning existant.

Chaque prix de la liste indique son origine, par ordre de priorité :

1. **votre prix** : saisi dans la liste (prix payé et quantité), enregistré sur l'appareil pour cette enseigne seulement ;
2. **relevé** : médiane des prix relevés depuis 2025 dans l'enseigne, avec leur nombre et la date du dernier. Hors bio s'il existe d'autres relevés, hors magasins de proximité (City, Express, My Auchan), plus chers ;
3. **estimé** : prix moyen de `PRICES`, faute de relevé.

La section « À vérifier ou à acheter ailleurs » regroupe les articles incertains, rarement vendus ou notés introuvables. Cette disponibilité est une estimation faite à la main, pas un inventaire : aucune de ces enseignes ne publie son stock.

Mettre à jour les relevés (accès réseau à `prices.openfoodfacts.org` requis, pour l'outil seulement : le site n'appelle aucun service) :

```
node tools/store-prices.mjs --dry-run   # affiche les prix, et « !! » devant ceux écartés car invraisemblables
node tools/store-prices.mjs             # réécrit data/store-prices.js
node tools/sw-version.mjs
```

La correspondance entre produits relevés et ingrédients est écrite à la main dans `RULES` (`tools/store-prices.mjs`) : relire les produits retenus avec `--dry-run --names` après toute modification. Pour ajouter une enseigne : l'ajouter à `STORES` et `STORE_STOCK` (`data/stores.js`) et à `STORES` dans l'outil, puis relancer celui-ci.

## Exclusions et allergènes

À l'étape des régimes, on peut exclure un ingrédient, une famille ou un allergène. La comparaison se fait par mots entiers, sans tenir compte des accents, des pluriels ni de œ/oe : « ail » n'écarte pas la volaille, « sésame » écarte aussi le tahini. L'écran affiche la liste exacte des ingrédients écartés, et signale un mot non reconnu au lieu de l'ignorer.

`data/allergens.js` liste un ingrédient dès qu'il contient souvent l'allergène (bouillon cube et céleri). **Ce n'est pas un dispositif médical** : la liste est faite à la main, les traces et la composition des marques ne sont pas connues. Il faut toujours lire les étiquettes.

## Ajouter une recette

Copier une recette existante du même type et changer l'`id` (unique). Champs à vérifier :

- `course` : `plat` (par défaut si absent), `entree`, `dessert` ou `petit-dejeuner`. Seuls les plats sont proposés au planning ; les autres restent dans le catalogue (filtre « Type »).
- `diet` : ne mettre un tag que si la version principale le respecte réellement (une variante qui change le régime le dit dans `VARIANTS`).
- Chaque ingrédient doit exister dans `PRICES` avec la même unité (`g`, `ml`, `pièce`, `càc`, `càs`, `gousse`, `tranche`, `feuille`, `pincée`), sinon il compte 0 € dans le coût.
- Quantités pour 1 personne, dans les ingrédients comme dans le texte des étapes.
- Dans le texte des étapes, écrire les quantités entre accolades : `Verser {250 ml} de bouillon`. Elles sont recalculées selon le nombre de portions (`1 L` pour 4). Unités : `g`, `kg`, `ml`, `cl`, `l`. Ne pas ajouter « par personne » derrière. Une taille ou un ratio qui ne dépend pas du nombre de convives (« boules de 75 g chacune ») reste sans accolades ; le test `tests/data.test.js` signale toute quantité oubliée.
- Ajouter sa description visuelle dans `tools/image-prompts.mjs` (en anglais, ce qu'on voit dans l'assiette), sinon `npm test` échoue.
- Un ingrédient nouveau doit être classé dans `data/allergens.js` (avec ses allergènes, ou dans `NO_ALLERGEN`), sinon `npm test` échoue.
- Lancer `npm test` : les tests vérifient les prix, les tags de régime (aucun ingrédient interdit) et les références.

## Images des recettes

Chaque recette peut avoir une image `img/s/<id>.webp` et `img/l/<id>.webp`. Sans image, l'émoji sert de repli : le site fonctionne avec 0 ou 346 images.

Génération (Node 20 ou plus). Deux fournisseurs : OpenAI (payant, une clé API) ou Cloudflare Workers AI avec FLUX.1 schnell (gratuit dans la limite quotidienne, variables `CLOUDFLARE_ACCOUNT_ID` et `CLOUDFLARE_API_TOKEN`, images carrées recadrées par le script ; si le quota du jour est atteint, le script s'arrête et se relance le lendemain) :

```
cd tools && npm install
OPENAI_API_KEY=sk-... node generate-images.mjs --ids p01,d03,e05   # essai sur 3 plats
OPENAI_API_KEY=sk-... node generate-images.mjs                      # les 346 recettes
node generate-images.mjs --dry-run                                  # affiche les prompts sans rien appeler
node contact-sheet.mjs                                              # planche légendée de toutes les images -> img-src/_planche.jpg
node contact-sheet.mjs --ids f04,d02 --src img-src                  # planche des originaux de quelques recettes
```

- Les prompts viennent de `tools/image-prompts.mjs` : une description visuelle en anglais par recette (contenant, éléments visibles, couleurs) et un angle (`top` vue du dessus, `side` trois quarts pour ce qui a de la hauteur). Le nom français seul est un mauvais prompt : le modèle le comprend mal et invente le plat.
- Sujet en premier, cadrage serré (le plat remplit l'image), pas de décor de cuisine. Pas de négation pour FLUX (« no tomato » fait souvent apparaître une tomate) ; elles ne sont ajoutées que pour OpenAI.
- Derrière un proxy HTTPS (environnement d'entreprise, sessions cloud), Node 22.21+ n'utilise `HTTPS_PROXY` que si `NODE_USE_ENV_PROXY=1` est défini : sans lui, chaque appel échoue en « fetch failed ».
- Cloudflare : `CF_STEPS` (défaut 8, le maximum de FLUX.1 schnell) règle la qualité.

- Les originaux vont dans `img-src/` (ignoré par git) : une recette déjà générée n'est pas refacturée, et on peut changer les tailles de sortie sans rappeler l'API.
- Vérifier le modèle (`IMAGE_MODEL`, défaut `gpt-image-2`), la qualité (`IMAGE_QUALITY`) et les tarifs sur developers.openai.com avant le lancement complet.
- Les images IA montrent un plat idéalisé, pas toujours fidèle à la recette : contrôler la mosaïque et regénérer au besoin avec `--ids x --force`.
- Les images ont leur propre cache hors ligne (`IMG_CACHE` dans `sw.js`), rempli à la demande et conservé lors des mises à jour du code. Son nom est une empreinte du dossier `img/` : après avoir regénéré des images, `node tools/sw-version.mjs` le change et force leur rechargement.
- Dans la fiche, « Ma photo » remplace l'illustration par une photo prise par toi. Elle est réduite à 1000 px, stockée dans IndexedDB sur l'appareil et jamais envoyée sur Internet. Elle n'est pas synchronisée entre appareils.

## Données enregistrées

Tout reste dans le navigateur (stockage local) : réglages, planning, cases cochées, placard, favoris, historique, notes, magasin et prix corrigés. Rien n'est envoyé sur Internet, les polices sont hébergées dans le dossier `fonts/`. Vider les données du site efface tout.

Onglet Progression, section « Mes données » : **Exporter mes données** télécharge un fichier JSON (réglages, planning, courses, favoris, historique, photos). **Importer une sauvegarde** le restaure, sur le même appareil ou un autre. Exporte régulièrement : Safari sur iPhone peut effacer le stockage d'une application peu utilisée.

## Sécurité

- **Content Security Policy** (balise `<meta>` dans `index.html`) : scripts, styles, polices et images du site uniquement, aucun script inline, pas d'`eval`, pas de requête vers un domaine tiers. Les attributs `style=""` restent autorisés : l'interface s'en sert pour les couleurs et les animations.
- **Import traité comme une entrée non fiable** : `sanitizeBackup()` (`js/engine.js`) applique une liste blanche de champs, vérifie types et bornes, contrôle les identifiants de recettes, n'accepte que des images base64 (WebP, JPEG, PNG) de 4 Mo au plus, et ignore tout le reste. Fichier limité à 40 Mo. Rien n'est évalué.
- **Échappement** de tout texte inséré dans le HTML (`esc()` dans `js/base.js`).
- **Tests de sécurité** (`tests/security.test.js`) : CSP présente et stricte, aucun script inline, aucune URL externe dans le code livré, aucune API dangereuse (`eval`, `new Function`, `document.write`).
- **CI** (`.github/workflows/ci.yml`) : tests, vérification de la version du cache et `npm audit` des outils à chaque push, jeton GitHub en lecture seule. Dependabot propose les mises à jour des actions et des dépendances.
- Limite connue : `frame-ancestors` (anti-clickjacking) ne peut pas être posé par une balise `<meta>`, il faut un en-tête HTTP. GitHub Pages ne permet pas d'en ajouter ; Netlify ou Cloudflare Pages le permettent (fichier `_headers`).

## Développement

Node 20.9 ou plus, aucune dépendance pour le site et les tests.

```
npm test                       # tests du moteur, des données et de sécurité
node tools/sw-version.mjs      # met à jour la version des caches dans sw.js
git config core.hooksPath .githooks   # une fois par clone : met sw.js à jour à chaque commit
```

Travailler avec git en local (clone, commit, push) plutôt que par l'upload de l'interface GitHub : l'upload crée des copies du type `app (1).js` au lieu de remplacer les fichiers.

## Limites connues

- Prix (estimations 2026, grande surface), calories et protéines sont des estimations, pas des mesures.
- Enseignes : 41 ingrédients relevés chez Aldi, 97 chez Lidl, 124 à 134 chez Carrefour, Auchan et Intermarché, sur 322. Certains ne reposent que sur un seul prix, et les prix varient selon le magasin. Ne pas s'en servir pour comparer les enseignes : les produits relevés ne sont pas les mêmes (marques nationales chez les unes, marques de distributeur chez les autres).
- Le ticket estimé ne déduit pas ce que vous avez déjà chez vous, et ne compte le placard (huile, épices) qu'à l'usage. Les articles sans format dans `PACKS` (vrac, boucherie) sont comptés au poids exact.
- Avec un seul appareil (seulement micro-ondes, air fryer ou cuiseur vapeur), le choix de recettes reste limité.

## Licence

[MIT](LICENSE), sauf `data/store-prices.js` : données issues d'[Open Prices](https://prices.openfoodfacts.org) (Open Food Facts), sous [Open Database License (ODbL) 1.0](https://opendatacommons.org/licenses/odbl/1-0/).
