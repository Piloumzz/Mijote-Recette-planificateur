/* Ingrédients incompatibles avec chaque tag de régime (définitions de js/engine.js, DIETS).
   Une règle renvoie true si l'ingrédient est interdit. Les exceptions sont explicites :
   « Tamari (sauce soja sans gluten) », « Jambon de dinde », « Lait de coco », etc. */
"use strict";
const has = re => item => re.test(item);
const not = (rule, except) => item => rule(item) && !except.test(item);

const PORK = /porc|lardon|pancetta|chorizo|bacon|saucisse de toulouse|gélatine|^jambon(?! de dinde| de volaille)/i;
const MEAT = /poulet|volaille|dinde|bœuf|boeuf|veau|agneau|canard|magret|entrecôte|paleron|joue de|lardon|jambon|pancetta|saucisse|merguez|chorizo|bacon|gélatine/i;
const FISH = /saumon|cabillaud|colin|bar\b|dorade|truite|lotte|rouget|thon|sardine|anchois|crevette|gambas|\bmoules?\b|saint-jacques|nuoc-mâm|poisson/i;
const ANIMAL = /œuf|oeuf|lait(?! de coco| d'avoine| de soja| d'amande)|beurre(?! de cacahuète)|crème(?! de coco)|fromage|yaourt|feta|mozzarella|parmesan|pecorino|ricotta|cheddar|emmental|comté|mascarpone|miel|biscuits cuillère/i;
const DAIRY = /lait(?! de coco| d'avoine| de soja| d'amande)|beurre(?! de cacahuète)|crème(?! de coco)|fromage|yaourt|feta|mozzarella|parmesan|pecorino|ricotta|cheddar|emmental|comté|mascarpone|chèvre/i;
const GLUTEN = /blé|farine(?! de pois chiches| de sarrasin| de riz| de maïs)|pâte|pain|semoule|boulgour|chapelure|panko|couscous|orge|seigle|biscuit|gnocchi|lasagne|spaghetti|linguine|penne|tagliatelle|coquillettes|macaroni|ditalini|orecchiette|orzo|nouilles(?! de riz)|sauce soja|fond de veau|fond de volaille|bouillon|bière|crozets|brick|gyoza/i;
const ALCOHOL = /\bvin\b|bière|rhum|cognac|calvados|kirsch|marsala|porto|alcool/i;
const CRUSTACEAN = /crevette|gambas|homard|langoustine|crabe|écrevisse/i;

module.exports = {
  "sans-porc": has(PORK),
  halal: item => has(PORK)(item) || (has(ALCOHOL)(item) && !/vinaigre/i.test(item)) || has(CRUSTACEAN)(item),
  vegetarien: item => has(MEAT)(item) || has(FISH)(item) || /fond de (veau|volaille)|bouillon de volaille/i.test(item),
  vegan: item => has(MEAT)(item) || has(FISH)(item) || has(ANIMAL)(item) || /fond de (veau|volaille)|bouillon de volaille/i.test(item),
  "sans-lactose": has(DAIRY),
  "sans-gluten": not(has(GLUTEN), /tamari|sans gluten|bouillon de légumes/i)
};
