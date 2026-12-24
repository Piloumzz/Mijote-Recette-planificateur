/* ============================================================
   MIJOTE : enseignes
   STORES      : choix proposés. "moyenne" = prix moyens de PRICES, comportement d'origine.
   STORE_STOCK : disponibilité probable dans l'enseigne. Ce sont des ESTIMATIONS faites à la main,
                 pas un inventaire : l'assortiment change selon le magasin et la semaine.
                 Tout ingrédient absent des listes est considéré « courant ».
                 Les hypermarchés (Carrefour, Auchan) ont un assortiment large : peu d'articles signalés.
                 incertain = pas toujours en rayon ; rare = rarement vendu.
                 Un ingrédient relevé dans data/store-prices.js ne peut pas être « rare » (testé).
   SUBSTITUTES : remplacement possible, choisi pour respecter les mêmes régimes que l'original
                 (testé avec tests/diet-rules.js). Pas de fruit à coque proposé en remplacement.
   ============================================================ */
const STORES = [
  { id: "moyenne", label: "Moyenne" },
  { id: "aldi", label: "Aldi" },
  { id: "lidl", label: "Lidl" },
  { id: "carrefour", label: "Carrefour" },
  { id: "auchan", label: "Auchan" },
  { id: "intermarche", label: "Intermarché" }
];

const STORE_STOCK = {
  aldi: {
    rare: [
      "Farine de maïs précuite", "Poivre du Sichuan", "Vermicelles de patate douce",
      "Baies de genièvre", "Graines de fenouil", "Morilles séchées", "Os de porc", "Ris de veau", "Sauce hoisin", "Tomme fraîche",
      "Badiane", "Cerfeuil", "Citronnelle", "Crozets", "Cèpes séchés", "Ditalini", "Estragon", "Farine T00", "Farine de pois chiches",
      "Feuilles à gyoza", "Filet de lotte", "Filet de rouget", "Gochujang", "Joue de bœuf", "Miso blanc", "Mélasse de grenade",
      "Orecchiette", "Paneer", "Riz carnaroli", "Sauge", "Sumac", "Tahini", "Tamari (sauce soja sans gluten)"
    ],
    incertain: [
      "Confiture d'airelles", "Kimchi", "Pâte de curry vert", "Steak de bœuf fin",
      "Cuisse de canard", "Cuisse de lapin", "Croûte de vol-au-vent", "Escalope de veau", "Filet de sole", "Gigot d'agneau", "Graisse de canard",
      "Haricots blancs secs", "Homard", "Jarret de veau", "Maquereau", "Morue dessalée", "Petit salé", "Pois cassés", "Feuille de nori", "Naan",
      "Sauce d'huître",
      "Citron confit", "Confit de canard",
      "Agar-agar", "Agneau haché", "Aneth", "Betterave crue", "Bière brune", "Boulgour", "Carré d'agneau", "Dinde hachée", "Dés de dinde fumée",
      "Farine de sarrasin", "Fenouil", "Feuilles de brick", "Filet de bar", "Filet de bœuf", "Filet de dorade", "Filet de truite",
      "Fond de veau (déshydraté)", "Fond de volaille (déshydraté)", "Galettes de riz", "Gambas crues entières", "Garam masala", "Girolles",
      "Graines de coriandre", "Graines de cumin", "Graines de moutarde", "Graines de sésame", "Grenade", "Haricots noirs (boîte)", "Harissa",
      "Huile de sésame", "Moules", "Noix de Saint-Jacques", "Nouilles ramen", "Orzo", "Paleron de bœuf", "Panais", "Panko", "Pavé de thon",
      "Pecorino", "Petits oignons grelots", "Piment d'Espelette", "Pois gourmands", "Polenta", "Pousses de soja", "Ras el hanout",
      "Ravioles du Dauphiné", "Safran", "Sauce nuoc-mâm", "Suprême de volaille fermière", "Tofu ferme", "Tortilla de maïs",
      "Vinaigre de riz", "Épaule d'agneau", "Épaule de veau", "Épices à colombo"
    ]
  },
  lidl: {
    rare: [
      "Farine de maïs précuite", "Poivre du Sichuan", "Vermicelles de patate douce",
      "Baies de genièvre", "Graines de fenouil", "Morilles séchées", "Os de porc", "Ris de veau", "Sauce hoisin", "Tomme fraîche",
      "Badiane", "Cerfeuil", "Citronnelle", "Crozets", "Ditalini", "Estragon", "Farine T00", "Farine de pois chiches", "Feuilles à gyoza",
      "Filet de lotte", "Filet de rouget", "Gochujang", "Joue de bœuf", "Miso blanc", "Mélasse de grenade", "Paneer", "Riz carnaroli",
      "Sauge", "Sumac", "Tamari (sauce soja sans gluten)"
    ],
    incertain: [
      "Confiture d'airelles", "Kimchi", "Pâte de curry vert", "Steak de bœuf fin",
      "Cuisse de canard", "Cuisse de lapin", "Croûte de vol-au-vent", "Escalope de veau", "Filet de sole", "Gigot d'agneau", "Graisse de canard",
      "Haricots blancs secs", "Homard", "Jarret de veau", "Maquereau", "Morue dessalée", "Petit salé", "Pois cassés", "Feuille de nori", "Naan",
      "Sauce d'huître",
      "Citron confit", "Confit de canard",
      "Agar-agar", "Agneau haché", "Aneth", "Bière brune", "Carré d'agneau", "Cèpes séchés", "Dinde hachée", "Dés de dinde fumée",
      "Farine de sarrasin", "Feuilles de brick", "Filet de bar", "Filet de bœuf", "Filet de dorade", "Fond de veau (déshydraté)",
      "Fond de volaille (déshydraté)", "Galettes de riz", "Garam masala", "Girolles", "Graines de coriandre", "Graines de cumin",
      "Graines de moutarde", "Grenade", "Haricots noirs (boîte)", "Huile de sésame", "Moules", "Nouilles ramen", "Orecchiette", "Orzo",
      "Paleron de bœuf", "Panko", "Pavé de thon", "Pecorino", "Petits oignons grelots", "Piment d'Espelette", "Pois gourmands", "Polenta",
      "Ras el hanout", "Safran", "Sauce nuoc-mâm", "Suprême de volaille fermière", "Tortilla de maïs", "Vinaigre de riz", "Épaule d'agneau", "Épaule de veau", "Épices à colombo"
    ]
  },
  carrefour: {
    rare: ["Mélasse de grenade"],
    incertain: [
      "Farine de maïs précuite", "Kimchi", "Poivre du Sichuan", "Vermicelles de patate douce",
      "Homard", "Morilles séchées", "Os de porc", "Ris de veau", "Sauce hoisin", "Tomme fraîche", "Cuisse de lapin",
      "Carré d'agneau", "Cerfeuil", "Citronnelle", "Dés de dinde fumée", "Farine de pois chiches", "Feuilles à gyoza", "Filet de lotte",
      "Filet de rouget", "Galettes de riz", "Girolles", "Gochujang", "Joue de bœuf", "Miso blanc", "Paneer", "Pavé de thon", "Petits oignons grelots",
      "Pois gourmands", "Riz carnaroli", "Sumac", "Suprême de volaille fermière"
    ]
  },
  auchan: {
    rare: ["Mélasse de grenade"],
    incertain: [
      "Farine de maïs précuite", "Kimchi", "Poivre du Sichuan", "Vermicelles de patate douce",
      "Homard", "Morilles séchées", "Os de porc", "Ris de veau", "Sauce hoisin", "Tomme fraîche", "Cuisse de lapin",
      "Carré d'agneau", "Cerfeuil", "Citronnelle", "Dés de dinde fumée", "Farine de pois chiches", "Feuilles à gyoza", "Filet de lotte",
      "Filet de rouget", "Galettes de riz", "Girolles", "Gochujang", "Joue de bœuf", "Miso blanc", "Paneer", "Pavé de thon", "Petits oignons grelots",
      "Pois gourmands", "Riz carnaroli", "Sumac", "Suprême de volaille fermière"
    ]
  },
  intermarche: {
    rare: ["Feuilles à gyoza", "Gochujang", "Mélasse de grenade", "Paneer", "Sumac"],
    incertain: [
      "Farine de maïs précuite", "Kimchi", "Poivre du Sichuan", "Vermicelles de patate douce",
      "Homard", "Morilles séchées", "Os de porc", "Ris de veau", "Sauce hoisin", "Tomme fraîche", "Cuisse de lapin", "Croûte de vol-au-vent",
      "Filet de sole", "Graines de fenouil",
      "Badiane", "Carré d'agneau", "Cerfeuil", "Citronnelle", "Dinde hachée", "Ditalini", "Dés de dinde fumée", "Estragon", "Farine T00",
      "Farine de pois chiches", "Filet de bar", "Filet de lotte", "Filet de rouget", "Galettes de riz", "Girolles", "Joue de bœuf", "Miso blanc",
      "Orecchiette", "Paleron de bœuf", "Panko", "Pavé de thon", "Petits oignons grelots", "Pois gourmands", "Riz carnaroli", "Sauge",
      "Suprême de volaille fermière", "Tahini", "Épaule de veau"
    ]
  }
};

const SUBSTITUTES = {
  "Confiture d'airelles": "confiture de groseilles", "Kimchi": "choucroute crue rincée et un peu de harissa",
  "Pâte de curry vert": "curry en poudre, citronnelle et coriandre", "Poivre du Sichuan": "poivre noir et zeste de citron",
  "Steak de bœuf fin": "bavette de bœuf tranchée finement", "Vermicelles de patate douce": "nouilles de riz",
  "Baies de genièvre": "une feuille de laurier en plus", "Croûte de vol-au-vent": "disques de pâte feuilletée dorés au four",
  "Cuisse de lapin": "cuisse de poulet", "Escalope de veau": "escalope de dinde", "Filet de sole": "filet de limande",
  "Gigot d'agneau": "épaule d'agneau", "Graines de fenouil": "graines d'anis", "Haricots blancs secs": "haricots blancs en conserve, sans trempage",
  "Homard": "grosses gambas crues", "Jarret de veau": "épaule de veau", "Maquereau": "sardines fraîches", "Morilles séchées": "cèpes séchés",
  "Morue dessalée": "dos de cabillaud salé 1 heure puis rincé", "Naan": "pita", "Os de porc": "pieds de porc, à demander au boucher",
  "Petit salé": "palette de porc demi-sel", "Sauce d'huître": "sauce soja et une pincée de sucre",
  "Sauce hoisin": "sauce soja épaissie avec un peu de sucre", "Tomme fraîche": "mozzarella et cantal jeune, moitié-moitié",
  "Agneau haché": "bœuf haché", "Aneth": "ciboulette", "Betterave crue": "betterave cuite sous vide", "Boulgour": "semoule",
  "Carré d'agneau": "côtelettes d'agneau", "Cerfeuil": "persil plat", "Citronnelle": "zeste de citron vert", "Crozets": "coquillettes",
  "Cèpes séchés": "champignons de Paris", "Dinde hachée": "escalope de dinde hachée au couteau", "Ditalini": "coquillettes",
  "Dés de dinde fumée": "jambon de dinde coupé en dés", "Estragon": "persil plat", "Farine T00": "farine de blé T45",
  "Feuilles de brick": "pâte filo", "Filet de bar": "dos de cabillaud", "Filet de bœuf": "pavé de rumsteck de bœuf", "Filet de dorade": "filet de colin",
  "Filet de lotte": "dos de cabillaud", "Filet de rouget": "filet de colin", "Filet de truite": "pavé de saumon",
  "Gambas crues entières": "crevettes décortiquées", "Girolles": "champignons de Paris", "Gochujang": "harissa, en moindre quantité",
  "Graines de coriandre": "coriandre moulue", "Graines de cumin": "cumin moulu", "Haricots noirs (boîte)": "haricots rouges",
  "Joue de bœuf": "bœuf à bourguignon", "Moules": "moules surgelées", "Mélasse de grenade": "vinaigre balsamique et une pincée de sucre",
  "Nouilles ramen": "nouilles chinoises", "Orecchiette": "penne", "Orzo": "coquillettes", "Paleron de bœuf": "bœuf à bourguignon",
  "Panais": "carotte", "Paneer": "tofu ferme", "Panko": "chapelure", "Pavé de thon": "pavé de saumon", "Pecorino": "parmesan",
  "Petits oignons grelots": "échalotes", "Piment d'Espelette": "paprika doux et une pointe de piment", "Pois gourmands": "haricots verts",
  "Ras el hanout": "cumin, coriandre moulue et cannelle", "Riz carnaroli": "riz arborio", "Safran": "curcuma, pour la couleur seulement",
  "Sauge": "thym", "Sumac": "zeste de citron", "Suprême de volaille fermière": "blanc de poulet", "Vinaigre de riz": "vinaigre de cidre",
  "Citron confit": "zeste de citron et une pincée de sel", "Confit de canard": "magret de canard",
  "Épaule d'agneau": "collier d'agneau", "Épaule de veau": "sauté de dinde", "Épices à colombo": "curry en poudre"
};
