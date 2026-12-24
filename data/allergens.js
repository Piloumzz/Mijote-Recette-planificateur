/* ============================================================
   MIJOTE : allergènes et familles d'ingrédients (exclusions)
   ALLERGENS : les 14 allergènes à déclaration obligatoire dans l'UE (règlement 1169/2011, annexe II).
               items = ingrédients du catalogue qui en contiennent, OU qui en contiennent souvent
               selon la marque (bouillon cube et céleri, pain à burger et sésame). Dans le doute,
               l'ingrédient est listé : écarter une recette de trop est sans danger.
               Les traces (« peut contenir ») ne sont pas couvertes : elles dépendent de la marque.
   NO_ALLERGEN : ingrédients relus et jugés sans allergène. Chaque ingrédient de PRICES doit être dans
               une liste ou dans l'autre, sinon tests/data.test.js échoue : pas d'oubli silencieux.
   FAMILIES  : autres regroupements courants (porc, viande, fromage...).
   aliases   : mots que l'utilisateur peut taper, comparés sans accent, sans casse et au singulier.
   ============================================================ */
const ALLERGENS = [
  { id: "gluten", label: "Gluten", aliases: ["gluten", "blé", "froment", "céréales contenant du gluten"], items: [
    "Biscuits cuillère", "Bière brune", "Boulgour", "Bouillon de légumes (cube)", "Bouillon de volaille (cube)", "Chapelure", "Coquillettes", "Crozets",
    "Ditalini", "Farine T00", "Farine de blé", "Feuilles de brick", "Feuilles de lasagne", "Feuilles à gyoza", "Flocons d'avoine", "Fond de veau (déshydraté)",
    "Fond de volaille (déshydraté)", "Gnocchis", "Gochujang", "Levure chimique", "Linguine", "Macaroni", "Miso blanc", "Nouilles chinoises", "Nouilles ramen",
    "Orecchiette", "Orzo", "Pain complet", "Pain d'épices", "Pain de campagne", "Pain de mie", "Pain à burger", "Pain à hot-dog", "Panko", "Penne", "Pita",
    "Pâte brisée", "Pâte feuilletée", "Pâte à pizza", "Ravioles du Dauphiné", "Sauce soja", "Semoule", "Spaghetti", "Tagliatelles", "Tortilla de blé", "Tortilla de maïs", "Croûte de vol-au-vent", "Naan", "Sauce d'huître", "Sauce hoisin"] },
  { id: "crustaces", label: "Crustacés", aliases: ["crustacé", "crevette", "gambas", "homard"], items: ["Crevettes décortiquées", "Gambas crues entières", "Homard", "Kimchi", "Pâte de curry vert"] },
  { id: "oeufs", label: "Œufs", aliases: ["œuf"], items: [
    "Biscuits cuillère", "Crozets", "Feuilles de lasagne", "Gnocchis", "Jaune d'œuf", "Mayonnaise", "Nouilles chinoises", "Nouilles ramen", "Pain d'épices",
    "Pain à burger", "Ravioles du Dauphiné", "Tagliatelles", "Œuf", "Croûte de vol-au-vent"] },
  { id: "poissons", label: "Poissons", aliases: ["poisson"], items: [
    "Anchois à l'huile", "Dos de cabillaud", "Filet de bar", "Filet de colin", "Filet de dorade", "Filet de lotte", "Filet de rouget", "Filet de truite",
    "Pavé de saumon", "Pavé de thon", "Sardines (boîte)", "Sauce nuoc-mâm", "Thon au naturel (boîte)", "Filet de sole", "Maquereau", "Morue dessalée", "Kimchi", "Pâte de curry vert", "Saumon fumé"] },
  { id: "arachides", label: "Arachides", aliases: ["arachide", "cacahuète", "cacahouète"], items: ["Beurre de cacahuète", "Cacahuètes"] },
  { id: "soja", label: "Soja", aliases: ["soja", "soya"], items: [
    "Bouillon de légumes (cube)", "Bouillon de volaille (cube)", "Chocolat noir pâtissier", "Gochujang", "Miso blanc", "Sauce soja", "Tamari (sauce soja sans gluten)", "Tofu ferme", "Sauce d'huître", "Sauce hoisin"] },
  { id: "lait", label: "Lait", aliases: ["lait", "lactose", "laitage", "produit laitier", "lait de vache", "protéine de lait"], items: [
    "Beurre", "Bouillon de volaille (cube)", "Cheddar", "Chocolat noir pâtissier", "Comté", "Crème fraîche épaisse", "Crème liquide 30 %", "Emmental râpé", "Feta",
    "Fromage blanc", "Fromage de chèvre", "Lait", "Mascarpone", "Mozzarella", "Pain de mie", "Pain à burger", "Paneer", "Parmesan", "Pecorino", "Pâte brisée",
    "Pâte feuilletée", "Ravioles du Dauphiné", "Reblochon", "Ricotta", "Yaourt grec", "Chorizo", "Croûte de vol-au-vent", "Gorgonzola", "Naan", "Tomme fraîche"] },
  { id: "fruits-a-coque", label: "Fruits à coque", aliases: ["fruit à coque", "noix", "fruit sec à coque"], items: ["Amandes", "Noisettes", "Noix", "Pistaches", "Poudre d'amande"] },
  { id: "celeri", label: "Céleri", aliases: ["céleri"], items: [
    "Bouillon de légumes (cube)", "Bouillon de volaille (cube)", "Curry en poudre", "Céleri branche", "Céleri-rave", "Fond de veau (déshydraté)",
    "Fond de volaille (déshydraté)", "Ketchup"] },
  { id: "moutarde", label: "Moutarde", aliases: ["moutarde"], items: ["Cornichons", "Curry en poudre", "Graines de moutarde", "Mayonnaise", "Moutarde", "Moutarde à l'ancienne", "Épices à colombo"] },
  { id: "sesame", label: "Sésame", aliases: ["sésame", "tahin", "tahini"], items: ["Graines de sésame", "Huile de sésame", "Pain à burger", "Tahini", "Sauce hoisin"] },
  { id: "sulfites", label: "Sulfites", aliases: ["sulfite", "anhydride sulfureux"], items: [
    "Abricots secs", "Citron confit", "Cornichons", "Crevettes décortiquées", "Gambas crues entières", "Gnocchis", "Moutarde", "Moutarde à l'ancienne", "Vin blanc", "Vin rouge",
    "Vinaigre de cidre", "Vinaigre de vin blanc", "Choucroute crue", "Cidre brut", "Homard", "Morue dessalée"] },
  { id: "lupin", label: "Lupin", aliases: ["lupin"], items: [] },
  { id: "mollusques", label: "Mollusques", aliases: ["mollusque", "coquillage", "coquille saint-jacques", "coquilles saint-jacques"], items: ["Moules", "Noix de Saint-Jacques", "Sauce d'huître"] }
];

const NO_ALLERGEN = [
  "Agar-agar", "Agneau haché", "Ail", "Ail en poudre", "Aneth", "Asperges vertes", "Aubergine", "Avocat", "Badiane", "Banane", "Basilic frais", "Betterave crue",
  "Blanc de poulet", "Brocoli", "Bœuf haché 15 % MG", "Bœuf à sauter", "Cacao en poudre", "Café soluble", "Cannelle", "Carotte", "Carré d'agneau", "Cerfeuil", "Cerises",
  "Champignons de Paris", "Châtaignes cuites", "Chou blanc", "Chou rouge", "Chou-fleur", "Ciboulette", "Citron", "Citron vert", "Citronnelle", "Clou de girofle", "Concentré de tomate", "Confit de canard",
  "Concombre", "Coriandre fraîche", "Coriandre moulue", "Courge butternut", "Courgette", "Cuisse de poulet", "Cumin moulu", "Curcuma", "Câpres", "Cèpes séchés",
  "Dinde hachée", "Dés de dinde fumée", "Endive", "Entrecôte", "Escalope de dinde", "Estragon", "Farine de pois chiches", "Farine de sarrasin", "Fenouil",
  "Filet de bœuf", "Fruits rouges surgelés", "Fécule de maïs", "Galettes de riz", "Garam masala", "Gingembre frais", "Girolles", "Gousse de vanille",
  "Graines de coriandre", "Graines de courge", "Graines de cumin", "Grenade", "Haricots blancs (boîte)", "Haricots noirs (boîte)", "Haricots rouges (boîte)",
  "Haricots verts", "Harissa", "Haut de cuisse de poulet", "Haut de cuisse de poulet désossé", "Huile d'olive", "Huile neutre", "Jambon blanc", "Jambon de dinde",
  "Joue de bœuf", "Lait de coco", "Lardons", "Laurier", "Lentilles corail", "Lentilles cuites (boîte)", "Lentilles vertes", "Magret de canard", "Mangue",
  "Maïs (boîte)", "Menthe fraîche", "Miel", "Muscade", "Mélasse de grenade", "Navet", "Nouilles de riz", "Oignon", "Oignon rouge", "Oignon vert", "Olives noires",
  "Olives vertes", "Orange", "Origan", "Paleron de bœuf", "Panais", "Pancetta", "Paprika doux", "Paprika fumé", "Patate douce", "Persil plat", "Petits oignons grelots",
  "Petits pois (boîte)", "Petits pois surgelés", "Pignons de pin", "Pilon de poulet", "Piment d'Espelette", "Poire", "Poireau", "Pois chiches (boîte)",
  "Pois gourmands", "Poivre noir", "Poivron rouge", "Polenta", "Pomme", "Pomme de terre", "Pomme de terre grenaille", "Potimarron", "Pousses de soja", "Pruneaux", "Quinoa", "Radis",
  "Ras el hanout", "Riz arborio", "Riz basmati", "Riz carnaroli", "Riz complet", "Riz jasmin", "Riz rond", "Romarin", "Roquette", "Safran", "Salade verte",
  "Saucisse de Toulouse", "Saucisse de volaille", "Sauge", "Sirop d'érable", "Sucre", "Sumac", "Suprême de volaille fermière", "Thym", "Tomate", "Tomates cerises",
  "Tomates concassées", "Vinaigre de riz", "Zeste d'orange", "Échalote", "Épaule d'agneau", "Épaule de veau", "Épinards frais",
  "Ananas", "Bavette de bœuf", "Côte de porc", "Pois cassés", "Escalope de veau", "Cuisse de lapin", "Petit salé", "Chou vert", "Jarret de veau",
  "Jambon cru", "Échine de porc", "Haricots blancs secs", "Saucisse de Montbéliard", "Saucisse de Strasbourg", "Baies de genièvre", "Gigot d'agneau",
  "Cuisse de canard", "Graisse de canard", "Filet mignon de porc", "Ris de veau", "Morilles séchées", "Poitrine de porc", "Graines de fenouil",
  "Os de porc", "Feuille de nori", "Levure boulangère",
  "Steak de bœuf fin", "Confiture d'airelles", "Poivre du Sichuan", "Vermicelles de patate douce", "Merguez", "Farine de maïs précuite",
  "Banane plantain"
];

const POULTRY = ["Blanc de poulet", "Bouillon de volaille (cube)", "Cuisse de poulet", "Fond de volaille (déshydraté)", "Haut de cuisse de poulet", "Haut de cuisse de poulet désossé", "Pilon de poulet", "Saucisse de volaille", "Suprême de volaille fermière"];
const PORK = ["Jambon blanc", "Lardons", "Pancetta", "Saucisse de Toulouse", "Chorizo", "Côte de porc", "Échine de porc", "Filet mignon de porc", "Jambon cru", "Os de porc", "Petit salé", "Poitrine de porc", "Saucisse de Montbéliard", "Saucisse de Strasbourg"];
const BEEF = ["Steak de bœuf fin", "Bavette de bœuf", "Bœuf haché 15 % MG", "Bœuf à sauter", "Entrecôte", "Filet de bœuf", "Joue de bœuf", "Paleron de bœuf"];
const TURKEY = ["Dinde hachée", "Dés de dinde fumée", "Escalope de dinde", "Jambon de dinde"];
const FAMILIES = [
  { label: "Porc", aliases: ["porc", "cochon"], items: PORK },
  { label: "Bœuf", aliases: ["bœuf"], items: BEEF },
  { label: "Poulet", aliases: ["poulet"], items: POULTRY },
  { label: "Volaille", aliases: ["volaille"], items: [...POULTRY, ...TURKEY, "Confit de canard", "Cuisse de canard", "Graisse de canard", "Magret de canard"] },
  { label: "Viande", aliases: ["viande"], items: [...POULTRY, ...TURKEY, ...PORK, ...BEEF, "Agneau haché", "Carré d'agneau", "Confit de canard", "Fond de veau (déshydraté)", "Magret de canard", "Épaule d'agneau", "Épaule de veau", "Cuisse de canard", "Cuisse de lapin", "Escalope de veau", "Gigot d'agneau", "Graisse de canard", "Jarret de veau", "Ris de veau", "Merguez"] },
  { label: "Viande rouge", aliases: ["viande rouge"], items: [...BEEF, "Agneau haché", "Carré d'agneau", "Confit de canard", "Cuisse de canard", "Gigot d'agneau", "Magret de canard", "Épaule d'agneau", "Merguez"] },
  { label: "Fruits de mer", aliases: ["fruit de mer"], items: ["Crevettes décortiquées", "Gambas crues entières", "Homard", "Moules", "Noix de Saint-Jacques"] },
  { label: "Fromage", aliases: ["fromage"], items: ["Cheddar", "Comté", "Emmental râpé", "Feta", "Fromage blanc", "Fromage de chèvre", "Mascarpone", "Mozzarella", "Paneer", "Parmesan", "Pecorino", "Ravioles du Dauphiné", "Reblochon", "Ricotta", "Gorgonzola", "Tomme fraîche"] },
  { label: "Champignons", aliases: ["champignon"], items: ["Champignons de Paris", "Cèpes séchés", "Girolles", "Morilles séchées"] },
  { label: "Alcool", aliases: ["alcool"], items: ["Bière brune", "Cidre brut", "Vin blanc", "Vin rouge"] },
  { label: "Agrumes", aliases: ["agrume"], items: ["Citron", "Citron confit", "Citron vert", "Orange", "Zeste d'orange"] },
  { label: "Piment", aliases: ["piment", "épicé"], items: ["Gochujang", "Harissa", "Piment d'Espelette"] },
  { label: "Pâtes", aliases: ["pâtes alimentaires", "pasta"], items: ["Coquillettes", "Crozets", "Ditalini", "Feuilles de lasagne", "Linguine", "Macaroni", "Orecchiette", "Orzo", "Penne", "Ravioles du Dauphiné", "Spaghetti", "Tagliatelles"] }
];

/* Un mot qui, dans un nom composé, ne désigne pas l'ingrédient : exclure « pomme » garde la pomme de terre. */
const FALSE_FRIENDS = { "pomme": /^pomme de terre/, "noix": /^noix de saint/, "lait": /^lait de coco/, "beurre": /^beurre de cacahuete/, "soja": /^pousse de soja/, "vin": /^vinaigre/ };
