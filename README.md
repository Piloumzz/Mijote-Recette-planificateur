# Mijote

Planificateur de repas qui apprend à cuisiner : planning de la semaine, liste de courses, catalogue de 166 recettes (145 plats, 7 entrées, 5 petits-déjeuners, 9 desserts), progression et mode cuisine.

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
| `engine.js` | Filtres, génération du planning, coûts, liste de courses |
| `app.js` | Interface |
| `img/` | Images des recettes : `img/s/<id>.webp` (vignette 320 px) et `img/l/<id>.webp` (fiche 800 px). Générées par `tools/generate-images.mjs` |
| `tools/` | Outils hors ligne (génération des images). Non utilisés par le site |
| `sw.js` | Cache hors ligne : **change `VERSION` à chaque modification** pour que les téléphones récupèrent la mise à jour |

Le coût de chaque recette est calculé à partir de `PRICES` : modifier un prix met à jour toutes les recettes.

## Ajouter une recette

Copier une recette existante du même type et changer l'`id` (unique). Champs à vérifier :

- `course` : `plat` (par défaut si absent), `entree`, `dessert` ou `petit-dejeuner`. Seuls les plats sont proposés au planning ; les autres restent dans le catalogue (filtre « Type »).
- `diet` : ne mettre un tag que si la version principale le respecte réellement (une variante qui change le régime le dit dans `VARIANTS`).
- Chaque ingrédient doit exister dans `PRICES` avec la même unité (`g`, `ml`, `pièce`, `càc`, `càs`, `gousse`, `tranche`, `feuille`, `pincée`), sinon il compte 0 € dans le coût.
- Quantités pour 1 personne, dans les ingrédients comme dans le texte des étapes.

## Images des recettes

Chaque recette peut avoir une image `img/s/<id>.webp` et `img/l/<id>.webp`. Sans image, l'émoji sert de repli : le site fonctionne avec 0 ou 166 images.

Génération (Node 20 ou plus). Deux fournisseurs : OpenAI (payant, une clé API) ou Cloudflare Workers AI avec FLUX.1 schnell (gratuit dans la limite quotidienne, variables `CLOUDFLARE_ACCOUNT_ID` et `CLOUDFLARE_API_TOKEN`, images carrées recadrées par le script ; si le quota du jour est atteint, le script s'arrête et se relance le lendemain) :

```
cd tools && npm install
OPENAI_API_KEY=sk-... node generate-images.mjs --ids p01,d03,e05   # essai sur 3 plats
OPENAI_API_KEY=sk-... node generate-images.mjs                      # les 166 recettes
node generate-images.mjs --dry-run                                  # affiche les prompts sans rien appeler
```

- Les originaux vont dans `img-src/` (ignoré par git) : une recette déjà générée n'est pas refacturée, et on peut changer les tailles de sortie sans rappeler l'API.
- Vérifier le modèle (`IMAGE_MODEL`, défaut `gpt-image-2`), la qualité (`IMAGE_QUALITY`) et les tarifs sur developers.openai.com avant le lancement complet.
- Les images IA montrent un plat idéalisé, pas toujours fidèle à la recette : contrôler la mosaïque et regénérer au besoin avec `--ids x --force`.
- Les images ont leur propre cache hors ligne (`mijote-img-v1` dans `sw.js`), rempli à la demande et conservé lors des mises à jour du code. Après avoir regénéré des images, passe ce nom à `mijote-img-v2` pour forcer leur rechargement.
- Dans la fiche, « Ma photo » remplace l'illustration par une photo prise par toi. Elle est réduite à 1000 px, stockée dans IndexedDB sur l'appareil et jamais envoyée sur Internet. Elle n'est pas synchronisée entre appareils.

## Données enregistrées

Tout reste dans le navigateur (stockage local) : réglages, planning, cases cochées, placard, favoris, historique et notes. Rien n'est envoyé sur Internet, les polices sont hébergées dans le dossier `fonts/`. Vider les données du site efface tout.

## Limites connues

- Prix (estimations 2026, grande surface), calories et protéines sont des estimations, pas des mesures.
- Les grammes et millilitres écrits dans le texte des étapes ne sont pas recalculés selon le nombre de portions : la fiche le rappelle quand on cuisine pour plusieurs.
- Avec un seul appareil (seulement micro-ondes, air fryer ou cuiseur vapeur), le choix de recettes reste limité.
