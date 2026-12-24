#!/usr/bin/env node
/* Génère data/store-prices.js : prix relevés par enseigne (France), tirés de la base
   collaborative Open Prices (Open Food Facts, licence ODbL).
   Usage :
     node tools/store-prices.mjs                 interroge l'API et réécrit data/store-prices.js
     node tools/store-prices.mjs --dry-run       affiche le résultat sans rien écrire
     node tools/store-prices.mjs --dry-run --names   liste aussi les produits retenus, pour relecture
     option --cache <dossier> : garde les relevés bruts sur disque pour les essais suivants (sans elle,
     l'extraction complète prend environ 1 min 30)
   Derrière un proxy HTTPS : NODE_USE_ENV_PROXY=1 (Node 22.21+). Node 20 ou plus, aucune dépendance.

   Méthode, pour chaque ingrédient :
   - la correspondance est écrite à la main dans RULES (catégorie, nom exact ou motif), jamais
     devinée : « Lait » ne doit pas attraper « Pistaches au lait » ;
   - les produits bio ne comptent que s'il n'y a aucun autre relevé ;
   - magasins de proximité (City, Express, My Auchan) écartés : plus chers, ils faussent la médiane ;
   - relevés en euros depuis SINCE ; prix remisé remplacé par le prix plein s'il est connu, sinon ignoré ;
   - prix retenu : médiane des relevés, ramenée à l'unité de data/catalog.js. */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import vm from "node:vm";

const ROOT = new URL("..", import.meta.url);
const OUT = fileURLToPath(new URL("data/store-prices.js", ROOT));
const API = "https://prices.openfoodfacts.org/api/v1/prices";
const SINCE = "2025-01-01";
/* like : filtre de l'API ; keep / drop : contrôle du nom exact du magasin. */
const STORES = {
  aldi: { like: "aldi", keep: /^aldi/i },
  lidl: { like: "lidl", keep: /lidl/i },
  carrefour: { like: "carrefour", keep: /^(hyper )?carrefour/i, drop: /city|express|contact|montagne|\bbio\b|pi[ée]ton/i },
  auchan: { like: "auchan", keep: /auchan/i, drop: /\bmy\b|city|pi[ée]ton|parking|covoiturage|station/i },
  intermarche: { like: "intermarch", keep: /intermarch/i, drop: /express|relay|station/i }
};
/* Un écart plus grand avec le prix moyen signale presque toujours une erreur d'unité ou de produit. */
const RATIO = [0.28, 2.5];

/* clé de PRICES -> { cat : catégories Open Prices, names : noms de produits exacts (sans accents
   ni casse), w : poids moyen d'une pièce en grammes, u : poids moyen en grammes d'un article vendu
   à l'unité alors que Mijote compte en grammes, pcs : nombre de pièces dans l'article,
   off : catégories Open Food Facts (une au moins), re / not : motif exigé / refusé dans le nom,
   raw : ne pas appliquer PREPARED, minQ / maxQ : contenance admise, net : boîte de conserve, ne garder
   que les contenances égouttées car les recettes comptent en égoutté } */
const PREPARED = /cuisin|saveur|recette|soupe|veloute|salade|pizza|chips|gateau|\bpanee?s?\b|farci|marine|melange|\bkit\b|sandwich|gratin|bebe|sauce|gluten|dessert|yaourt|vegetal|assaisonn|barre|tartin/;
const PASTA_NOT = /complet|senza|riso|integral|frais|fraiche|bolo|carbo|semi|legum|lentil|pois|jambon|encre|protein|minute|bio/;
const RULES = {
  "Ail|gousse": { cat: ["garlic"], w: 5 },
  "Aubergine|g": { cat: ["aubergines"] },
  "Avocat|pièce": { cat: ["avocados"] },
  "Banane|pièce": { cat: ["bananas", "cavendish-bananas"], w: 150, kgOnly: true },
  "Betterave crue|g": { cat: ["beetroot"] },
  "Brocoli|g": { cat: ["broccoli"] },
  "Carotte|g": { cat: ["carrots"] },
  "Cerises|g": { cat: ["cherries"] },
  "Champignons de Paris|g": { cat: ["champignon-mushrooms", "mushrooms"], notOff: ["canned-foods", "canned-vegetables", "canned-champignon-mushrooms", "frozen-foods"], names: ["champignon de paris", "champignons de paris"] },
  "Chou blanc|g": { cat: ["white-cabbage"] },
  "Citron vert|pièce": { cat: ["limes"], names: ["citron vert"], notOff: ["beverages", "fruit-juices"], w: 80 },
  "Citron|pièce": { cat: ["lemons"], w: 120 },
  "Concombre|g": { cat: ["cucumbers"], u: 400 },
  "Courge butternut|g": { cat: ["butternut-squashes"] },
  "Potimarron|g": { cat: ["red-kuri-squash"] },
  "Châtaignes cuites|g": { names: ["chataignes entieres pelees au feu"], re: /^chataignes|^marrons (entiers|cuits)/, not: /creme|puree|glace/ },
  "Courgette|g": { cat: ["zucchini"] },
  "Endive|g": { cat: ["endives", "belgian-endives"], names: ["endives"] },
  "Fenouil|g": { cat: ["fennel-bulbs"] },
  "Gingembre frais|g": { cat: ["ginger"] },
  "Grenade|pièce": { cat: ["pomegranates"] },
  "Mangue|pièce": { cat: ["mangoes"] },
  "Navet|g": { cat: ["turnip"] },
  "Oignon rouge|pièce": { cat: ["red-onions"], w: 110 },
  "Oignon|pièce": { cat: ["onions", "yellow-onions"], w: 110, kgOnly: true },
  "Orange|pièce": { cat: ["oranges"], w: 200, kgOnly: true },
  "Zeste d'orange|pièce": { cat: ["oranges"], w: 200, kgOnly: true },
  "Panais|g": { cat: ["parsnip"] },
  "Patate douce|g": { cat: ["sweet-potatoes"], names: ["patate douce"] },
  "Poire|pièce": { cat: ["pears", "conference-pears"], w: 170 },
  "Poireau|g": { cat: ["leeks"], names: ["poireau botte 1kg"] },
  "Poivron rouge|pièce": { cat: ["sweet-peppers", "red-bell-peppers", "mixed-bell-peppers"], kgOnly: true, names: ["poivrons panache origine espagne"], w: 180 },
  "Pomme de terre grenaille|g": { cat: ["grenaille-potatoes"], names: ["pomme de terre grenaille"] },
  "Pomme de terre|g": { cat: ["potatoes"], names: ["pommes de terre"] },
  "Pomme|pièce": { cat: ["apples", "golden-delicious-apples", "gala-apples"], w: 170, kgOnly: true },
  "Pousses de soja|g": { names: ["mung bean sprouts"] },
  "Radis|g": { names: ["radis rose"] },
  "Roquette|g": { re: /^roquette/, cat: ["rocket"] },
  "Tomates cerises|g": { re: /^tomates? cerises?/, cat: ["cherry-tomatoes"], names: ["tomates cerises", "tomates cerises allongees"] },
  "Tomate|g": { cat: ["tomatoes", "fresh-tomatoes"], names: ["tomate ronde"] },
  "Échalote|pièce": { cat: ["shallots"], w: 30 },
  "Épinards frais|g": { cat: ["spinachs"], off: ["fresh-spinachs"], re: /epinard/ },
  "Céleri branche|g": { cat: ["celery-stalk"] },

  "Abricots secs|g": { off: ["dried-apricots"], re: /abricot/, names: ["dried soft apricots"] },
  "Amandes|g": { off: ["almonds"], re: /^amandes( (entieres|decortiquees|naturelles|brutes))*$/, names: ["amandes decortiquees", "amandes decortisueees usa"] },
  "Beurre de cacahuète|g": { off: ["peanut-butters"], re: /cacahuete|peanut/, not: /choco|cacao|poudre|caramel/, names: ["beurre de cacahuetes", "beurre de cacahuetes crunchy", "beurre de cacahuetes smooth", "peanut butter", "smooth peanut butter"] },
  "Beurre|g": { off: ["butters"], re: /\bdoux\b/, not: /demi|sel\b|leger|cuisson/, minQ: 200, names: ["beurre bio doux 250g", "beurre d'isigny doux", "beurre gastronomique doux", "le beurre tendre"] },
  "Blanc de poulet|g": { re: /^(\d+ )?(filets?|blancs?) de poulet/, not: /roti|fume|emince|tranche|cuit|curry|\bet\b/, minQ: 250, names: ["filet de poulet blanc", "filet de poulet jaune sans peau"] },
  "Cacahuètes|g": { off: ["peanuts"], re: /cacahuete/, not: /enrob|choco|beurre|coque|wasabi/, names: ["cacahuetes", "cacahuetes grillees et salees", "cacahuetes - grillees salees", "cacahuetes grillees a sec", "cacahuetes grillees a sec dorees au four", "peanuts roasted & salted", "xxl erdnusse"] },
  "Cheddar|g": { off: ["cheddar-cheese"], re: /cheddar/, not: /burger|fondu|cheesy|tex|chil/, names: ["cheddar rape"] },
  "Comté|g": { off: ["comte"], re: /comte/, minQ: 150, names: ["comte"] },
  "Coquillettes|g": { re: /coquillette/, not: PASTA_NOT, minQ: 400, names: ["coquillettes 600g x3", "pate coquillettes"] },
  "Crème fraîche épaisse|g": { re: /creme (fraiche )?(entiere )?epaisse|^creme fraiche/, not: /leger|liquide|fluide|1[0-9] ?%/, names: ["creme fraiche entiere 30%mg"] },
  "Crème liquide 30 %|ml": { re: /creme.*(liquide|fluide|fleurette)/, not: /leger|1[0-9] ?%|soja|coco|epaisse|vanill|chantilly|avoine|riz/, names: ["creme fleurette entiere octueuse 30%"] },
  "Emmental râpé|g": { off: ["grated-emmentaler"], re: /rape/, minQ: 100, names: ["emmental rape", "emmental francais rape"] },
  "Farine de blé|g": { off: ["wheat-flours"], re: /farine.*(ble|t ?45|t ?55|type 45|type 55|fluide)/, not: /noir|sarrasin|complet|t ?110|t ?150|t ?65|65|110|150|semi|levure/, minQ: 900, names: ["farine de ble t55", "farine de ble type 45"] },
  "Flocons d'avoine|g": { off: ["rolled-oats"], re: /avoine/, not: /soja|muesli|crunch|miel/, names: ["flocons d'avoine", "flocons d'avoine complets"] },
  "Fromage blanc|g": { re: /^fromage blanc/, not: /fruit|vanill|concomb|coulis|miel|ail/, minQ: 400, names: ["fromage blanc 0%", "fromage blanc nature 0% mg"] },
  "Fromage de chèvre|g": { off: ["goat-cheese-logs"], re: /./, minQ: 100, names: ["fromage de chevre frais", "sainte-maure"] },
  "Gnocchis|g": { off: ["gnocchi"], re: /gnocchi/, not: /pesto|mozza|fromage|tomat|epinard|chevre/, names: ["gnocchi a poeler"] },
  "Graines de courge|g": { re: /^graines? de courges?/, names: ["graines de courge"] },
  "Haricots rouges (boîte)|g": { off: ["canned-red-kidney-beans", "canned-kidney-common-beans"], re: /rouge/, not: /chili/, net: true, names: ["red kidney beans"] },
  "Lait de coco|ml": { re: /^(lait|creme) de coco|coco.*(lait|milk)/, not: /boisson|sucre|riz|curry/, names: ["lait de coco", "lait de coco cremeux"] },
  "Lait|ml": { off: ["semi-skimmed-milks", "whole-milks"], re: /lait/, not: /concentr|poudre|croissance|choco|fraise|lactose|digest|chevre|brebis|vitamin|calcium|frais/, minQ: 900, maxQ: 9000, names: ["lait", "lait entier", "lait demi-ecreme"] },
  "Lardons|g": { off: ["lardons", "smoked-lardons"], re: /lardons/, not: /volaille|poele|saumon|dinde/, names: ["lardons nature", "allumettes nature"] },
  "Lentilles corail|g": { off: ["red-lentils"], re: /corail/, not: /spaghetti|fusilli|penne|cuit/, names: ["lentilles corail", "bio lentilles corail"] },
  "Lentilles vertes|g": { off: ["green-lentils"], re: /lentilles? verte/, not: /prepar|cuit|puy|bocal|1\/[24]|\bsel\b/, minQ: 400, names: ["lentilles vertes", "lentilles vertes hauts-de-france"] },
  "Mascarpone|g": { off: ["mascarpone"], re: /mascarpone/, not: /creme/, names: ["mascarpone"] },
  "Maïs (boîte)|g": { off: ["canned-corn"], re: /mais/, not: /poivron/, net: true, names: ["mais doux bio freshona"] },
  "Mozzarella|g": { off: ["mozzarella"], re: /mozzarella/, not: /buf+a|rape|fromages|burrata|bill|buffle|tomat|fume/, names: ["mozzarella", "mozzarella 4x125g"] },
  "Noix|g": { re: /cerneaux? de noix/, not: /pecan|cajou/, names: ["cerneaux de noix", "walnusse"] },
  "Nouilles de riz|g": { re: /^(nouilles|vermicelles?) de riz/, names: ["rice noodles"] },
  "Olives noires|g": { off: ["black-olives"], re: /olives? noire/, not: /farci|ail|pate/, names: ["olives noires entieres a la grecque"] },
  "Olives vertes|g": { off: ["green-olives"], re: /olives? verte/, not: /farci|\bail|basilic|anchois|cocktail|piment|herbe|pate/, names: ["grune oliven ohne stein"] },
  "Parmesan|g": { off: ["parmigiano-reggiano"], re: /parm/, not: /copeau|rape|rallado/, names: ["parmesan", "parmigiano reggiano"] },
  "Pavé de saumon|g": { re: /^(\d+ )?(paves?|filets?) .*saumon/, not: /fume|pane|puree|rose|sauvage|citron|aneth|riz/, names: ["8 paves de saumon asg", "paves de saumon asc"] },
  "Petits pois (boîte)|g": { off: ["canned-peas"], re: /petits pois/, not: /carotte|jardin|oignon/, net: true, names: ["erbsen fein"] },
  "Pois chiches (boîte)|g": { off: ["canned-chickpeas"], re: /pois chiche/, not: /curry|houmous|graine|romarin/, net: true, names: ["pois chiches"] },
  "Pruneaux|g": { re: /^pruneaux/, not: /creme|lard/, names: ["pruneaux d'agen"] },
  "Pâte brisée|pièce": { names: ["pate brisee"], re: /pate.*brisee|^brisee/, raw: true, minQ: 200, maxQ: 320, pcs: 1 },
  "Pâte feuilletée|pièce": { names: ["pate feuilletee pur beurre"], re: /pate.*feuilletee/, raw: true, not: /epaisse|galette/, minQ: 200, maxQ: 320, pcs: 1 },
  "Ravioles du Dauphiné|g": { off: ["ravioles-du-dauphine"], re: /raviole/, not: /poeler/, names: ["raviole du dauphine"] },
  "Riz arborio|g": { off: ["arborio-rices"], re: /arborio|risotto/, not: /champignon|cepe|tomate/, names: ["risotto arborio"] },
  "Riz basmati|g": { off: ["basmati-rices"], re: /basmati/, not: /complet|minute|\bmin\b|cuit|curry|lentille|micro/, names: ["riz basmati", "riz basmati du penjab"], minQ: 400 },
  "Riz complet|g": { off: ["brown-rices"], re: /complet/, not: /semi|rouge|quinoa|minute|cuit/, minQ: 400, names: ["riz complet"] },
  "Riz jasmin|g": { re: /riz.*(jasmin|thai|parfume)/, not: /minute|cuit|curry/, minQ: 400, names: ["jasmin reis"] },
  "Sardines (boîte)|g": { off: ["canned-sardines"], re: /sardines?.*huile/, not: /citron|piment|tomat|filet|rouge|millesim/, names: ["sardines | in extra virgin olive oil"] },
  "Spaghetti|g": { off: ["spaghetti"], re: /spaghetti/, not: PASTA_NOT, minQ: 400, names: ["spaghetti", "nudeln spaghetti"] },
  "Tagliatelles|g": { off: ["tagliatelle"], re: /tagliatelle/, not: PASTA_NOT, minQ: 200, names: ["tagliatelle"] },
  "Tahini|g": { off: ["tahini"], re: /tahin|sesame/, not: /houmous/, raw: true, names: ["tahini", "pate de sesame"] },
  "Tofu ferme|g": { off: ["plain-tofu"], re: /tofu/, raw: true, not: /fume|soyeux/, names: ["tofu natural"] },
  "Yaourt grec|g": { off: ["greek-style-yogurts-plain"], re: /grec/, raw: true, names: ["yaourt a la grecque"] },
  /* motifs seulement */
  "Gorgonzola|g": { re: /^gorgonzola/, not: /gnocchi|noix/ },
  "Pois cassés|g": { re: /^pois casses/, minQ: 400 },
  "Chorizo|g": { re: /^chorizo/, not: /volaille|dinde|poulet/ },
  "Cidre brut|ml": { re: /cidre.*brut/, not: /vinaigre/, minQ: 700 },
  "Graisse de canard|g": { re: /^graisse de canard/ },
  "Boulgour|g": { off: ["bulgur"], re: /boulgour/, not: /quinoa|comte|legume/ },
  "Chapelure|g": { re: /^chapelure/ },
  "Chocolat noir pâtissier|g": { off: ["dark-chocolate-bars-for-cooking"], re: /noir|dessert|patiss|corse/, raw: true, not: /lait|blanc|pepite/, minQ: 150 },
  "Crevettes décortiquées|g": { re: /crevettes?.*decortiq/, not: /ail\b|persil/ },
  "Crozets|g": { re: /^crozets/, not: /diot|reblochon/ },
  "Dos de cabillaud|g": { re: /(dos|filets?|paves?) de cabillaud/, not: /fume|citron|riz/ },
  "Escalope de dinde|g": { re: /escalopes? de dinde/, not: /cuit/ },
  "Farine T00|g": { re: /farine.*(\b00\b|t00)/, raw: true },
  "Farine de pois chiches|g": { re: /farine de pois chiche/ },
  "Farine de sarrasin|g": { off: ["buckwheat-flours"], re: /./, raw: true },
  "Feta|g": { off: ["feta"], re: /feta/, not: /des\b|cube|huile/ },
  "Feuilles de brick|pièce": { re: /feuilles? de brick/, w: 17 },
  "Feuilles de lasagne|g": { off: ["lasagna-sheets"], re: /lasagn/, not: /frai/ },
  "Filet de colin|g": { re: /filets? de (colin|lieu|merlu)/, not: /fume|citron|riz|meuniere/ },
  "Fruits rouges surgelés|g": { off: ["frozen-berries", "frozen-fruits", "frozen-mixed-fruits"], re: /fruits rouges|rojos/, raw: true },
  "Fécule de maïs|g": { off: ["corn-starch"], re: /./, raw: true },
  "Galettes de riz|pièce": { off: ["rice-paper"], re: /galettes? de riz/, w: 9 },
  "Graines de sésame|g": { re: /^(graines? de )?sesame( (blond|dore|blanc|complet))*$/ },
  "Haricots blancs (boîte)|g": { off: ["canned-white-common-beans"], re: /haricots blancs/, not: /tomate|\bail/, net: true },
  "Haricots noirs (boîte)|g": { re: /^haricots noirs/, net: true },
  "Haricots verts|g": { cat: ["green-beans"], off: ["frozen-green-beans"], re: /haricots verts/ },
  "Jambon blanc|tranche": { off: ["white-hams"], re: /jambon|superieur/, not: /allumette|\bdes\b|dinde|poulet|rape|chiffon/, w: 45 },
  "Jambon de dinde|tranche": { re: /(jambon|blanc) de dinde/, not: /\bdes\b|allumette|fume/, w: 40 },
  "Jaune d'œuf|pièce": { off: ["chicken-eggs"], re: /oeuf|plein air/, not: /caille|dur/, raw: true, w: 58 },
  "Lentilles cuites (boîte)|g": { off: ["canned-lentils"], re: /lentille/, not: /auverg|saucisse|saumon|petit sale|carotte/, net: true },
  "Linguine|g": { off: ["linguine"], re: /linguine/, not: PASTA_NOT, minQ: 400 },
  "Macaroni|g": { re: /^macaroni/, not: PASTA_NOT, minQ: 400 },
  "Magret de canard|g": { re: /magret de canard/, not: /fume|seche|tranche/, minQ: 200 },
  "Nouilles chinoises|g": { re: /^nouilles (chinoises|aux oeufs)/, not: /poulet|legume|boeuf|instant/ },
  "Orecchiette|g": { re: /orecchiette/, not: PASTA_NOT },
  "Pain de mie|tranche": { off: ["sliced-breads"], re: /pain de mie/, not: /complet|cereale|seigle|brioche|graine|sans croute/, w: 27 },
  "Pain à burger|pièce": { off: ["hamburger-buns"], re: /burger/, raw: true, not: /mini|geant|complet|xxl|maxi/, w: 62 },
  "Pancetta|g": { re: /^pancetta/ },
  "Paneer|g": { re: /^paneer/ },
  "Pecorino|g": { off: ["pecorino"], re: /pecorino/ },
  "Penne|g": { off: ["penne"], re: /penne/, not: PASTA_NOT, minQ: 400 },
  "Petits pois surgelés|g": { off: ["frozen-green-peas"], re: /pois/, not: /carotte/ },
  "Pignons de pin|g": { re: /pignons? de pin/ },
  "Pistaches|g": { re: /pistaches? (decortiq|emond|crue)/ },
  "Polenta|g": { off: ["corn-semolinas-for-polenta"], re: /polenta/ },
  "Poudre d'amande|g": { re: /amandes? (en )?poudre|poudre d.amande/ },
  "Pâte à pizza|g": { off: ["pizza-dough"], re: /pate a pizza/, raw: true },
  "Quinoa|g": { off: ["quinoa"], re: /^quinoa/, not: /boulgour|gourmand|lentille|legume|croquant|facile|amande|minute/ },
  "Reblochon|g": { off: ["reblochon"], re: /reblochon/ },
  "Ricotta|g": { off: ["ricotta"], re: /ricotta/, not: /epinard|ravio|torte/ },
  "Riz rond|g": { re: /riz (rond|dessert)/, raw: true, not: /lait/ },
  "Saucisse de Toulouse|pièce": { re: /^(\d+ )?saucisses? de toulouse/, not: /lentille|cassoulet|puree/, w: 125 },
  "Saucisse de volaille|pièce": { off: ["poultry-sausages", "chicken-sausages"], re: /./, w: 35 },
  "Salade verte|g": { re: /^(laitue|salade|coeurs? de laitue|jeunes pousses|batavia|feuille de chene)( iceberg| laitue| verte|$)/, raw: true },
  "Semoule|g": { off: ["durum-wheat-semolinas-for-couscous"], re: /^(couscous|semoule)|couscous (fin|moyen)/, not: /complet|epice|sachet|legume|mouton|poulet|quinoa/, minQ: 400 },
  "Tomates concassées|g": { off: ["tomato-pulps", "canned-tomatoes"], re: /concass|pulpe|chair/, not: /basilic|\bail|oignon|double/, minQ: 350 },
  "Tortilla de blé|pièce": { re: /^(\d+ )?(wraps?|tortillas?)( de ble| nature)/, not: /mais|complet/, w: 40 },
  "Œuf|pièce": { off: ["chicken-eggs"], re: /oeuf|plein air/, not: /caille|dur/, raw: true, w: 58 },
  "Biscuits cuillère|pièce": { re: /(biscuits?|boudoirs?) (a la )?cuill/, raw: true, w: 8 },
  /* placard : utile au coût des recettes */
  "Huile d'olive|ml": { off: ["olive-oils", "extra-virgin-olive-oils"], re: /huile d.{0,2}olive/, not: /citron|truffe|basilic|spray|piment|ail\b/, minQ: 500, names: ["huile d'olive", "huile d'olive vierge extra", "huile d'olive vierge extra fruitee"] },
  "Huile neutre|ml": { off: ["sunflower-oils", "rapeseed-oils"], re: /tournesol|colza/, not: /vierge|olive|piment/, minQ: 700, names: ["huile de tournesol", "huile de colza"] },
  "Ketchup|g": { off: ["ketchup", "tomato-ketchup"], re: /ketchup/, raw: true, not: /curry|zero|piment|epice/, minQ: 250, names: ["tomato ketchup"] },
  "Mayonnaise|g": { off: ["mayonnaises"], re: /mayonnaise/, raw: true, not: /leger|curry|ail\b|truffe|citron|vegan/, names: ["mayonnaise a la moutarde de dijon"] },
  "Huile de sésame|ml": { re: /huile.*sesame/ },
  "Miel|càc": { off: ["honeys"], re: /miel/, not: /bonbon|pain|noix/, raw: true, minQ: 200, w: 7 },
  "Moutarde à l'ancienne|càc": { re: /^moutarde.*ancienne/, raw: true, w: 5 },
  "Moutarde|càc": { off: ["dijon-mustards"], re: /moutarde/, not: /ancienne|miel|mayo|estragon/, raw: true, w: 5 },
  "Sauce soja|ml": { off: ["soy-sauces"], re: /sauce soja/, raw: true, not: /sucre|yakitori|sushi|teriyaki|tamari/ },
  "Sucre|g": { off: ["granulated-sugars", "caster-sugars", "white-sugars"], re: /sucre.*(poudre|semoule|cristal|blanc)/, not: /morceau|buchette|glace|vanill|canne|roux/, minQ: 500, names: ["sucre en poudre", "sucre en poudre-fine granulation"] }
};

const plain = s => String(s || "").toLowerCase().replace(/œ/g, "oe").replace(/’/g, "'").normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/\s+/g, " ").trim();
const ctx = vm.createContext({});
vm.runInContext(readFileSync(new URL("data/catalog.js", ROOT), "utf8"), ctx);
const PRICES = vm.runInContext("PRICES", ctx);

/* Boîtes : contenances égouttées courantes (1/4, 1/2, 4/4). 400, 425 ou 800 g sont des poids nets. */
const drained = q => (q >= 120 && q <= 160) || (q >= 230 && q <= 300) || (q >= 500 && q <= 570);

async function fetchPage(like, page) {
  const q = new URLSearchParams({ size: 100, page, order_by: "id", currency: "EUR", date__gte: SINCE, location__osm_name__like: like, location__osm_address_country_code: "FR" });
  for (let attempt = 1; ; attempt++) {
    try {
      const res = await fetch(`${API}?${q}`, { signal: AbortSignal.timeout(30000) });
      if (!res.ok) throw new Error(`Open Prices : HTTP ${res.status}`);
      return await res.json();
    } catch (e) { if (attempt === 3) throw e; await new Promise(r => setTimeout(r, 1000 * attempt)); }
  }
}
/* Trois pages à la fois au plus par enseigne : le service est associatif. */
const CACHE = process.argv.includes("--cache") ? process.argv[process.argv.indexOf("--cache") + 1] : null;
async function fetchStore({ like, keep, drop }) {
  const file = CACHE && join(CACHE, like + ".json");
  if (file && existsSync(file)) return JSON.parse(readFileSync(file, "utf8"));
  const first = await fetchPage(like, 1), out = [...first.items];
  let next = 2;
  await Promise.all([1, 2, 3].map(async () => { while (next <= first.pages) out.push(...(await fetchPage(like, next++)).items); }));
  const kept = out.filter(r => keep.test(r.location.osm_name) && !(drop && drop.test(`${r.location.osm_name} ${r.location.osm_brand || ""}`)));
  if (file) { mkdirSync(CACHE, { recursive: true }); writeFileSync(file, JSON.stringify(kept)); }
  return kept;
}
function productMatches(prod, rule) {
  const name = plain(prod.product_name), tags = prod.categories_tags || [], has = list => list.some(t => tags.includes("en:" + t));
  if (rule.notOff && has(rule.notOff)) return false;
  if ((rule.names || []).includes(name)) return true;
  return !!rule.re && !!name && (!rule.off || has(rule.off)) && rule.re.test(name) && !(rule.not && rule.not.test(name)) && (rule.raw || !PREPARED.test(name));
}
const isOrganic = rec => rec.type === "PRODUCT" ? /\bbio\b/.test(plain(rec.product.product_name)) || (rec.product.labels_tags || []).includes("en:organic") : (rec.labels_tags || []).includes("en:organic");

/* Prix d'un relevé dans l'unité de Mijote (€/kg, €/L ou € la pièce), ou null s'il est inutilisable.
   conv : vrai si un poids moyen a servi à la conversion. */
function unitPrice(rec, key, rule) {
  const price = rec.price_is_discounted ? rec.price_without_discount : rec.price;
  const p = price === null || price === undefined ? NaN : Number(price);
  if (!(p > 0)) return null;
  const bulk = key.endsWith("|g") || key.endsWith("|ml");
  if (rec.type === "CATEGORY") {
    if (!(rule.cat || []).includes(String(rec.category_tag).replace(/^en:/, ""))) return null;
    if (rec.price_per === "KILOGRAM") return bulk ? { v: p } : rule.w ? { v: p * rule.w / 1000, conv: rule.w } : null;
    if (rec.price_per !== "UNIT" || rule.kgOnly) return null;
    return bulk ? (rule.u ? { v: p * 1000 / rule.u, conv: rule.u } : null) : { v: p };
  }
  const prod = rec.product || {};
  if (!productMatches(prod, rule)) return null;
  const q = Number(prod.product_quantity);
  if (rule.net && !drained(q)) return null;
  if (rule.pcs) return q > (rule.maxQ || Infinity) || q < (rule.minQ || 0) ? null : { v: p / rule.pcs };
  if (!(q >= 50) || !["g", "ml"].includes(prod.product_quantity_unit) || q > (rule.maxQ || Infinity) || q < (rule.minQ || 0)) return null;
  return bulk ? { v: p * 1000 / q } : rule.w ? { v: p * rule.w / q, conv: rule.w } : null;
}
function median(a) {
  const s = a.slice().sort((x, y) => x - y), m = s.length >> 1;
  return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2;
}

const result = {};
for (const key of Object.keys(RULES)) if (PRICES[key] === undefined) throw new Error(`RULES : ${key} absent de data/catalog.js`);
await Promise.all(Object.entries(STORES).map(async ([store, conf]) => {
  const recs = await fetchStore(conf), rows = result[store] = {}, log = [];
  for (const [key, rule] of Object.entries(RULES)) {
    const all = recs.map(r => ({ r, u: unitPrice(r, key, rule) })).filter(x => x.u), plainOnes = all.filter(x => !isOrganic(x.r));
    const hits = plainOnes.length ? plainOnes : all;
    if (!hits.length) continue;
    const m = median(hits.map(x => x.u.v)), v = Math.round(m * (m < 1 ? 1000 : 100)) / (m < 1 ? 1000 : 100), ratio = v / PRICES[key];
    const last = hits.map(x => x.r.date).sort().pop().slice(0, 7);
    const ok = ratio >= RATIO[0] && ratio <= RATIO[1];
    log.push(`${store} ${ok ? "  " : "!!"} ${key.padEnd(34)} ${String(v).padStart(6)}  moyenne ${String(PRICES[key]).padStart(5)}  x${ratio.toFixed(2)}  ${hits.length} relevé(s), ${last}`
      + (process.argv.includes("--names") ? "\n       " + [...new Set(hits.filter(x => x.r.product).map(x => `${x.r.product.product_name} [${x.r.product.product_quantity}] ${x.r.price}`))].slice(0, 8).join(" ; ") : ""));
    if (!ok) continue;
    const conv = hits.map(x => x.u.conv).find(Boolean);
    rows[key] = conv ? [v, hits.length, last, conv] : [v, hits.length, last];
  }
  console.log(log.join("\n") + `\n${store} : ${recs.length} relevés lus, ${Object.keys(rows).length} ingrédients retenus\n`);
}));
if (process.argv.includes("--dry-run")) process.exit(0);

const body = Object.keys(STORES).map(s => `  ${s}: {\n` + Object.entries(result[s]).map(([k, v]) => `    ${JSON.stringify(k)}: ${JSON.stringify(v).replace(/,/g, ", ")}`).join(",\n") + "\n  }").join(",\n");
writeFileSync(OUT, `/* ============================================================
   MIJOTE : prix relevés par enseigne (France)
   FICHIER GÉNÉRÉ par tools/store-prices.mjs, ne pas modifier à la main.
   Source : Open Prices (prices.openfoodfacts.org), projet Open Food Facts.
   Licence : Open Database License (ODbL) 1.0, et non la licence MIT du reste du dépôt.
   Toute base dérivée de ce fichier doit citer la source et rester sous ODbL.
   Format : "ingrédient|unité": [prix médian, nombre de relevés, dernier relevé, poids moyen utilisé (g)]
            g -> €/kg, ml -> €/L, autres unités -> € l'unité, comme PRICES dans data/catalog.js.
            Le poids moyen n'est présent que si le prix a été converti (kilo <-> pièce).
   Relevés retenus : depuis ${SINCE}, extraction du ${new Date().toISOString().slice(0, 10)}.
   ============================================================ */
const STORE_PRICES = {
${body}
};
`);
console.log("data/store-prices.js écrit");
