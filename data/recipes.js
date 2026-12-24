/* ============================================================
   MIJOTE : BASE DE DONNÉES DES RECETTES
   costPerPerson est recalculé à partir de data/catalog.js (PRICES) au chargement.
   Quantités (baseQty) calculées pour 1 personne.
   Tags diet : sans-porc, halal, sans-lactose, sans-gluten, vegetarien, vegan
   Équipements : base, four, airfryer, micro-ondes, mixeur, vapeur
   difficulty : 1 facile, 2 intermédiaire, 3 avancé
   instructions : "Titre de l'étape|Texte" ; skills : techniques travaillées ; tips : astuces de chef
   course : plat (défaut), entree, dessert, petit-dejeuner ; variants et batch : voir en fin de fichier
   Les quantités écrites dans le texte des étapes sont pour 1 personne (comme baseQty).
   ============================================================ */
const T = { SP: "sans-porc", H: "halal", SL: "sans-lactose", SG: "sans-gluten", VG: "vegetarien", VN: "vegan" };
const i = (item, baseQty, unit = "g") => ({ item, baseQty, unit });
const RECIPES = [];

/* ---------- PROTÉINÉ / FITNESS ---------- */
RECIPES.push(
{
  id: "p01", name: "Poulet à la peau croustillante, riz pilaf, brocolis grillés et sauce citron", category: "proteine",
  diet: [T.SP, T.H], equipments: ["base"], prepTime: 15, cookTime: 30, difficulty: 2,
  costPerPerson: 3.4, calories: 650, protein: 43,
  skills: ["Riz pilaf", "Saisir une volaille côté peau", "Déglacer et monter au beurre"],
  ingredients: [i("Haut de cuisse de poulet désossé", 170), i("Riz basmati", 70), i("Oignon", 0.25, "pièce"), i("Bouillon de volaille (cube)", 0.25, "pièce"), i("Brocoli", 150), i("Citron", 0.5, "pièce"), i("Ail", 2, "gousse"), i("Thym", 0.5, "càc"), i("Beurre", 10), i("Huile d'olive", 15, "ml"), i("Persil plat", 5)],
  instructions: [
    "Mise en place|Sortir le poulet du réfrigérateur 15 minutes avant et l'éponger au papier absorbant : une peau sèche dore, une peau humide bout. Saler les deux faces. Émincer finement l'oignon, écraser les gousses d'ail avec le plat du couteau, détailler le brocoli en bouquets.",
    "Riz pilaf|Faire suer l'oignon 3 minutes dans un filet d'huile, sans coloration. Ajouter le riz non rincé et remuer 1 à 2 minutes jusqu'à ce que les grains deviennent translucides sur les bords : c'est le nacrage, il enrobe l'amidon de gras et garde les grains séparés. Verser 1,5 fois le volume du riz en bouillon chaud, couvrir et cuire 12 minutes à feu très doux sans remuer, puis 5 minutes hors du feu.",
    "Saisir côté peau|Chauffer 1 cuillère d'huile dans une poêle à feu moyen-vif. Poser le poulet côté peau et ne plus y toucher pendant 8 à 10 minutes : la peau se décolle d'elle-même quand elle est dorée. Appuyer avec une spatule les premières secondes pour qu'elle reste bien à plat.",
    "Finir la cuisson|Retourner, ajouter l'ail et le thym, baisser à feu moyen et cuire 6 à 8 minutes. Le poulet est cuit quand le jus qui s'écoule à la piqûre est clair (74 °C à cœur). Réserver peau vers le haut pour qu'elle reste croustillante.",
    "Brocolis grillés|Dans la même poêle, saisir les bouquets 4 minutes dans la graisse du poulet sans trop remuer pour les colorer, puis ajouter 3 cuillères à soupe d'eau et couvrir 2 minutes : ils finissent à la vapeur et restent croquants.",
    "Sauce minute|Retirer les brocolis. Verser le jus du citron et 4 cuillères à soupe d'eau, gratter les sucs collés au fond avec une spatule : c'est le déglaçage, tout le goût est là. Réduire de moitié, couper le feu et incorporer le beurre froid en remuant jusqu'à ce que la sauce devienne brillante.",
    "Dresser|Égrainer le riz à la fourchette avec le persil ciselé. Trancher le poulet, napper de sauce et servir avec les brocolis."
  ],
  tips: ["Si les morceaux se touchent dans la poêle, la vapeur les empêche de dorer : cuisez en deux fois si besoin.", "Le beurre se monte hors du feu. Trop chaud, il se sépare et la sauce devient grasse au lieu d'être liée."]
},
{
  id: "p02", name: "Bœuf sauté gingembre-ail façon wok, brocolis et riz jasmin", category: "proteine",
  diet: [T.SP, T.H, T.SL, T.SG], equipments: ["base"], prepTime: 20, cookTime: 15, difficulty: 2,
  costPerPerson: 4.4, calories: 590, protein: 41,
  skills: ["Couper une viande contre les fibres", "Velouter à la fécule", "Cuisson au wok à feu vif"],
  ingredients: [i("Bœuf à sauter", 140), i("Fécule de maïs", 8), i("Tamari (sauce soja sans gluten)", 20, "ml"), i("Miel", 1, "càc"), i("Gingembre frais", 10), i("Ail", 2, "gousse"), i("Brocoli", 150), i("Oignon vert", 1, "pièce"), i("Riz jasmin", 70), i("Huile neutre", 15, "ml"), i("Huile de sésame", 5, "ml"), i("Graines de sésame", 5)],
  instructions: [
    "Trancher la viande|Repérer le sens des fibres (les lignes parallèles sur la viande) et couper des lamelles de 3 mm perpendiculairement à elles : les fibres raccourcies rendent chaque bouchée tendre. Un passage de 15 minutes au congélateur avant facilite la découpe.",
    "Velouter|Mélanger le bœuf avec la moitié de la fécule, 1 cuillère de tamari et 1 cuillère d'huile neutre. Laisser 15 minutes : cette fine pellicule protège la viande de la chaleur violente et la garde juteuse.",
    "Sauce|Délayer le reste de fécule dans le reste du tamari, le miel et 4 cuillères à soupe d'eau. Râper le gingembre, hacher l'ail, séparer le blanc et le vert de l'oignon vert.",
    "Riz jasmin|Rincer le riz jusqu'à ce que l'eau soit presque claire, le cuire avec 1,3 fois son volume d'eau, couvert, 12 minutes à feu très doux puis 5 minutes hors du feu.",
    "Brocolis|Faire chauffer le wok à vide jusqu'à ce qu'il fume légèrement. Ajouter un filet d'huile, sauter les brocolis 2 minutes, verser 3 cuillères d'eau, couvrir 2 minutes, puis réserver.",
    "Saisir le bœuf|Remettre de l'huile, étaler la viande en une seule couche et ne pas y toucher 1 minute pour qu'elle colore, puis sauter 1 minute de plus. Elle doit rester rosée : elle finira dans la sauce.",
    "Assembler|Ajouter ail, gingembre et blanc d'oignon 30 secondes, remettre les brocolis, verser la sauce et mélanger 30 à 60 secondes jusqu'à ce qu'elle nappe et brille. Finir à l'huile de sésame, au vert d'oignon et aux graines. Servir sur le riz."
  ],
  tips: ["Le secret du wok : tout est coupé et prêt avant d'allumer le feu, la cuisson ne laisse pas le temps de préparer.", "Trop de viande d'un coup fait chuter la température : elle bout au lieu de saisir. Cuisez en deux fois pour plus de 2 personnes."]
},
{
  id: "p03", name: "Saumon laqué tamari-miel au four, riz vinaigré et concombre mariné", category: "proteine",
  diet: [T.SP, T.H, T.SL, T.SG], equipments: ["base", "four"], prepTime: 20, cookTime: 20, difficulty: 2,
  costPerPerson: 5.2, calories: 640, protein: 38,
  skills: ["Laquer au four", "Pickles express", "Assaisonner un riz"],
  ingredients: [i("Pavé de saumon", 130), i("Tamari (sauce soja sans gluten)", 20, "ml"), i("Miel", 2, "càc"), i("Gingembre frais", 5), i("Ail", 1, "gousse"), i("Riz jasmin", 70), i("Vinaigre de riz", 2, "càs"), i("Sucre", 1, "càc"), i("Concombre", 100), i("Avocat", 0.5, "pièce"), i("Oignon vert", 1, "pièce"), i("Graines de sésame", 5), i("Citron vert", 0.5, "pièce")],
  instructions: [
    "Pickles express|Couper le concombre en fines rondelles, les mélanger avec 1 cuillère de vinaigre de riz, la moitié du sucre et une pincée de sel. Laisser au frais : le sel et l'acidité les rendent croquants et acidulés en 15 minutes.",
    "Laque|Mélanger tamari, miel, gingembre râpé et ail écrasé. Réserver un tiers de cette laque pour la fin.",
    "Riz assaisonné|Cuire le riz rincé avec 1,3 fois son volume d'eau, couvert, 12 minutes puis 5 minutes de repos. Mélanger délicatement avec le reste du vinaigre de riz et du sucre, en soulevant à la spatule sans écraser les grains.",
    "Cuire le saumon|Préchauffer le four à 200 °C. Poser le saumon sur une plaque couverte de papier cuisson, badigeonner de laque et enfourner 10 minutes.",
    "Laquer|Badigeonner une seconde fois et passer 2 à 3 minutes sous le gril, en surveillant : le miel caramélise en quelques secondes. Le cœur doit rester légèrement nacré et se détacher en lamelles.",
    "Dresser|Répartir le riz, poser le saumon, les concombres égouttés et l'avocat tranché arrosé de citron vert. Napper de la laque réservée, parsemer de sésame et d'oignon vert."
  ],
  tips: ["Un saumon trop cuit devient sec et blanchâtre en surface : sortez-le dès que la chair s'effeuille sous la pression du doigt.", "Le gril change tout : la laque doit buller et brunir sur les bords, pas noircir."]
},
{
  id: "p04", name: "Escalope de dinde panée aux herbes, purée de patate douce et salade croquante", category: "proteine",
  diet: [T.SP, T.H, T.SL], equipments: ["base"], prepTime: 20, cookTime: 20, difficulty: 2,
  costPerPerson: 3.2, calories: 620, protein: 45,
  skills: ["Paner à l'anglaise", "Aplatir une escalope", "Purée lisse sans beurre"],
  ingredients: [i("Escalope de dinde", 150), i("Farine de blé", 15), i("Œuf", 0.5, "pièce"), i("Panko", 30), i("Persil plat", 5), i("Citron", 0.5, "pièce"), i("Patate douce", 250), i("Huile d'olive", 25, "ml"), i("Roquette", 40), i("Radis", 40), i("Moutarde", 1, "càc")],
  instructions: [
    "Purée|Éplucher la patate douce, la couper en cubes réguliers (même taille, même cuisson) et la cuire 15 minutes dans l'eau salée froide portée à ébullition. Elle est prête quand un couteau s'enfonce sans résistance.",
    "Aplatir|Placer l'escalope entre deux feuilles de papier cuisson et la taper avec le fond d'une casserole jusqu'à 1 cm d'épaisseur régulière : elle cuira uniformément et vite.",
    "Paner à l'anglaise|Préparer trois assiettes : farine, œuf battu salé, panko mélangé au persil haché et au zeste du citron. Passer l'escalope dans chacune en tapotant entre chaque étape. La farine sèche la surface, l'œuf colle, la chapelure croustille.",
    "Cuire|Chauffer 2 cuillères d'huile à feu moyen : une miette de pain doit grésiller vivement. Cuire 3 à 4 minutes par face sans bouger l'escalope, jusqu'à une panure bien dorée. Égoutter sur papier absorbant.",
    "Finir la purée|Égoutter la patate douce, l'écraser avec le reste d'huile, du sel et du poivre, puis fouetter 1 minute pour l'alléger.",
    "Salade|Trancher finement les radis, mélanger avec la roquette, la moutarde, un trait de jus de citron et un filet d'huile. Servir l'escalope avec un quartier de citron."
  ],
  tips: ["Une huile pas assez chaude fait boire la panure : elle devient grasse et molle.", "Le panko, chapelure japonaise en gros flocons, reste croustillant bien plus longtemps qu'une chapelure fine."]
},
{
  id: "p05", name: "Keftas de bœuf grillées, boulgour aux herbes et sauce yaourt-tahini", category: "proteine",
  diet: [T.SP, T.H], equipments: ["base"], prepTime: 25, cookTime: 15, difficulty: 2,
  costPerPerson: 4.0, calories: 680, protein: 42,
  skills: ["Assaisonner une farce", "Taboulé de boulgour", "Sauce émulsionnée au tahini"],
  ingredients: [i("Bœuf haché 15 % MG", 140), i("Oignon", 0.25, "pièce"), i("Persil plat", 15), i("Menthe fraîche", 5), i("Cumin moulu", 1, "càc"), i("Coriandre moulue", 0.5, "càc"), i("Paprika fumé", 0.5, "càc"), i("Boulgour", 60), i("Tomate", 100), i("Concombre", 60), i("Citron", 0.5, "pièce"), i("Yaourt grec", 60), i("Tahini", 10), i("Ail", 0.5, "gousse"), i("Huile d'olive", 15, "ml")],
  instructions: [
    "Boulgour|Verser le boulgour dans un saladier avec une pincée de sel, couvrir de son volume d'eau bouillante, couvrir et laisser gonfler 15 minutes.",
    "Farce|Râper l'oignon et presser le jus avec les mains (sinon les keftas se délitent). Mélanger avec le bœuf, la moitié du persil ciselé, les épices, sel et poivre. Pétrir 1 minute : la viande devient légèrement collante, c'est ce qui la fait tenir.",
    "Goûter|Cuire une noisette de farce à la poêle et la goûter pour ajuster sel et épices avant de tout façonner : c'est le réflexe des pros.",
    "Façonner|Avec les mains humides, former des boudins de 8 cm. Les réserver 10 minutes au frais pour qu'ils se raffermissent.",
    "Sauce|Fouetter le yaourt, le tahini, l'ail râpé et un trait de citron. Si elle épaissit (le tahini fige), ajouter de l'eau froide cuillère par cuillère jusqu'à une texture nappante.",
    "Griller|Chauffer une poêle ou un gril bien chaud légèrement huilé. Cuire les keftas 8 à 10 minutes en les tournant sur toutes les faces, jusqu'à ce qu'elles soient bien colorées et cuites à cœur.",
    "Taboulé|Égrainer le boulgour, ajouter tomate et concombre en petits dés, le reste du persil, la menthe, le jus de citron restant et l'huile. Rectifier le sel. Servir avec les keftas et la sauce."
  ],
  tips: ["Un taboulé libanais, c'est d'abord des herbes : n'hésitez pas à doubler le persil.", "Le bœuf haché se mange toujours cuit à cœur : contrairement à un steak entier, les bactéries de surface sont mélangées dans toute la masse."]
},
{
  id: "p06", name: "Cabillaud en croûte d'amandes et herbes, lentilles vertes à la moutarde", category: "proteine",
  diet: [T.SP, T.H, T.SL, T.SG], equipments: ["base", "four"], prepTime: 20, cookTime: 30, difficulty: 2,
  costPerPerson: 4.8, calories: 560, protein: 44,
  skills: ["Croûte sans chapelure", "Lentilles fermes", "Vinaigrette chaude"],
  ingredients: [i("Dos de cabillaud", 150), i("Amandes", 20), i("Persil plat", 10), i("Citron", 0.5, "pièce"), i("Moutarde", 2, "càc"), i("Lentilles vertes", 70), i("Carotte", 60), i("Échalote", 1, "pièce"), i("Laurier", 1, "feuille"), i("Vinaigre de cidre", 1, "càs"), i("Huile d'olive", 20, "ml")],
  instructions: [
    "Lentilles|Rincer les lentilles, les couvrir de 3 fois leur volume d'eau froide avec la feuille de laurier, porter à frémissement et cuire 20 à 25 minutes sans saler : le sel en début de cuisson durcit leur peau. Elles doivent rester entières et légèrement fermes.",
    "Brunoise|Pendant ce temps, tailler la carotte en tout petits dés de 3 mm (une brunoise) et ciseler l'échalote. Les faire suer 4 minutes dans un filet d'huile.",
    "Croûte|Hacher grossièrement les amandes et le persil, ajouter le zeste du citron, sel, poivre et 1 cuillère d'huile pour obtenir une pâte granuleuse.",
    "Cuire le poisson|Préchauffer le four à 200 °C. Saler le cabillaud, le badigeonner d'une cuillère de moutarde, presser la croûte dessus et enfourner 10 à 12 minutes. Il est cuit quand la chair devient opaque et se sépare en feuillets.",
    "Vinaigrette chaude|Égoutter les lentilles, les ajouter à la brunoise avec le vinaigre, le reste de moutarde et d'huile, saler. Chaudes, elles absorbent l'assaisonnement bien mieux que froides.",
    "Dresser|Servir le poisson sur les lentilles avec un trait de jus de citron."
  ],
  tips: ["La moutarde sert de colle à la croûte et apporte du peps sans masquer le poisson.", "Le cabillaud continue de cuire quelques minutes hors du four : sortez-le juste avant qu'il ne soit parfait."]
},
{
  id: "p07", name: "Poulet tandoori rôti, riz au curcuma et raïta concombre-menthe", category: "proteine",
  diet: [T.SP, T.H, T.SG], equipments: ["base", "four"], prepTime: 20, cookTime: 25, difficulty: 2,
  costPerPerson: 3.6, calories: 620, protein: 48,
  skills: ["Marinade lactique", "Rôtir à haute température", "Riz parfumé aux épices entières"],
  ingredients: [i("Blanc de poulet", 160), i("Yaourt grec", 90), i("Garam masala", 1, "càc"), i("Paprika fumé", 1, "càc"), i("Curcuma", 0.5, "càc"), i("Gingembre frais", 8), i("Ail", 1, "gousse"), i("Citron", 0.5, "pièce"), i("Riz basmati", 70), i("Oignon", 0.25, "pièce"), i("Concombre", 80), i("Menthe fraîche", 5), i("Huile neutre", 10, "ml")],
  instructions: [
    "Mariner|Entailler le poulet de trois coups de couteau. Mélanger les deux tiers du yaourt avec garam masala, paprika, la moitié du curcuma, gingembre et ail râpés, jus de citron et sel. Enrober et laisser au moins 30 minutes (idéalement la veille) : l'acidité du yaourt attendrit la viande en douceur.",
    "Rôtir|Préchauffer le four à 230 °C. Poser le poulet sur une grille au-dessus d'une plaque pour que l'air circule. Rôtir 18 à 22 minutes : les bords doivent noircir légèrement, comme dans un four tandoor.",
    "Riz au curcuma|Faire revenir l'oignon émincé dans l'huile 3 minutes, ajouter le reste de curcuma 20 secondes (les épices libèrent leurs arômes dans le gras), puis le riz rincé. Mouiller de 1,5 fois son volume d'eau salée, couvrir et cuire 12 minutes à feu doux, puis 5 minutes de repos.",
    "Raïta|Râper le concombre, le presser dans un torchon pour retirer l'eau, mélanger avec le reste du yaourt, la menthe ciselée et une pincée de sel.",
    "Reposer et servir|Laisser reposer le poulet 5 minutes avant de le trancher pour que les jus se répartissent. Servir avec le riz et la raïta bien froide."
  ],
  tips: ["Le contraste chaud-épicé et froid-frais est la clé du plat : gardez la raïta au réfrigérateur jusqu'au dernier moment.", "Sans grille, surélevez le poulet sur des rondelles d'oignon : il ne baignera pas dans son jus."]
},
{
  id: "p08", name: "Chili con carne mijoté, riz et crème au citron vert", category: "proteine",
  diet: [T.SP, T.H, T.SG], equipments: ["base"], prepTime: 15, cookTime: 50, difficulty: 2,
  costPerPerson: 3.5, calories: 690, protein: 44,
  skills: ["Torréfier des épices", "Mijotage long", "Équilibrer acidité et sucre"],
  ingredients: [i("Bœuf haché 15 % MG", 140), i("Oignon", 0.5, "pièce"), i("Poivron rouge", 0.5, "pièce"), i("Ail", 2, "gousse"), i("Cumin moulu", 1, "càc"), i("Paprika fumé", 1, "càc"), i("Origan", 0.5, "càc"), i("Concentré de tomate", 1, "càs"), i("Tomates concassées", 150), i("Haricots rouges (boîte)", 100), i("Riz basmati", 60), i("Yaourt grec", 40), i("Citron vert", 0.5, "pièce"), i("Coriandre fraîche", 5), i("Huile d'olive", 10, "ml")],
  instructions: [
    "Saisir le bœuf|Chauffer l'huile dans une cocotte à feu vif. Étaler la viande et la laisser colorer 3 minutes sans remuer avant de l'émietter : la croûte brune (réaction de Maillard) donne la profondeur du chili. Réserver.",
    "Base aromatique|Dans la même cocotte, faire revenir l'oignon et le poivron en dés 6 minutes, puis l'ail 1 minute.",
    "Épices et concentré|Ajouter cumin, paprika, origan et concentré de tomate. Remuer 1 minute jusqu'à ce que le concentré fonce : il perd son goût de métal et devient sucré.",
    "Mijoter|Remettre la viande, les tomates et {100 ml} d'eau. Couvrir à moitié et laisser frémir 30 minutes, puis ajouter les haricots rincés et poursuivre 10 minutes. Goûter : un trait de citron vert et une pincée de sucre équilibrent l'acidité si besoin.",
    "Riz|Cuire le riz rincé dans 1,5 fois son volume d'eau salée, couvert, 12 minutes à feu très doux, puis 5 minutes de repos hors du feu sans soulever le couvercle.",
    "Crème au citron vert|Mélanger le yaourt avec le zeste et un peu de jus de citron vert. Servir le chili sur le riz, avec une cuillère de crème et la coriandre."
  ],
  tips: ["Le chili est meilleur réchauffé le lendemain : les épices ont le temps de se fondre.", "Le concentré de tomate « pincé » (cuit dans le gras) est un réflexe de chef dans toutes les sauces tomate."]
},
{
  id: "p09", name: "Omelette baveuse au comté, champignons poêlés et salade à la moutarde", category: "proteine",
  diet: [T.SP, T.H, T.SG, T.VG], equipments: ["base"], prepTime: 10, cookTime: 15, difficulty: 2,
  costPerPerson: 2.6, calories: 520, protein: 32,
  skills: ["Omelette roulée baveuse", "Poêler des champignons", "Vinaigrette émulsionnée"],
  ingredients: [i("Œuf", 3, "pièce"), i("Beurre", 15), i("Comté", 30), i("Champignons de Paris", 150), i("Échalote", 0.5, "pièce"), i("Ciboulette", 5), i("Salade verte", 60), i("Moutarde", 1, "càc"), i("Vinaigre de cidre", 1, "càc"), i("Huile d'olive", 15, "ml")],
  instructions: [
    "Champignons|Émincer les champignons. Les saisir à feu vif dans une poêle chaude avec un filet d'huile, sans sel : salés trop tôt, ils rendent leur eau et bouillent. Quand ils sont dorés (5 minutes), ajouter l'échalote ciselée, saler, poivrer. Réserver.",
    "Vinaigrette|Dans un bol, fouetter la moutarde, le vinaigre et le sel, puis verser l'huile en filet en fouettant : la moutarde lie l'huile et le vinaigre en une sauce crémeuse.",
    "Battre les œufs|Battre les œufs à la fourchette avec sel et poivre, juste assez pour mélanger blancs et jaunes, sans les faire mousser.",
    "Cuire|Chauffer une poêle antiadhésive à feu moyen, ajouter le beurre. Quand il mousse sans brunir, verser les œufs. Remuer vivement avec une spatule en secouant la poêle 30 secondes, puis laisser prendre 30 secondes : le dessus doit rester crémeux.",
    "Garnir et rouler|Parsemer de comté râpé et de la moitié des champignons, incliner la poêle et rouler l'omelette sur elle-même vers le bord. La faire glisser dans l'assiette.",
    "Servir|Ajouter le reste des champignons et la ciboulette. Assaisonner la salade au dernier moment pour qu'elle reste croquante."
  ],
  tips: ["Une omelette réussie ne colore pas : si elle brunit, le feu est trop fort.", "La chaleur résiduelle finit la cuisson : sortez-la toujours un peu avant qu'elle vous semble prête."]
},
{
  id: "p10", name: "Aiguillettes de poulet yaourt-citron à l'air fryer, grenailles et sauce verte", category: "proteine",
  diet: [T.SP, T.H, T.SG], equipments: ["airfryer"], prepTime: 20, cookTime: 25, difficulty: 1,
  costPerPerson: 3.4, calories: 560, protein: 46,
  skills: ["Marinade au yaourt", "Cuisson en deux temps à l'air fryer", "Sauce aux herbes"],
  ingredients: [i("Blanc de poulet", 160), i("Yaourt grec", 90), i("Citron", 0.5, "pièce"), i("Ail", 1, "gousse"), i("Paprika doux", 1, "càc"), i("Pomme de terre grenaille", 220), i("Huile d'olive", 15, "ml"), i("Persil plat", 10), i("Ciboulette", 5), i("Câpres", 1, "càs")],
  instructions: [
    "Mariner|Couper le poulet en aiguillettes. Mélanger la moitié du yaourt avec le zeste et la moitié du jus de citron, l'ail écrasé, le paprika et du sel. Enrober et laisser 20 minutes minimum.",
    "Précuire les pommes de terre|Couper les grenailles en deux, les enrober de la moitié de l'huile, sel et poivre. Cuire 12 minutes à 200 °C en secouant le panier à mi-parcours.",
    "Sauce verte|Hacher finement persil, ciboulette et câpres. Mélanger avec le reste du yaourt, d'huile et de jus de citron. Saler : elle doit être vive et acidulée.",
    "Cuire le poulet|Égoutter l'excès de marinade (sinon elle brûle) et ajouter le poulet sur les pommes de terre. Poursuivre 10 à 12 minutes à 190 °C en retournant à mi-cuisson, jusqu'à des bords grillés et un cœur cuit sans rose.",
    "Servir|Dresser le poulet et les grenailles, napper de sauce verte."
  ],
  tips: ["Ne surchargez pas le panier : l'air doit circuler autour de chaque morceau, sinon tout cuit à la vapeur.", "Les câpres apportent le sel et l'acidité qui réveillent la sauce : rincez-les si elles sont au sel."]
},
{
  id: "p11", name: "Saumon vapeur au gingembre, riz, épinards et sauce tamari-sésame", category: "proteine",
  diet: [T.SP, T.H, T.SL, T.SG], equipments: ["vapeur"], prepTime: 10, cookTime: 25, difficulty: 1,
  costPerPerson: 5.0, calories: 580, protein: 36,
  skills: ["Cuisson vapeur douce", "Sauce sans cuisson", "Parfumer à l'huile chaude"],
  ingredients: [i("Pavé de saumon", 130), i("Riz jasmin", 70), i("Épinards frais", 120), i("Gingembre frais", 10), i("Oignon vert", 1, "pièce"), i("Tamari (sauce soja sans gluten)", 15, "ml"), i("Vinaigre de riz", 1, "càc"), i("Huile de sésame", 5, "ml"), i("Huile neutre", 10, "ml"), i("Graines de sésame", 5)],
  instructions: [
    "Riz|Rincer le riz, le mettre dans la cuve du cuiseur avec l'eau indiquée par la notice et lancer la cuisson.",
    "Aromates|Tailler le gingembre en très fines allumettes et l'oignon vert en longs filaments.",
    "Vapeur douce|Saler le saumon, le poser dans le panier sur la moitié du gingembre. Cuire 8 à 10 minutes : la chair doit rester juste nacrée au centre. Ajouter les épinards dans le panier pour les 2 dernières minutes.",
    "Sauce|Mélanger tamari, vinaigre de riz et huile de sésame.",
    "Huile grésillante|Disposer le reste de gingembre et l'oignon vert sur le saumon. Chauffer l'huile neutre jusqu'à ce qu'elle frémisse et la verser dessus : elle grésille et libère instantanément les arômes, une technique cantonaise.",
    "Servir|Napper de sauce, parsemer de sésame et servir avec le riz et les épinards."
  ],
  tips: ["La vapeur est la cuisson la plus tolérante pour le poisson, mais quelques minutes de trop suffisent à le dessécher.", "Le coup d'huile chaude transforme un plat vapeur sage en plat parfumé : ne le sautez pas."]
},
{
  id: "p12", name: "Steak haché façon bistrot, sauce échalote et pommes grenaille sautées", category: "proteine",
  diet: [T.SP, T.H, T.SG], equipments: ["base"], prepTime: 15, cookTime: 30, difficulty: 2,
  costPerPerson: 4.2, calories: 700, protein: 40,
  skills: ["Façonner un steak", "Sauce de déglaçage", "Pommes sautées"],
  ingredients: [i("Bœuf haché 15 % MG", 160), i("Échalote", 1.5, "pièce"), i("Vinaigre de cidre", 1, "càs"), i("Crème liquide 30 %", 30, "ml"), i("Moutarde à l'ancienne", 1, "càc"), i("Pomme de terre grenaille", 220), i("Haricots verts", 120), i("Beurre", 15), i("Huile d'olive", 15, "ml"), i("Persil plat", 5), i("Thym", 0.5, "càc")],
  instructions: [
    "Pommes de terre|Couper les grenailles en deux, les cuire 8 minutes à l'eau bouillante salée, égoutter et laisser sécher à l'air 5 minutes.",
    "Façonner|Former le steak sans trop le tasser (un steak compressé devient caoutchouteux), sur 2 cm d'épaisseur. Creuser légèrement le centre avec le pouce : il ne gonflera pas en boule à la cuisson. Saler juste avant de cuire.",
    "Sauter les pommes de terre|Les faire dorer face coupée dans l'huile et la moitié du beurre à feu moyen-vif 10 minutes, ajouter le thym, saler.",
    "Haricots verts|Les cuire 6 minutes dans l'eau bouillante salée, puis les plonger dans l'eau glacée : ils restent vert vif et croquants. Les réchauffer au moment de servir.",
    "Cuire le steak|Poêle très chaude, filet d'huile, 3 minutes par face pour former la croûte, puis feu moyen et 2 à 3 minutes de plus par face. Un steak haché se mange cuit à cœur (plus de rose au centre, jus clair, 70 °C) : le hachage répartit dans toute la masse les bactéries de la surface. Réserver sur une assiette.",
    "Sauce échalote|Baisser le feu, faire fondre l'échalote ciselée dans le reste de beurre 2 minutes, déglacer au vinaigre en grattant les sucs, réduire presque à sec, ajouter la crème et la moutarde. Laisser réduire jusqu'à ce que la sauce nappe la cuillère.",
    "Servir|Napper le steak, ajouter le jus rendu sur l'assiette dans la sauce, servir avec les pommes et les haricots persillés."
  ],
  tips: ["Le bain glacé (blanchir puis rafraîchir) fixe la chlorophylle : technique de base pour tous les légumes verts.", "Les sucs bruns au fond de la poêle sont la base de la sauce : ne lavez jamais la poêle entre la viande et la sauce."]
},
{
  id: "p13", name: "Poulet satay mariné, sauce cacahuète et riz jasmin", category: "proteine",
  diet: [T.SP, T.H, T.SL, T.SG], equipments: ["base"], prepTime: 20, cookTime: 20, difficulty: 2,
  costPerPerson: 3.5, calories: 680, protein: 47,
  skills: ["Marinade sucrée-salée", "Sauce cacahuète", "Griller à la poêle"],
  ingredients: [i("Blanc de poulet", 160), i("Tamari (sauce soja sans gluten)", 20, "ml"), i("Curry en poudre", 1, "càc"), i("Curcuma", 0.25, "càc"), i("Miel", 1, "càc"), i("Ail", 1, "gousse"), i("Beurre de cacahuète", 25), i("Lait de coco", 50, "ml"), i("Citron vert", 0.5, "pièce"), i("Riz jasmin", 70), i("Concombre", 80), i("Coriandre fraîche", 5), i("Cacahuètes", 10), i("Huile neutre", 10, "ml")],
  instructions: [
    "Mariner|Couper le poulet en lanières fines. Mélanger avec la moitié du tamari, le curry, le curcuma, le miel et l'ail râpé. Laisser 20 minutes.",
    "Riz|Cuire le riz rincé avec 1,3 fois son volume d'eau, couvert, 12 minutes puis 5 minutes de repos.",
    "Sauce cacahuète|Dans une petite casserole à feu doux, fouetter beurre de cacahuète, lait de coco, le reste du tamari et le jus de citron vert. Chauffer 2 minutes : elle doit être lisse et nappante. Allonger d'eau si elle est trop épaisse.",
    "Griller|Chauffer l'huile dans une poêle à feu vif et cuire le poulet en une couche, 3 minutes par face : le miel de la marinade caramélise et donne des bords grillés.",
    "Servir|Dresser le riz, le poulet, le concombre en bâtonnets, napper de sauce et parsemer de cacahuètes concassées et de coriandre."
  ],
  tips: ["Avec des piques en bois trempées 20 minutes dans l'eau, vous obtenez de vraies brochettes satay.", "Goûtez la sauce : elle doit être à la fois salée, sucrée, acide et grasse. Ajustez avec tamari, miel ou citron vert."]
},
{
  id: "p14", name: "Escalope de dinde piccata au citron et câpres, tagliatelles au persil", category: "proteine",
  diet: [T.SP, T.H], equipments: ["base"], prepTime: 15, cookTime: 15, difficulty: 2,
  costPerPerson: 3.3, calories: 630, protein: 46,
  skills: ["Fariner pour saisir", "Sauce au beurre et citron", "Lier des pâtes à l'eau de cuisson"],
  ingredients: [i("Escalope de dinde", 150), i("Farine de blé", 10), i("Tagliatelles", 80), i("Citron", 0.5, "pièce"), i("Câpres", 1, "càs"), i("Ail", 1, "gousse"), i("Bouillon de volaille (cube)", 0.25, "pièce"), i("Beurre", 15), i("Huile d'olive", 10, "ml"), i("Persil plat", 10)],
  instructions: [
    "Préparer|Aplatir l'escalope à 7 mm entre deux feuilles de papier cuisson. Saler, poivrer, la fariner légèrement et tapoter pour retirer l'excès : la farine aide à dorer et épaissira la sauce. Dissoudre le bouillon dans {100 ml} d'eau chaude.",
    "Pâtes|Cuire les tagliatelles dans une grande eau bien salée. Garder une louche d'eau de cuisson.",
    "Saisir|Chauffer l'huile et un tiers du beurre à feu moyen-vif. Cuire l'escalope 2 à 3 minutes par face jusqu'à une belle couleur blonde. Réserver.",
    "Sauce piccata|Faire revenir l'ail émincé 30 secondes, verser le bouillon et le jus du citron, gratter le fond. Réduire de moitié, ajouter les câpres, puis hors du feu le reste du beurre froid en remuant : la sauce devient brillante et onctueuse.",
    "Lier les pâtes|Mélanger les tagliatelles égouttées avec la moitié du persil, un peu de sauce et un trait d'eau de cuisson : l'amidon de l'eau lie le tout.",
    "Servir|Remettre l'escalope 30 secondes dans la sauce pour la réchauffer, servir sur les pâtes avec le reste du persil."
  ],
  tips: ["Une fine couche de farine suffit : trop épaisse, elle devient pâteuse.", "Le duo citron-câpres-beurre est un classique italo-américain : il fonctionne aussi avec du veau ou du poisson blanc."]
},
{
  id: "p15", name: "Boulettes de dinde à l'air fryer, sauce tomate mijotée et orzo", category: "proteine",
  diet: [T.SP, T.H, T.SL], equipments: ["base", "airfryer"], prepTime: 20, cookTime: 30, difficulty: 2,
  costPerPerson: 3.2, calories: 640, protein: 45,
  skills: ["Boulettes moelleuses (panade)", "Sauce tomate de base", "Cuisson des pâtes courtes"],
  ingredients: [i("Dinde hachée", 150), i("Pain de mie", 0.5, "tranche"), i("Œuf", 0.25, "pièce"), i("Ail", 2, "gousse"), i("Persil plat", 5), i("Origan", 0.5, "càc"), i("Tomates concassées", 200), i("Oignon", 0.25, "pièce"), i("Basilic frais", 5), i("Orzo", 70), i("Huile d'olive", 15, "ml"), i("Sucre", 0.25, "càc")],
  instructions: [
    "Panade|Émietter le pain de mie et le tremper 5 minutes dans 2 cuillères d'eau. Cette panade garde l'humidité à l'intérieur : la dinde, très maigre, reste moelleuse.",
    "Farce|Mélanger la dinde, la panade, l'œuf battu, une gousse d'ail râpée, le persil, l'origan, sel et poivre. Former des boulettes de 3 cm avec les mains humides.",
    "Sauce tomate|Faire revenir l'oignon finement ciselé dans l'huile 5 minutes, ajouter l'autre gousse d'ail 1 minute, puis les tomates, le sucre et une pincée de sel. Laisser mijoter 20 minutes à feu doux, à demi couvert, jusqu'à ce qu'elle épaississe.",
    "Air fryer|Cuire les boulettes à 190 °C 10 à 12 minutes en secouant à mi-cuisson, jusqu'à ce qu'elles soient dorées.",
    "Mijoter ensemble|Plonger les boulettes dans la sauce 5 minutes : elles s'imprègnent et finissent de cuire. Ajouter le basilic déchiré hors du feu.",
    "Orzo|Cuire l'orzo dans l'eau salée selon le paquet, égoutter, arroser d'un filet d'huile. Servir avec les boulettes en sauce."
  ],
  tips: ["La pincée de sucre corrige l'acidité des tomates en conserve, surtout hors saison.", "Le basilic se met toujours à la fin : cuit, il perd son parfum et noircit."]
},
{
  id: "p16", name: "Poulet sauté au basilic thaï façon kra pao, œuf frit croustillant et riz", category: "proteine",
  diet: [T.SP, T.H, T.SL, T.SG], equipments: ["base"], prepTime: 15, cookTime: 15, difficulty: 2,
  costPerPerson: 3.4, calories: 650, protein: 46,
  skills: ["Hacher au couteau", "Œuf frit à la thaïlandaise", "Sauce d'assaisonnement asiatique"],
  ingredients: [i("Haut de cuisse de poulet désossé", 150), i("Ail", 3, "gousse"), i("Piment d'Espelette", 0.5, "càc"), i("Haricots verts", 60), i("Sauce nuoc-mâm", 1, "càc"), i("Tamari (sauce soja sans gluten)", 10, "ml"), i("Sucre", 0.5, "càc"), i("Basilic frais", 10), i("Œuf", 1, "pièce"), i("Riz jasmin", 70), i("Huile neutre", 30, "ml")],
  instructions: [
    "Hacher|Hacher grossièrement le poulet au couteau (plus de texture qu'une viande hachée industrielle). Écraser l'ail, couper les haricots en petits tronçons.",
    "Riz|Cuire le riz rincé avec 1,3 fois son volume d'eau, couvert, 12 minutes puis 5 minutes de repos.",
    "Sauce|Mélanger nuoc-mâm, tamari, sucre et 1 cuillère d'eau.",
    "Œuf frit|Chauffer 2 cuillères d'huile dans une petite poêle jusqu'à ce qu'elle frémisse. Casser l'œuf : les bords gonflent et deviennent dentelés et croustillants. Arroser le blanc d'huile chaude à la cuillère 1 minute, jaune coulant. Égoutter.",
    "Sauter|Dans un wok très chaud avec le reste d'huile, faire sauter l'ail et le piment 20 secondes, puis le poulet 4 minutes à feu vif, les haricots 2 minutes.",
    "Finir|Verser la sauce, remuer 30 secondes, couper le feu et incorporer le basilic qui doit juste flétrir. Servir sur le riz, l'œuf posé dessus."
  ],
  tips: ["Le nuoc-mâm sent fort cru mais apporte une profondeur salée incomparable une fois cuit.", "Le basilic thaï (anisé) est l'idéal si vous le trouvez en épicerie asiatique."]
}
);

/* ---------- FAST-FOOD MAISON / CONFORT ---------- */
RECIPES.push(
{
  id: "f01", name: "Smash burger maison, oignons caramélisés, sauce burger et frites au four", category: "fastfood",
  diet: [T.SP, T.H], equipments: ["base", "four"], prepTime: 25, cookTime: 40, difficulty: 2,
  costPerPerson: 4.8, calories: 920, protein: 42,
  skills: ["Smash (écraser pour caraméliser)", "Oignons caramélisés", "Frites croustillantes au four"],
  ingredients: [i("Bœuf haché 15 % MG", 150), i("Pain à burger", 1, "pièce"), i("Cheddar", 30, "g"), i("Oignon", 0.5, "pièce"), i("Pomme de terre", 250), i("Fécule de maïs", 5), i("Salade verte", 15), i("Cornichons", 20), i("Mayonnaise", 15), i("Ketchup", 10), i("Moutarde", 0.5, "càc"), i("Paprika fumé", 0.5, "càc"), i("Huile d'olive", 20, "ml"), i("Beurre", 5)],
  instructions: [
    "Frites|Couper les pommes de terre en bâtonnets de 1 cm, les rincer à l'eau froide jusqu'à ce qu'elle soit claire (on retire l'amidon de surface), puis bien sécher. Enrober de fécule, huile, paprika et sel. Étaler sans qu'elles se touchent sur une plaque et cuire 35 minutes à 220 °C en retournant à mi-cuisson.",
    "Oignons caramélisés|Émincer finement l'oignon, le cuire à feu doux dans un filet d'huile et une pincée de sel 20 minutes en remuant de temps en temps. Il doit devenir brun doré et fondant : c'est le sucre naturel qui caramélise lentement. Ajouter une cuillère d'eau s'il accroche.",
    "Sauce burger|Mélanger mayonnaise, ketchup, moutarde et la moitié des cornichons hachés finement.",
    "Préparer la viande|Diviser le bœuf en deux boules par burger, de 75 g chacune, sans les tasser. Les garder au frais jusqu'à la cuisson : une viande froide se smashe mieux.",
    "Smasher|Chauffer une poêle en fonte à sec jusqu'à ce qu'elle fume. Poser une boule, la recouvrir d'un carré de papier cuisson et l'écraser fermement avec une casserole jusqu'à 7 mm d'épaisseur. Saler. Laisser 2 minutes sans toucher : une croûte brune se forme sur toute la surface.",
    "Finir|Gratter le steak avec une spatule fine pour garder la croûte, retourner, poser le cheddar, cuire 1 minute. Superposer les deux steaks.",
    "Monter|Toaster le pain beurré côté coupé. Sauce, salade, steaks au fromage, oignons caramélisés, cornichons, chapeau. Servir avec les frites."
  ],
  tips: ["Le smash ne marche qu'une fois, dans les 30 premières secondes : après, on chasse le jus au lieu de créer la croûte.", "Deux steaks fins valent mieux qu'un épais : deux fois plus de surface caramélisée."]
},
{
  id: "f02", name: "Burger de poulet croustillant mariné au babeurre maison et coleslaw", category: "fastfood",
  diet: [T.SP, T.H], equipments: ["airfryer"], prepTime: 30, cookTime: 15, difficulty: 2,
  costPerPerson: 4.0, calories: 820, protein: 48,
  skills: ["Babeurre maison", "Panure double", "Coleslaw croquant"],
  ingredients: [i("Haut de cuisse de poulet désossé", 150), i("Lait", 60, "ml"), i("Citron", 0.5, "pièce"), i("Farine de blé", 35), i("Fécule de maïs", 10), i("Paprika fumé", 1, "càc"), i("Ail en poudre", 0.5, "càc"), i("Pain à burger", 1, "pièce"), i("Chou blanc", 70), i("Carotte", 40), i("Mayonnaise", 20), i("Vinaigre de cidre", 1, "càc"), i("Cornichons", 15), i("Huile neutre", 15, "ml")],
  instructions: [
    "Babeurre maison|Mélanger le lait avec 1 cuillère à soupe de jus de citron : il caille légèrement en 5 minutes. Y plonger le poulet salé et laisser 30 minutes (ou une nuit). L'acidité douce attendrit la viande sans la rendre farineuse.",
    "Coleslaw|Émincer le chou très finement, râper la carotte, saler et laisser 10 minutes, puis presser pour retirer l'eau. Mélanger avec la moitié de la mayonnaise, le vinaigre et du poivre.",
    "Panure|Mélanger farine, fécule, paprika, ail en poudre et sel. Ajouter 1 cuillère de babeurre et frotter entre les doigts pour créer de petits grumeaux : ce sont eux qui donnent le croustillant irrégulier.",
    "Paner|Égoutter le poulet, le presser fermement dans la panure, le replonger dans le babeurre et repaner une seconde fois. Laisser reposer 5 minutes : la panure s'hydrate et tient à la cuisson.",
    "Cuire|Badigeonner généreusement d'huile toutes les faces (sans gras, la farine reste blanche et sèche). Air fryer à 190 °C, 14 à 16 minutes en retournant à mi-cuisson.",
    "Monter|Toaster le pain, tartiner du reste de mayonnaise, ajouter le poulet, les cornichons et le coleslaw."
  ],
  tips: ["Le haut de cuisse reste juteux même un peu trop cuit, contrairement au blanc : c'est le choix des vrais chicken burgers.", "Si des zones farineuses restent blanches, vaporisez-les d'huile et prolongez de 2 minutes."]
},
{
  id: "f03", name: "Tacos de poulet aux agrumes, pico de gallo et oignons rouges pickles", category: "fastfood",
  diet: [T.SP, T.H], equipments: ["base"], prepTime: 25, cookTime: 15, difficulty: 2,
  costPerPerson: 3.8, calories: 690, protein: 42,
  skills: ["Marinade aux agrumes", "Pickles rapides", "Salsa crue"],
  ingredients: [i("Haut de cuisse de poulet désossé", 150), i("Orange", 0.5, "pièce"), i("Citron vert", 1, "pièce"), i("Cumin moulu", 1, "càc"), i("Paprika fumé", 1, "càc"), i("Origan", 0.5, "càc"), i("Ail", 1, "gousse"), i("Tortilla de blé", 3, "pièce"), i("Oignon rouge", 0.5, "pièce"), i("Vinaigre de cidre", 2, "càs"), i("Sucre", 1, "càc"), i("Tomate", 100), i("Coriandre fraîche", 10), i("Avocat", 0.5, "pièce"), i("Huile d'olive", 15, "ml")],
  instructions: [
    "Pickles|Émincer finement la moitié de l'oignon rouge, couvrir de vinaigre, sucre, une pincée de sel et 2 cuillères d'eau chaude. En 20 minutes, il devient rose vif, croquant et acidulé.",
    "Mariner|Mélanger le jus de l'orange et d'un demi-citron vert, cumin, paprika, origan, ail râpé, huile et sel. Y mettre le poulet 20 minutes (pas plus de 2 heures : l'acide finirait par cuire la surface).",
    "Pico de gallo|Couper la tomate épépinée en petits dés, ciseler le reste de l'oignon et la coriandre, assaisonner avec le jus du demi-citron vert restant et du sel.",
    "Griller|Poêle très chaude, cuire le poulet égoutté 5 minutes par face : le sucre de l'orange noircit légèrement les bords. Laisser reposer 3 minutes puis trancher finement.",
    "Tortillas|Les réchauffer 20 secondes par face dans une poêle sèche, jusqu'à quelques taches brunes. Les garder dans un torchon.",
    "Garnir|Poulet, avocat en lamelles, pico de gallo, oignons pickles et coriandre."
  ],
  tips: ["Retirer les pépins de la tomate évite une salsa aqueuse qui détrempe la tortille.", "Les pickles d'oignon se gardent une semaine au réfrigérateur et relèvent n'importe quel plat."]
},
{
  id: "f04", name: "Pizza margherita croustillante, cuisson poêle puis gril", category: "fastfood",
  diet: [T.SP, T.H, T.VG], equipments: ["base", "four"], prepTime: 20, cookTime: 15, difficulty: 2,
  costPerPerson: 2.9, calories: 760, protein: 30,
  skills: ["Étaler une pâte à la main", "Sauce tomate crue", "Cuisson poêle et gril"],
  ingredients: [i("Pâte à pizza", 180), i("Tomates concassées", 80), i("Ail", 0.5, "gousse"), i("Origan", 0.5, "càc"), i("Mozzarella", 90), i("Basilic frais", 5), i("Parmesan", 10), i("Huile d'olive", 15, "ml")],
  instructions: [
    "Préparer|Sortir la pâte 30 minutes avant : froide, elle se rétracte. Préchauffer le four en position gril au maximum. Égoutter la mozzarella et la déchirer en morceaux sur du papier absorbant.",
    "Sauce crue|Mélanger les tomates, l'ail râpé, l'origan, du sel et un filet d'huile. Ne pas la cuire : elle cuit sur la pizza et garde sa fraîcheur.",
    "Étaler|Sur un plan fariné, aplatir la pâte du bout des doigts en partant du centre, en laissant un bourrelet de 1,5 cm. Éviter le rouleau, qui chasse l'air des bords.",
    "Cuire la base|Chauffer une grande poêle allant au four à feu vif. Y poser la pâte, garnir rapidement de sauce en fine couche puis de mozzarella. Cuire 3 à 4 minutes : le dessous doit être doré et tacheté.",
    "Gril|Glisser la poêle sous le gril 3 à 5 minutes, jusqu'à ce que le bord gonfle et que le fromage bulle avec quelques taches brunes.",
    "Finir|Basilic frais, parmesan râpé et un filet d'huile d'olive crue."
  ],
  tips: ["Un four domestique ne chauffe pas assez pour une vraie pizza : la poêle brûlante remplace la pierre, le gril remplace la voûte.", "Trop de sauce ou une mozzarella mal égouttée, et le centre reste détrempé."]
},
{
  id: "f05", name: "Croque-monsieur à la béchamel maison et salade vinaigrette", category: "fastfood",
  diet: [], equipments: ["base", "four"], prepTime: 15, cookTime: 15, difficulty: 2,
  costPerPerson: 2.6, calories: 690, protein: 32,
  skills: ["Roux et béchamel", "Gratiner"],
  ingredients: [i("Pain de mie", 2, "tranche"), i("Jambon blanc", 1, "tranche"), i("Comté", 40), i("Beurre", 15), i("Farine de blé", 8), i("Lait", 80, "ml"), i("Muscade", 0.25, "càc"), i("Moutarde", 1, "càc"), i("Salade verte", 60), i("Vinaigre de cidre", 1, "càc"), i("Huile d'olive", 10, "ml")],
  instructions: [
    "Roux|Faire fondre la moitié du beurre, ajouter la farine et remuer 1 minute à feu moyen : ce roux blanc cuit le goût de farine crue.",
    "Béchamel|Verser le lait froid d'un coup en fouettant (lait froid dans roux chaud, pas de grumeaux), porter à frémissement et cuire 3 minutes jusqu'à ce qu'elle nappe la cuillère. Saler, poivrer, râper la muscade, ajouter un tiers du comté.",
    "Monter|Tartiner une tranche de moutarde, ajouter une cuillère de béchamel, le jambon et un peu de comté, refermer.",
    "Dorer|Beurrer l'extérieur et dorer 2 minutes par face à la poêle à feu moyen.",
    "Gratiner|Poser sur une plaque, napper le dessus du reste de béchamel et de comté, passer 4 à 6 minutes sous le gril jusqu'à une croûte bouillonnante et dorée.",
    "Salade|Vinaigrette moutarde-vinaigre-huile, assaisonner au dernier moment."
  ],
  tips: ["Une béchamel trop épaisse se rattrape avec un trait de lait, trop liquide avec 2 minutes de cuisson en plus.", "Le passage à la poêle avant le gril donne un pain croustillant dessous et un dessus gratiné."]
},
{
  id: "f06", name: "Fish and chips au four, chapelure panko et sauce tartare maison", category: "fastfood",
  diet: [T.SP, T.H], equipments: ["base", "four"], prepTime: 25, cookTime: 35, difficulty: 2,
  costPerPerson: 4.3, calories: 740, protein: 38,
  skills: ["Panure panko", "Sauce tartare", "Frites au four"],
  ingredients: [i("Dos de cabillaud", 150), i("Farine de blé", 15), i("Œuf", 0.5, "pièce"), i("Panko", 35), i("Paprika doux", 0.5, "càc"), i("Pomme de terre", 250), i("Petits pois (boîte)", 80), i("Menthe fraîche", 3), i("Yaourt grec", 40), i("Mayonnaise", 15), i("Cornichons", 15), i("Câpres", 1, "càc"), i("Citron", 0.5, "pièce"), i("Huile d'olive", 25, "ml")],
  instructions: [
    "Frites|Couper les pommes de terre en bâtonnets épais, rincer, sécher soigneusement, enrober de la moitié de l'huile et sel. Cuire 35 minutes à 220 °C, en retournant à mi-cuisson.",
    "Panko grillé|Faire dorer le panko 3 minutes à sec dans une poêle avec le paprika et le reste d'huile : au four, le poisson cuit avant que la chapelure ne colore, on la dore donc d'avance.",
    "Paner|Couper le poisson en 2 morceaux, sécher, saler. Farine, œuf battu, panko doré en pressant bien.",
    "Cuire|Ajouter le poisson sur la plaque des frites pour les 12 dernières minutes. La chair doit s'effeuiller.",
    "Sauce tartare|Mélanger yaourt, mayonnaise, cornichons et câpres hachés, un trait de citron.",
    "Petits pois à l'anglaise|Réchauffer les petits pois égouttés, les écraser grossièrement à la fourchette avec la menthe, sel et un filet de citron. Servir avec le poisson et les frites."
  ],
  tips: ["Le cabillaud doit être bien séché avant la panure, sinon elle glisse.", "Les petits pois écrasés à la menthe sont l'accompagnement traditionnel britannique (mushy peas) en version rapide."]
},
{
  id: "f07", name: "Kebab maison au poulet rôti façon broche, pita chaude et sauce blanche", category: "fastfood",
  diet: [T.SP, T.H], equipments: ["base", "four"], prepTime: 25, cookTime: 30, difficulty: 2,
  costPerPerson: 3.6, calories: 760, protein: 46,
  skills: ["Rôtir en bloc puis trancher", "Sauce blanche", "Finition à la poêle"],
  ingredients: [i("Haut de cuisse de poulet désossé", 170), i("Yaourt grec", 90), i("Cumin moulu", 1, "càc"), i("Paprika fumé", 1, "càc"), i("Coriandre moulue", 0.5, "càc"), i("Ail", 2, "gousse"), i("Citron", 0.5, "pièce"), i("Pita", 1, "pièce"), i("Tomate", 80), i("Oignon rouge", 0.25, "pièce"), i("Salade verte", 30), i("Menthe fraîche", 3), i("Huile d'olive", 10, "ml")],
  instructions: [
    "Mariner|Mélanger la moitié du yaourt avec les épices, une gousse d'ail râpée, le jus du demi-citron, l'huile et du sel. Enrober les hauts de cuisse et laisser 30 minutes.",
    "Monter le bloc|Empiler les hauts de cuisse bien serrés dans un petit plat, comme une broche couchée. Rôtir 25 minutes à 220 °C : l'extérieur grille, l'intérieur reste juteux.",
    "Sauce blanche|Mélanger le reste du yaourt, l'autre gousse d'ail râpée, la menthe ciselée, sel, poivre et un trait de citron.",
    "Trancher et saisir|Laisser reposer 5 minutes, trancher finement, puis faire griller les lamelles 2 minutes dans une poêle très chaude avec le jus du plat : c'est ce qui recrée les bords croustillants de la broche.",
    "Pita|Réchauffer la pita 30 secondes par face à la poêle.",
    "Garnir|Salade, tomate, oignon rouge émincé, poulet, sauce blanche généreuse."
  ],
  tips: ["Le passage final à la poêle est le vrai secret : sans lui, c'est du poulet rôti dans un pain.", "Le haut de cuisse, plus gras que le blanc, reproduit le moelleux de la broche."]
},
{
  id: "f08", name: "Nuggets panko à l'air fryer, frites de patate douce et sauce miel-moutarde", category: "fastfood",
  diet: [T.SP, T.H, T.SL], equipments: ["airfryer"], prepTime: 25, cookTime: 25, difficulty: 1,
  costPerPerson: 3.5, calories: 700, protein: 44,
  skills: ["Panure à l'anglaise", "Frites de patate douce", "Sauce émulsionnée express"],
  ingredients: [i("Blanc de poulet", 150), i("Farine de blé", 15), i("Œuf", 0.5, "pièce"), i("Panko", 35), i("Paprika fumé", 0.5, "càc"), i("Ail en poudre", 0.25, "càc"), i("Patate douce", 220), i("Fécule de maïs", 5), i("Huile d'olive", 20, "ml"), i("Moutarde", 2, "càc"), i("Miel", 2, "càc"), i("Citron", 0.25, "pièce")],
  instructions: [
    "Frites|Couper la patate douce en bâtonnets fins (8 mm), les enrober de fécule puis de la moitié de l'huile et de sel : la fécule absorbe l'humidité de surface, condition du croustillant pour ce légume très sucré.",
    "Couper|Tailler le poulet en morceaux réguliers de 3 cm : même taille, même cuisson.",
    "Paner|Assaisonner la farine de sel, le panko de paprika et d'ail. Farine, œuf, panko en pressant. Une main sèche, une main mouillée pour ne pas paner ses doigts.",
    "Cuire les frites|Air fryer 200 °C, 14 à 16 minutes en secouant 2 fois, en une couche. Réserver.",
    "Cuire les nuggets|Vaporiser ou badigeonner du reste d'huile et cuire 9 à 10 minutes à 190 °C en retournant à mi-cuisson. Remettre les frites 2 minutes à la fin pour les réchauffer.",
    "Sauce|Fouetter moutarde, miel et quelques gouttes de citron."
  ],
  tips: ["La patate douce brûle plus vite que la pomme de terre : surveillez les 3 dernières minutes.", "Les nuggets panés crus se congèlent à plat et se cuisent directement surgelés (2 minutes de plus)."]
},
{
  id: "f09", name: "Mac and cheese gratiné au cheddar et à la chapelure croustillante", category: "fastfood",
  diet: [T.SP, T.H, T.VG], equipments: ["base", "four"], prepTime: 15, cookTime: 25, difficulty: 2,
  costPerPerson: 2.7, calories: 820, protein: 32,
  skills: ["Sauce Mornay (béchamel au fromage)", "Cuisson al dente avant gratin", "Croûte de chapelure"],
  ingredients: [i("Macaroni", 100), i("Beurre", 15), i("Farine de blé", 12), i("Lait", 180, "ml"), i("Cheddar", 50), i("Comté", 20), i("Moutarde", 0.5, "càc"), i("Paprika fumé", 0.25, "càc"), i("Panko", 15), i("Salade verte", 50)],
  instructions: [
    "Pâtes|Cuire les macaroni 2 minutes de moins que le temps indiqué : ils finiront de cuire au four dans la sauce sans devenir mous.",
    "Roux|Faire fondre les deux tiers du beurre, ajouter la farine, remuer 1 minute.",
    "Sauce Mornay|Verser le lait en fouettant, cuire 4 minutes jusqu'à ce que la sauce nappe. Hors du feu, ajouter les fromages râpés, la moutarde et le paprika. Ne pas faire bouillir après le fromage, il deviendrait granuleux.",
    "Assembler|Mélanger pâtes et sauce : l'ensemble doit sembler trop crémeux, les pâtes vont absorber.",
    "Croûte|Verser dans un plat, couvrir de panko mélangé au reste du beurre fondu. Gratiner 12 minutes à 210 °C.",
    "Servir|Laisser reposer 3 minutes avant de servir avec la salade."
  ],
  tips: ["Râpez vous-même le cheddar : le fromage râpé du commerce est enrobé d'amidon anti-agglomérant qui rend la sauce pâteuse.", "La moutarde ne se sent pas : elle renforce le goût du fromage."]
},
{
  id: "f10", name: "Quesadillas poulet-haricots noirs, guacamole maison et crème acidulée", category: "fastfood",
  diet: [T.SP, T.H], equipments: ["base"], prepTime: 20, cookTime: 20, difficulty: 1,
  costPerPerson: 3.6, calories: 780, protein: 44,
  skills: ["Guacamole", "Cuisson à la poêle sèche", "Garniture épicée"],
  ingredients: [i("Blanc de poulet", 120), i("Haricots noirs (boîte)", 70), i("Tortilla de blé", 2, "pièce"), i("Cheddar", 40), i("Cumin moulu", 1, "càc"), i("Paprika fumé", 0.5, "càc"), i("Oignon rouge", 0.25, "pièce"), i("Avocat", 0.5, "pièce"), i("Citron vert", 0.5, "pièce"), i("Tomate", 50), i("Coriandre fraîche", 5), i("Yaourt grec", 30), i("Huile d'olive", 10, "ml")],
  instructions: [
    "Garniture|Couper le poulet en petits dés, le saisir 5 minutes dans l'huile avec cumin, paprika et sel. Ajouter les haricots rincés et la moitié de l'oignon ciselé, écraser grossièrement quelques haricots pour lier.",
    "Guacamole|Écraser l'avocat à la fourchette en laissant des morceaux, ajouter le reste de l'oignon, la tomate en dés, la coriandre, le jus de citron vert et du sel.",
    "Crème|Mélanger le yaourt avec un peu de zeste de citron vert et une pincée de sel.",
    "Garnir|Sur une moitié de chaque tortilla : fromage, garniture, fromage. Le fromage des deux côtés sert de colle.",
    "Cuire|Plier en demi-lune et cuire dans une poêle sèche à feu moyen 2 à 3 minutes par face en pressant avec une spatule, jusqu'à ce qu'elles soient dorées et le fromage fondu.",
    "Servir|Couper en triangles, servir avec guacamole et crème."
  ],
  tips: ["Feu moyen et non vif : la tortilla doit dorer pendant que le fromage a le temps de fondre.", "Le jus de citron vert empêche l'avocat de noircir trop vite."]
},
{
  id: "f11", name: "Burger végétarien aux haricots noirs fumés, cheddar et oignons grillés", category: "fastfood",
  diet: [T.SP, T.H, T.VG], equipments: ["base"], prepTime: 25, cookTime: 15, difficulty: 2,
  costPerPerson: 2.8, calories: 720, protein: 26,
  skills: ["Sécher des légumineuses", "Galette qui se tient", "Saisir une galette végétale"],
  ingredients: [i("Haricots noirs (boîte)", 130), i("Flocons d'avoine", 25), i("Œuf", 0.5, "pièce"), i("Paprika fumé", 1, "càc"), i("Cumin moulu", 0.5, "càc"), i("Ail", 1, "gousse"), i("Pain à burger", 1, "pièce"), i("Cheddar", 25), i("Oignon rouge", 0.25, "pièce"), i("Tomate", 50), i("Salade verte", 15), i("Mayonnaise", 15), i("Huile d'olive", 15, "ml")],
  instructions: [
    "Sécher les haricots|Rincer, égoutter et étaler les haricots sur une plaque, puis les passer 5 minutes dans une poêle chaude à sec. Les haricots trop humides donnent une galette molle qui s'effondre.",
    "Galette|Écraser les haricots en laissant un tiers de morceaux, ajouter les flocons mixés grossièrement, l'œuf, les épices, l'ail râpé et du sel. Repos 10 minutes : l'avoine absorbe l'humidité et lie.",
    "Façonner|Former une galette d'1,5 cm légèrement plus large que le pain.",
    "Oignons|Couper l'oignon en rondelles épaisses et les griller 3 minutes par face dans une poêle chaude.",
    "Cuire|Chauffer l'huile à feu moyen, cuire la galette 4 minutes par face sans y toucher. Poser le cheddar, couvrir 1 minute.",
    "Monter|Pain toasté, mayonnaise, salade, tomate, galette, oignons grillés."
  ],
  tips: ["Retournez la galette d'un geste franc avec une large spatule : elle est fragile tant qu'elle n'a pas croûté.", "Les galettes crues se congèlent très bien entre deux feuilles de papier cuisson."]
},
{
  id: "f12", name: "Spaghetti alla carbonara, la vraie (jaunes, pecorino, sans crème)", category: "fastfood",
  diet: [], equipments: ["base"], prepTime: 10, cookTime: 15, difficulty: 3,
  costPerPerson: 2.8, calories: 760, protein: 32,
  skills: ["Émulsion œuf-fromage-amidon", "Rendre le gras d'une charcuterie", "Cuisson hors du feu"],
  ingredients: [i("Spaghetti", 100), i("Pancetta", 60), i("Œuf", 1.5, "pièce"), i("Pecorino", 25), i("Poivre noir", 1, "càc")],
  instructions: [
    "Mélange|Séparer les œufs : garder 1 jaune par personne et un demi-œuf entier. Battre avec le pecorino finement râpé et beaucoup de poivre fraîchement concassé, jusqu'à une pâte épaisse.",
    "Rendre le gras|Couper la pancetta en lardons épais, les cuire à feu moyen dans une poêle froide 8 minutes : la graisse fond doucement et les lardons deviennent croustillants. Couper le feu.",
    "Pâtes|Cuire les spaghetti dans une eau moins salée que d'habitude (le pecorino est salé). Garder une grande tasse d'eau de cuisson.",
    "Tempérer|Délayer le mélange œuf-fromage avec 2 cuillères d'eau de cuisson chaude : il se réchauffe sans coaguler.",
    "Émulsionner|Mettre les pâtes égouttées dans la poêle des lardons, hors du feu, attendre 30 secondes, puis verser le mélange en remuant vivement. Ajouter de l'eau de cuisson par petites touches jusqu'à une sauce crémeuse et brillante qui enrobe chaque spaghetto.",
    "Servir|Immédiatement, avec un dernier tour de poivre et un peu de pecorino."
  ],
  tips: ["L'ennemi, c'est la chaleur directe : au-delà de 70 °C, l'œuf fait des grumeaux. Toujours hors du feu.", "La crème est une invention hors d'Italie : la texture vient uniquement de l'émulsion jaune, fromage, gras et amidon."]
},
{
  id: "f13", name: "Hot-dog maison, saucisse de volaille, oignons confits et pickles de concombre", category: "fastfood",
  diet: [T.SP, T.H], equipments: ["base"], prepTime: 20, cookTime: 25, difficulty: 1,
  costPerPerson: 2.9, calories: 640, protein: 26,
  skills: ["Oignons confits", "Pickles rapides", "Cuisson douce des saucisses"],
  ingredients: [i("Saucisse de volaille", 2, "pièce"), i("Pain à hot-dog", 1, "pièce"), i("Oignon", 0.5, "pièce"), i("Concombre", 60), i("Vinaigre de cidre", 2, "càs"), i("Sucre", 1, "càc"), i("Moutarde", 1, "càc"), i("Ketchup", 10), i("Beurre", 5), i("Huile d'olive", 10, "ml"), i("Salade verte", 40)],
  instructions: [
    "Pickles|Trancher finement le concombre, le couvrir de vinaigre, sucre, sel et 2 cuillères d'eau chaude. Laisser 20 minutes.",
    "Oignons confits|Émincer l'oignon et le cuire 20 minutes à feu doux dans l'huile avec une pincée de sel et de sucre, jusqu'à ce qu'il soit brun et fondant.",
    "Pocher puis dorer|Plonger les saucisses 5 minutes dans une eau frémissante (pas bouillante, elles éclateraient) : elles chauffent à cœur. Puis les dorer 3 minutes dans une poêle avec le beurre.",
    "Pain|Ouvrir le pain et le toaster côté intérieur dans la poêle.",
    "Monter|Moutarde, saucisses, oignons confits, pickles égouttés, un trait de ketchup. Servir avec la salade."
  ],
  tips: ["Pocher avant de griller évite la saucisse brûlée dehors et froide dedans.", "Gardez le vinaigre des pickles : il fait une excellente base de vinaigrette."]
},
{
  id: "f14", name: "Chicken katsu curry : poulet pané panko, sauce curry japonaise et riz", category: "fastfood",
  diet: [T.SP, T.H, T.SL], equipments: ["base"], prepTime: 25, cookTime: 35, difficulty: 3,
  costPerPerson: 3.8, calories: 860, protein: 44,
  skills: ["Sauce curry à base de roux", "Friture plate contrôlée", "Riz japonais"],
  ingredients: [i("Blanc de poulet", 150), i("Farine de blé", 25), i("Œuf", 0.5, "pièce"), i("Panko", 35), i("Oignon", 0.5, "pièce"), i("Carotte", 60), i("Pomme", 0.25, "pièce"), i("Curry en poudre", 2, "càc"), i("Garam masala", 0.5, "càc"), i("Sauce soja", 10, "ml"), i("Miel", 1, "càc"), i("Bouillon de volaille (cube)", 0.5, "pièce"), i("Riz rond", 75), i("Huile neutre", 40, "ml")],
  instructions: [
    "Base de sauce|Faire revenir l'oignon émincé et la carotte en dés dans 1 cuillère d'huile 8 minutes. Ajouter la pomme râpée 2 minutes : elle apporte la douceur fruitée typique du curry japonais.",
    "Roux au curry|Ajouter {10 g} de farine (le reste sert à la panure) et les épices, remuer 1 minute, puis verser {250 ml} de bouillon chaud en fouettant. Ajouter sauce soja et miel, mijoter 15 minutes. Mixer ou laisser rustique.",
    "Riz|Rincer le riz rond jusqu'à eau claire, cuire avec 1,2 fois son volume d'eau, couvert, 12 minutes puis 10 minutes de repos.",
    "Paner|Ouvrir le blanc en portefeuille pour obtenir 1,5 cm d'épaisseur. Sel, farine restante, œuf, panko bien pressé.",
    "Frire|Chauffer le reste d'huile (1 cm de hauteur) à feu moyen : un grain de panko doit grésiller sans brunir instantanément. Cuire 3 à 4 minutes par face jusqu'à une panure dorée. Égoutter sur une grille pour que le dessous reste croustillant.",
    "Servir|Trancher le katsu en bandes, le poser à côté du riz et napper la sauce sur le riz uniquement : la panure reste croquante."
  ],
  tips: ["Égoutter sur une grille plutôt que sur du papier évite que la vapeur ramollisse la panure.", "La sauce gagne à mijoter plus longtemps : faites-la en double et congelez-la."]
},
{
  id: "f15", name: "Wrap de falafels maison, chou rouge croquant et sauce tahini", category: "fastfood",
  diet: [T.SP, T.H, T.SL, T.VG, T.VN], equipments: ["airfryer", "mixeur"], prepTime: 30, cookTime: 15, difficulty: 2,
  costPerPerson: 2.6, calories: 690, protein: 24,
  skills: ["Falafels aux pois chiches", "Sauce tahini", "Salade de chou massée"],
  ingredients: [i("Pois chiches (boîte)", 140), i("Oignon", 0.25, "pièce"), i("Ail", 1, "gousse"), i("Persil plat", 10), i("Coriandre fraîche", 10), i("Cumin moulu", 1, "càc"), i("Coriandre moulue", 0.5, "càc"), i("Farine de blé", 15), i("Tortilla de blé", 1, "pièce"), i("Chou rouge", 70), i("Citron", 0.5, "pièce"), i("Tahini", 20), i("Tomate", 50), i("Huile d'olive", 15, "ml")],
  instructions: [
    "Sécher les pois chiches|Égoutter, rincer et sécher les pois chiches dans un torchon en frottant : les peaux se détachent, retirez celles qui viennent facilement.",
    "Mixer|Mixer par impulsions avec l'oignon, l'ail, les herbes, les épices et du sel jusqu'à une texture de semoule grossière, pas de purée. Incorporer la farine.",
    "Façonner|Former des boulettes aplaties de la taille d'une noix (4 par personne). Repos 15 minutes au frais.",
    "Chou massé|Émincer très finement le chou rouge, ajouter sel et un peu de citron et le masser 1 minute entre les mains : il s'assouplit tout en restant croquant.",
    "Sauce tahini|Fouetter le tahini avec le jus de citron restant : il fige d'abord, c'est normal. Ajouter de l'eau froide cuillère par cuillère jusqu'à une sauce lisse et coulante. Saler.",
    "Cuire|Badigeonner les falafels d'huile, air fryer 190 °C, 12 minutes en retournant à mi-cuisson.",
    "Monter|Tortilla chauffée, chou, tomate, falafels légèrement écrasés, sauce tahini. Rouler serré."
  ],
  tips: ["Avec des pois chiches secs trempés une nuit (non cuits), les falafels sont encore plus légers : c'est la méthode traditionnelle.", "Le tahini qui « tranche » puis devient lisse avec l'eau est une émulsion : patience en fouettant."]
},
{
  id: "f16", name: "Lasagnes à la bolognaise mijotée et béchamel maison", category: "fastfood",
  diet: [T.SP, T.H], equipments: ["base", "four"], prepTime: 35, cookTime: 80, difficulty: 3,
  costPerPerson: 3.4, calories: 780, protein: 40,
  skills: ["Bolognaise mijotée", "Béchamel", "Montage en couches"],
  ingredients: [i("Bœuf haché 15 % MG", 120), i("Oignon", 0.25, "pièce"), i("Carotte", 40), i("Céleri branche", 30), i("Ail", 1, "gousse"), i("Concentré de tomate", 1, "càs"), i("Tomates concassées", 150), i("Lait", 180, "ml"), i("Feuilles de lasagne", 70), i("Beurre", 15), i("Farine de blé", 15), i("Parmesan", 25), i("Muscade", 0.25, "càc"), i("Huile d'olive", 10, "ml"), i("Laurier", 0.5, "feuille")],
  instructions: [
    "Soffritto|Hacher très finement oignon, carotte et céleri (le trio de base italien) et les faire suer 10 minutes dans l'huile à feu doux.",
    "Bolognaise|Monter le feu, ajouter la viande et la colorer en l'émiettant. Ajouter l'ail et le concentré 1 minute, puis {40 ml} de lait : il attendrit la viande, c'est le geste de Bologne. Laisser réduire, puis ajouter les tomates, le laurier et un verre d'eau. Mijoter 45 minutes à feu très doux, couvercle entrouvert.",
    "Béchamel|Roux de beurre et farine 1 minute, le reste du lait froid en fouettant, cuire 4 minutes. Sel, poivre, muscade. Elle doit être plus fluide que pour un croque : les feuilles de lasagne vont l'absorber.",
    "Monter|Dans un plat : un peu de sauce au fond, puis alterner feuilles, bolognaise, béchamel, parmesan, sur 3 ou 4 couches. Terminer par béchamel et parmesan.",
    "Cuire|Couvrir d'aluminium 20 minutes à 190 °C, puis découvrir 15 à 20 minutes pour gratiner.",
    "Reposer|Attendre 10 minutes avant de couper : les couches se figent et les parts se tiennent."
  ],
  tips: ["Une bolognaise n'est jamais trop mijotée : 2 heures, c'est encore mieux.", "Les lasagnes se préparent la veille et cuisent le jour même : elles sont même meilleures ainsi."]
}
);

/* ---------- SAIN & ÉQUILIBRÉ ---------- */
RECIPES.push(
{
  id: "s01", name: "Buddha bowl : quinoa, patate douce rôtie, pois chiches croustillants et sauce tahini", category: "sain",
  diet: [T.SP, T.H, T.SL, T.SG, T.VG, T.VN], equipments: ["base", "four"], prepTime: 20, cookTime: 30, difficulty: 1,
  costPerPerson: 3.1, calories: 640, protein: 22,
  skills: ["Rôtir des légumes", "Pois chiches croustillants", "Composer un bowl équilibré"],
  ingredients: [i("Quinoa", 60), i("Patate douce", 180), i("Pois chiches (boîte)", 100), i("Paprika fumé", 1, "càc"), i("Cumin moulu", 0.5, "càc"), i("Chou rouge", 50), i("Carotte", 50), i("Avocat", 0.5, "pièce"), i("Tahini", 20), i("Citron", 0.5, "pièce"), i("Ail", 0.5, "gousse"), i("Graines de courge", 10), i("Huile d'olive", 20, "ml")],
  instructions: [
    "Rôtir|Préchauffer le four à 210 °C. Couper la patate douce en cubes de 2 cm. Sécher soigneusement les pois chiches rincés dans un torchon. Enrober le tout d'huile, paprika, cumin et sel, étaler en une seule couche sur la plaque et rôtir 25 à 30 minutes en remuant à mi-cuisson.",
    "Quinoa|Rincer le quinoa dans une passoire fine (il est recouvert de saponine, amère). Le cuire dans 2 fois son volume d'eau salée 12 minutes, couvrir et laisser gonfler 5 minutes hors du feu : les petits germes blancs se détachent.",
    "Crudités|Émincer très finement le chou rouge, râper la carotte, les assaisonner d'un trait de citron.",
    "Sauce|Fouetter tahini, jus de citron restant, ail râpé, sel, puis de l'eau froide jusqu'à une sauce coulante.",
    "Graines|Torréfier les graines de courge 2 minutes à sec dans une poêle jusqu'à ce qu'elles gonflent et crépitent.",
    "Composer|Disposer chaque élément en quartiers dans un bol, napper de sauce, parsemer de graines."
  ],
  tips: ["Un bowl équilibré, c'est une céréale, une protéine, du cru, du cuit, une sauce et du croquant.", "Si les pois chiches ne croustillent pas, c'est qu'ils étaient humides ou trop serrés sur la plaque."]
},
{
  id: "s02", name: "Poulet rôti aux herbes, légumes racines rôtis et jus court", category: "sain",
  diet: [T.SP, T.H, T.SL, T.SG], equipments: ["four"], prepTime: 20, cookTime: 45, difficulty: 2,
  costPerPerson: 3.6, calories: 590, protein: 40,
  skills: ["Rôtir sur lit de légumes", "Huile aux herbes sous la peau", "Jus de rôti"],
  ingredients: [i("Cuisse de poulet", 1, "pièce"), i("Carotte", 100), i("Panais", 80), i("Oignon rouge", 0.5, "pièce"), i("Pomme de terre", 120), i("Ail", 3, "gousse"), i("Thym", 1, "càc"), i("Romarin", 0.5, "càc"), i("Citron", 0.5, "pièce"), i("Huile d'olive", 20, "ml"), i("Persil plat", 5)],
  instructions: [
    "Préparer les légumes|Préchauffer le four à 200 °C. Couper carottes, panais et pommes de terre en tronçons de taille égale, l'oignon en quartiers. Les enrober de la moitié de l'huile, sel, thym, et les étaler dans un plat avec les gousses d'ail en chemise (non épluchées).",
    "Herbes sous la peau|Mélanger le reste d'huile, le romarin, le zeste du citron et du sel. Décoller la peau de la cuisse avec les doigts et glisser la moitié du mélange dessous, frotter le reste dessus : la chair est parfumée, la peau dore.",
    "Rôtir|Poser la cuisse sur les légumes, peau vers le haut. Rôtir 40 à 45 minutes. Elle est cuite quand l'os bouge facilement et que le jus est clair à la piqûre.",
    "Repos|Sortir la cuisse et la couvrir lâchement d'aluminium 10 minutes. Remettre les légumes 5 minutes au four s'ils ne sont pas assez dorés.",
    "Jus court|Verser 4 cuillères d'eau et le jus du demi-citron dans le plat chaud, gratter les sucs, presser l'ail rôti hors de sa peau et écraser dans le jus.",
    "Servir|Napper le poulet et les légumes de jus, parsemer de persil."
  ],
  tips: ["L'ail rôti en chemise devient doux et crémeux comme une purée : un trésor à étaler partout.", "Les légumes sous la volaille cuisent dans son jus : aucun beurre nécessaire."]
},
{
  id: "s03", name: "Colin en papillote aux agrumes et fenouil, riz complet aux herbes", category: "sain",
  diet: [T.SP, T.H, T.SL, T.SG], equipments: ["base", "four"], prepTime: 20, cookTime: 35, difficulty: 1,
  costPerPerson: 4.2, calories: 480, protein: 34,
  skills: ["Papillote", "Émincer un fenouil", "Riz complet"],
  ingredients: [i("Filet de colin", 150), i("Fenouil", 120), i("Orange", 0.5, "pièce"), i("Citron", 0.5, "pièce"), i("Olives noires", 15), i("Thym", 0.5, "càc"), i("Riz complet", 65), i("Persil plat", 10), i("Huile d'olive", 15, "ml")],
  instructions: [
    "Riz complet|Rincer et cuire le riz complet dans 3 fois son volume d'eau salée, 30 minutes à frémissement, puis égoutter : son enveloppe de son demande une cuisson plus longue que le riz blanc.",
    "Fenouil|Couper le fenouil en deux, retirer le trognon dur, émincer très finement. Garder les plumets verts.",
    "Monter la papillote|Sur une grande feuille de papier cuisson, déposer le fenouil, poser le poisson salé, ajouter rondelles d'orange et de citron, olives, thym et un filet d'huile.",
    "Fermer|Rabattre la feuille et plier les bords en petits plis serrés, comme un chausson : la papillote doit être étanche pour cuire à la vapeur de ses propres jus.",
    "Cuire|Enfourner 15 minutes à 200 °C. La papillote gonfle : bon signe.",
    "Servir|Mélanger le riz avec le persil, les plumets de fenouil et un filet d'huile. Ouvrir la papillote à table (attention à la vapeur)."
  ],
  tips: ["Pour un poisson plus épais, comptez 5 minutes de plus.", "Le fenouil cru est anisé, cuit il devient doux et sucré : l'émincer finement lui permet de cuire en même temps que le poisson."]
},
{
  id: "s04", name: "Salade tiède de lentilles, betteraves rôties, chèvre frais et noix", category: "sain",
  diet: [T.SP, T.H, T.SG, T.VG], equipments: ["base", "four"], prepTime: 15, cookTime: 40, difficulty: 1,
  costPerPerson: 2.9, calories: 540, protein: 24,
  skills: ["Rôtir des betteraves", "Vinaigrette au miel", "Torréfier des noix"],
  ingredients: [i("Lentilles vertes", 70), i("Betterave crue", 150), i("Fromage de chèvre", 40), i("Noix", 15), i("Roquette", 40), i("Échalote", 0.5, "pièce"), i("Moutarde", 1, "càc"), i("Miel", 1, "càc"), i("Vinaigre de cidre", 1, "càs"), i("Thym", 0.5, "càc"), i("Huile d'olive", 20, "ml")],
  instructions: [
    "Betteraves|Préchauffer le four à 200 °C. Éplucher et couper les betteraves en quartiers, enrober d'un peu d'huile, thym et sel, rôtir 35 minutes jusqu'à ce qu'elles soient tendres et légèrement caramélisées.",
    "Lentilles|Les cuire dans 3 fois leur volume d'eau non salée, 20 à 25 minutes à frémissement. Égoutter.",
    "Vinaigrette|Ciseler finement l'échalote, la laisser 5 minutes dans le vinaigre (elle s'adoucit). Ajouter moutarde, miel, sel, puis l'huile en fouettant.",
    "Noix|Torréfier les noix 3 minutes à sec à feu moyen en remuant, jusqu'à ce qu'elles sentent le grillé.",
    "Assembler|Mélanger les lentilles tièdes avec la moitié de la vinaigrette, ajouter les betteraves, la roquette, le chèvre émietté et les noix concassées. Arroser du reste de vinaigrette."
  ],
  tips: ["Mettez des gants pour éplucher les betteraves crues, ou épluchez-les après cuisson.", "Le contraste tiède-frais et fondant-croquant fait toute la réussite de la salade."]
},
{
  id: "s05", name: "Wok de dinde aux légumes croquants, nouilles de riz et sauce gingembre", category: "sain",
  diet: [T.SP, T.H, T.SL, T.SG], equipments: ["base"], prepTime: 20, cookTime: 12, difficulty: 2,
  costPerPerson: 3.4, calories: 560, protein: 40,
  skills: ["Tailler en julienne", "Ordre de cuisson au wok", "Réhydrater des nouilles de riz"],
  ingredients: [i("Escalope de dinde", 140), i("Nouilles de riz", 70), i("Carotte", 60), i("Poivron rouge", 0.5, "pièce"), i("Courgette", 80), i("Oignon vert", 1, "pièce"), i("Gingembre frais", 10), i("Ail", 1, "gousse"), i("Tamari (sauce soja sans gluten)", 20, "ml"), i("Citron vert", 0.5, "pièce"), i("Fécule de maïs", 3), i("Huile neutre", 15, "ml"), i("Cacahuètes", 10), i("Coriandre fraîche", 5)],
  instructions: [
    "Nouilles|Les tremper dans de l'eau très chaude 6 à 8 minutes, égoutter, rincer à l'eau froide : elles ne colleront pas.",
    "Julienne|Tailler carotte, poivron et courgette en bâtonnets fins de même taille (julienne) : ils cuiront tous en 2 minutes.",
    "Dinde|Couper en lanières fines, mélanger avec la fécule et la moitié du tamari.",
    "Sauce|Mélanger le reste du tamari, le jus de citron vert, le gingembre et l'ail râpés et 3 cuillères d'eau.",
    "Wok|Wok fumant, huile, dinde en une couche 2 minutes, puis sauter 1 minute et réserver. Carottes 1 minute, puis poivron et courgette 2 minutes : du plus dur au plus tendre.",
    "Assembler|Remettre la dinde, ajouter les nouilles et la sauce, sauter 1 minute. Parsemer d'oignon vert, cacahuètes concassées et coriandre."
  ],
  tips: ["Un wok qui ne fume pas fait bouillir les légumes : préchauffez-le 2 minutes à vide.", "Les légumes doivent rester croquants et brillants : c'est le signe d'une cuisson au wok réussie."]
},
{
  id: "s06", name: "Truite rôtie, quinoa aux herbes, courgettes grillées et sauce yaourt-aneth", category: "sain",
  diet: [T.SP, T.H, T.SG], equipments: ["base", "four"], prepTime: 20, cookTime: 20, difficulty: 2,
  costPerPerson: 4.8, calories: 560, protein: 42,
  skills: ["Courgettes quadrillées", "Cuisson d'un poisson côté peau", "Sauce aux herbes"],
  ingredients: [i("Filet de truite", 150), i("Quinoa", 60), i("Courgette", 180), i("Yaourt grec", 60), i("Aneth", 5), i("Persil plat", 5), i("Menthe fraîche", 3), i("Citron", 0.5, "pièce"), i("Ail", 0.5, "gousse"), i("Amandes", 10), i("Huile d'olive", 20, "ml")],
  instructions: [
    "Quinoa|Rincer et cuire le quinoa 12 minutes dans 2 fois son volume d'eau salée, puis 5 minutes de repos couvert.",
    "Courgettes|Couper en longues tranches de 5 mm, huiler, saler. Les griller dans une poêle-gril ou une poêle très chaude 2 minutes par face sans bouger, pour marquer de belles lignes.",
    "Sauce|Mélanger le yaourt avec l'aneth haché, l'ail râpé, un trait de citron, sel et poivre.",
    "Truite|Entailler légèrement la peau, saler. Poêle chaude huilée, poser côté peau en appuyant 10 secondes, cuire 4 minutes, puis finir 3 minutes au four à 180 °C ou retourner 1 minute. La peau doit être croustillante, la chair nacrée.",
    "Quinoa aux herbes|Mélanger le quinoa avec persil, menthe, zeste de citron, amandes concassées et un filet d'huile.",
    "Dresser|Quinoa, courgettes, truite peau dessus, sauce à côté."
  ],
  tips: ["Entailler la peau l'empêche de se rétracter et de faire gondoler le filet.", "Le poisson se cuit à 80 % côté peau : elle protège la chair délicate."]
},
{
  id: "s07", name: "Velouté de butternut rôtie au cumin, graines torréfiées et tartines au chèvre", category: "sain",
  diet: [T.SP, T.H, T.VG], equipments: ["base", "four", "mixeur"], prepTime: 15, cookTime: 35, difficulty: 1,
  costPerPerson: 2.6, calories: 480, protein: 15,
  skills: ["Rôtir avant de mixer", "Ajuster la texture d'un velouté", "Graines torréfiées"],
  ingredients: [i("Courge butternut", 350), i("Oignon", 0.5, "pièce"), i("Ail", 1, "gousse"), i("Cumin moulu", 1, "càc"), i("Bouillon de légumes (cube)", 0.5, "pièce"), i("Lait de coco", 40, "ml"), i("Graines de courge", 10), i("Pain de campagne", 1, "tranche"), i("Fromage de chèvre", 30), i("Huile d'olive", 15, "ml")],
  instructions: [
    "Rôtir|Préchauffer le four à 210 °C. Couper la courge épluchée et épépinée en cubes, l'oignon en quartiers, ajouter l'ail en chemise. Huile, cumin, sel. Rôtir 30 minutes : la caramélisation donne au velouté un goût bien plus profond qu'une simple courge bouillie.",
    "Bouillon|Dissoudre le cube dans {300 ml} d'eau chaude.",
    "Mixer|Mixer les légumes rôtis (ail épluché) avec les deux tiers du bouillon et le lait de coco. Ajouter le reste du bouillon petit à petit jusqu'à la texture voulue : il doit napper la cuillère.",
    "Graines|Torréfier les graines à sec 2 minutes avec une pincée de sel.",
    "Tartines|Griller le pain, tartiner de chèvre, passer 2 minutes sous le gril.",
    "Servir|Verser le velouté, un filet de lait de coco, les graines, poivre. Tartine à côté."
  ],
  tips: ["On ajoute toujours le liquide progressivement en mixant : trop liquide, un velouté ne se rattrape pas.", "Goûtez et ajustez à la fin : une soupe de courge a souvent besoin d'une pointe d'acidité (citron)."]
},
{
  id: "s08", name: "Cabillaud vapeur, riz complet, légumes verts et sauce gingembre-citron vert", category: "sain",
  diet: [T.SP, T.H, T.SL, T.SG], equipments: ["vapeur"], prepTime: 15, cookTime: 35, difficulty: 1,
  costPerPerson: 4.6, calories: 500, protein: 38,
  skills: ["Étagement des cuissons vapeur", "Sauce crue asiatique"],
  ingredients: [i("Dos de cabillaud", 150), i("Riz complet", 60), i("Brocoli", 100), i("Haricots verts", 80), i("Courgette", 80), i("Gingembre frais", 10), i("Citron vert", 1, "pièce"), i("Tamari (sauce soja sans gluten)", 15, "ml"), i("Miel", 0.5, "càc"), i("Huile de sésame", 5, "ml"), i("Oignon vert", 1, "pièce"), i("Graines de sésame", 5)],
  instructions: [
    "Riz complet|Lancer le riz complet dans le cuiseur avec la quantité d'eau prévue pour le riz complet (environ 30 minutes).",
    "Préparer|Détailler le brocoli, couper les haricots en tronçons, la courgette en demi-lunes. Saler le poisson et le poser sur des rondelles de citron vert et la moitié du gingembre en lamelles.",
    "Étager|Haricots verts au panier 4 minutes, puis ajouter brocoli et poisson 8 minutes, enfin la courgette les 3 dernières minutes : chaque élément arrive à point en même temps.",
    "Sauce|Mélanger tamari, jus d'un demi-citron vert, reste du gingembre râpé, miel et huile de sésame.",
    "Servir|Riz, légumes, poisson, sauce, oignon vert et sésame."
  ],
  tips: ["Le citron vert sous le poisson parfume la chair pendant la cuisson sans la cuire à l'acide.", "Un poisson vapeur se juge à l'œil : la chair passe de translucide à blanc nacré."]
},
{
  id: "s09", name: "Shakshuka verte aux épinards, courgette et feta, pain grillé", category: "sain",
  diet: [T.SP, T.H, T.VG], equipments: ["base"], prepTime: 15, cookTime: 20, difficulty: 2,
  costPerPerson: 2.7, calories: 470, protein: 24,
  skills: ["Œufs pochés en sauce", "Faire tomber des légumes-feuilles", "Équilibrer avec herbes et acidité"],
  ingredients: [i("Œuf", 2, "pièce"), i("Épinards frais", 150), i("Courgette", 120), i("Poireau", 60), i("Ail", 1, "gousse"), i("Cumin moulu", 0.5, "càc"), i("Feta", 30), i("Yaourt grec", 30), i("Citron", 0.25, "pièce"), i("Aneth", 3), i("Pain de campagne", 1, "tranche"), i("Huile d'olive", 15, "ml"), i("Piment d'Espelette", 0.25, "càc")],
  instructions: [
    "Base|Émincer finement le poireau, le faire fondre 5 minutes dans l'huile. Ajouter la courgette râpée et l'ail, cuire 5 minutes jusqu'à ce que l'eau s'évapore.",
    "Verdure|Ajouter les épinards par poignées et le cumin : ils tombent en 2 minutes. Saler, ajouter un trait de citron.",
    "Pocher les œufs|Creuser deux puits avec une cuillère, y casser les œufs, saler le blanc. Couvrir et cuire 5 à 6 minutes à feu doux : les blancs doivent être pris et les jaunes tremblants.",
    "Finir|Parsemer de feta émiettée, de piment, d'aneth et de quelques points de yaourt.",
    "Servir|Directement dans la poêle avec le pain grillé."
  ],
  tips: ["Le couvercle est indispensable : la vapeur cuit le dessus du blanc sans durcir le jaune.", "Si les blancs tardent à prendre, arrosez-les de sauce chaude à la cuillère."]
},
{
  id: "s10", name: "Curry léger de poulet au lait de coco, épinards et riz basmati", category: "sain",
  diet: [T.SP, T.H, T.SL, T.SG], equipments: ["base"], prepTime: 15, cookTime: 30, difficulty: 2,
  costPerPerson: 3.4, calories: 620, protein: 42,
  skills: ["Faire revenir une pâte d'aromates", "Mijoter au lait de coco", "Riz basmati parfait"],
  ingredients: [i("Blanc de poulet", 150), i("Oignon", 0.5, "pièce"), i("Ail", 2, "gousse"), i("Gingembre frais", 10), i("Curry en poudre", 1.5, "càc"), i("Garam masala", 0.5, "càc"), i("Tomates concassées", 80), i("Lait de coco", 80, "ml"), i("Épinards frais", 80), i("Riz basmati", 65), i("Citron vert", 0.5, "pièce"), i("Coriandre fraîche", 5), i("Huile neutre", 10, "ml")],
  instructions: [
    "Riz basmati|Rincer jusqu'à eau claire, faire tremper 20 minutes si possible (grains plus longs), cuire dans 1,5 fois son volume d'eau salée, couvert, 10 minutes à feu très doux, puis 5 minutes de repos.",
    "Pâte d'aromates|Mixer ou hacher très finement oignon, ail et gingembre. Les faire revenir dans l'huile 8 minutes à feu moyen jusqu'à ce qu'ils dorent et que l'huile se sépare : c'est la base de tout curry indien.",
    "Épices|Ajouter curry et garam masala, remuer 30 secondes, puis les tomates, cuire 5 minutes.",
    "Poulet|Ajouter le poulet en cubes, enrober, verser le lait de coco et {50 ml} d'eau. Mijoter 12 minutes à feu doux sans bouillir fort : le poulet reste tendre.",
    "Épinards|Les ajouter pour les 2 dernières minutes, puis le jus de citron vert. Rectifier le sel.",
    "Servir|Sur le riz, avec la coriandre."
  ],
  tips: ["Un blanc de poulet bouilli à gros bouillons devient filandreux : le frémissement suffit.", "L'huile qui perle à la surface de la base indique que l'eau est évaporée et les aromates prêts."]
},
{
  id: "s11", name: "Steak de chou-fleur rôti, purée de haricots blancs à l'ail et gremolata", category: "sain",
  diet: [T.SP, T.H, T.SL, T.SG, T.VG, T.VN], equipments: ["base", "four", "mixeur"], prepTime: 15, cookTime: 30, difficulty: 2,
  costPerPerson: 2.8, calories: 470, protein: 18,
  skills: ["Découper un steak de légume", "Purée de légumineuses", "Gremolata"],
  ingredients: [i("Chou-fleur", 300), i("Haricots blancs (boîte)", 120), i("Ail", 2, "gousse"), i("Citron", 0.5, "pièce"), i("Persil plat", 10), i("Câpres", 1, "càc"), i("Paprika fumé", 0.5, "càc"), i("Amandes", 15), i("Huile d'olive", 30, "ml")],
  instructions: [
    "Découper|Couper le chou-fleur verticalement en tranches de 2 cm en passant par le trognon, qui maintient la tranche entière. Garder les bouquets tombés pour la plaque.",
    "Saisir et rôtir|Préchauffer le four à 220 °C. Badigeonner les tranches d'huile, paprika et sel, les saisir 3 minutes par face dans une poêle chaude, puis 15 à 20 minutes au four jusqu'à ce qu'un couteau entre facilement au centre.",
    "Purée|Faire chauffer les haricots rincés avec une gousse d'ail émincée, 2 cuillères d'huile et 3 cuillères d'eau, 5 minutes. Mixer avec un trait de citron et du sel jusqu'à une purée lisse et soyeuse.",
    "Gremolata|Hacher finement persil, zeste de citron, la seconde gousse d'ail, câpres et amandes torréfiées. Ajouter un filet d'huile.",
    "Dresser|Purée en fond d'assiette étalée à la cuillère, steak de chou-fleur dessus, gremolata généreuse."
  ],
  tips: ["La gremolata, condiment milanais, réveille n'importe quel plat rôti : zeste, ail, persil.", "Les haricots blancs en purée remplacent la crème : onctueux et riches en protéines."]
},
{
  id: "s12", name: "Salade niçoise composée : haricots verts, œuf mollet, thon, pommes de terre et anchois", category: "sain",
  diet: [T.SP, T.H, T.SL, T.SG], equipments: ["base"], prepTime: 20, cookTime: 20, difficulty: 2,
  costPerPerson: 3.9, calories: 560, protein: 34,
  skills: ["Œuf mollet", "Légumes blanchis-rafraîchis", "Vinaigrette à l'anchois"],
  ingredients: [i("Thon au naturel (boîte)", 80), i("Œuf", 1, "pièce"), i("Pomme de terre grenaille", 150), i("Haricots verts", 100), i("Tomates cerises", 100), i("Olives noires", 20), i("Anchois à l'huile", 3, "pièce"), i("Oignon rouge", 0.25, "pièce"), i("Salade verte", 40), i("Moutarde", 1, "càc"), i("Vinaigre de cidre", 1, "càs"), i("Huile d'olive", 20, "ml"), i("Basilic frais", 3)],
  instructions: [
    "Pommes de terre|Les cuire dans l'eau froide salée portée à ébullition 15 minutes. Couper en deux et assaisonner tièdes d'un peu de vinaigrette : elles l'absorbent.",
    "Haricots|Les cuire 6 minutes dans l'eau bouillante salée, puis les plonger dans l'eau glacée.",
    "Œuf mollet|Plonger l'œuf à température ambiante dans l'eau bouillante exactement 6 minutes 30, puis eau glacée 3 minutes. Écaler délicatement : jaune coulant, blanc ferme.",
    "Vinaigrette|Écraser 1 anchois à la fourchette avec la moutarde, ajouter vinaigre, puis huile en fouettant. L'anchois fond et apporte un salé profond, pas un goût de poisson.",
    "Composer|Salade, pommes de terre, haricots, tomates coupées, oignon émincé, olives, thon en gros morceaux, anchois restants, œuf coupé en deux. Napper de vinaigrette, basilic déchiré."
  ],
  tips: ["Une salade composée se dresse par éléments distincts plutôt que mélangée : chaque bouchée se compose à la fourchette.", "L'eau glacée stoppe la cuisson de l'œuf net : sans elle, le jaune continue de cuire."]
},
{
  id: "s13", name: "Saumon en papillote au micro-ondes, légumes et quinoa au citron", category: "sain",
  diet: [T.SP, T.H, T.SL, T.SG], equipments: ["micro-ondes"], prepTime: 15, cookTime: 15, difficulty: 1,
  costPerPerson: 4.9, calories: 560, protein: 36,
  skills: ["Cuisson vapeur au micro-ondes", "Quinoa au micro-ondes", "Gérer la puissance"],
  ingredients: [i("Pavé de saumon", 130), i("Quinoa", 60), i("Courgette", 100), i("Tomates cerises", 80), i("Épinards frais", 50), i("Citron", 0.5, "pièce"), i("Aneth", 3), i("Huile d'olive", 15, "ml")],
  instructions: [
    "Quinoa|Rincer le quinoa, le mettre dans un grand bol avec 2 fois son volume d'eau et une pincée de sel. Couvrir d'une assiette sans serrer et cuire 8 minutes à 800 W, puis laisser gonfler 5 minutes couvert.",
    "Légumes|Couper la courgette en fines demi-lunes et les tomates en deux, les disposer dans un plat creux avec les épinards, un filet d'huile et du sel.",
    "Poisson|Poser le saumon salé dessus, avec des rondelles de citron et l'aneth. Couvrir hermétiquement (assiette ou film micro-ondes percé d'un trou).",
    "Cuire|5 à 6 minutes à 600 W : une puissance moyenne cuit plus uniformément qu'une puissance maximale qui durcit les bords. Laisser reposer 2 minutes couvert : la cuisson s'achève.",
    "Servir|Mélanger le quinoa avec zeste et jus de citron et un filet d'huile, servir avec le saumon et ses légumes arrosés de leur jus."
  ],
  tips: ["Le repos est une vraie étape au micro-ondes : la chaleur se répartit vers le centre.", "Les puissances varient selon les appareils : vérifiez le saumon et prolongez par 30 secondes."]
},
{
  id: "s14", name: "Bouillon thaï au poulet, citronnelle et lait de coco (tom kha), nouilles de riz", category: "sain",
  diet: [T.SP, T.H, T.SL, T.SG], equipments: ["base"], prepTime: 20, cookTime: 20, difficulty: 2,
  costPerPerson: 3.8, calories: 520, protein: 34,
  skills: ["Infuser un bouillon", "Équilibre thaï : salé, acide, sucré, piquant", "Pocher dans un bouillon"],
  ingredients: [i("Blanc de poulet", 120), i("Lait de coco", 120, "ml"), i("Citronnelle", 1, "pièce"), i("Gingembre frais", 15), i("Champignons de Paris", 80), i("Tomates cerises", 60), i("Sauce nuoc-mâm", 2, "càc"), i("Sucre", 0.5, "càc"), i("Citron vert", 1, "pièce"), i("Piment d'Espelette", 0.25, "càc"), i("Nouilles de riz", 50), i("Coriandre fraîche", 10)],
  instructions: [
    "Infuser|Écraser la citronnelle avec le dos d'un couteau et la couper en tronçons, trancher le gingembre. Les mettre dans {250 ml} d'eau et frémir 10 minutes : les fibres libèrent leurs huiles parfumées.",
    "Bouillon|Ajouter le lait de coco, les champignons émincés et les tomates. Garder à frémissement, sans bouillir, pour que le coco ne tranche pas.",
    "Pocher le poulet|Ajouter le poulet en fines tranches, 5 minutes : il reste tendre.",
    "Nouilles|Les tremper dans l'eau très chaude 6 minutes, égoutter, répartir dans les bols.",
    "Assaisonner|Hors du feu : nuoc-mâm, sucre, jus du citron vert, piment. Goûter et ajuster jusqu'à ce que salé, acide, sucré et piquant soient en équilibre.",
    "Servir|Verser le bouillon sur les nouilles (retirer la citronnelle), coriandre généreuse."
  ],
  tips: ["Le citron vert s'ajoute hors du feu : cuit, il devient amer.", "Goûter en cuisine thaïe, c'est ajuster quatre curseurs : notez ce que vous ajoutez pour reproduire."]
},
{
  id: "s15", name: "Frittata aux légumes rôtis et herbes, salade de roquette au parmesan", category: "sain",
  diet: [T.SP, T.H, T.SG, T.VG], equipments: ["base", "four"], prepTime: 15, cookTime: 30, difficulty: 2,
  costPerPerson: 2.8, calories: 500, protein: 28,
  skills: ["Frittata épaisse", "Cuisson démarrée au feu, finie au four", "Démouler"],
  ingredients: [i("Œuf", 3, "pièce"), i("Poivron rouge", 0.5, "pièce"), i("Courgette", 100), i("Oignon rouge", 0.25, "pièce"), i("Pomme de terre", 80), i("Basilic frais", 5), i("Parmesan", 20), i("Roquette", 40), i("Citron", 0.25, "pièce"), i("Huile d'olive", 20, "ml")],
  instructions: [
    "Légumes|Couper pomme de terre en petits dés, poivron, courgette et oignon en morceaux. Les faire sauter 12 minutes dans une poêle allant au four avec l'huile, en commençant par la pomme de terre, jusqu'à ce qu'ils soient tendres et dorés.",
    "Appareil|Battre les œufs avec la moitié du parmesan, le basilic ciselé, sel et poivre.",
    "Prendre|Verser sur les légumes, remuer doucement 30 secondes, puis laisser prendre 4 minutes à feu doux sans toucher : le dessous fixe.",
    "Four|Finir 8 à 10 minutes à 180 °C : elle gonfle et le centre est juste pris quand on secoue la poêle.",
    "Démouler|Laisser tiédir 3 minutes, passer une spatule sur les bords et la faire glisser sur une planche.",
    "Salade|Roquette, copeaux du reste de parmesan, citron, huile."
  ],
  tips: ["La frittata se mange aussi froide : parfaite en lunch box le lendemain.", "Un manche de poêle en plastique ne va pas au four : utilisez un plat à gratin huilé si besoin."]
},
{
  id: "s16", name: "Brochettes de dinde citron-origan et salade grecque de quinoa", category: "sain",
  diet: [T.SP, T.H, T.SG], equipments: ["base"], prepTime: 25, cookTime: 15, difficulty: 1,
  costPerPerson: 3.5, calories: 560, protein: 45,
  skills: ["Brochettes régulières", "Marinade express", "Salade de céréales"],
  ingredients: [i("Escalope de dinde", 150), i("Citron", 1, "pièce"), i("Origan", 1, "càc"), i("Ail", 1, "gousse"), i("Quinoa", 55), i("Concombre", 80), i("Tomates cerises", 80), i("Oignon rouge", 0.25, "pièce"), i("Olives noires", 15), i("Feta", 30), i("Huile d'olive", 25, "ml")],
  instructions: [
    "Mariner|Couper la dinde en cubes réguliers de 3 cm. Mélanger avec le jus d'un demi-citron, le zeste, l'origan, l'ail râpé, la moitié de l'huile et du sel. 15 minutes suffisent.",
    "Quinoa|Rincer, cuire 12 minutes dans 2 fois son volume d'eau salée, laisser gonfler et refroidir étalé dans une assiette.",
    "Brochettes|Enfiler les cubes sans les tasser : l'air entre les morceaux permet une cuisson homogène.",
    "Griller|Poêle-gril bien chaude, 8 à 10 minutes en tournant toutes les 2 minutes. La dinde doit être dorée et cuite à cœur.",
    "Salade grecque|Mélanger quinoa, concombre et tomates en dés, oignon émincé, olives, feta, reste d'huile et de jus de citron.",
    "Servir|Brochettes sur la salade."
  ],
  tips: ["La dinde maigre sèche vite : retirez-la du feu dès qu'elle n'est plus rosée.", "Laissez refroidir le quinoa avant d'ajouter la feta, sinon elle fond."]
}
);

/* ---------- VÉGÉTALIEN / VEGAN ---------- */
RECIPES.push(
{
  id: "v01", name: "Chana masala : pois chiches mijotés aux épices, riz basmati et oignons pickles", category: "vegan",
  diet: [T.SP, T.H, T.SL, T.SG, T.VG, T.VN], equipments: ["base"], prepTime: 15, cookTime: 35, difficulty: 2,
  costPerPerson: 2.3, calories: 620, protein: 20,
  skills: ["Base oignon-ail-gingembre", "Épices entières et moulues", "Lier une sauce aux légumineuses"],
  ingredients: [i("Pois chiches (boîte)", 150), i("Oignon", 1, "pièce"), i("Ail", 2, "gousse"), i("Gingembre frais", 10), i("Graines de cumin", 0.5, "càc"), i("Garam masala", 1, "càc"), i("Curcuma", 0.5, "càc"), i("Coriandre moulue", 1, "càc"), i("Tomates concassées", 150), i("Épinards frais", 60), i("Citron", 0.5, "pièce"), i("Riz basmati", 65), i("Coriandre fraîche", 5), i("Huile neutre", 15, "ml")],
  instructions: [
    "Pickles d'oignon|Émincer un quart de l'oignon en fines lamelles, le mélanger avec le jus du demi-citron et une pincée de sel. Il devient rose et doux en 20 minutes.",
    "Épices entières|Chauffer l'huile, ajouter les graines de cumin : quand elles crépitent et brunissent (20 secondes), le reste de l'oignon haché finement.",
    "Base|Faire dorer l'oignon 10 minutes : il doit être brun doré, c'est la couleur et la douceur de la sauce. Ajouter ail et gingembre râpés 1 minute, puis les épices moulues 30 secondes.",
    "Mijoter|Ajouter les tomates, cuire 5 minutes jusqu'à ce que l'huile perle sur les bords. Ajouter les pois chiches rincés et {100 ml} d'eau, mijoter 15 minutes.",
    "Lier|Écraser une cuillère de pois chiches contre la paroi : leur purée épaissit naturellement la sauce. Ajouter les épinards 2 minutes.",
    "Riz et service|Cuire le riz basmati rincé (1,5 fois son volume d'eau, 10 minutes couvert, 5 minutes de repos). Servir avec la coriandre et les oignons pickles."
  ],
  tips: ["La couleur de l'oignon fait le goût d'un curry : pâle, la sauce sera fade.", "Le garam masala est un mélange de finition : il en faut aussi une pincée à la fin pour raviver le parfum."]
},
{
  id: "v02", name: "Dal de lentilles corail, tadka à l'ail et au cumin, riz et chou rouge", category: "vegan",
  diet: [T.SP, T.H, T.SL, T.SG, T.VG, T.VN], equipments: ["base"], prepTime: 10, cookTime: 30, difficulty: 2,
  costPerPerson: 1.9, calories: 590, protein: 24,
  skills: ["Tadka (huile aux épices versée à la fin)", "Texture d'un dal", "Écumer"],
  ingredients: [i("Lentilles corail", 80), i("Curcuma", 0.5, "càc"), i("Gingembre frais", 8), i("Tomate", 80), i("Lait de coco", 40, "ml"), i("Ail", 2, "gousse"), i("Graines de cumin", 0.5, "càc"), i("Graines de moutarde", 0.5, "càc"), i("Piment d'Espelette", 0.25, "càc"), i("Riz basmati", 60), i("Chou rouge", 50), i("Citron", 0.5, "pièce"), i("Coriandre fraîche", 5), i("Huile neutre", 20, "ml")],
  instructions: [
    "Cuire les lentilles|Rincer les lentilles plusieurs fois jusqu'à ce que l'eau soit claire. Les couvrir de 3 fois leur volume d'eau avec le curcuma et le gingembre râpé. Porter à frémissement et retirer l'écume blanche qui monte.",
    "Mijoter|Ajouter la tomate en dés et cuire 20 minutes à feu doux en remuant : les lentilles se défont en purée. Ajouter le lait de coco et saler. Texture visée : une soupe épaisse qui coule lentement de la louche.",
    "Riz|Cuire le riz basmati rincé dans 1,5 fois son volume d'eau, couvert, 10 minutes puis 5 minutes de repos.",
    "Chou|Émincer finement le chou rouge, l'assaisonner de citron et sel.",
    "Tadka|Au moment de servir, chauffer l'huile dans une petite poêle, ajouter graines de moutarde et de cumin : quand elles sautent, l'ail en lamelles. Dès qu'il est blond (30 secondes), le piment, et verser immédiatement sur le dal. Ça grésille : c'est voulu.",
    "Servir|Dal, riz, chou, coriandre et un quartier de citron."
  ],
  tips: ["Le tadka transforme une purée de lentilles en plat parfumé : c'est l'étape qui fait tout.", "L'ail brûlé est amer : retirez la poêle du feu dès qu'il est blond, la chaleur continue de le colorer."]
},
{
  id: "v03", name: "Tofu croustillant sauce sucrée-salée façon général Tso, brocoli et riz", category: "vegan",
  diet: [T.SP, T.H, T.SL, T.SG, T.VG, T.VN], equipments: ["base"], prepTime: 25, cookTime: 20, difficulty: 2,
  costPerPerson: 2.9, calories: 680, protein: 28,
  skills: ["Presser le tofu", "Enrober de fécule", "Sauce laquée à la fécule"],
  ingredients: [i("Tofu ferme", 150), i("Fécule de maïs", 25), i("Tamari (sauce soja sans gluten)", 25, "ml"), i("Sucre", 2, "càc"), i("Vinaigre de riz", 1, "càs"), i("Concentré de tomate", 1, "càc"), i("Ail", 2, "gousse"), i("Gingembre frais", 8), i("Piment d'Espelette", 0.25, "càc"), i("Brocoli", 120), i("Riz jasmin", 70), i("Oignon vert", 1, "pièce"), i("Graines de sésame", 5), i("Huile neutre", 30, "ml")],
  instructions: [
    "Presser|Envelopper le tofu dans un torchon et poser un poids dessus 15 minutes : moins il y a d'eau, plus il croustille et mieux il absorbe la sauce. Couper en cubes de 2 cm.",
    "Riz|Cuire le riz rincé avec 1,3 fois son volume d'eau, couvert, 12 minutes puis 5 minutes de repos.",
    "Sauce|Mélanger tamari, sucre, vinaigre, concentré, 1 cuillère de fécule et {80 ml} d'eau.",
    "Enrober et frire|Enrober le tofu du reste de fécule avec une pincée de sel. Chauffer l'huile à feu moyen-vif et dorer les cubes 8 minutes en les retournant, jusqu'à ce qu'ils soient croustillants sur toutes les faces. Égoutter.",
    "Brocoli|Dans la même poêle, sauter le brocoli 2 minutes, ajouter 3 cuillères d'eau, couvrir 2 minutes. Réserver.",
    "Laquer|Faire revenir ail, gingembre et piment 30 secondes, verser la sauce : elle épaissit et devient brillante en 1 minute. Remettre le tofu, enrober rapidement et servir aussitôt sur le riz avec le brocoli, oignon vert et sésame."
  ],
  tips: ["N'enrobez le tofu de sauce qu'au dernier moment : il perd son croustillant en quelques minutes.", "Agitez la sauce avant de la verser : la fécule tombe au fond."]
},
{
  id: "v04", name: "Chili sin carne aux haricots et patate douce, guacamole et riz", category: "vegan",
  diet: [T.SP, T.H, T.SL, T.SG, T.VG, T.VN], equipments: ["base"], prepTime: 20, cookTime: 40, difficulty: 1,
  costPerPerson: 2.4, calories: 650, protein: 20,
  skills: ["Construire du goût sans viande", "Mijotage", "Guacamole"],
  ingredients: [i("Haricots rouges (boîte)", 80), i("Haricots noirs (boîte)", 60), i("Patate douce", 120), i("Oignon", 0.5, "pièce"), i("Poivron rouge", 0.5, "pièce"), i("Ail", 2, "gousse"), i("Cumin moulu", 1, "càc"), i("Paprika fumé", 1, "càc"), i("Cacao en poudre", 0.5, "càc"), i("Concentré de tomate", 1, "càs"), i("Tomates concassées", 150), i("Riz basmati", 55), i("Avocat", 0.5, "pièce"), i("Citron vert", 0.5, "pièce"), i("Coriandre fraîche", 5), i("Huile d'olive", 15, "ml")],
  instructions: [
    "Base|Faire revenir oignon et poivron en dés 8 minutes jusqu'à coloration, ajouter l'ail 1 minute.",
    "Épices et umami|Ajouter cumin, paprika, cacao et concentré de tomate, cuire 1 minute en remuant. Le cacao non sucré apporte une profondeur qui remplace le goût de la viande, sans se reconnaître.",
    "Mijoter|Ajouter les tomates, la patate douce en dés de 1,5 cm et {150 ml} d'eau. Mijoter 20 minutes, puis les haricots rincés 10 minutes. La patate douce se défait en partie et épaissit.",
    "Riz|Cuire le riz rincé dans 1,5 fois son volume d'eau salée, couvert, 12 minutes à feu très doux, puis 5 minutes de repos hors du feu sans soulever le couvercle.",
    "Guacamole|Écraser l'avocat avec jus de citron vert, coriandre et sel.",
    "Servir|Chili sur le riz, guacamole, un trait de citron vert."
  ],
  tips: ["Le paprika fumé est le meilleur ami de la cuisine végétale : il apporte le goût grillé du barbecue.", "Comme tous les chilis, il est meilleur le lendemain."]
},
{
  id: "v05", name: "Bolognaise de lentilles et champignons, spaghetti et chapelure à l'ail", category: "vegan",
  diet: [T.SP, T.H, T.SL, T.VG, T.VN], equipments: ["base"], prepTime: 20, cookTime: 40, difficulty: 2,
  costPerPerson: 2.0, calories: 680, protein: 27,
  skills: ["Hacher des champignons pour une texture « viande »", "Soffritto", "Pangrattato (chapelure frite)"],
  ingredients: [i("Lentilles vertes", 50), i("Champignons de Paris", 120), i("Oignon", 0.25, "pièce"), i("Carotte", 40), i("Céleri branche", 30), i("Ail", 2, "gousse"), i("Concentré de tomate", 1, "càs"), i("Tomates concassées", 150), i("Sauce soja", 5, "ml"), i("Origan", 0.5, "càc"), i("Spaghetti", 90), i("Chapelure", 15), i("Persil plat", 5), i("Huile d'olive", 25, "ml")],
  instructions: [
    "Lentilles|Cuire les lentilles dans 3 fois leur volume d'eau non salée 20 minutes. Égoutter.",
    "Champignons|Hacher les champignons très finement au couteau. Les saisir à feu vif dans un filet d'huile 8 minutes jusqu'à ce que toute leur eau s'évapore et qu'ils brunissent : ils prennent une texture et un goût de viande hachée.",
    "Soffritto|Ajouter oignon, carotte et céleri hachés très fin, cuire 8 minutes à feu moyen. Puis l'ail et le concentré 1 minute.",
    "Mijoter|Ajouter tomates, lentilles, sauce soja (umami), origan et un verre d'eau. Mijoter 15 minutes.",
    "Pangrattato|Dorer la chapelure dans 1 cuillère d'huile avec une demi-gousse d'ail râpée et le persil haché, 2 minutes. C'est le parmesan du pauvre des Italiens du Sud.",
    "Servir|Cuire les spaghetti, les mélanger à la sauce avec un peu d'eau de cuisson, parsemer de pangrattato."
  ],
  tips: ["Les champignons ne dorent que s'ils ont de la place : utilisez la plus grande poêle possible.", "Une cuillère de sauce soja dans une sauce tomate végétale apporte le goût profond qui manquerait sans viande."]
},
{
  id: "v06", name: "Ramen au bouillon miso-sésame, tofu grillé, champignons et maïs", category: "vegan",
  diet: [T.SP, T.H, T.SL, T.VG, T.VN], equipments: ["base"], prepTime: 20, cookTime: 25, difficulty: 2,
  costPerPerson: 3.2, calories: 660, protein: 28,
  skills: ["Bouillon aromatique express", "Délayer le miso hors ébullition", "Garnitures de ramen"],
  ingredients: [i("Nouilles ramen", 80), i("Tofu ferme", 100), i("Miso blanc", 25), i("Tahini", 15), i("Sauce soja", 15, "ml"), i("Gingembre frais", 10), i("Ail", 2, "gousse"), i("Champignons de Paris", 80), i("Maïs (boîte)", 40), i("Épinards frais", 40), i("Oignon vert", 1, "pièce"), i("Huile de sésame", 5, "ml"), i("Graines de sésame", 5), i("Huile neutre", 10, "ml")],
  instructions: [
    "Bouillon|Dorer l'ail et le gingembre émincés dans l'huile neutre 2 minutes, ajouter les queues de champignons et {400 ml} d'eau. Frémir 15 minutes, puis filtrer.",
    "Tofu|Couper le tofu pressé en tranches, le dorer à la poêle 3 minutes par face avec une goutte de sauce soja en fin de cuisson.",
    "Champignons|Émincer les chapeaux et les saisir 4 minutes dans la même poêle.",
    "Miso|Hors du feu, délayer le miso et le tahini dans une louche de bouillon chaud, puis reverser dans la casserole avec le reste de sauce soja. Ne plus faire bouillir : l'ébullition détruit les arômes du miso.",
    "Nouilles|Cuire les nouilles à part selon le paquet (leur amidon troublerait le bouillon), égoutter.",
    "Monter|Nouilles dans un bol chaud, bouillon, puis tofu, champignons, maïs, épinards crus (ils cuisent au contact), oignon vert, sésame et huile de sésame."
  ],
  tips: ["Chauffez les bols à l'eau chaude : un ramen tiède perd la moitié de son plaisir.", "Le miso blanc est doux et légèrement sucré, le rouge plus puissant : commencez par le blanc."]
},
{
  id: "v07", name: "Tajine de légumes aux abricots secs et pois chiches, semoule aux amandes", category: "vegan",
  diet: [T.SP, T.H, T.SL, T.VG, T.VN], equipments: ["base"], prepTime: 20, cookTime: 40, difficulty: 2,
  costPerPerson: 2.6, calories: 640, protein: 18,
  skills: ["Mijoter à l'étouffée", "Sucré-salé", "Semoule légère"],
  ingredients: [i("Carotte", 100), i("Courgette", 100), i("Patate douce", 80), i("Oignon", 0.5, "pièce"), i("Pois chiches (boîte)", 80), i("Abricots secs", 25), i("Ras el hanout", 1, "càc"), i("Cannelle", 0.25, "càc"), i("Gingembre frais", 5), i("Ail", 1, "gousse"), i("Citron", 0.25, "pièce"), i("Semoule", 65), i("Amandes", 15), i("Coriandre fraîche", 5), i("Huile d'olive", 20, "ml")],
  instructions: [
    "Base|Faire fondre l'oignon émincé 6 minutes dans la moitié de l'huile, ajouter ail, gingembre râpé, ras el hanout et cannelle 1 minute.",
    "Étouffée|Ajouter carottes et patate douce en gros morceaux, pois chiches, abricots coupés en deux et {150 ml} d'eau. Couvrir et cuire 20 minutes à feu doux : les légumes cuisent dans leur vapeur et la sauce reste concentrée.",
    "Courgette|Ajouter la courgette en gros tronçons et poursuivre 10 minutes. Elle doit rester entière.",
    "Semoule|Verser la semoule dans un saladier avec le reste d'huile et le sel, l'humidifier d'autant d'eau bouillante, couvrir 5 minutes puis égrainer longuement à la fourchette, en frottant entre les mains si besoin.",
    "Amandes|Les dorer à sec 3 minutes et les mélanger à la semoule.",
    "Servir|Finir le tajine avec le jus de citron et la coriandre, servir sur la semoule."
  ],
  tips: ["Coupez les légumes en gros morceaux : dans un tajine, ils doivent rester entiers et fondants, pas en purée.", "L'acidité finale du citron équilibre le sucre des abricots."]
},
{
  id: "v08", name: "Risotto aux champignons et petits pois, huile de persil", category: "vegan",
  diet: [T.SP, T.H, T.SL, T.VG, T.VN], equipments: ["base"], prepTime: 15, cookTime: 30, difficulty: 3,
  costPerPerson: 2.7, calories: 600, protein: 15,
  skills: ["Nacrer et mouiller un risotto", "Mantecatura sans beurre", "Huile d'herbes"],
  ingredients: [i("Riz arborio", 80), i("Champignons de Paris", 150), i("Petits pois (boîte)", 60), i("Échalote", 1, "pièce"), i("Ail", 1, "gousse"), i("Bouillon de légumes (cube)", 0.5, "pièce"), i("Vinaigre de cidre", 1, "càc"), i("Persil plat", 15), i("Huile d'olive", 35, "ml"), i("Citron", 0.25, "pièce")],
  instructions: [
    "Bouillon chaud|Dissoudre le cube dans {350 ml} d'eau et le garder frémissant : un bouillon froid casse la cuisson du riz.",
    "Huile de persil|Hacher le persil le plus finement possible au couteau et le mélanger avec {20 ml} d'huile et une pincée de sel. Avec un mixeur, l'huile devient plus verte et plus lisse. Réserver.",
    "Champignons|Saisir les champignons émincés à feu vif dans une cuillère d'huile 6 minutes, saler, réserver.",
    "Nacrer|Faire suer l'échalote ciselée et l'ail 3 minutes, ajouter le riz non rincé et remuer 2 minutes jusqu'à ce que les grains soient brillants et translucides sur les bords. Déglacer au vinaigre.",
    "Mouiller|Ajouter le bouillon louche par louche, en remuant régulièrement, et en attendant que chaque louche soit presque absorbée. Le frottement des grains libère l'amidon qui crée l'onctuosité. 17 à 18 minutes.",
    "Mantecatura|Quand le riz est tendre mais garde un léger croquant au centre, ajouter champignons et petits pois, couper le feu, ajouter le reste d'huile et le citron et remuer énergiquement 1 minute. Il doit « faire la vague » : couler lentement dans l'assiette.",
    "Servir|Dans une assiette chaude, avec un filet d'huile de persil."
  ],
  tips: ["Un risotto n'attend pas : il se sert dans la minute, sinon il fige.", "Le vinaigre remplace le vin blanc pour apporter l'acidité qui équilibre l'amidon."]
},
{
  id: "v09", name: "Tacos de patate douce rôtie et haricots noirs, salsa mangue-citron vert", category: "vegan",
  diet: [T.SP, T.H, T.SL, T.SG, T.VG, T.VN], equipments: ["base", "four"], prepTime: 20, cookTime: 25, difficulty: 1,
  costPerPerson: 2.9, calories: 610, protein: 16,
  skills: ["Salsa de fruit", "Réchauffer des tortillas de maïs", "Équilibrer sucré et acide"],
  ingredients: [i("Patate douce", 180), i("Haricots noirs (boîte)", 90), i("Cumin moulu", 1, "càc"), i("Paprika fumé", 1, "càc"), i("Tortilla de maïs", 3, "pièce"), i("Mangue", 0.25, "pièce"), i("Oignon rouge", 0.25, "pièce"), i("Citron vert", 1, "pièce"), i("Coriandre fraîche", 10), i("Chou rouge", 40), i("Avocat", 0.5, "pièce"), i("Huile d'olive", 15, "ml")],
  instructions: [
    "Rôtir|Couper la patate douce en dés de 1,5 cm, l'enrober d'huile, cumin, paprika et sel. Rôtir 25 minutes à 210 °C.",
    "Haricots|Les réchauffer avec un filet d'huile et une pincée de cumin, en écrasant légèrement la moitié.",
    "Salsa mangue|Couper la mangue en petits dés, ajouter oignon rouge ciselé, coriandre, jus d'un demi-citron vert et sel. Le sucre de la mangue et l'acidité du citron vert se répondent.",
    "Avocat|Écraser l'avocat avec le reste du citron vert et du sel.",
    "Tortillas|Les chauffer 30 secondes par face dans une poêle très chaude sèche : elles doivent être souples et tachetées. Une tortilla de maïs froide casse.",
    "Garnir|Avocat, haricots, patate douce, chou rouge émincé, salsa."
  ],
  tips: ["Gardez les tortillas chaudes empilées dans un torchon : elles restent souples.", "Hors saison, l'ananas remplace très bien la mangue."]
},
{
  id: "v10", name: "Pad thaï au tofu, nouilles de riz sautées et cacahuètes", category: "vegan",
  diet: [T.SP, T.H, T.SL, T.SG, T.VG, T.VN], equipments: ["base"], prepTime: 20, cookTime: 12, difficulty: 3,
  costPerPerson: 2.8, calories: 680, protein: 24,
  skills: ["Sauce pad thaï", "Sauter des nouilles sans les casser", "Mise en place complète"],
  ingredients: [i("Nouilles de riz", 80), i("Tofu ferme", 100), i("Tamari (sauce soja sans gluten)", 20, "ml"), i("Sucre", 2, "càc"), i("Citron vert", 1, "pièce"), i("Concentré de tomate", 0.5, "càc"), i("Ail", 2, "gousse"), i("Oignon vert", 2, "pièce"), i("Pousses de soja", 60), i("Carotte", 50), i("Cacahuètes", 20), i("Piment d'Espelette", 0.25, "càc"), i("Coriandre fraîche", 5), i("Huile neutre", 25, "ml")],
  instructions: [
    "Nouilles|Les tremper dans de l'eau tiède (pas bouillante) 20 à 25 minutes : elles doivent être souples mais encore fermes. Elles finiront de cuire dans la sauce.",
    "Sauce|Mélanger tamari, sucre, jus d'un demi-citron vert, concentré et 3 cuillères d'eau. Goûter : sucré, salé, acide doivent s'équilibrer.",
    "Mise en place|Tofu pressé en bâtonnets, ail haché, oignons verts en tronçons, carotte en julienne, cacahuètes concassées. Tout doit être prêt à côté du feu.",
    "Tofu|Wok très chaud, la moitié de l'huile, dorer le tofu 4 minutes. Réserver.",
    "Nouilles|Reste d'huile, ail 15 secondes, nouilles égouttées et sauce. Sauter 2 à 3 minutes en soulevant avec deux spatules : elles absorbent la sauce et deviennent brillantes. Ajouter un trait d'eau si elles collent.",
    "Finir|Tofu, carotte, oignons verts et la moitié des pousses de soja, 30 secondes. Servir avec cacahuètes, reste des pousses crues, coriandre, piment et quartier de citron vert."
  ],
  tips: ["Des nouilles trempées dans l'eau bouillante deviennent pâteuses au wok : c'est l'erreur numéro un du pad thaï.", "La pâte de tamarin est l'ingrédient traditionnel ; le citron vert et le concentré de tomate l'imitent."]
},
{
  id: "v11", name: "Tofu mariné vapeur, riz parfumé, légumes et sauce gingembre-oignon vert", category: "vegan",
  diet: [T.SP, T.H, T.SL, T.SG, T.VG, T.VN], equipments: ["vapeur"], prepTime: 20, cookTime: 25, difficulty: 1,
  costPerPerson: 2.6, calories: 560, protein: 24,
  skills: ["Mariner le tofu", "Sauce gingembre-oignon vert", "Cuisson vapeur étagée"],
  ingredients: [i("Tofu ferme", 140), i("Tamari (sauce soja sans gluten)", 25, "ml"), i("Riz jasmin", 70), i("Brocoli", 100), i("Carotte", 60), i("Chou blanc", 60), i("Gingembre frais", 15), i("Oignon vert", 2, "pièce"), i("Vinaigre de riz", 1, "càc"), i("Huile neutre", 20, "ml"), i("Graines de sésame", 5)],
  instructions: [
    "Mariner|Couper le tofu en tranches de 1 cm, les mariner 15 minutes dans la moitié du tamari et un peu de gingembre râpé.",
    "Riz|Lancer le riz rincé dans le cuiseur.",
    "Sauce gingembre-oignon vert|Hacher finement le reste du gingembre et les oignons verts, ajouter le sel. Chauffer l'huile jusqu'à ce qu'elle fume légèrement et la verser dessus : ça grésille. Ajouter le reste du tamari et le vinaigre. Condiment classique de la cuisine cantonaise.",
    "Vapeur|Carotte en rondelles et tofu dans le panier 8 minutes, puis brocoli et chou émincé 5 minutes.",
    "Servir|Riz, légumes et tofu, sauce généreuse, sésame."
  ],
  tips: ["Cette sauce se garde une semaine au réfrigérateur et sublime riz, œufs ou poulet.", "La marinade ne pénètre pas profondément le tofu : tranches fines et sauce puissante compensent."]
},
{
  id: "v12", name: "Chou-fleur rôti aux épices à l'air fryer, houmous maison et pita", category: "vegan",
  diet: [T.SP, T.H, T.SL, T.VG, T.VN], equipments: ["airfryer", "mixeur"], prepTime: 20, cookTime: 18, difficulty: 2,
  costPerPerson: 2.5, calories: 620, protein: 21,
  skills: ["Houmous ultra-lisse", "Rôtir à l'air fryer", "Dresser en assiette creuse"],
  ingredients: [i("Chou-fleur", 250), i("Pois chiches (boîte)", 120), i("Tahini", 25), i("Citron", 0.75, "pièce"), i("Ail", 1, "gousse"), i("Cumin moulu", 1, "càc"), i("Paprika fumé", 0.5, "càc"), i("Pita", 1, "pièce"), i("Persil plat", 5), i("Grenade", 0.25, "pièce"), i("Huile d'olive", 25, "ml")],
  instructions: [
    "Houmous|Égoutter les pois chiches en gardant leur jus. Si vous pouvez les chauffer quelques minutes dans ce jus, faites-le : chauds, ils mixent plus lisse. Mixer d'abord tahini, jus de citron et ail 1 minute jusqu'à une crème, puis ajouter les pois chiches et 2 à 3 cuillères de jus. Mixer 3 minutes, saler.",
    "Chou-fleur|Détailler en bouquets moyens, enrober d'huile, cumin, paprika et sel. Air fryer 200 °C, 15 à 18 minutes en secouant à mi-cuisson : bords grillés, cœur tendre.",
    "Pita|La réchauffer 2 minutes à l'air fryer, la couper en triangles.",
    "Dresser|Étaler le houmous en spirale avec le dos d'une cuillère dans une assiette creuse, verser un filet d'huile dans le creux, poser le chou-fleur, parsemer de grains de grenade et de persil."
  ],
  tips: ["Mixer le tahini et le citron d'abord est le secret d'un houmous aérien.", "Le houmous se garde 4 jours au réfrigérateur sous un film d'huile."]
},
{
  id: "v13", name: "Velouté carotte-gingembre-coco au micro-ondes et croûtons épicés", category: "vegan",
  diet: [T.SP, T.H, T.SL, T.VG, T.VN], equipments: ["micro-ondes", "mixeur"], prepTime: 15, cookTime: 15, difficulty: 1,
  costPerPerson: 1.8, calories: 420, protein: 9,
  skills: ["Cuisson des légumes au micro-ondes", "Équilibrer un velouté"],
  ingredients: [i("Carotte", 250), i("Oignon", 0.25, "pièce"), i("Gingembre frais", 10), i("Lait de coco", 80, "ml"), i("Curry en poudre", 0.5, "càc"), i("Citron vert", 0.25, "pièce"), i("Pain complet", 1, "tranche"), i("Huile d'olive", 10, "ml"), i("Coriandre fraîche", 5)],
  instructions: [
    "Cuire|Couper les carottes en fines rondelles (plus elles sont fines, plus elles cuisent vite), l'oignon en morceaux. Les mettre dans un grand bol avec le gingembre émincé, le curry, {200 ml} d'eau et du sel. Couvrir et cuire 12 minutes à 800 W en remuant à mi-cuisson.",
    "Mixer|Ajouter le lait de coco et mixer longuement. Ajuster l'épaisseur avec de l'eau chaude.",
    "Équilibrer|Goûter : un trait de citron vert réveille le sucré de la carotte et le gras du coco.",
    "Croûtons|Couper le pain en dés, les mélanger avec l'huile et une pincée de curry, étaler sur une assiette et cuire 1 minute 30 au micro-ondes, remuer, puis 1 minute : ils sèchent et croustillent en refroidissant.",
    "Servir|Velouté, filet de lait de coco, croûtons et coriandre."
  ],
  tips: ["Au micro-ondes, les croûtons semblent mous à la sortie : ils durcissent en 1 minute à l'air.", "Un velouté fade manque presque toujours de sel ou d'acidité, rarement d'épices."]
},
{
  id: "v14", name: "Penne au pesto de roquette et noix, tomates cerises rôties", category: "vegan",
  diet: [T.SP, T.H, T.SL, T.VG, T.VN], equipments: ["base", "four", "mixeur"], prepTime: 15, cookTime: 20, difficulty: 1,
  costPerPerson: 2.4, calories: 690, protein: 20,
  skills: ["Pesto sans fromage", "Tomates rôties confites", "Lier pâtes et pesto"],
  ingredients: [i("Penne", 95), i("Roquette", 50), i("Basilic frais", 10), i("Noix", 20), i("Ail", 0.5, "gousse"), i("Citron", 0.25, "pièce"), i("Tomates cerises", 150), i("Huile d'olive", 35, "ml"), i("Haricots blancs (boîte)", 60)],
  instructions: [
    "Tomates rôties|Couper les tomates en deux, les étaler face coupée vers le haut, huile, sel, et rôtir 20 minutes à 200 °C : elles confisent et concentrent leur sucre.",
    "Pesto|Torréfier les noix 3 minutes. Mixer roquette, basilic, noix, ail, zeste et jus de citron, sel, puis ajouter l'huile en filet. Garder un peu de texture.",
    "Pâtes|Cuire les penne dans une grande eau salée. 2 minutes avant la fin, ajouter les haricots blancs pour les réchauffer. Garder une louche d'eau de cuisson.",
    "Lier|Hors du feu, mélanger pâtes, haricots et pesto avec un peu d'eau de cuisson : le pesto ne doit pas cuire (il noircirait) mais l'eau le rend crémeux.",
    "Servir|Tomates rôties et leur jus par-dessus."
  ],
  tips: ["La roquette apporte du piquant ; mélangée au basilic, le pesto est plus équilibré.", "Le pesto se congèle en bacs à glaçons : une portion prête en permanence."]
},
{
  id: "v15", name: "Aubergines laquées tamari-gingembre au four, riz et concombre au sésame", category: "vegan",
  diet: [T.SP, T.H, T.SL, T.SG, T.VG, T.VN], equipments: ["base", "four"], prepTime: 15, cookTime: 35, difficulty: 2,
  costPerPerson: 2.5, calories: 540, protein: 12,
  skills: ["Quadriller une aubergine", "Laque au four", "Salade de concombre écrasé"],
  ingredients: [i("Aubergine", 250), i("Tamari (sauce soja sans gluten)", 20, "ml"), i("Sirop d'érable", 2, "càc"), i("Gingembre frais", 8), i("Ail", 1, "gousse"), i("Vinaigre de riz", 2, "càc"), i("Riz jasmin", 70), i("Concombre", 100), i("Huile de sésame", 5, "ml"), i("Graines de sésame", 8), i("Oignon vert", 1, "pièce"), i("Huile neutre", 20, "ml")],
  instructions: [
    "Quadriller|Couper l'aubergine en deux dans la longueur, inciser la chair en croisillons profonds sans percer la peau : la chaleur et la laque pénètrent jusqu'au cœur.",
    "Rôtir|Badigeonner d'huile neutre, saler, rôtir face coupée vers le bas 20 minutes à 210 °C : la chair devient fondante.",
    "Laque|Mélanger tamari, sirop d'érable, gingembre et ail râpés, 1 cuillère de vinaigre.",
    "Laquer|Retourner les aubergines, badigeonner généreusement de laque, poursuivre 10 à 12 minutes en badigeonnant une seconde fois.",
    "Concombre écrasé|Écraser le concombre avec le plat d'un couteau, le couper en morceaux irréguliers, saler 10 minutes, égoutter, assaisonner du reste de vinaigre, huile de sésame et sésame. Les surfaces irrégulières retiennent mieux la sauce.",
    "Riz|Cuire le riz rincé avec 1,3 fois son volume d'eau, couvert, 12 minutes à feu très doux, puis 5 minutes de repos.",
    "Servir|Riz, aubergine laquée, concombre, oignon vert."
  ],
  tips: ["Une aubergine mal cuite est spongieuse et amère : la chair doit s'écraser sans résistance.", "Le sirop d'érable remplace le miel pour rester vegan."]
},
{
  id: "v16", name: "Gnocchis de pomme de terre maison, sauce tomate au basilic", category: "vegan",
  diet: [T.SP, T.H, T.SL, T.VG, T.VN], equipments: ["base"], prepTime: 40, cookTime: 30, difficulty: 3,
  costPerPerson: 1.8, calories: 620, protein: 14,
  skills: ["Pâte à gnocchis", "Façonner à la fourchette", "Sauce tomate courte"],
  ingredients: [i("Pomme de terre", 250), i("Farine de blé", 70), i("Tomates concassées", 150), i("Ail", 1, "gousse"), i("Basilic frais", 10), i("Huile d'olive", 25, "ml"), i("Muscade", 0.25, "càc")],
  instructions: [
    "Pommes de terre|Cuire les pommes de terre entières avec la peau dans l'eau salée 25 minutes (avec la peau, elles absorbent moins d'eau). Les éplucher chaudes et les passer au presse-purée ou les écraser très finement.",
    "Pâte|Laisser tiédir 5 minutes, saler, muscade, ajouter la farine progressivement et mélanger du bout des doigts sans pétrir. S'arrêter dès que la pâte ne colle plus : trop de farine donne des gnocchis durs.",
    "Façonner|Rouler en boudins de 2 cm, couper en tronçons de 2 cm, les rouler sur le dos d'une fourchette en appuyant du pouce : les stries retiendront la sauce. Les poser sur un plateau fariné.",
    "Sauce|Faire revenir l'ail écrasé dans la moitié de l'huile 1 minute, ajouter les tomates et la moitié du basilic, cuire 10 minutes. Retirer l'ail.",
    "Cuire|Plonger les gnocchis dans l'eau bouillante salée par petites quantités : ils sont cuits 30 secondes après être remontés à la surface. Les sortir à l'écumoire directement dans la sauce.",
    "Servir|Mélanger délicatement, reste du basilic et d'huile crue."
  ],
  tips: ["Les pommes de terre farineuses (type Bintje) donnent les gnocchis les plus légers.", "Faites un gnocchi test avant de tout façonner : s'il se délite, ajoutez un peu de farine."]
},
{
  id: "v17", name: "Socca croustillante, légumes grillés et sauce tahini-citron", category: "vegan",
  diet: [T.SP, T.H, T.SL, T.SG, T.VG, T.VN], equipments: ["four"], prepTime: 15, cookTime: 30, difficulty: 2,
  costPerPerson: 2.4, calories: 560, protein: 19,
  skills: ["Pâte à socca", "Cuisson en plaque brûlante", "Légumes grillés au four"],
  ingredients: [i("Farine de pois chiches", 70), i("Huile d'olive", 30, "ml"), i("Cumin moulu", 0.5, "càc"), i("Poivron rouge", 0.5, "pièce"), i("Courgette", 100), i("Oignon rouge", 0.25, "pièce"), i("Roquette", 30), i("Tahini", 15), i("Citron", 0.5, "pièce"), i("Romarin", 0.5, "càc")],
  instructions: [
    "Pâte|Fouetter la farine de pois chiches avec {120 ml} d'eau, 1 cuillère d'huile, le cumin, le romarin et du sel jusqu'à une pâte lisse et fluide. Repos 20 minutes : la farine s'hydrate.",
    "Légumes|Couper poivron, courgette et oignon en lanières, huile, sel, et rôtir 20 minutes à 230 °C.",
    "Plaque brûlante|Mettre un plat à gratin ou une poêle allant au four avec 1 cuillère d'huile dans le four 5 minutes pour qu'elle soit très chaude.",
    "Cuire|Verser la pâte sur 5 mm d'épaisseur, elle grésille. Cuire 10 à 12 minutes à 230 °C puis passer 2 minutes sous le gril : bords croustillants, centre moelleux.",
    "Sauce|Tahini, jus de citron, sel et eau jusqu'à une sauce coulante.",
    "Servir|Couper la socca en parts, garnir de légumes, roquette et sauce."
  ],
  tips: ["La socca est la street food niçoise : elle se mange poivrée, brûlante, avec les doigts.", "Le repos de la pâte évite une texture granuleuse."]
},
{
  id: "v18", name: "Hachis parmentier de lentilles et champignons, purée de patate douce", category: "vegan",
  diet: [T.SP, T.H, T.SL, T.SG, T.VG, T.VN], equipments: ["base", "four"], prepTime: 25, cookTime: 45, difficulty: 2,
  costPerPerson: 2.3, calories: 620, protein: 22,
  skills: ["Garniture végétale dense", "Purée sans beurre", "Gratiner"],
  ingredients: [i("Lentilles vertes", 60), i("Champignons de Paris", 120), i("Oignon", 0.5, "pièce"), i("Carotte", 60), i("Ail", 1, "gousse"), i("Concentré de tomate", 1, "càs"), i("Tamari (sauce soja sans gluten)", 10, "ml"), i("Thym", 0.5, "càc"), i("Patate douce", 200), i("Pomme de terre", 100), i("Huile d'olive", 25, "ml"), i("Muscade", 0.25, "càc")],
  instructions: [
    "Lentilles|Cuire 20 minutes dans 3 fois leur volume d'eau non salée. Égoutter.",
    "Garniture|Saisir les champignons hachés à feu vif jusqu'à évaporation complète, ajouter oignon et carotte en petits dés 8 minutes, puis ail, concentré, thym et tamari 1 minute. Ajouter les lentilles et un demi-verre d'eau, mijoter 5 minutes : la garniture doit être épaisse, pas liquide.",
    "Purée|Cuire patate douce et pomme de terre en cubes dans l'eau salée 15 minutes. Égoutter, écraser avec l'huile, muscade, sel. La pomme de terre donne de la tenue à la patate douce, trop fluide seule.",
    "Monter|Garniture au fond d'un plat, purée par-dessus, stries à la fourchette (elles doreront).",
    "Gratiner|20 minutes à 200 °C, puis 2 minutes sous le gril."
  ],
  tips: ["Le tamari et le concentré de tomate apportent la profondeur d'un hachis à la viande.", "Se prépare d'avance et se réchauffe parfaitement."]
}
);

/* ---------- MÉDITERRANÉEN ---------- */
RECIPES.push(
{
  id: "m01", name: "Poulet rôti au citron, olives et pommes de terre en plat unique", category: "mediterraneen",
  diet: [T.SP, T.H, T.SL, T.SG], equipments: ["four"], prepTime: 20, cookTime: 50, difficulty: 1,
  costPerPerson: 3.6, calories: 640, protein: 40,
  skills: ["Plat unique au four", "Marinade citron-ail-origan", "Pommes de terre rôties dans le jus"],
  ingredients: [i("Haut de cuisse de poulet", 2, "pièce"), i("Pomme de terre", 220), i("Citron", 1, "pièce"), i("Olives vertes", 25), i("Ail", 3, "gousse"), i("Origan", 1, "càc"), i("Romarin", 0.5, "càc"), i("Oignon rouge", 0.5, "pièce"), i("Huile d'olive", 25, "ml"), i("Persil plat", 5)],
  instructions: [
    "Marinade|Mélanger le jus d'un demi-citron, l'huile, l'ail écrasé, l'origan, le romarin, sel et poivre.",
    "Préparer|Préchauffer le four à 200 °C. Couper les pommes de terre en quartiers épais, l'oignon en quartiers, le reste du citron en rondelles. Les mélanger dans le plat avec la moitié de la marinade.",
    "Poulet|Frotter les hauts de cuisse avec le reste de marinade et les poser peau vers le haut sur les légumes, sans les recouvrir : la peau doit être exposée pour croustiller.",
    "Rôtir|45 à 50 minutes. À mi-cuisson, ajouter les olives et retourner les pommes de terre en les arrosant de jus.",
    "Finir|Si la peau n'est pas assez dorée, 3 minutes sous le gril. Parsemer de persil et servir avec le jus du plat."
  ],
  tips: ["Les rondelles de citron rôties deviennent confites : elles se mangent.", "Un plat trop petit fait bouillir les légumes : ils doivent tenir en une couche."]
},
{
  id: "m02", name: "Linguine aux crevettes, ail, citron et persil, chapelure dorée", category: "mediterraneen",
  diet: [T.SP, T.SL], equipments: ["base"], prepTime: 15, cookTime: 15, difficulty: 2,
  costPerPerson: 4.6, calories: 640, protein: 32,
  skills: ["Cuisson minute des crevettes", "Émulsion huile-eau de cuisson", "Finir les pâtes dans la sauce"],
  ingredients: [i("Linguine", 95), i("Crevettes décortiquées", 120), i("Ail", 3, "gousse"), i("Citron", 0.5, "pièce"), i("Piment d'Espelette", 0.25, "càc"), i("Tomates cerises", 80), i("Persil plat", 10), i("Chapelure", 10), i("Huile d'olive", 30, "ml")],
  instructions: [
    "Chapelure|Dorer la chapelure avec 1 cuillère d'huile et le zeste du citron 2 minutes. Réserver.",
    "Pâtes|Cuire les linguine dans une eau bien salée, 2 minutes de moins que le paquet. Garder un grand verre d'eau de cuisson.",
    "Crevettes|Sécher les crevettes, saler. Poêle très chaude, un filet d'huile, 1 minute par face : elles virent au rose et se courbent en C. En O, elles sont trop cuites. Réserver.",
    "Sauce|Baisser le feu, le reste de l'huile, l'ail émincé et le piment 1 minute sans brunir, puis les tomates coupées 2 minutes.",
    "Finir les pâtes|Ajouter les linguine et une demi-louche d'eau de cuisson, remuer vivement 2 minutes : l'eau et l'huile s'émulsionnent en une sauce légère qui enrobe. Remettre les crevettes, jus de citron, persil.",
    "Servir|Parsemer de chapelure dorée au dernier moment."
  ],
  tips: ["Les pâtes finies dans la sauce absorbent son goût : c'est la différence entre pâtes « avec » sauce et vraies pâtes italiennes.", "Les crevettes surgelées se décongèlent 10 minutes sous l'eau froide."]
},
{
  id: "m03", name: "Moussaka à l'agneau, aubergines rôties et béchamel gratinée", category: "mediterraneen",
  diet: [T.SP, T.H], equipments: ["base", "four"], prepTime: 35, cookTime: 70, difficulty: 3,
  costPerPerson: 4.4, calories: 760, protein: 36,
  skills: ["Aubergines rôties au lieu de frites", "Sauce à la viande épicée", "Béchamel liée à l'œuf"],
  ingredients: [i("Aubergine", 250), i("Agneau haché", 120), i("Oignon", 0.5, "pièce"), i("Ail", 1, "gousse"), i("Cannelle", 0.25, "càc"), i("Origan", 0.5, "càc"), i("Concentré de tomate", 1, "càs"), i("Tomates concassées", 120), i("Beurre", 15), i("Farine de blé", 15), i("Lait", 150, "ml"), i("Œuf", 0.5, "pièce"), i("Parmesan", 20), i("Muscade", 0.25, "càc"), i("Huile d'olive", 25, "ml")],
  instructions: [
    "Aubergines|Couper en tranches de 1 cm, les badigeonner d'huile, saler et rôtir 25 minutes à 210 °C en les retournant. Rôties plutôt que frites, elles n'absorbent pas des litres d'huile.",
    "Sauce à l'agneau|Faire dorer l'agneau à feu vif en l'émiettant, ajouter l'oignon haché 5 minutes, puis ail, cannelle, origan et concentré 1 minute, et enfin les tomates. Mijoter 20 minutes jusqu'à ce qu'elle soit épaisse.",
    "Béchamel|Roux beurre-farine 1 minute, lait froid en fouettant, cuire 4 minutes. Hors du feu, ajouter la moitié du parmesan, muscade, puis l'œuf battu : il fait gonfler et dorer la couche du dessus.",
    "Monter|Plat huilé : couche d'aubergines, sauce à la viande, aubergines, sauce, béchamel épaisse, reste de parmesan.",
    "Cuire|40 minutes à 180 °C jusqu'à une croûte dorée.",
    "Reposer|20 minutes avant de couper : chaude, elle s'effondre ; reposée, elle se tient en belles parts."
  ],
  tips: ["La cannelle dans la viande est la signature grecque : discrète, elle ne doit pas se reconnaître.", "Une moussaka est encore meilleure réchauffée le lendemain."]
},
{
  id: "m04", name: "Ratatouille confite aux légumes cuits séparément, polenta crémeuse au parmesan", category: "mediterraneen",
  diet: [T.SP, T.H, T.SG, T.VG], equipments: ["base"], prepTime: 30, cookTime: 50, difficulty: 2,
  costPerPerson: 3.0, calories: 560, protein: 15,
  skills: ["Cuisson séparée des légumes", "Confire à feu doux", "Polenta crémeuse"],
  ingredients: [i("Aubergine", 120), i("Courgette", 120), i("Poivron rouge", 0.5, "pièce"), i("Oignon", 0.5, "pièce"), i("Tomate", 200), i("Ail", 2, "gousse"), i("Thym", 1, "càc"), i("Basilic frais", 5), i("Polenta", 65), i("Parmesan", 20), i("Beurre", 10), i("Huile d'olive", 35, "ml")],
  instructions: [
    "Tailler|Couper aubergine, courgette, poivron et oignon en dés réguliers de 2 cm. Monder les tomates : inciser en croix, plonger 20 secondes dans l'eau bouillante, puis l'eau froide, la peau s'enlève seule. Les concasser.",
    "Cuire séparément|Dans une grande poêle, dorer successivement chaque légume dans un peu d'huile avec du sel : aubergine 8 minutes, courgette 5 minutes, poivron 6 minutes. Chaque légume garde son goût et sa texture au lieu de bouillir ensemble.",
    "Base|Dans une cocotte, faire fondre l'oignon 8 minutes, ajouter ail et thym, puis les tomates, 10 minutes.",
    "Confire|Ajouter tous les légumes, couvrir et laisser confire 20 minutes à feu très doux. Basilic à la fin.",
    "Polenta|Porter 4 fois le volume de polenta d'eau salée à ébullition, verser la polenta en pluie en fouettant, puis cuire à feu doux en remuant selon le paquet. Finir avec parmesan et beurre : elle doit être souple comme une purée.",
    "Servir|Polenta en fond d'assiette, ratatouille dessus, filet d'huile crue."
  ],
  tips: ["La cuisson séparée est le secret des ratatouilles de chef : plus long, mais incomparable.", "La polenta épaissit en refroidissant : ajoutez de l'eau chaude au besoin."]
},
{
  id: "m05", name: "Souvlaki de poulet, tzatziki maison, pita et frites au four à l'origan", category: "mediterraneen",
  diet: [T.SP, T.H], equipments: ["base", "four"], prepTime: 30, cookTime: 35, difficulty: 2,
  costPerPerson: 3.8, calories: 780, protein: 46,
  skills: ["Tzatziki (égoutter le concombre)", "Brochettes grillées", "Frites assaisonnées à la sortie du four"],
  ingredients: [i("Blanc de poulet", 160), i("Citron", 1, "pièce"), i("Origan", 1.5, "càc"), i("Ail", 2, "gousse"), i("Yaourt grec", 80), i("Concombre", 80), i("Aneth", 3), i("Pita", 1, "pièce"), i("Tomate", 80), i("Oignon rouge", 0.25, "pièce"), i("Pomme de terre", 220), i("Feta", 15), i("Huile d'olive", 30, "ml")],
  instructions: [
    "Mariner|Poulet en cubes, avec jus d'un demi-citron, une gousse d'ail, origan, huile et sel. 30 minutes.",
    "Frites|Bâtonnets de pomme de terre rincés et séchés, huile, sel, 35 minutes à 220 °C.",
    "Tzatziki|Râper le concombre, le saler, le presser fortement dans un torchon (sinon le tzatziki devient liquide). Mélanger avec le yaourt, l'autre gousse d'ail râpée, l'aneth, un filet d'huile.",
    "Griller|Enfiler sur des piques et griller dans une poêle-gril très chaude 8 minutes en tournant.",
    "Frites à la grecque|À la sortie du four, les mélanger aussitôt avec feta émiettée, origan et zeste de citron : la chaleur fait fondre légèrement la feta.",
    "Servir|Pita chaude, tzatziki, souvlaki, tomate et oignon rouge, frites à côté."
  ],
  tips: ["Le tzatziki est meilleur après 30 minutes au frais : l'ail infuse.", "Trempez les piques en bois 20 minutes pour qu'elles ne brûlent pas."]
},
{
  id: "m06", name: "Dorade rôtie au fenouil, tomates et olives, sauce vierge", category: "mediterraneen",
  diet: [T.SP, T.H, T.SL, T.SG], equipments: ["four"], prepTime: 20, cookTime: 25, difficulty: 2,
  costPerPerson: 5.4, calories: 520, protein: 36,
  skills: ["Rôtir un poisson sur lit de légumes", "Sauce vierge", "Vérifier la cuisson d'un filet"],
  ingredients: [i("Filet de dorade", 160), i("Fenouil", 150), i("Tomates cerises", 120), i("Olives noires", 20), i("Citron", 0.5, "pièce"), i("Basilic frais", 8), i("Câpres", 1, "càc"), i("Ail", 1, "gousse"), i("Pomme de terre grenaille", 150), i("Huile d'olive", 35, "ml")],
  instructions: [
    "Lit de légumes|Préchauffer le four à 210 °C. Émincer le fenouil, couper les grenailles en rondelles fines. Les mélanger avec la moitié de l'huile et du sel dans un plat et rôtir 15 minutes.",
    "Sauce vierge|Couper une partie des tomates cerises en petits dés, mélanger avec câpres, ail râpé, basilic ciselé, jus de citron, le reste de l'huile et du sel. Laisser infuser à température ambiante.",
    "Poisson|Poser les filets salés sur les légumes, côté peau dessus, ajouter les olives et le reste des tomates entières. Rôtir 8 à 10 minutes.",
    "Vérifier|La chair doit être opaque et se détacher en lamelles à la pointe d'un couteau, la peau légèrement croustillante.",
    "Servir|Napper de sauce vierge tiède, jamais cuite : elle reste fraîche et parfumée."
  ],
  tips: ["La sauce vierge (huile, tomate, herbes, citron) est le classique provençal pour tous les poissons.", "Dorade, bar ou maigre sont interchangeables dans cette recette."]
},
{
  id: "m07", name: "Shakshuka rouge aux poivrons, feta et herbes, pain grillé", category: "mediterraneen",
  diet: [T.SP, T.H, T.VG], equipments: ["base"], prepTime: 15, cookTime: 30, difficulty: 2,
  costPerPerson: 2.4, calories: 520, protein: 24,
  skills: ["Sauce tomate-poivron réduite", "Œufs pochés en sauce", "Épices orientales"],
  ingredients: [i("Œuf", 2, "pièce"), i("Poivron rouge", 1, "pièce"), i("Oignon", 0.5, "pièce"), i("Ail", 2, "gousse"), i("Cumin moulu", 1, "càc"), i("Paprika fumé", 1, "càc"), i("Harissa", 0.5, "càc"), i("Tomates concassées", 200), i("Feta", 30), i("Coriandre fraîche", 5), i("Persil plat", 5), i("Pain de campagne", 1, "tranche"), i("Huile d'olive", 20, "ml")],
  instructions: [
    "Base|Faire fondre oignon et poivron en lanières 10 minutes dans l'huile, jusqu'à ce qu'ils soient très tendres et légèrement colorés.",
    "Épices|Ajouter ail, cumin, paprika et harissa, 1 minute.",
    "Réduire|Ajouter les tomates, saler et laisser réduire 12 minutes : la sauce doit être épaisse pour soutenir les œufs.",
    "Œufs|Creuser deux puits, y casser les œufs, saler le blanc, couvrir et cuire 5 à 7 minutes à feu doux.",
    "Finir|Feta émiettée, herbes ciselées, filet d'huile. Servir dans la poêle avec le pain grillé."
  ],
  tips: ["Cassez chaque œuf dans un ramequin avant de le glisser dans la sauce : moins de risque de crever le jaune.", "La harissa varie beaucoup en force : goûtez avant d'en ajouter plus."]
},
{
  id: "m08", name: "Orzo crémeux façon risotto aux tomates, épinards et feta", category: "mediterraneen",
  diet: [T.SP, T.H, T.VG], equipments: ["base"], prepTime: 10, cookTime: 20, difficulty: 1,
  costPerPerson: 2.5, calories: 620, protein: 21,
  skills: ["Cuisson par absorption", "Lier à l'amidon", "Finition au fromage"],
  ingredients: [i("Orzo", 90), i("Échalote", 1, "pièce"), i("Ail", 1, "gousse"), i("Tomates cerises", 120), i("Concentré de tomate", 1, "càc"), i("Bouillon de légumes (cube)", 0.5, "pièce"), i("Épinards frais", 60), i("Feta", 40), i("Citron", 0.25, "pièce"), i("Basilic frais", 5), i("Huile d'olive", 15, "ml")],
  instructions: [
    "Base|Faire suer l'échalote et l'ail 3 minutes, ajouter les tomates coupées en deux et le concentré, cuire 3 minutes jusqu'à ce qu'elles éclatent.",
    "Nacrer|Ajouter l'orzo, remuer 1 minute pour l'enrober.",
    "Absorption|Verser {250 ml} de bouillon chaud en deux fois et cuire 10 à 12 minutes en remuant souvent, comme un risotto : l'amidon de l'orzo épaissit le bouillon.",
    "Épinards|Ajouter les épinards 1 minute.",
    "Finir|Hors du feu, la moitié de la feta émiettée, zeste et jus de citron : elle fond et rend le tout crémeux. Servir avec le reste de feta et le basilic."
  ],
  tips: ["L'orzo est une pâte en forme de riz : plus rapide qu'un risotto et presque aussi crémeux.", "Gardez un peu de bouillon : l'orzo continue d'absorber hors du feu."]
},
{
  id: "m09", name: "Pasta alla norma : aubergines dorées, sauce tomate et ricotta", category: "mediterraneen",
  diet: [T.SP, T.H, T.VG], equipments: ["base"], prepTime: 15, cookTime: 30, difficulty: 2,
  costPerPerson: 2.6, calories: 690, protein: 22,
  skills: ["Dorer des aubergines sans les noyer d'huile", "Sauce tomate sicilienne", "Mantecare"],
  ingredients: [i("Penne", 95), i("Aubergine", 180), i("Ail", 2, "gousse"), i("Tomates concassées", 180), i("Piment d'Espelette", 0.25, "càc"), i("Basilic frais", 8), i("Ricotta", 50), i("Parmesan", 10), i("Huile d'olive", 30, "ml")],
  instructions: [
    "Aubergine|Couper en dés de 2 cm, saler, laisser 15 minutes dans une passoire puis éponger : elle rend son eau et absorbera moins d'huile.",
    "Dorer|Chauffer l'huile à feu moyen-vif, dorer les dés 8 à 10 minutes sans trop les remuer. Ils doivent être bruns et fondants. Réserver le tiers pour la décoration.",
    "Sauce|Dans la même poêle, ail émincé et piment 1 minute, tomates, sel. Mijoter 12 minutes, ajouter les deux tiers de l'aubergine et la moitié du basilic.",
    "Pâtes|Cuire les penne al dente, les finir 1 minute dans la sauce avec un peu d'eau de cuisson.",
    "Servir|Aubergines réservées, cuillerées de ricotta, parmesan râpé, basilic."
  ],
  tips: ["En Sicile on utilise de la ricotta salata (affinée et râpée) : la ricotta fraîche donne une version plus douce.", "Une aubergine bien dorée a un goût presque fumé : ne la retirez pas trop tôt."]
},
{
  id: "m10", name: "Paella au poulet, crevettes et petits pois, socarrat croustillant", category: "mediterraneen",
  diet: [T.SP, T.SL, T.SG], equipments: ["base"], prepTime: 25, cookTime: 40, difficulty: 3,
  costPerPerson: 4.6, calories: 710, protein: 40,
  skills: ["Sofrito", "Cuisson du riz sans remuer", "Socarrat (croûte au fond)"],
  ingredients: [i("Haut de cuisse de poulet désossé", 110), i("Crevettes décortiquées", 70), i("Riz rond", 80), i("Poivron rouge", 0.5, "pièce"), i("Oignon", 0.5, "pièce"), i("Ail", 2, "gousse"), i("Tomate", 100), i("Paprika fumé", 1, "càc"), i("Curcuma", 0.5, "càc"), i("Petits pois (boîte)", 50), i("Citron", 0.5, "pièce"), i("Persil plat", 5), i("Huile d'olive", 25, "ml")],
  instructions: [
    "Saisir|Dans la poêle la plus large possible, dorer le poulet en morceaux dans l'huile 6 minutes. Saisir les crevettes 1 minute et les réserver à part.",
    "Sofrito|Ajouter oignon et poivron en dés 6 minutes, ail 1 minute, puis la tomate râpée (on garde la peau à la main) : cuire 5 minutes jusqu'à une pâte confite.",
    "Riz|Ajouter paprika, curcuma et riz, remuer 1 minute pour l'enrober. Verser 3 fois le volume du riz en eau bouillante salée et répartir uniformément.",
    "Ne plus toucher|Cuire 10 minutes à feu vif puis 8 minutes à feu moyen sans jamais remuer : le riz espagnol doit rester en grains secs, pas crémeux comme un risotto.",
    "Socarrat|Ajouter crevettes et petits pois sur le dessus, monter le feu 1 à 2 minutes : on entend crépiter et ça sent légèrement le grillé. C'est le socarrat, la croûte caramélisée, la partie la plus convoitée.",
    "Reposer|Couvrir d'un torchon 5 minutes, servir avec citron et persil."
  ],
  tips: ["Une pincée de vrai safran (10 à 15 filaments infusés dans l'eau chaude) remplace avantageusement le curcuma.", "Remuer libère l'amidon et rend le riz collant : en paella, on s'abstient."]
},
{
  id: "m11", name: "Fattouche au poulet grillé au sumac, croûtons de pita et mélasse de grenade", category: "mediterraneen",
  diet: [T.SP, T.H, T.SL], equipments: ["base", "four"], prepTime: 25, cookTime: 15, difficulty: 1,
  costPerPerson: 3.7, calories: 590, protein: 40,
  skills: ["Croûtons de pita au four", "Vinaigrette acidulée", "Épice sumac"],
  ingredients: [i("Blanc de poulet", 140), i("Sumac", 1.5, "càc"), i("Pita", 1, "pièce"), i("Tomate", 100), i("Concombre", 80), i("Radis", 40), i("Salade verte", 50), i("Oignon rouge", 0.25, "pièce"), i("Menthe fraîche", 5), i("Persil plat", 10), i("Citron", 0.5, "pièce"), i("Mélasse de grenade", 1, "càc"), i("Ail", 0.5, "gousse"), i("Huile d'olive", 30, "ml")],
  instructions: [
    "Croûtons|Ouvrir la pita, la couper en morceaux, huile, sel, un peu de sumac, 8 minutes à 200 °C jusqu'à ce qu'ils soient dorés et cassants.",
    "Poulet|Ouvrir le blanc en deux dans l'épaisseur, l'assaisonner de sel, sumac et huile. Poêle chaude, 3 à 4 minutes par face. Repos 3 minutes, trancher.",
    "Vinaigrette|Jus de citron, mélasse de grenade, ail râpé, reste du sumac, sel, huile.",
    "Légumes|Couper grossièrement tomate, concombre, radis, salade, oignon ; effeuiller les herbes en grande quantité.",
    "Assembler au dernier moment|Mélanger légumes, herbes, vinaigrette et croûtons : les croûtons doivent être à moitié croquants, à moitié imbibés. Poulet dessus."
  ],
  tips: ["Le sumac, baie séchée acidulée, est l'épice qui donne au fattouche son goût citronné.", "Sans mélasse de grenade, une cuillère de miel et un trait de vinaigre balsamique dépannent."]
},
{
  id: "m12", name: "Cabillaud à la provençale, écrasé de pommes de terre à l'huile d'olive", category: "mediterraneen",
  diet: [T.SP, T.H, T.SL, T.SG], equipments: ["base"], prepTime: 15, cookTime: 25, difficulty: 2,
  costPerPerson: 4.9, calories: 540, protein: 36,
  skills: ["Écrasé de pommes de terre", "Poêler un poisson blanc", "Sauce provençale minute"],
  ingredients: [i("Dos de cabillaud", 150), i("Pomme de terre", 220), i("Tomates cerises", 100), i("Olives noires", 20), i("Câpres", 1, "càc"), i("Ail", 1, "gousse"), i("Thym", 0.5, "càc"), i("Basilic frais", 5), i("Citron", 0.25, "pièce"), i("Huile d'olive", 40, "ml")],
  instructions: [
    "Écrasé|Cuire les pommes de terre épluchées 20 minutes dans l'eau salée. Égoutter, écraser grossièrement à la fourchette avec 2 cuillères d'huile, du sel et le basilic ciselé : pas une purée lisse, des morceaux.",
    "Sauce|Faire revenir l'ail 30 secondes dans un filet d'huile, ajouter tomates coupées en deux, olives, câpres et thym, 4 minutes.",
    "Poisson|Saler le cabillaud, poêle chaude avec un filet d'huile. Cuire côté le plus beau 4 minutes sans toucher jusqu'à une croûte dorée, retourner 2 à 3 minutes.",
    "Servir|Écrasé, poisson, sauce provençale par-dessus, trait de citron."
  ],
  tips: ["Un poisson qui attache n'est pas prêt à être retourné : attendez qu'il se décolle tout seul.", "Séchez soigneusement le cabillaud, très riche en eau, sinon il ne dore pas."]
},
{
  id: "m13", name: "Pasta e ceci romaine : pâtes et pois chiches au romarin, huile pimentée", category: "mediterraneen",
  diet: [T.SP, T.H, T.VG], equipments: ["base"], prepTime: 10, cookTime: 30, difficulty: 1,
  costPerPerson: 2.0, calories: 640, protein: 22,
  skills: ["Soupe-repas italienne", "Lier avec des légumineuses écrasées", "Huile infusée"],
  ingredients: [i("Pois chiches (boîte)", 130), i("Ditalini", 70), i("Oignon", 0.25, "pièce"), i("Ail", 2, "gousse"), i("Romarin", 0.5, "càc"), i("Concentré de tomate", 1, "càc"), i("Bouillon de légumes (cube)", 0.5, "pièce"), i("Parmesan", 15), i("Piment d'Espelette", 0.25, "càc"), i("Huile d'olive", 30, "ml")],
  instructions: [
    "Base|Faire suer oignon et ail hachés dans la moitié de l'huile avec le romarin 5 minutes, ajouter le concentré 1 minute.",
    "Pois chiches|Ajouter les pois chiches rincés et {350 ml} de bouillon, frémir 10 minutes. Mixer ou écraser un tiers des pois chiches : la soupe devient veloutée.",
    "Pâtes|Cuire les ditalini directement dans la soupe 10 minutes en remuant souvent : leur amidon épaissit encore. Ajouter de l'eau si besoin, la texture doit être entre soupe et risotto.",
    "Huile pimentée|Chauffer doucement le reste d'huile avec le piment 1 minute.",
    "Servir|Parmesan, huile pimentée en filet, poivre."
  ],
  tips: ["Plat de la cucina povera romaine : peu d'ingrédients, beaucoup de technique.", "Il épaissit en refroidissant : rallongez d'eau chaude en réchauffant."]
},
{
  id: "m14", name: "Tajine de kefta aux tomates et œufs, semoule", category: "mediterraneen",
  diet: [T.SP, T.H, T.SL], equipments: ["base"], prepTime: 25, cookTime: 30, difficulty: 2,
  costPerPerson: 3.4, calories: 700, protein: 42,
  skills: ["Boulettes épicées", "Sauce tomate marocaine", "Œufs cuits dans la sauce"],
  ingredients: [i("Bœuf haché 15 % MG", 120), i("Oignon", 0.75, "pièce"), i("Persil plat", 10), i("Coriandre fraîche", 10), i("Cumin moulu", 1.5, "càc"), i("Paprika doux", 1, "càc"), i("Cannelle", 0.25, "càc"), i("Ail", 2, "gousse"), i("Tomates concassées", 200), i("Œuf", 1, "pièce"), i("Semoule", 60), i("Huile d'olive", 20, "ml")],
  instructions: [
    "Keftas|Mélanger le bœuf avec un quart d'oignon râpé et pressé, la moitié des herbes, la moitié du cumin et du paprika, la cannelle, sel et poivre. Former de petites boulettes de 2,5 cm.",
    "Sauce|Faire fondre le reste de l'oignon haché dans l'huile 6 minutes, ajouter l'ail, le reste des épices, puis les tomates et un demi-verre d'eau. Mijoter 10 minutes.",
    "Pocher les keftas|Déposer les boulettes crues dans la sauce, couvrir et cuire 12 minutes : elles restent moelleuses et parfument la sauce.",
    "Œufs|Casser les œufs entre les boulettes, couvrir 5 à 6 minutes.",
    "Semoule|Semoule, sel, filet d'huile, même volume d'eau bouillante, 5 minutes couvert, égrainer.",
    "Servir|Parsemer du reste des herbes, servir dans la poêle avec la semoule (ou du pain pour saucer)."
  ],
  tips: ["Les boulettes cuites directement dans la sauce, sans saisie préalable, sont la méthode marocaine : plus tendres.", "Râper l'oignon et presser son jus évite des boulettes qui se délitent."]
},
{
  id: "m15", name: "Aubergines farcies à l'agneau, pignons et menthe, sauce yaourt", category: "mediterraneen",
  diet: [T.SP, T.H, T.SG], equipments: ["base", "four"], prepTime: 25, cookTime: 45, difficulty: 2,
  costPerPerson: 4.6, calories: 620, protein: 32,
  skills: ["Évider une aubergine rôtie", "Farce épicée aux pignons", "Sauce yaourt"],
  ingredients: [i("Aubergine", 300), i("Agneau haché", 110), i("Oignon", 0.5, "pièce"), i("Ail", 1, "gousse"), i("Cumin moulu", 1, "càc"), i("Cannelle", 0.25, "càc"), i("Pignons de pin", 10), i("Tomates concassées", 80), i("Menthe fraîche", 5), i("Persil plat", 5), i("Yaourt grec", 60), i("Citron", 0.25, "pièce"), i("Huile d'olive", 20, "ml")],
  instructions: [
    "Rôtir|Couper l'aubergine en deux, quadriller la chair, huiler, saler et rôtir 25 minutes à 200 °C face coupée vers le haut.",
    "Évider|Récupérer la chair à la cuillère en laissant 5 mm contre la peau. Hacher la chair.",
    "Farce|Dorer l'agneau à feu vif, ajouter oignon, ail, cumin, cannelle 5 minutes, puis la chair d'aubergine et les tomates, 5 minutes. Hors du feu : pignons dorés à sec, la moitié des herbes.",
    "Garnir et cuire|Remplir les demi-aubergines, 15 minutes au four.",
    "Sauce|Yaourt, citron, sel, menthe ciselée.",
    "Servir|Sauce yaourt froide sur les aubergines chaudes, reste des herbes."
  ],
  tips: ["Les pignons brûlent en quelques secondes : surveillez-les sans quitter la poêle.", "C'est la famille du karnıyarık turc, l'aubergine farcie à la viande. Sa cousine sans viande, l'imam bayildi, farcit l'aubergine d'oignons et de tomates confits."]
},
{
  id: "m16", name: "Saumon à la grecque en plaque : orzo, tomates, olives, feta et citron", category: "mediterraneen",
  diet: [T.SP, T.H], equipments: ["four"], prepTime: 15, cookTime: 30, difficulty: 1,
  costPerPerson: 5.3, calories: 720, protein: 40,
  skills: ["Plat unique en plaque", "Cuire des pâtes au four", "Synchroniser les cuissons"],
  ingredients: [i("Pavé de saumon", 130), i("Orzo", 70), i("Tomates cerises", 120), i("Olives noires", 20), i("Oignon rouge", 0.25, "pièce"), i("Feta", 35), i("Citron", 0.5, "pièce"), i("Origan", 1, "càc"), i("Bouillon de légumes (cube)", 0.5, "pièce"), i("Épinards frais", 50), i("Huile d'olive", 20, "ml"), i("Aneth", 3)],
  instructions: [
    "Base|Préchauffer le four à 200 °C. Dans un plat, mélanger orzo cru, tomates, olives, oignon émincé, origan, huile et {200 ml} de bouillon chaud.",
    "Première cuisson|Enfourner 12 minutes : l'orzo commence à absorber le bouillon.",
    "Poisson|Remuer, ajouter les épinards, poser le saumon salé et des rondelles de citron, émietter la feta autour. Poursuivre 12 à 14 minutes.",
    "Vérifier|L'orzo doit être tendre et le liquide absorbé, le saumon nacré au centre. Ajouter une goutte d'eau chaude si l'orzo est sec.",
    "Servir|Aneth, jus de citron, filet d'huile."
  ],
  tips: ["Le bouillon doit être chaud au départ, sinon l'orzo cuit mal.", "Une seule plaque, zéro casserole : idéal en semaine."]
}
);

/* ---------- EXPRESS (20 MIN MAXIMUM, MAIS SOIGNÉ) ---------- */
RECIPES.push(
{
  id: "x01", name: "Œufs brouillés crémeux à la française, avocat et pain de campagne grillé", category: "express",
  diet: [T.SP, T.H, T.VG], equipments: ["base"], prepTime: 5, cookTime: 8, difficulty: 2,
  costPerPerson: 2.6, calories: 560, protein: 24,
  skills: ["Brouillés à feu doux", "Arrêter une cuisson à temps"],
  ingredients: [i("Œuf", 3, "pièce"), i("Beurre", 10), i("Crème fraîche épaisse", 15), i("Ciboulette", 5), i("Avocat", 0.5, "pièce"), i("Citron", 0.25, "pièce"), i("Pain de campagne", 2, "tranche"), i("Piment d'Espelette", 0.25, "càc")],
  instructions: [
    "Préparer|Battre les œufs avec une pincée de sel. Écraser l'avocat avec citron et sel. Mettre le pain à griller.",
    "Feu doux|Faire fondre le beurre à feu doux dans une petite casserole, verser les œufs et remuer sans arrêt avec une spatule en raclant le fond. Rien ne se passe pendant 2 minutes : c'est normal.",
    "Petits grains|Des grains très fins et crémeux se forment. Si ça prend trop vite, retirer la casserole du feu quelques secondes et continuer à remuer.",
    "Stopper|Quand les œufs sont encore légèrement coulants, couper le feu et ajouter la crème froide : elle stoppe la cuisson et rend l'ensemble soyeux.",
    "Servir|Pain grillé, avocat, œufs, ciboulette ciselée et piment."
  ],
  tips: ["Des brouillés en gros morceaux secs, c'est un feu trop fort. La patience est le seul ingrédient secret.", "Salez au début : le sel détend les protéines et donne des œufs plus tendres."]
},
{
  id: "x02", name: "Cacio e pepe : spaghetti, pecorino et poivre noir torréfié", category: "express",
  diet: [T.SP, T.H, T.VG], equipments: ["base"], prepTime: 3, cookTime: 12, difficulty: 3,
  costPerPerson: 2.2, calories: 640, protein: 24,
  skills: ["Émulsion fromage-amidon", "Torréfier le poivre", "Peu d'eau, beaucoup d'amidon"],
  ingredients: [i("Spaghetti", 100), i("Pecorino", 40), i("Poivre noir", 1, "càc")],
  instructions: [
    "Peu d'eau|Cuire les spaghetti dans peu d'eau (environ 1 litre pour 2 personnes), peu salée : l'eau devient très chargée en amidon, c'est elle qui fera la sauce.",
    "Poivre|Concasser grossièrement le poivre et le torréfier 1 minute à sec dans une grande poêle jusqu'à ce qu'il embaume.",
    "Pâte de fromage|Râper le pecorino très finement dans un bol, ajouter 2 cuillères d'eau de cuisson tiède (pas bouillante) et mélanger en pâte lisse.",
    "Assembler|Ajouter une louche d'eau de cuisson au poivre, puis les spaghetti égouttés 1 minute avant la fin, cuire 1 minute en remuant. Couper le feu, attendre 30 secondes.",
    "Émulsionner|Ajouter la pâte de pecorino et remuer vivement en ajoutant de l'eau de cuisson par petites touches : la sauce devient crémeuse et nappe. Servir immédiatement."
  ],
  tips: ["Si le fromage forme des filaments, c'était trop chaud : la poêle doit être hors du feu.", "Trois ingrédients, une technique : c'est le meilleur exercice pour comprendre les émulsions."]
},
{
  id: "x03", name: "Crevettes sautées ail-citron-persil et semoule aux herbes", category: "express",
  diet: [T.SP, T.SL], equipments: ["base"], prepTime: 8, cookTime: 10, difficulty: 1,
  costPerPerson: 4.3, calories: 520, protein: 32,
  skills: ["Saisir des crevettes", "Semoule minute", "Déglacer au citron"],
  ingredients: [i("Crevettes décortiquées", 130), i("Ail", 2, "gousse"), i("Citron", 0.5, "pièce"), i("Persil plat", 10), i("Piment d'Espelette", 0.25, "càc"), i("Semoule", 65), i("Menthe fraîche", 3), i("Tomates cerises", 80), i("Huile d'olive", 25, "ml")],
  instructions: [
    "Semoule|Semoule, sel, 1 cuillère d'huile, même volume d'eau bouillante, couvrir 5 minutes.",
    "Sécher|Éponger les crevettes, saler.",
    "Saisir|Poêle très chaude, huile, crevettes en une couche 1 minute sans toucher, retourner 1 minute.",
    "Ail et citron|Baisser le feu, ail émincé, piment et tomates coupées 1 minute, puis jus de citron : il décolle les sucs. Persil.",
    "Servir|Égrainer la semoule avec la menthe et le zeste, crevettes et jus par-dessus."
  ],
  tips: ["Une crevette trop cuite devient caoutchouteuse en 30 secondes : elle se cuit en moins de 3 minutes.", "L'ail s'ajoute après les crevettes, sinon il brûle à la température de saisie."]
},
{
  id: "x04", name: "Saumon poêlé peau croustillante, lentilles tièdes et sauce yaourt-aneth", category: "express",
  diet: [T.SP, T.H, T.SG], equipments: ["base"], prepTime: 8, cookTime: 10, difficulty: 2,
  costPerPerson: 5.0, calories: 600, protein: 42,
  skills: ["Peau de poisson croustillante", "Salade de légumineuses minute"],
  ingredients: [i("Pavé de saumon", 130), i("Lentilles cuites (boîte)", 130), i("Échalote", 0.5, "pièce"), i("Moutarde", 1, "càc"), i("Vinaigre de cidre", 1, "càc"), i("Yaourt grec", 50), i("Aneth", 5), i("Citron", 0.25, "pièce"), i("Roquette", 30), i("Huile d'olive", 20, "ml")],
  instructions: [
    "Lentilles|Rincer les lentilles, les chauffer 3 minutes à la poêle avec l'échalote ciselée, assaisonner de moutarde, vinaigre, huile et sel.",
    "Sécher la peau|Éponger la peau du saumon et la gratter avec le dos d'un couteau pour retirer l'humidité. Saler la peau.",
    "Cuire côté peau|Poêle chaude, filet d'huile, saumon côté peau, appuyer 15 secondes avec une spatule. Cuire 5 à 6 minutes sans toucher : la chair change de couleur de bas en haut.",
    "Finir|Retourner 30 secondes à 1 minute : le centre doit rester rosé.",
    "Sauce|Yaourt, aneth, citron, sel. Servir lentilles, roquette, saumon peau dessus, sauce."
  ],
  tips: ["On voit la cuisson monter sur le flanc du pavé : retournez quand il reste un tiers translucide.", "Peau toujours vers le haut à l'assiette, sinon elle ramollit."]
},
{
  id: "x05", name: "Nouilles sautées au poulet, chou et carotte, sauce soja-miel", category: "express",
  diet: [T.SP, T.H, T.SL], equipments: ["base"], prepTime: 8, cookTime: 10, difficulty: 1,
  costPerPerson: 3.0, calories: 640, protein: 36,
  skills: ["Sauter à feu vif", "Sauce de nouilles express"],
  ingredients: [i("Nouilles chinoises", 85), i("Blanc de poulet", 110), i("Chou blanc", 80), i("Carotte", 50), i("Oignon vert", 1, "pièce"), i("Ail", 1, "gousse"), i("Gingembre frais", 5), i("Sauce soja", 20, "ml"), i("Miel", 1, "càc"), i("Vinaigre de riz", 1, "càc"), i("Huile neutre", 15, "ml"), i("Graines de sésame", 5)],
  instructions: [
    "Nouilles|Les cuire selon le paquet (3 à 4 minutes), égoutter, rincer à l'eau froide, huiler légèrement.",
    "Sauce|Sauce soja, miel, vinaigre de riz, 2 cuillères d'eau.",
    "Poulet|Lanières fines, wok fumant, 3 minutes. Réserver.",
    "Légumes|Chou émincé et carotte en julienne 2 minutes, ail et gingembre 30 secondes.",
    "Sauter|Nouilles, poulet, sauce, 2 minutes en soulevant. Oignon vert et sésame."
  ],
  tips: ["Rincer les nouilles à l'eau froide stoppe la cuisson et retire l'amidon qui les collerait.", "Tout est prêt avant d'allumer le feu : c'est la seule règle du sauté."]
},
{
  id: "x06", name: "Gnocchis poêlés dorés, petits pois, citron et parmesan", category: "express",
  diet: [T.SP, T.H, T.VG], equipments: ["base"], prepTime: 5, cookTime: 12, difficulty: 1,
  costPerPerson: 2.6, calories: 620, protein: 20,
  skills: ["Poêler des gnocchis crus", "Sauce beurre-citron"],
  ingredients: [i("Gnocchis", 220), i("Petits pois (boîte)", 80), i("Beurre", 15), i("Citron", 0.5, "pièce"), i("Parmesan", 20), i("Menthe fraîche", 3), i("Ail", 1, "gousse"), i("Huile d'olive", 10, "ml")],
  instructions: [
    "Dorer|Sans les précuire, poser les gnocchis dans une poêle chaude huilée en une couche, 4 minutes sans toucher, puis sauter 3 minutes : croustillants dehors, fondants dedans.",
    "Petits pois|Ajouter les petits pois égouttés et l'ail râpé, 2 minutes.",
    "Sauce|Couper le feu, ajouter le beurre, le zeste et le jus du citron, 2 cuillères d'eau : remuer jusqu'à ce que ça devienne une sauce brillante.",
    "Servir|Parmesan râpé, menthe ciselée, poivre."
  ],
  tips: ["Les gnocchis du commerce poêlés crus sont bien meilleurs que bouillis.", "Plus la couche est unique, plus ils croustillent."]
},
{
  id: "x07", name: "Tartines de sardines grillées, tomate, oignon rouge et citron", category: "express",
  diet: [T.SP, T.H, T.SL], equipments: ["base"], prepTime: 8, cookTime: 5, difficulty: 1,
  costPerPerson: 2.4, calories: 520, protein: 28,
  skills: ["Ail frotté sur pain grillé", "Salsa minute"],
  ingredients: [i("Sardines (boîte)", 100), i("Pain de campagne", 2, "tranche"), i("Ail", 0.5, "gousse"), i("Tomate", 120), i("Oignon rouge", 0.25, "pièce"), i("Câpres", 1, "càc"), i("Citron", 0.5, "pièce"), i("Persil plat", 5), i("Roquette", 30), i("Huile d'olive", 15, "ml")],
  instructions: [
    "Pain|Griller le pain, le frotter aussitôt avec la gousse d'ail coupée : la croûte râpe l'ail comme une râpe.",
    "Salsa|Tomate en petits dés, oignon finement ciselé, câpres, persil, citron, huile, sel.",
    "Sardines|Les poser 1 minute dans une poêle chaude sans gras pour les colorer légèrement.",
    "Monter|Roquette, sardines, salsa, zeste de citron."
  ],
  tips: ["Les sardines en conserve se bonifient avec le temps : un millésime de plusieurs années est une vraie spécialité.", "Riche en oméga-3 et en protéines, pour moins de 3 €."]
},
{
  id: "x08", name: "Riz cantonais au micro-ondes, œuf brouillé, jambon de dinde et petits pois", category: "express",
  diet: [T.SP, T.H, T.SL], equipments: ["micro-ondes"], prepTime: 6, cookTime: 14, difficulty: 1,
  costPerPerson: 2.2, calories: 560, protein: 26,
  skills: ["Riz au micro-ondes", "Œuf brouillé au micro-ondes"],
  ingredients: [i("Riz basmati", 70), i("Œuf", 1, "pièce"), i("Jambon de dinde", 2, "tranche"), i("Petits pois (boîte)", 60), i("Oignon vert", 1, "pièce"), i("Sauce soja", 15, "ml"), i("Huile de sésame", 5, "ml")],
  instructions: [
    "Riz|Riz rincé, 2 fois son volume d'eau, sel, dans un grand bol couvert sans serrer. 10 minutes à 800 W, puis repos 2 minutes. Étaler pour le sécher.",
    "Œuf|Battre l'œuf avec une pincée de sel dans un bol, 40 secondes, remuer, 20 secondes : brouillé ferme. L'émietter.",
    "Assembler|Mélanger riz, œuf, jambon en dés, petits pois, sauce soja et huile de sésame. 1 minute 30 à 800 W.",
    "Servir|Oignon vert ciselé."
  ],
  tips: ["Avec un reste de riz de la veille, il ne reste que 5 minutes de préparation, et le résultat est meilleur.", "L'huile de sésame se met à la fin : chauffée longtemps, elle perd son parfum."]
},
{
  id: "x09", name: "Wrap thon-avocat-maïs, chou croquant et sauce yaourt au citron vert", category: "express",
  diet: [T.SP, T.H], equipments: [], prepTime: 12, cookTime: 0, difficulty: 1,
  costPerPerson: 2.8, calories: 560, protein: 32,
  skills: ["Rouler un wrap serré", "Sauce yaourt relevée"],
  ingredients: [i("Tortilla de blé", 1, "pièce"), i("Thon au naturel (boîte)", 80), i("Avocat", 0.5, "pièce"), i("Maïs (boîte)", 40), i("Chou rouge", 30), i("Yaourt grec", 40), i("Citron vert", 0.5, "pièce"), i("Coriandre fraîche", 5), i("Piment d'Espelette", 0.25, "càc")],
  instructions: [
    "Sauce|Yaourt, zeste et jus de citron vert, piment, sel.",
    "Garniture|Mélanger thon émietté, maïs égoutté et la moitié de la sauce.",
    "Monter|Étaler le reste de sauce sur la tortilla, avocat en lamelles, chou émincé, thon, coriandre, en gardant 3 cm de marge.",
    "Rouler|Replier les côtés, puis rouler en serrant à chaque tour avec les pouces. Couper en biais."
  ],
  tips: ["Une tortilla réchauffée 10 secondes à la poêle se roule sans craquer.", "Emballé dans du papier aluminium, le wrap se transporte sans se défaire."]
},
{
  id: "x10", name: "Spaghetti citron-ricotta, épinards et pistaches", category: "express",
  diet: [T.SP, T.H, T.VG], equipments: ["base"], prepTime: 5, cookTime: 12, difficulty: 1,
  costPerPerson: 2.6, calories: 660, protein: 24,
  skills: ["Sauce crue liée à l'eau de cuisson", "Faire tomber les épinards dans l'eau des pâtes"],
  ingredients: [i("Spaghetti", 95), i("Ricotta", 60), i("Citron", 0.5, "pièce"), i("Épinards frais", 80), i("Parmesan", 15), i("Pistaches", 10), i("Huile d'olive", 10, "ml")],
  instructions: [
    "Sauce crue|Dans un saladier : ricotta, zeste et jus du citron, parmesan, huile, sel et beaucoup de poivre.",
    "Pâtes|Cuire les spaghetti, ajouter les épinards dans l'eau les 30 dernières secondes. Garder une louche d'eau.",
    "Lier|Délayer la ricotta avec 3 cuillères d'eau de cuisson, ajouter pâtes et épinards égouttés, mélanger : une sauce soyeuse sans cuisson.",
    "Servir|Pistaches concassées pour le croquant."
  ],
  tips: ["Le zeste porte le parfum du citron, le jus son acidité : utilisez les deux.", "Pistaches, noisettes ou amandes : un croquant change tout dans un plat crémeux."]
},
{
  id: "x11", name: "Bœuf haché sauté façon bulgogi, riz et concombre au vinaigre", category: "express",
  diet: [T.SP, T.H, T.SL, T.SG], equipments: ["base"], prepTime: 6, cookTime: 14, difficulty: 1,
  costPerPerson: 3.5, calories: 680, protein: 36,
  skills: ["Caraméliser une viande hachée", "Marinade coréenne"],
  ingredients: [i("Bœuf haché 15 % MG", 130), i("Tamari (sauce soja sans gluten)", 20, "ml"), i("Sucre", 1.5, "càc"), i("Ail", 2, "gousse"), i("Gingembre frais", 5), i("Huile de sésame", 5, "ml"), i("Riz jasmin", 70), i("Concombre", 80), i("Vinaigre de riz", 1, "càs"), i("Oignon vert", 1, "pièce"), i("Graines de sésame", 5)],
  instructions: [
    "Riz|Lancer le riz rincé avec 1,3 fois son volume d'eau, couvert, 12 minutes.",
    "Concombre|Fines rondelles, vinaigre de riz, sel.",
    "Sauce|Tamari, sucre, ail et gingembre râpés.",
    "Caraméliser|Poêle très chaude, bœuf étalé 3 minutes sans toucher, émietter, verser la sauce et cuire jusqu'à ce qu'elle soit absorbée et que la viande soit brillante et légèrement collante. Huile de sésame.",
    "Servir|Riz, bœuf, concombre, oignon vert et sésame."
  ],
  tips: ["Le sucre caramélise avec la viande : c'est le goût grillé-sucré du bulgogi.", "Un œuf au plat par-dessus et c'est un vrai bibimbap express."]
},
{
  id: "x12", name: "Émincé de poulet moutarde-estragon et tagliatelles", category: "express",
  diet: [T.SP, T.H], equipments: ["base"], prepTime: 5, cookTime: 15, difficulty: 1,
  costPerPerson: 3.4, calories: 690, protein: 44,
  skills: ["Sauce à la crème réduite", "Cuisson d'émincé"],
  ingredients: [i("Blanc de poulet", 140), i("Tagliatelles", 80), i("Échalote", 0.5, "pièce"), i("Moutarde à l'ancienne", 2, "càc"), i("Crème liquide 30 %", 50, "ml"), i("Estragon", 3), i("Citron", 0.25, "pièce"), i("Huile d'olive", 10, "ml")],
  instructions: [
    "Pâtes|Cuire les tagliatelles dans une eau bien salée.",
    "Poulet|Émincer finement, saler, saisir à feu vif 4 minutes en une couche. Réserver.",
    "Sauce|Faire suer l'échalote 1 minute, déglacer avec 3 cuillères d'eau, ajouter crème et moutarde, réduire 2 minutes jusqu'à ce qu'elle nappe.",
    "Assembler|Remettre le poulet, l'estragon ciselé et un trait de citron, puis les pâtes avec un peu d'eau de cuisson."
  ],
  tips: ["L'estragon et la moutarde sont un duo classique de la cuisine française. Le persil le remplace si besoin.", "La moutarde à l'ancienne ajoutée tard garde ses grains entiers et son piquant."]
},
{
  id: "x13", name: "Tacos de crevettes au paprika, slaw au citron vert et sauce crémeuse", category: "express",
  diet: [T.SP], equipments: ["base"], prepTime: 10, cookTime: 6, difficulty: 1,
  costPerPerson: 4.2, calories: 560, protein: 30,
  skills: ["Slaw minute", "Saisie rapide"],
  ingredients: [i("Crevettes décortiquées", 120), i("Paprika fumé", 1, "càc"), i("Cumin moulu", 0.5, "càc"), i("Tortilla de blé", 3, "pièce"), i("Chou rouge", 60), i("Citron vert", 1, "pièce"), i("Coriandre fraîche", 5), i("Yaourt grec", 30), i("Mayonnaise", 10), i("Avocat", 0.5, "pièce"), i("Huile d'olive", 10, "ml")],
  instructions: [
    "Slaw|Chou émincé finement, jus d'un demi-citron vert, sel, coriandre.",
    "Sauce|Yaourt, mayonnaise, zeste de citron vert, une pincée de paprika.",
    "Crevettes|Les enrober de paprika, cumin, sel et huile, saisir 1 minute par face dans une poêle très chaude.",
    "Tortillas|Chauffer à sec 20 secondes par face.",
    "Garnir|Sauce, slaw, avocat, crevettes, quartier de citron vert."
  ],
  tips: ["Le chou rouge reste croquant même assaisonné : on peut faire le slaw à l'avance.", "Des épices sèches brûlent vite à feu vif : la saisie est courte, c'est parfait."]
},
{
  id: "x14", name: "Patate douce au micro-ondes farcie aux haricots noirs, feta et sauce citron vert", category: "express",
  diet: [T.SP, T.H, T.SG, T.VG], equipments: ["micro-ondes"], prepTime: 6, cookTime: 12, difficulty: 1,
  costPerPerson: 2.5, calories: 560, protein: 20,
  skills: ["Cuire une patate douce au micro-ondes", "Garniture contrastée"],
  ingredients: [i("Patate douce", 280), i("Haricots noirs (boîte)", 90), i("Maïs (boîte)", 30), i("Paprika fumé", 0.5, "càc"), i("Cumin moulu", 0.5, "càc"), i("Feta", 30), i("Yaourt grec", 40), i("Citron vert", 0.5, "pièce"), i("Oignon rouge", 0.25, "pièce"), i("Coriandre fraîche", 5)],
  instructions: [
    "Cuire|Piquer la patate douce, l'envelopper dans du papier absorbant humide (il crée de la vapeur et empêche la peau de durcir) et cuire 8 à 10 minutes à 800 W en la retournant. Elle doit céder sous la pression.",
    "Garniture|Haricots et maïs rincés, paprika, cumin, sel, 1 minute 30 au micro-ondes.",
    "Sauce|Yaourt, citron vert, sel.",
    "Garnir|Fendre la patate douce, écraser légèrement la chair à la fourchette, ajouter haricots, feta émiettée, oignon rouge ciselé, sauce et coriandre."
  ],
  tips: ["Le papier absorbant humide est le geste qui évite une peau sèche et racornie.", "L'oignon rouge cru apporte le piquant et le croquant qui manquent à la patate douce."]
},
{
  id: "x15", name: "Pois chiches poêlés aux épinards, ail et cumin, œuf mollet", category: "express",
  diet: [T.SP, T.H, T.SL, T.SG, T.VG], equipments: ["base"], prepTime: 5, cookTime: 12, difficulty: 1,
  costPerPerson: 2.0, calories: 470, protein: 24,
  skills: ["Pois chiches croustillants à la poêle", "Œuf mollet minuté"],
  ingredients: [i("Pois chiches (boîte)", 130), i("Épinards frais", 120), i("Ail", 2, "gousse"), i("Cumin moulu", 1, "càc"), i("Paprika fumé", 0.5, "càc"), i("Œuf", 1, "pièce"), i("Citron", 0.25, "pièce"), i("Huile d'olive", 20, "ml")],
  instructions: [
    "Œuf|Plonger l'œuf dans l'eau bouillante 6 minutes 30, puis eau glacée.",
    "Pois chiches|Bien sécher, poêle chaude huilée, 7 minutes en secouant de temps en temps jusqu'à ce qu'ils éclatent et dorent. Ajouter cumin, paprika et sel en fin de cuisson.",
    "Épinards|Ajouter l'ail émincé 30 secondes, puis les épinards par poignées jusqu'à ce qu'ils tombent. Citron.",
    "Servir|Œuf écalé coupé en deux sur le dessus, jaune coulant comme sauce."
  ],
  tips: ["Le jaune coulant sert de sauce : pas besoin d'en ajouter.", "Les épices se mettent en fin de cuisson des pois chiches pour ne pas brûler."]
},
{
  id: "x16", name: "Tofu sauté minute, nouilles de riz et sauce cacahuète-citron vert", category: "express",
  diet: [T.SP, T.H, T.SL, T.SG, T.VG, T.VN], equipments: ["base"], prepTime: 8, cookTime: 10, difficulty: 1,
  costPerPerson: 2.6, calories: 640, protein: 26,
  skills: ["Dorer du tofu rapidement", "Sauce cacahuète sans cuisson"],
  ingredients: [i("Tofu ferme", 120), i("Nouilles de riz", 70), i("Beurre de cacahuète", 25), i("Tamari (sauce soja sans gluten)", 15, "ml"), i("Citron vert", 0.5, "pièce"), i("Sirop d'érable", 1, "càc"), i("Carotte", 50), i("Concombre", 50), i("Coriandre fraîche", 5), i("Huile neutre", 15, "ml")],
  instructions: [
    "Nouilles|Tremper dans l'eau très chaude 6 à 8 minutes, rincer.",
    "Tofu|Éponger fortement, cubes, poêle chaude huilée 6 minutes jusqu'à ce que toutes les faces soient dorées, tamari en fin de cuisson.",
    "Sauce|Beurre de cacahuète, jus de citron vert, sirop d'érable, un trait de tamari et 3 cuillères d'eau chaude, fouetter.",
    "Assembler|Nouilles mélangées à la sauce, tofu, carotte et concombre en julienne, coriandre."
  ],
  tips: ["L'eau chaude détend le beurre de cacahuète en sauce lisse en quelques secondes.", "Le tofu ne dore que s'il ne bouge pas : laissez-le tranquille 2 minutes par face."]
}
);

/* ---------- ÉCONOMIQUE / ÉTUDIANT (moins de 2,80 € par personne) ---------- */
RECIPES.push(
{
  id: "e01", name: "Riz frit à l'œuf comme au restaurant, petits pois et oignons verts", category: "economique",
  diet: [T.SP, T.H, T.SL, T.VG], equipments: ["base"], prepTime: 10, cookTime: 25, difficulty: 2,
  costPerPerson: 1.4, calories: 560, protein: 19,
  skills: ["Riz sec pour sauter", "Œuf brouillé dans le wok", "Wok hei (goût de feu)"],
  ingredients: [i("Riz jasmin", 80), i("Œuf", 2, "pièce"), i("Petits pois (boîte)", 60), i("Carotte", 40), i("Oignon vert", 2, "pièce"), i("Ail", 1, "gousse"), i("Sauce soja", 15, "ml"), i("Huile de sésame", 3, "ml"), i("Huile neutre", 20, "ml")],
  instructions: [
    "Riz sec|Cuire le riz (1,2 fois son volume d'eau, 12 minutes), l'étaler sur une plaque et le laisser refroidir au moins 15 minutes, idéalement une nuit au frais. Un riz chaud et humide devient collant et pâteux au wok.",
    "Préparer|Carotte en petits dés, oignons verts émincés (blanc et vert séparés), ail haché, œufs battus salés.",
    "Œuf|Wok fumant, la moitié de l'huile, verser les œufs, remuer 30 secondes : brouillés mous. Réserver.",
    "Sauter|Reste d'huile, blanc d'oignon, ail et carotte 1 minute, puis le riz : l'écraser contre la paroi et le laisser griller 30 secondes avant de remuer, plusieurs fois. Les grains doivent danser et légèrement crépiter.",
    "Assembler|Petits pois, sauce soja versée le long de la paroi chaude (elle caramélise au contact), œufs, vert d'oignon, huile de sésame."
  ],
  tips: ["Le riz de la veille est la règle d'or du riz frit : chaque restaurant asiatique l'utilise.", "Votre poêle n'est pas assez chaude si le riz ne fait aucun bruit."]
},
{
  id: "e02", name: "Soupe à l'oignon gratinée, oignons caramélisés longuement", category: "economique",
  diet: [T.SP, T.H, T.VG], equipments: ["base", "four"], prepTime: 15, cookTime: 60, difficulty: 2,
  costPerPerson: 2.0, calories: 520, protein: 20,
  skills: ["Caramélisation lente", "Déglacer plusieurs fois", "Gratiner"],
  ingredients: [i("Oignon", 2, "pièce"), i("Beurre", 15), i("Farine de blé", 5), i("Bouillon de légumes (cube)", 0.5, "pièce"), i("Vinaigre de cidre", 1, "càc"), i("Thym", 0.5, "càc"), i("Laurier", 0.5, "feuille"), i("Pain de campagne", 1, "tranche"), i("Comté", 40), i("Huile d'olive", 5, "ml")],
  instructions: [
    "Émincer|Couper les oignons en fines demi-lunes régulières.",
    "Caraméliser|Beurre et huile à feu moyen, oignons et une pincée de sel, couvrir 10 minutes pour qu'ils rendent leur eau. Puis découvrir, feu moyen-doux, et remuer toutes les 3 à 4 minutes pendant 30 minutes. Quand ça accroche, ajouter 2 cuillères d'eau et gratter : le fond brun rejoint les oignons. Ils doivent devenir brun acajou et confits.",
    "Lier|Saupoudrer de farine, remuer 1 minute.",
    "Mouiller|Ajouter {350 ml} de bouillon chaud, thym, laurier, mijoter 15 minutes. Finir avec le vinaigre, qui apporte l'acidité habituellement donnée par le vin.",
    "Gratiner|Verser dans des bols allant au four, poser le pain grillé, couvrir de comté râpé et passer sous le gril 5 minutes jusqu'à ce que le fromage bulle et brunisse."
  ],
  tips: ["La couleur de la soupe vient uniquement des oignons : pas de raccourci, 40 minutes minimum.", "Un bon tiers de comté vieux donne plus de goût que le double de fromage râpé standard."]
},
{
  id: "e03", name: "Hachis parmentier classique, purée maison au beurre et muscade", category: "economique",
  diet: [T.SP, T.H, T.SG], equipments: ["base", "four"], prepTime: 25, cookTime: 45, difficulty: 2,
  costPerPerson: 2.7, calories: 690, protein: 34,
  skills: ["Purée maison onctueuse", "Garniture de viande fondante", "Gratiner"],
  ingredients: [i("Bœuf haché 15 % MG", 110), i("Oignon", 0.5, "pièce"), i("Carotte", 50), i("Ail", 1, "gousse"), i("Concentré de tomate", 1, "càc"), i("Thym", 0.5, "càc"), i("Pomme de terre", 280), i("Lait", 70, "ml"), i("Beurre", 20), i("Muscade", 0.25, "càc"), i("Emmental râpé", 20), i("Huile d'olive", 10, "ml")],
  instructions: [
    "Pommes de terre|Les éplucher, couper en morceaux égaux et les cuire départ eau froide salée 20 minutes. Départ à froid, elles cuisent uniformément jusqu'au cœur.",
    "Garniture|Dorer le bœuf à feu vif, ajouter oignon et carotte finement hachés 6 minutes, ail, concentré, thym, un demi-verre d'eau. Cuire 10 minutes jusqu'à ce que le liquide ait presque disparu. Rectifier le sel.",
    "Purée|Égoutter, laisser fumer 2 minutes pour évaporer l'eau, écraser au presse-purée (jamais au mixeur, qui rend élastique). Incorporer le beurre en morceaux puis le lait chaud, muscade, sel.",
    "Monter|Viande au fond, purée dessus, stries à la fourchette, fromage.",
    "Gratiner|20 minutes à 200 °C, 2 minutes de gril pour colorer les stries."
  ],
  tips: ["Le mixeur casse l'amidon des pommes de terre : la purée devient collante comme de la colle.", "Beurre d'abord, lait ensuite : le gras enrobe l'amidon et donne une purée plus fine."]
},
{
  id: "e04", name: "Tortilla espagnole fondante aux oignons confits, salade de tomates", category: "economique",
  diet: [T.SP, T.H, T.SL, T.SG, T.VG], equipments: ["base"], prepTime: 15, cookTime: 35, difficulty: 3,
  costPerPerson: 1.6, calories: 580, protein: 20,
  skills: ["Confire des pommes de terre", "Retourner une omelette épaisse", "Cœur baveux"],
  ingredients: [i("Pomme de terre", 220), i("Oignon", 0.5, "pièce"), i("Œuf", 2.5, "pièce"), i("Huile d'olive", 60, "ml"), i("Tomate", 150), i("Ail", 0.5, "gousse"), i("Vinaigre de cidre", 1, "càc"), i("Persil plat", 5)],
  instructions: [
    "Confire|Couper les pommes de terre en fines lamelles irrégulières, l'oignon en lamelles. Les cuire à feu doux dans l'huile 20 minutes, en remuant de temps en temps : elles doivent être fondantes sans dorer. Saler.",
    "Égoutter et mariner|Égoutter dans une passoire (garder l'huile, elle resservira), puis mélanger avec les œufs battus salés. Laisser reposer 10 minutes : les pommes de terre s'imprègnent d'œuf.",
    "Cuire|Poêle antiadhésive de 20 cm avec 1 cuillère de l'huile, verser, cuire 5 minutes à feu moyen en décollant les bords à la spatule.",
    "Retourner|Poser une assiette plus large sur la poêle et retourner d'un geste franc au-dessus de l'évier. Remettre une goutte d'huile et faire glisser la tortilla dans la poêle. Cuire 2 à 3 minutes : le cœur reste juteux.",
    "Salade|Tomates en tranches, ail râpé, vinaigre, huile, sel, persil."
  ],
  tips: ["Le retournement fait peur une fois : un geste rapide et décidé, sans hésiter, et ça passe.", "En Espagne, elle se mange tiède ou froide : c'est le roi des pique-niques."]
},
{
  id: "e05", name: "Penne all'arrabbiata, sauce tomate pimentée et huile à l'ail", category: "economique",
  diet: [T.SP, T.H, T.SL, T.VG, T.VN], equipments: ["base"], prepTime: 5, cookTime: 20, difficulty: 1,
  costPerPerson: 1.3, calories: 600, protein: 18,
  skills: ["Infuser ail et piment dans l'huile", "Réduire une sauce tomate", "Pâtes al dente"],
  ingredients: [i("Penne", 100), i("Tomates concassées", 200), i("Ail", 3, "gousse"), i("Piment d'Espelette", 0.5, "càc"), i("Persil plat", 5), i("Sucre", 0.25, "càc"), i("Huile d'olive", 25, "ml")],
  instructions: [
    "Infuser|Dans une poêle froide, mettre l'huile, l'ail en lamelles et le piment. Chauffer doucement : l'ail doit frémir 3 minutes et devenir à peine blond. Départ à froid, il parfume l'huile sans brûler.",
    "Sauce|Ajouter les tomates, sucre et sel, réduire 12 minutes à feu moyen jusqu'à ce que la sauce épaississe et que l'huile perle en surface.",
    "Pâtes|Cuire les penne 1 minute de moins que le paquet.",
    "Finir|Les terminer 1 minute dans la sauce avec un peu d'eau de cuisson. Persil."
  ],
  tips: ["Arrabbiata veut dire « en colère » : dosez le piment selon votre courage.", "Une sauce bien réduite colle aux pâtes au lieu de baigner au fond de l'assiette."]
},
{
  id: "e06", name: "Velouté poireaux-pommes de terre, œuf poché et croûtons à l'ail", category: "economique",
  diet: [T.SP, T.H, T.VG], equipments: ["base", "mixeur"], prepTime: 15, cookTime: 30, difficulty: 2,
  costPerPerson: 1.7, calories: 470, protein: 17,
  skills: ["Faire suer sans colorer", "Œuf poché", "Velouté lisse"],
  ingredients: [i("Poireau", 200), i("Pomme de terre", 150), i("Beurre", 15), i("Bouillon de légumes (cube)", 0.5, "pièce"), i("Crème fraîche épaisse", 15), i("Œuf", 1, "pièce"), i("Vinaigre de cidre", 1, "càs"), i("Pain de campagne", 1, "tranche"), i("Ail", 0.5, "gousse"), i("Ciboulette", 5)],
  instructions: [
    "Poireaux|Fendre en quatre, laver soigneusement entre les feuilles (la terre s'y cache), émincer. Les faire suer dans le beurre 8 minutes à feu doux, à couvert : ils deviennent tendres sans colorer, le velouté reste vert pâle.",
    "Cuire|Ajouter les pommes de terre en dés et {350 ml} de bouillon, 20 minutes.",
    "Mixer|Mixer longuement avec la crème, ajuster sel et épaisseur.",
    "Œuf poché|Eau frémissante (petites bulles, jamais de gros bouillons) avec le vinaigre. Casser l'œuf dans un ramequin, créer un léger tourbillon et faire glisser l'œuf au centre. 3 minutes, puis sortir à l'écumoire.",
    "Croûtons|Pain en dés dorés à la poêle, frottés d'ail.",
    "Servir|Velouté, œuf poché au centre, croûtons, ciboulette."
  ],
  tips: ["Un œuf très frais se poche beaucoup mieux : son blanc reste groupé.", "Le vinaigre aide le blanc à coaguler vite, sans donner de goût à cette dose."]
},
{
  id: "e07", name: "Rösti croustillants à l'air fryer, œuf au plat et salade moutardée", category: "economique",
  diet: [T.SP, T.H, T.SL, T.SG, T.VG], equipments: ["airfryer"], prepTime: 20, cookTime: 20, difficulty: 2,
  costPerPerson: 1.5, calories: 520, protein: 18,
  skills: ["Essorer des pommes de terre râpées", "Galettes croustillantes", "Œuf à l'air fryer"],
  ingredients: [i("Pomme de terre", 250), i("Oignon", 0.25, "pièce"), i("Fécule de maïs", 10), i("Œuf", 1, "pièce"), i("Huile d'olive", 25, "ml"), i("Salade verte", 60), i("Moutarde", 1, "càc"), i("Vinaigre de cidre", 1, "càc"), i("Ciboulette", 3)],
  instructions: [
    "Râper et essorer|Râper les pommes de terre et l'oignon, saler, attendre 5 minutes, puis presser très fortement dans un torchon propre jusqu'à ce qu'il ne coule plus rien. C'est l'étape décisive : l'eau est l'ennemie du croustillant.",
    "Lier|Mélanger avec la fécule et du poivre.",
    "Façonner|Former des galettes fines de 1 cm, les badigeonner d'huile des deux côtés.",
    "Cuire|Air fryer 200 °C, 16 à 18 minutes en retournant délicatement à mi-cuisson, jusqu'à ce qu'elles soient brun doré.",
    "Œuf|Dans un petit ramequin huilé, 5 à 6 minutes à 180 °C pendant que les galettes reposent.",
    "Salade|Vinaigrette moutarde-vinaigre-huile, ciboulette."
  ],
  tips: ["La fécule remplace l'œuf pour lier et donne un croustillant plus net.", "Une pomme de terre à chair farineuse croustille mieux qu'une ferme."]
},
{
  id: "e08", name: "Coquillettes jambon-comté façon risotto", category: "economique",
  diet: [], equipments: ["base"], prepTime: 5, cookTime: 15, difficulty: 1,
  costPerPerson: 2.1, calories: 640, protein: 30,
  skills: ["Cuisson des pâtes par absorption", "Lier au fromage"],
  ingredients: [i("Coquillettes", 100), i("Jambon blanc", 1, "tranche"), i("Comté", 35), i("Échalote", 0.5, "pièce"), i("Bouillon de volaille (cube)", 0.25, "pièce"), i("Beurre", 10), i("Ciboulette", 5)],
  instructions: [
    "Base|Faire suer l'échalote ciselée dans le beurre 2 minutes, ajouter les coquillettes et remuer 1 minute.",
    "Absorption|Verser le bouillon chaud louche par louche ({250 ml} au total), en remuant, comme pour un risotto : 10 à 12 minutes. L'amidon reste dans la casserole et crée une sauce.",
    "Lier|Hors du feu, jambon en lanières et comté râpé, remuer vivement : c'est crémeux sans une goutte de crème.",
    "Servir|Ciboulette et poivre."
  ],
  tips: ["Le plat préféré des grands chefs quand ils rentrent chez eux : la technique du risotto appliquée aux coquillettes.", "Gardez un fond de bouillon pour ajuster la texture au dernier moment."]
},
{
  id: "e09", name: "Pilons de poulet laqués miel-moutarde et pommes de terre rôties au thym", category: "economique",
  diet: [T.SP, T.H, T.SL, T.SG], equipments: ["four"], prepTime: 15, cookTime: 45, difficulty: 1,
  costPerPerson: 2.6, calories: 640, protein: 36,
  skills: ["Laquer en fin de cuisson", "Rôtir des morceaux avec os"],
  ingredients: [i("Pilon de poulet", 3, "pièce"), i("Miel", 2, "càc"), i("Moutarde à l'ancienne", 2, "càc"), i("Ail", 1, "gousse"), i("Pomme de terre", 220), i("Thym", 1, "càc"), i("Carotte", 80), i("Huile d'olive", 20, "ml"), i("Vinaigre de cidre", 1, "càc")],
  instructions: [
    "Rôtir|Préchauffer le four à 200 °C. Pommes de terre et carottes en morceaux, huile, thym, sel. Pilons salés posés dessus. Rôtir 25 minutes.",
    "Laque|Mélanger miel, moutarde, ail râpé et vinaigre.",
    "Laquer|Badigeonner les pilons et poursuivre 15 à 20 minutes, en badigeonnant une seconde fois à mi-parcours. Ajouté dès le départ, le miel brûlerait avant que la viande soit cuite.",
    "Vérifier|Près de l'os, la chair doit être blanche et le jus clair.",
    "Servir|Napper du jus de la plaque."
  ],
  tips: ["Les pilons sont le morceau le moins cher et le plus tolérant du poulet : impossible de les dessécher.", "La moutarde à l'ancienne accroche mieux à la peau que la moutarde fine."]
},
{
  id: "e10", name: "Mujaddara : riz et lentilles aux oignons frits, yaourt à l'ail et concombre", category: "economique",
  diet: [T.SP, T.H, T.SG, T.VG], equipments: ["base"], prepTime: 15, cookTime: 45, difficulty: 2,
  costPerPerson: 1.5, calories: 620, protein: 22,
  skills: ["Oignons frits croustillants", "Cuisson combinée riz-lentilles", "Huile parfumée réutilisée"],
  ingredients: [i("Lentilles vertes", 50), i("Riz basmati", 50), i("Oignon", 1.5, "pièce"), i("Cumin moulu", 1, "càc"), i("Cannelle", 0.25, "càc"), i("Yaourt grec", 60), i("Ail", 0.5, "gousse"), i("Concombre", 60), i("Persil plat", 5), i("Huile neutre", 40, "ml")],
  instructions: [
    "Oignons frits|Émincer finement les oignons. Les cuire dans l'huile à feu moyen 20 à 25 minutes en remuant, jusqu'à ce qu'ils soient brun foncé et croustillants. Égoutter sur papier absorbant, saler. Garder l'huile, désormais parfumée.",
    "Lentilles|Les précuire 15 minutes à l'eau. Égoutter.",
    "Riz et lentilles|Dans 1 cuillère d'huile des oignons, faire revenir cumin et cannelle 30 secondes, ajouter le riz rincé, les lentilles, un tiers des oignons et 1,5 fois le volume du riz en eau salée. Couvrir 15 minutes à feu doux, puis 5 minutes de repos.",
    "Yaourt|Yaourt, ail râpé, concombre en dés, sel.",
    "Servir|Riz-lentilles surmonté du reste des oignons croustillants, yaourt à côté, persil."
  ],
  tips: ["Plat levantin de base depuis le Moyen Âge : tout le goût vient des oignons, ne les retirez pas trop tôt.", "Riz et lentilles ensemble forment des protéines complètes."]
},
{
  id: "e11", name: "Galettes de thon et pommes de terre à l'air fryer, sauce tartare légère", category: "economique",
  diet: [T.SP, T.H], equipments: ["airfryer", "micro-ondes"], prepTime: 25, cookTime: 22, difficulty: 2,
  costPerPerson: 2.4, calories: 560, protein: 32,
  skills: ["Fishcakes", "Purée sèche pour façonner", "Sauce tartare"],
  ingredients: [i("Thon au naturel (boîte)", 80), i("Pomme de terre", 200), i("Œuf", 0.5, "pièce"), i("Oignon vert", 1, "pièce"), i("Persil plat", 5), i("Citron", 0.5, "pièce"), i("Chapelure", 25), i("Yaourt grec", 50), i("Cornichons", 15), i("Câpres", 1, "càc"), i("Salade verte", 40), i("Huile d'olive", 15, "ml")],
  instructions: [
    "Pommes de terre|Les piquer et cuire entières 8 à 10 minutes au micro-ondes. Éplucher et écraser : une purée sèche, sans lait, pour que les galettes se tiennent.",
    "Mélange|Thon bien égoutté, purée, œuf, oignon vert, persil, zeste de citron, sel, poivre.",
    "Façonner|Former des galettes de 2 cm, les rouler dans la chapelure. 10 minutes au frais.",
    "Cuire|Badigeonner d'huile, air fryer 190 °C 12 minutes en retournant à mi-cuisson.",
    "Sauce tartare|Yaourt, cornichons et câpres hachés, jus de citron.",
    "Servir|Avec la salade et la sauce."
  ],
  tips: ["Pressez bien le thon : l'eau ferait éclater les galettes.", "Ces galettes fonctionnent avec n'importe quel poisson en conserve : saumon, maquereau."]
},
{
  id: "e12", name: "Pâtes au chou-fleur rôti, ail, câpres et chapelure croustillante", category: "economique",
  diet: [T.SP, T.H, T.SL, T.VG, T.VN], equipments: ["base", "four"], prepTime: 10, cookTime: 25, difficulty: 1,
  costPerPerson: 1.6, calories: 620, protein: 18,
  skills: ["Rôtir pour caraméliser", "Pangrattato", "Lier à l'eau de cuisson"],
  ingredients: [i("Orecchiette", 95), i("Chou-fleur", 220), i("Ail", 2, "gousse"), i("Câpres", 1, "càs"), i("Piment d'Espelette", 0.25, "càc"), i("Citron", 0.25, "pièce"), i("Chapelure", 20), i("Persil plat", 5), i("Huile d'olive", 35, "ml")],
  instructions: [
    "Rôtir|Petits bouquets de chou-fleur, la moitié de l'huile, sel, 25 minutes à 220 °C : ils doivent être bruns sur les bords, c'est là qu'est le goût.",
    "Pangrattato|Dorer la chapelure dans 1 cuillère d'huile, zeste de citron.",
    "Pâtes|Cuire les orecchiette.",
    "Sauce|Reste d'huile, ail émincé, piment, câpres 1 minute. Ajouter le chou-fleur, les pâtes et une louche d'eau de cuisson, remuer 1 minute : une partie du chou-fleur s'écrase et lie la sauce.",
    "Servir|Jus de citron, persil, chapelure."
  ],
  tips: ["Le chou-fleur bouilli est fade et soufré ; rôti, il devient noisette et sucré.", "La chapelure dorée apporte le croquant du parmesan pour un coût dérisoire."]
},
{
  id: "e13", name: "Saucisses de Toulouse aux lentilles mijotées et carottes", category: "economique",
  diet: [T.SL, T.SG], equipments: ["base"], prepTime: 15, cookTime: 40, difficulty: 1,
  costPerPerson: 2.5, calories: 720, protein: 38,
  skills: ["Saisir et mijoter des saucisses", "Lentilles dans un jus de viande"],
  ingredients: [i("Saucisse de Toulouse", 1.5, "pièce"), i("Lentilles vertes", 70), i("Carotte", 80), i("Oignon", 0.5, "pièce"), i("Ail", 1, "gousse"), i("Thym", 0.5, "càc"), i("Laurier", 1, "feuille"), i("Moutarde", 1, "càc"), i("Vinaigre de cidre", 1, "càc"), i("Persil plat", 5)],
  instructions: [
    "Saisir|Dorer les saucisses entières dans une cocotte à sec 6 minutes. Les sortir.",
    "Base|Dans leur graisse, oignon et carotte en dés 5 minutes, ail 1 minute.",
    "Mijoter|Ajouter lentilles rincées, thym, laurier, 3 fois leur volume d'eau. Reposer les saucisses dessus, couvrir et cuire 30 minutes à feu doux : les lentilles cuisent dans le jus des saucisses.",
    "Finir|Les lentilles doivent être tendres et le liquide presque absorbé. Saler seulement maintenant, ajouter moutarde et vinaigre.",
    "Servir|Persil ciselé."
  ],
  tips: ["Le vinaigre final réveille les lentilles : n'oubliez jamais un acide sur les légumineuses.", "Ne piquez pas les saucisses : elles garderaient moins leur jus."]
},
{
  id: "e14", name: "Purée maison au beurre, œufs au plat et épinards à l'ail", category: "economique",
  diet: [T.SP, T.H, T.SG, T.VG], equipments: ["base"], prepTime: 10, cookTime: 25, difficulty: 1,
  costPerPerson: 1.8, calories: 580, protein: 20,
  skills: ["Purée onctueuse", "Œuf au plat parfait", "Épinards sautés"],
  ingredients: [i("Pomme de terre", 280), i("Beurre", 25), i("Lait", 70, "ml"), i("Muscade", 0.25, "càc"), i("Œuf", 2, "pièce"), i("Épinards frais", 120), i("Ail", 1, "gousse"), i("Huile d'olive", 10, "ml")],
  instructions: [
    "Purée|Pommes de terre départ eau froide salée 20 minutes, égouttées et séchées 2 minutes, écrasées au presse-purée, beurre puis lait chaud, muscade.",
    "Épinards|Ail émincé dans l'huile 30 secondes, épinards par poignées 2 minutes, sel.",
    "Œufs au plat|Poêle à feu moyen-doux, un peu de beurre, casser les œufs, couvrir 2 minutes : le blanc prend entièrement sans que le dessous brûle, le jaune reste coulant. Saler le blanc seulement (le sel tache le jaune).",
    "Servir|Purée en nid, épinards, œufs."
  ],
  tips: ["Le couvercle sur l'œuf au plat est l'astuce pour cuire le blanc autour du jaune sans le retourner.", "Le lait doit être chaud : froid, il refroidit la purée et la rend collante."]
},
{
  id: "e15", name: "Pommes de terre en robe des champs au micro-ondes, fromage blanc aux herbes et thon", category: "economique",
  diet: [T.SP, T.H, T.SG], equipments: ["micro-ondes"], prepTime: 10, cookTime: 12, difficulty: 1,
  costPerPerson: 2.0, calories: 470, protein: 32,
  skills: ["Cuire des pommes de terre entières au micro-ondes", "Sauce aux herbes fraîches"],
  ingredients: [i("Pomme de terre", 300), i("Fromage blanc", 80), i("Thon au naturel (boîte)", 70), i("Ciboulette", 5), i("Persil plat", 5), i("Échalote", 0.5, "pièce"), i("Citron", 0.25, "pièce"), i("Radis", 40)],
  instructions: [
    "Cuire|Laver les pommes de terre, les piquer plusieurs fois (sinon la vapeur les fait éclater), les envelopper dans du papier absorbant humide et cuire 10 à 12 minutes à 800 W en les retournant. Un couteau doit entrer sans résistance.",
    "Sauce|Fromage blanc, herbes ciselées, échalote très finement ciselée, citron, sel, poivre.",
    "Thon|Émietter le thon égoutté dans la moitié de la sauce.",
    "Servir|Fendre les pommes de terre en croix, presser les côtés pour les ouvrir, garnir de thon, puis du reste de sauce et de radis émincés."
  ],
  tips: ["Plat traditionnel de la cuisine paysanne française, prêt en 20 minutes.", "Le fromage blanc à 20 % de matière grasse est un bon compromis entre légèreté et onctuosité."]
},
{
  id: "e16", name: "Pommes de terre, poireaux et œufs vapeur, vinaigrette moutarde-câpres", category: "economique",
  diet: [T.SP, T.H, T.SL, T.SG, T.VG], equipments: ["vapeur"], prepTime: 10, cookTime: 25, difficulty: 1,
  costPerPerson: 1.6, calories: 500, protein: 18,
  skills: ["Cuisson vapeur étagée", "Vinaigrette relevée"],
  ingredients: [i("Pomme de terre", 250), i("Poireau", 150), i("Œuf", 2, "pièce"), i("Moutarde", 1, "càc"), i("Câpres", 1, "càc"), i("Échalote", 0.5, "pièce"), i("Vinaigre de cidre", 1, "càs"), i("Persil plat", 5), i("Huile d'olive", 25, "ml")],
  instructions: [
    "Pommes de terre|En morceaux réguliers dans le panier, 15 minutes.",
    "Poireaux et œufs|Ajouter les poireaux en tronçons de 4 cm bien lavés et les œufs entiers, 10 minutes : œufs durs, poireaux fondants.",
    "Vinaigrette|Échalote ciselée macérée 5 minutes dans le vinaigre, moutarde, câpres hachées, sel, huile en fouettant.",
    "Servir|Tout tiède, œufs écalés coupés en deux, vinaigrette généreuse, persil."
  ],
  tips: ["Les poireaux vinaigrette sont un classique de bistrot : la vapeur les garde plus savoureux que l'eau.", "Assaisonnez les pommes de terre chaudes : elles absorbent la vinaigrette."]
},
{
  id: "e17", name: "Gratin de pâtes au thon, béchamel légère et chapelure", category: "economique",
  diet: [T.SP, T.H], equipments: ["base", "four"], prepTime: 15, cookTime: 30, difficulty: 2,
  costPerPerson: 2.2, calories: 700, protein: 38,
  skills: ["Béchamel", "Gratin sans dessèchement"],
  ingredients: [i("Penne", 90), i("Thon au naturel (boîte)", 80), i("Beurre", 15), i("Farine de blé", 12), i("Lait", 180, "ml"), i("Muscade", 0.25, "càc"), i("Emmental râpé", 25), i("Chapelure", 10), i("Tomates cerises", 60), i("Persil plat", 5)],
  instructions: [
    "Pâtes|Cuire les penne 3 minutes de moins que le paquet.",
    "Béchamel|Roux de beurre et farine 1 minute, lait froid en fouettant, 4 minutes de cuisson, muscade, sel, poivre, la moitié du fromage.",
    "Assembler|Pâtes, thon émietté, persil, béchamel : le mélange doit être très crémeux.",
    "Gratiner|Dans un plat, tomates cerises coupées dessus, reste du fromage et chapelure. 20 minutes à 200 °C."
  ],
  tips: ["Une béchamel généreuse évite le gratin sec : les pâtes en absorbent beaucoup au four.", "Les tomates cerises sur le dessus apportent de l'acidité et de la fraîcheur."]
},
{
  id: "e18", name: "Spaghetti alla puttanesca : tomates, olives, câpres et anchois", category: "economique",
  diet: [T.SP, T.H, T.SL], equipments: ["base"], prepTime: 5, cookTime: 20, difficulty: 1,
  costPerPerson: 1.9, calories: 640, protein: 20,
  skills: ["Fondre des anchois", "Sauce de placard"],
  ingredients: [i("Spaghetti", 100), i("Anchois à l'huile", 3, "pièce"), i("Ail", 2, "gousse"), i("Piment d'Espelette", 0.25, "càc"), i("Tomates concassées", 180), i("Olives noires", 25), i("Câpres", 1, "càs"), i("Persil plat", 5), i("Huile d'olive", 20, "ml")],
  instructions: [
    "Fondre|Chauffer l'huile à feu doux avec les anchois et l'ail émincé : en écrasant à la cuillère, les anchois fondent complètement en 2 minutes. Ils disparaissent et apportent un salé profond, pas un goût de poisson.",
    "Sauce|Piment, tomates, olives coupées et câpres. Mijoter 12 minutes.",
    "Pâtes|Les cuire dans une eau peu salée (la sauce l'est beaucoup) et les finir 1 minute dans la sauce.",
    "Servir|Persil généreux."
  ],
  tips: ["Tout vient du placard : c'est la recette des soirs où le réfrigérateur est vide.", "Ne salez pas la sauce avant d'avoir goûté : anchois, olives et câpres suffisent souvent."]
}
);

/* ---------- GASTRONOMIQUE (budget non contraignant, techniques de restaurant) ---------- */
RECIPES.push(
{
  id: "g01", name: "Magret de canard rôti, gastrique au miel et cidre, purée de céleri-rave et panais glacés", category: "gastronomique",
  diet: [T.SP, T.H], equipments: ["base", "four", "mixeur"], prepTime: 30, cookTime: 40, difficulty: 3,
  costPerPerson: 11.5, calories: 780, protein: 42,
  skills: ["Rendre la graisse d'un magret à froid", "Gastrique (sauce aigre-douce)", "Légumes glacés à brillant"],
  ingredients: [i("Magret de canard", 200), i("Céleri-rave", 200), i("Lait", 100, "ml"), i("Beurre", 30), i("Panais", 120), i("Miel", 2, "càc"), i("Vinaigre de cidre", 2, "càs"), i("Fond de volaille (déshydraté)", 1, "càc"), i("Échalote", 1, "pièce"), i("Thym", 0.5, "càc"), i("Sucre", 0.5, "càc"), i("Poivre noir", 0.5, "càc")],
  instructions: [
    "Quadriller la peau|Sortir le magret 30 minutes avant. Inciser la peau en croisillons serrés tous les 5 mm, sans toucher la chair : la graisse s'écoulera par ces entailles. Saler généreusement côté peau.",
    "Purée de céleri|Éplucher le céleri, le couper en cubes et le cuire dans le lait et autant d'eau salée 20 minutes. Égoutter (garder un peu de liquide), mixer longuement avec {15 g} de beurre jusqu'à une texture de velours. Ajuster avec le liquide de cuisson.",
    "Panais glacés|Couper les panais en bâtonnets, les mettre en une couche dans une poêle, couvrir d'eau à mi-hauteur avec {10 g} de beurre, le sucre et une pincée de sel. Cuire à feu vif jusqu'à évaporation complète, puis rouler les panais dans le beurre restant : ils deviennent brillants et légèrement caramélisés.",
    "Rendre la graisse|Poser le magret côté peau dans une poêle FROIDE, puis allumer à feu moyen. Cuire 10 à 12 minutes en vidant régulièrement la graisse fondue dans un bol. La peau doit devenir fine, dorée et croustillante.",
    "Finir au four|Retourner 1 minute côté chair, puis 5 à 7 minutes au four à 180 °C. Cœur rosé : 55 °C au thermomètre. Laisser reposer 8 minutes sur une grille, peau vers le haut, couvert lâchement : les jus se répartissent, la tranche ne saignera pas.",
    "Gastrique|Dans la poêle vidée de sa graisse (en garder une cuillère), faire suer l'échalote ciselée 1 minute. Ajouter le miel, laisser caraméliser 30 secondes, puis déglacer au vinaigre : ça fume, c'est normal. Ajouter le fond dissous dans {80 ml} d'eau et le thym, réduire jusqu'à ce que la sauce nappe la cuillère. Monter avec le reste de beurre hors du feu, poivrer.",
    "Trancher et dresser|Trancher le magret en biais en tranches de 7 mm. Purée en virgule tirée à la cuillère, panais, tranches en éventail, sauce autour, jamais sur la peau pour qu'elle reste croustillante."
  ],
  tips: ["La graisse de canard récupérée fait les meilleures pommes de terre sautées du monde : gardez-la au réfrigérateur.", "Le repos est aussi important que la cuisson : coupé trop tôt, le magret perd son jus sur la planche.", "Une gastrique équilibre le gras du canard par le sucre et l'acide : goûtez et corrigez avec miel ou vinaigre."]
},
{
  id: "g02", name: "Filet de bœuf poêlé au beurre, sauce au poivre, gratin dauphinois", category: "gastronomique",
  diet: [T.SP, T.H], equipments: ["base", "four"], prepTime: 30, cookTime: 70, difficulty: 3,
  costPerPerson: 16.0, calories: 920, protein: 46,
  skills: ["Arroser au beurre (arroser à la cuillère)", "Sauce au poivre sur fond", "Gratin dauphinois cuit dans la crème"],
  ingredients: [i("Filet de bœuf", 180), i("Pomme de terre", 220), i("Crème liquide 30 %", 140, "ml"), i("Lait", 70, "ml"), i("Ail", 2, "gousse"), i("Muscade", 0.25, "càc"), i("Beurre", 35), i("Thym", 0.5, "càc"), i("Poivre noir", 1.5, "càc"), i("Échalote", 1, "pièce"), i("Fond de veau (déshydraté)", 1, "càc"), i("Huile neutre", 10, "ml"), i("Haricots verts", 100)],
  instructions: [
    "Gratin|Éplucher les pommes de terre sans les laver ensuite (l'amidon liera le gratin), les trancher à 3 mm à la mandoline. Les cuire 10 minutes à frémissement dans {100 ml} de crème et le lait avec l'ail écrasé, la muscade et du sel. Verser dans un plat frotté d'ail et beurré, enfourner 50 minutes à 160 °C : la surface dore lentement, la crème réduit et devient nappante.",
    "Préparer le filet|Sortir la viande 45 minutes avant. La ficeler si elle est irrégulière pour garder une forme ronde. L'éponger et saler juste avant la cuisson.",
    "Concasser le poivre|Écraser les grains au fond d'une casserole ou au mortier : on veut des éclats, pas de la poudre, qui serait âcre.",
    "Saisir|Poêle épaisse très chaude, huile, filet 2 minutes par face sur toutes ses faces, bords compris : une croûte brune uniforme.",
    "Arroser au beurre|Baisser à feu moyen, ajouter {15 g} de beurre, l'ail et le thym. Incliner la poêle et arroser le filet sans arrêt à la cuillère avec le beurre mousseux pendant 3 à 4 minutes. Cuisson saignante : 50 °C à cœur, à point : 56 °C.",
    "Repos|10 minutes sur une grille couvert d'aluminium : la température monte encore de 3 à 4 °C.",
    "Sauce au poivre|Jeter le gras, faire suer l'échalote ciselée 1 minute, ajouter le poivre concassé 30 secondes, déglacer avec le fond dissous dans {80 ml} d'eau, réduire de moitié, ajouter le reste de crème et réduire jusqu'à ce qu'elle nappe. Hors du feu, monter avec {10 g} de beurre et ajouter le jus de repos de la viande.",
    "Haricots|Les cuire 5 minutes à l'eau très salée, rafraîchir à l'eau glacée, réchauffer au beurre restant.",
    "Dresser|Trancher le filet en deux médaillons épais, fleur de sel sur la tranche, sauce à côté."
  ],
  tips: ["Un thermomètre de cuisine à 15 € est l'investissement qui change tout pour les viandes nobles.", "Le cognac flambé est classique dans la sauce au poivre : cette version sans alcool reste fidèle et convient à tous.", "Le gratin dauphinois authentique ne contient pas de fromage : la crème réduite suffit."]
},
{
  id: "g03", name: "Noix de Saint-Jacques snackées, purée de chou-fleur à la vanille et beurre noisette", category: "gastronomique",
  diet: [T.SP, T.SG], equipments: ["base", "mixeur"], prepTime: 25, cookTime: 25, difficulty: 3,
  costPerPerson: 18.0, calories: 560, protein: 30,
  skills: ["Snacker des Saint-Jacques", "Beurre noisette", "Purée de légume lisse comme une crème"],
  ingredients: [i("Noix de Saint-Jacques", 150), i("Chou-fleur", 250), i("Lait", 100, "ml"), i("Gousse de vanille", 0.25, "pièce"), i("Beurre", 40), i("Noisettes", 15), i("Citron", 0.25, "pièce"), i("Huile neutre", 10, "ml"), i("Roquette", 15), i("Ciboulette", 3)],
  instructions: [
    "Purée de chou-fleur|Couper le chou-fleur en petits bouquets, les cuire 15 minutes dans le lait et autant d'eau salée avec la gousse de vanille fendue et grattée. Égoutter en gardant le liquide, retirer la gousse, mixer 3 minutes avec {10 g} de beurre en ajoutant du liquide jusqu'à une texture lisse et brillante. Passer au tamis pour un résultat parfait.",
    "Préparer les noix|Retirer le petit muscle blanc sur le côté (il durcit à la cuisson). Les éponger soigneusement sur du papier absorbant et les laisser 10 minutes au réfrigérateur à découvert : une surface sèche est indispensable pour colorer.",
    "Noisettes|Les torréfier 5 minutes à sec, les frotter dans un torchon pour retirer les peaux, les concasser.",
    "Beurre noisette|Faire fondre {25 g} de beurre à feu moyen dans une petite casserole claire. Il mousse, puis les particules au fond brunissent et ça sent la noisette (3 à 4 minutes). Couper le feu immédiatement, ajouter quelques gouttes de citron : ça stoppe la cuisson.",
    "Snacker|Poêle en acier ou fonte très chaude, filet d'huile qui fume à peine. Saler les noix, les poser dans le sens des aiguilles d'une montre pour savoir laquelle retourner en premier. 90 secondes sans toucher : une croûte dorée profonde. Retourner, ajouter le reste de beurre, 45 secondes en arrosant.",
    "Vérifier|Le cœur doit rester translucide et tiède : une Saint-Jacques trop cuite devient caoutchouteuse et rend de l'eau.",
    "Dresser|Purée en larme au fond d'une assiette chaude, noix posées dessus, beurre noisette en filet, noisettes, quelques feuilles de roquette et ciboulette."
  ],
  tips: ["Des noix qui baignent dans leur eau à la cuisson n'ont pas été assez séchées, ou la poêle n'était pas assez chaude.", "Le beurre noisette passe en quelques secondes au beurre noir et amer : une casserole claire permet de surveiller la couleur."]
},
{
  id: "g04", name: "Risotto aux cèpes et champignons de saison, bouillon de cèpes maison et parmesan", category: "gastronomique",
  diet: [T.SP, T.SG, T.VG], equipments: ["base"], prepTime: 25, cookTime: 35, difficulty: 3,
  costPerPerson: 9.0, calories: 680, protein: 20,
  skills: ["Bouillon d'infusion de cèpes", "Risotto mouillé au vin blanc", "Mantecatura au beurre froid"],
  ingredients: [i("Riz carnaroli", 85), i("Cèpes séchés", 10), i("Girolles", 100), i("Champignons de Paris", 60), i("Échalote", 1, "pièce"), i("Ail", 1, "gousse"), i("Vin blanc", 50, "ml"), i("Beurre", 30), i("Parmesan", 30), i("Thym", 0.5, "càc"), i("Persil plat", 5), i("Huile d'olive", 10, "ml")],
  instructions: [
    "Bouillon de cèpes|Réhydrater les cèpes 20 minutes dans {400 ml} d'eau chaude. Les sortir, les hacher. Filtrer l'eau à travers un filtre à café (le sable reste au fond) et la garder frémissante avec les pieds des champignons de Paris et le thym. C'est un bouillon plus parfumé que n'importe quel cube.",
    "Champignons|Nettoyer les girolles au pinceau (jamais sous l'eau, elles se gorgent). Les saisir à feu vif dans l'huile, sans sel, 3 minutes, puis ajouter {5 g} de beurre, l'ail haché et le sel. Réserver.",
    "Base|Faire suer l'échalote très finement ciselée dans {5 g} de beurre 3 minutes, sans couleur. Ajouter le riz et les cèpes hachés, nacrer 2 minutes : les grains crépitent et deviennent translucides sur les bords.",
    "Vin blanc|Verser le vin et remuer jusqu'à complète évaporation : l'acidité donne de la tension au risotto. Plus d'odeur d'alcool : c'est prêt.",
    "Mouiller|Louche par louche de bouillon filtré, en remuant souvent et en attendant l'absorption. 16 à 18 minutes selon le riz : le grain doit rester al dente au cœur.",
    "Mantecatura|Hors du feu, ajouter le reste de beurre bien froid en dés et le parmesan, et remuer énergiquement 1 minute en secouant la casserole. Le risotto devient brillant et coule en vague lente quand on incline l'assiette (all'onda).",
    "Dresser|Assiette creuse chaude, taper le fond de l'assiette pour étaler le risotto, girolles dessus, persil, un trait de parmesan râpé."
  ],
  tips: ["Le carnaroli, « roi des riz à risotto », tient mieux la cuisson que l'arborio et pardonne plus.", "Un risotto qui se tient en dôme est trop cuit ou pas assez mouillé : il doit s'étaler seul."]
},
{
  id: "g05", name: "Filet de bar, beurre blanc, fondue de poireaux et pommes de terre vapeur", category: "gastronomique",
  diet: [T.SP, T.SG], equipments: ["base"], prepTime: 25, cookTime: 30, difficulty: 3,
  costPerPerson: 13.0, calories: 700, protein: 34,
  skills: ["Beurre blanc (émulsion à chaud)", "Fondue de poireaux", "Poisson côté peau croustillante"],
  ingredients: [i("Filet de bar", 170), i("Poireau", 180), i("Pomme de terre grenaille", 180), i("Beurre", 60), i("Échalote", 1, "pièce"), i("Vin blanc", 50, "ml"), i("Vinaigre de vin blanc", 1, "càs"), i("Crème liquide 30 %", 10, "ml"), i("Ciboulette", 5), i("Huile neutre", 10, "ml")],
  instructions: [
    "Pommes de terre|Les cuire à la vapeur ou à l'eau salée 20 minutes. Les garder au chaud.",
    "Fondue de poireaux|Émincer finement le blanc des poireaux, bien laver. Les cuire très doucement à couvert avec {10 g} de beurre, une pincée de sel et 2 cuillères d'eau 15 minutes : ils fondent sans aucune coloration.",
    "Réduction|Dans une petite casserole, échalote très finement ciselée, vin blanc et vinaigre. Réduire à feu moyen jusqu'à ce qu'il ne reste que 1 cuillère à soupe de liquide (presque à sec).",
    "Monter le beurre blanc|Ajouter la crème (elle stabilise l'émulsion), puis à feu très doux, incorporer {40 g} de beurre très froid en dés, 2 ou 3 à la fois, en fouettant sans arrêt. Chaque ajout doit fondre avant le suivant. La sauce doit rester tiède, jamais bouillir : au-delà de 60 °C, elle tranche. Saler, garder au chaud au bain-marie tiède.",
    "Bar|Entailler légèrement la peau, l'éponger, saler. Poêle chaude, huile, filet côté peau en appuyant avec une spatule 20 secondes. Cuire 4 minutes jusqu'à ce que la chair blanchisse presque jusqu'en haut. Ajouter le reste du beurre, retourner 30 secondes.",
    "Dresser|Fondue de poireaux en lit, bar peau croustillante dessus, pommes de terre coupées en deux, beurre blanc autour, ciboulette ciselée finement."
  ],
  tips: ["Un beurre blanc qui tranche se rattrape : une cuillère d'eau froide dans une casserole propre, et y réincorporer la sauce tranchée en fouettant.", "Le beurre blanc est né sur les bords de Loire : la sauce reine des poissons de rivière et de mer."]
},
{
  id: "g06", name: "Suprême de volaille rôti, jus corsé, mousseline de carottes au cumin et asperges", category: "gastronomique",
  diet: [T.SP, T.H], equipments: ["base", "four", "mixeur"], prepTime: 30, cookTime: 40, difficulty: 3,
  costPerPerson: 9.5, calories: 680, protein: 48,
  skills: ["Rôtir un suprême sur peau", "Jus réduit à partir des sucs", "Mousseline de légume"],
  ingredients: [i("Suprême de volaille fermière", 220), i("Carotte", 220), i("Cumin moulu", 0.5, "càc"), i("Orange", 0.5, "pièce"), i("Beurre", 40), i("Asperges vertes", 120), i("Échalote", 1, "pièce"), i("Ail", 2, "gousse"), i("Thym", 0.5, "càc"), i("Fond de volaille (déshydraté)", 1.5, "càc"), i("Huile neutre", 10, "ml")],
  instructions: [
    "Mousseline|Couper les carottes en rondelles, les cuire à couvert avec {10 g} de beurre, le jus de l'orange, le cumin, sel et un fond d'eau 20 minutes jusqu'à ce qu'elles soient très tendres. Mixer longuement avec {10 g} de beurre : la texture doit être aussi lisse qu'une crème.",
    "Asperges|Casser l'extrémité dure (elle se rompt naturellement où commence la partie tendre), éplucher le bas des tiges. Les cuire 3 à 4 minutes à l'eau bouillante très salée, rafraîchir dans l'eau glacée.",
    "Saisir côté peau|Sécher le suprême, saler. Poêle allant au four à feu moyen, huile, côté peau 6 minutes sans toucher jusqu'à une peau dorée et tendue.",
    "Rôtir et arroser|Retourner, ajouter ail en chemise, thym et {10 g} de beurre, arroser 1 minute, puis 10 à 12 minutes au four à 180 °C. 68 °C à cœur pour une chair juteuse. Repos 8 minutes.",
    "Jus corsé|Dans la poêle, faire suer l'échalote dans les sucs 1 minute, déglacer avec le fond dissous dans {120 ml} d'eau en grattant, réduire de moitié jusqu'à un jus sirupeux qui nappe la cuillère. Passer au tamis, ajouter le jus de repos et monter avec {5 g} de beurre froid.",
    "Finir les asperges|Les rouler 1 minute dans le reste de beurre mousseux.",
    "Dresser|Mousseline en trait à la cuillère, suprême tranché en deux en biais, asperges, jus en points et en cordon autour."
  ],
  tips: ["Le suprême (blanc avec l'aileron et la peau) reste plus moelleux qu'un blanc nu grâce à la peau qui le protège.", "Un jus de restaurant, c'est des sucs, un liquide et beaucoup de réduction : la patience fait la texture."]
},
{
  id: "g07", name: "Carré d'agneau en croûte d'herbes, jus à l'ail confit et tian provençal", category: "gastronomique",
  diet: [T.SP, T.H], equipments: ["base", "four"], prepTime: 35, cookTime: 60, difficulty: 3,
  costPerPerson: 18.0, calories: 820, protein: 44,
  skills: ["Croûte d'herbes", "Cuisson rosée d'un carré", "Tian (légumes en rosace)"],
  ingredients: [i("Carré d'agneau", 280), i("Panko", 20), i("Persil plat", 15), i("Romarin", 0.5, "càc"), i("Moutarde", 1, "càc"), i("Beurre", 20), i("Ail", 4, "gousse"), i("Courgette", 100), i("Aubergine", 100), i("Tomate", 120), i("Oignon", 0.5, "pièce"), i("Thym", 1, "càc"), i("Fond de veau (déshydraté)", 1, "càc"), i("Huile d'olive", 30, "ml")],
  instructions: [
    "Ail confit|Mettre les gousses en chemise dans une petite casserole, couvrir d'huile d'olive et cuire à feu très doux 25 minutes : l'ail devient fondant et sucré.",
    "Tian|Préchauffer le four à 180 °C. Faire fondre l'oignon émincé et l'étaler au fond d'un petit plat. Trancher courgette, aubergine et tomate en rondelles de même diamètre et 3 mm d'épaisseur, les alterner debout en rosace serrée. Huile, sel, thym. Couvrir d'aluminium 30 minutes, puis découvrir 20 minutes.",
    "Croûte|Mixer (ou hacher très finement au couteau, puis écraser à la fourchette) persil, panko, romarin, une gousse d'ail confit et le beurre mou jusqu'à une pâte verte. L'étaler entre deux feuilles de papier cuisson sur 3 mm et la mettre au congélateur 10 minutes.",
    "Saisir le carré|Saler, saisir côté gras dans une poêle chaude 4 minutes pour rendre le gras, puis 1 minute sur les autres faces. Laisser tiédir 5 minutes.",
    "Croûter|Badigeonner le dessus de moutarde, découper la plaque d'herbes durcie à la taille et la poser : elle épouse la viande proprement.",
    "Rôtir|Monter le four à 200 °C, 10 à 14 minutes : 55 °C à cœur pour un agneau rosé. Repos 10 minutes.",
    "Jus|Déglacer la poêle avec le fond dissous dans {100 ml} d'eau, ajouter les gousses d'ail confit écrasées, réduire jusqu'à ce qu'il nappe.",
    "Dresser|Couper le carré entre les os en côtes doubles, poser sur une part de tian, jus à côté."
  ],
  tips: ["La plaque d'herbes congelée est une technique de restaurant : la croûte est nette, régulière et ne glisse pas.", "L'huile de l'ail confit est un trésor : gardez-la pour vos vinaigrettes et vos poêlées."]
},
{
  id: "g08", name: "Joues de bœuf braisées au vin rouge, purée ultra-beurrée et carottes glacées", category: "gastronomique",
  diet: [T.SP], equipments: ["base", "four"], prepTime: 35, cookTime: 210, difficulty: 3,
  costPerPerson: 10.0, calories: 950, protein: 48,
  skills: ["Braiser une viande à collagène", "Réduire un vin et une sauce de braisage", "Purée façon grand restaurant"],
  ingredients: [i("Joue de bœuf", 250), i("Vin rouge", 200, "ml"), i("Carotte", 150), i("Oignon", 0.5, "pièce"), i("Ail", 2, "gousse"), i("Concentré de tomate", 1, "càs"), i("Farine de blé", 5), i("Fond de veau (déshydraté)", 1, "càc"), i("Thym", 0.5, "càc"), i("Laurier", 1, "feuille"), i("Pomme de terre", 220), i("Beurre", 55), i("Lait", 60, "ml"), i("Sucre", 0.5, "càc"), i("Huile neutre", 15, "ml"), i("Persil plat", 5)],
  instructions: [
    "Parer et saisir|Retirer la membrane argentée et l'excès de gras des joues, les couper en deux morceaux, saler. Les saisir sur toutes les faces dans une cocotte très chaude avec l'huile, jusqu'à une croûte brun foncé. Réserver.",
    "Garniture aromatique|Dans la même cocotte, oignon et une carotte en gros morceaux 5 minutes, ail, concentré 1 minute, puis saupoudrer de farine et remuer 1 minute.",
    "Réduire le vin|Verser le vin, gratter le fond, porter à ébullition 5 minutes pour évaporer l'alcool et concentrer le goût.",
    "Braiser|Remettre les joues, le fond dissous dans {200 ml} d'eau, thym et laurier. Le liquide doit arriver aux trois quarts de la viande. Couvrir et enfourner 3 heures à 150 °C. La joue est prête quand une fourchette s'y enfonce sans aucune résistance : le collagène s'est transformé en gélatine fondante.",
    "Sauce|Sortir les joues délicatement, passer la sauce au tamis, la réduire à feu vif jusqu'à ce qu'elle soit brillante et nappante. Remettre les joues et les arroser.",
    "Purée|Cuire les pommes de terre entières avec la peau départ eau froide salée, les éplucher chaudes, les passer au presse-purée ou au tamis. Sur feu doux, incorporer {40 g} de beurre froid en dés au fouet, puis le lait chaud. Elle doit être lisse, brillante et presque coulante.",
    "Carottes glacées|Carottes en tronçons biseautés, à demi couvertes d'eau, {10 g} de beurre, sucre, sel : cuire à découvert jusqu'à évaporation et les rouler dans le glaçage.",
    "Dresser|Purée, joue nappée de sauce, carottes, persil."
  ],
  tips: ["Les morceaux riches en collagène (joue, paleron, jarret) doivent cuire longtemps à basse température : c'est l'inverse d'un filet.", "Le braisé est meilleur le lendemain : refroidi, la graisse fige en surface et s'enlève facilement."]
},
{
  id: "g09", name: "Œuf mollet pané, crème de petits pois à la menthe et asperges rôties", category: "gastronomique",
  diet: [T.SP, T.H, T.VG], equipments: ["base", "mixeur"], prepTime: 35, cookTime: 20, difficulty: 3,
  costPerPerson: 8.0, calories: 560, protein: 24,
  skills: ["Œuf mollet précis", "Paner un œuf mollet sans le casser", "Crème de légume vert éclatant"],
  ingredients: [i("Œuf", 2.5, "pièce"), i("Farine de blé", 15), i("Panko", 30), i("Petits pois surgelés", 150), i("Menthe fraîche", 5), i("Crème liquide 30 %", 30, "ml"), i("Beurre", 10), i("Échalote", 0.5, "pièce"), i("Asperges vertes", 120), i("Parmesan", 15), i("Citron", 0.25, "pièce"), i("Huile neutre", 100, "ml")],
  instructions: [
    "Œufs mollets|Plonger 2 œufs à température ambiante dans l'eau bouillante exactement 5 minutes 45, puis 10 minutes dans l'eau glacée. Les écaler sous un filet d'eau avec délicatesse : le jaune est liquide.",
    "Paner|Rouler chaque œuf dans la farine, puis dans le demi-œuf restant battu, puis dans le panko. Recommencer œuf battu et panko : une double panure solide. Réserver au frais.",
    "Crème de petits pois|Faire suer l'échalote dans le beurre, ajouter les petits pois et {100 ml} d'eau salée, 4 minutes. Mixer immédiatement avec la crème et la menthe, passer au tamis. Couleur vert vif : ne pas la cuire plus longtemps, sinon elle vire au kaki.",
    "Asperges|Les rôtir dans une poêle chaude avec un filet d'huile 5 à 6 minutes en les roulant, sel, zeste de citron.",
    "Frire|Chauffer l'huile dans une petite casserole à 180 °C (un cube de pain dore en 30 secondes). Frire les œufs 60 à 90 secondes jusqu'à ce qu'ils soient dorés, égoutter.",
    "Dresser|Crème de petits pois au fond, asperges, œuf pané, copeaux de parmesan. On ouvre l'œuf à table : le jaune coule dans la crème."
  ],
  tips: ["5 minutes 45 donne un blanc juste ferme qui résiste à la panure et un jaune entièrement liquide : chronométrez.", "La crème verte se fait au dernier moment : elle perd sa couleur en restant au chaud."]
},
{
  id: "g10", name: "Tartare de bœuf au couteau, condiments, frites maison double cuisson", category: "gastronomique",
  diet: [T.SP, T.H, T.SL, T.SG], equipments: ["base"], prepTime: 35, cookTime: 25, difficulty: 3,
  costPerPerson: 12.0, calories: 880, protein: 40,
  skills: ["Tailler un tartare au couteau", "Frites double cuisson", "Assaisonner une viande crue"],
  ingredients: [i("Filet de bœuf", 170), i("Jaune d'œuf", 1, "pièce"), i("Échalote", 0.5, "pièce"), i("Câpres", 1, "càc"), i("Cornichons", 15), i("Persil plat", 5), i("Moutarde", 1, "càc"), i("Huile d'olive", 10, "ml"), i("Piment d'Espelette", 0.25, "càc"), i("Pomme de terre", 280), i("Huile neutre", 300, "ml"), i("Salade verte", 40)],
  instructions: [
    "Sécurité|Pour une viande crue, achetez-la le jour même chez un boucher en précisant l'usage, gardez-la au réfrigérateur jusqu'à la dernière minute et travaillez avec des ustensiles très propres.",
    "Frites, première cuisson|Bâtonnets de 1 cm, rincés et parfaitement séchés. Huile à 150 °C, 6 à 7 minutes : elles cuisent à cœur sans colorer. Égoutter et laisser refroidir au moins 15 minutes.",
    "Tailler au couteau|Viande très froide (15 minutes au congélateur). La trancher en fines lamelles, puis en bâtonnets, puis en petits dés de 3 à 4 mm. La texture est incomparable avec une viande hachée à la machine, qui écrase les fibres.",
    "Condiments|Hacher très finement échalote, câpres, cornichons et persil.",
    "Assaisonner|Dans un bol posé sur de la glace, mélanger la viande avec la moutarde, l'huile, les condiments, le piment, sel et poivre. Goûter et ajuster : un tartare doit être bien relevé.",
    "Frites, seconde cuisson|Huile à 180 °C, 2 à 3 minutes : elles gonflent et dorent. Égoutter, saler aussitôt.",
    "Dresser|Mouler le tartare dans un cercle, creuser légèrement le dessus et y poser le jaune d'œuf. Frites et salade à côté."
  ],
  tips: ["La double cuisson des frites : la première cuit l'intérieur, la seconde crée la croûte croustillante. C'est la méthode belge.", "Les femmes enceintes et les personnes fragiles doivent éviter la viande et l'œuf crus."]
},
{
  id: "g11", name: "Ravioles maison ricotta-épinards, beurre de sauge et noisettes", category: "gastronomique",
  diet: [T.SP, T.H, T.VG], equipments: ["base"], prepTime: 45, cookTime: 10, difficulty: 3,
  costPerPerson: 8.0, calories: 760, protein: 28,
  skills: ["Pâte fraîche aux œufs", "Abaisser et façonner des ravioles", "Beurre de sauge"],
  ingredients: [i("Farine T00", 100), i("Œuf", 1, "pièce"), i("Ricotta", 80), i("Épinards frais", 100), i("Parmesan", 30), i("Muscade", 0.25, "càc"), i("Citron", 0.25, "pièce"), i("Beurre", 30), i("Sauge", 3), i("Noisettes", 10)],
  instructions: [
    "Pâte|Farine en fontaine, œuf au centre, une pincée de sel. Mélanger à la fourchette en ramenant la farine, puis pétrir 8 à 10 minutes : la pâte devient lisse, élastique et satinée. Envelopper et laisser reposer 30 minutes : le gluten se détend et la pâte s'étale sans se rétracter.",
    "Farce|Faire tomber les épinards à la poêle 2 minutes, les presser très fortement pour retirer toute l'eau, hacher. Mélanger avec ricotta, {20 g} de parmesan, muscade, zeste de citron, sel. Une farce humide ferait éclater les ravioles.",
    "Abaisser|Au laminoir ou au rouleau, étaler la pâte très finement : on doit presque voir sa main au travers. Fariner peu, garder les bandes couvertes d'un torchon pour qu'elles ne sèchent pas.",
    "Façonner|Déposer des noisettes de farce tous les 5 cm sur une bande, humidifier la pâte autour au pinceau, couvrir d'une seconde bande. Chasser l'air autour de chaque farce avec les doigts (l'air fait éclater à la cuisson), puis découper à l'emporte-pièce ou au couteau.",
    "Beurre de sauge|Faire mousser le beurre avec les feuilles de sauge jusqu'à ce qu'elles soient croustillantes et le beurre noisette. Ajouter les noisettes concassées.",
    "Cuire|Eau frémissante salée, 2 à 3 minutes. Les sortir à l'écumoire directement dans le beurre de sauge avec une cuillère d'eau de cuisson, napper doucement.",
    "Dresser|Ravioles, beurre, sauge croustillante, reste du parmesan."
  ],
  tips: ["Sans laminoir, un rouleau et de la patience suffisent : travaillez de petits pâtons.", "Les ravioles crues se congèlent à plat sur un plateau fariné, puis en sachet : cuisson directe, 1 minute de plus."]
},
{
  id: "g12", name: "Blanquette de veau à l'ancienne, riz pilaf et champignons glacés", category: "gastronomique",
  diet: [T.SP, T.H], equipments: ["base"], prepTime: 30, cookTime: 120, difficulty: 3,
  costPerPerson: 12.0, calories: 860, protein: 46,
  skills: ["Blanchir une viande", "Velouté lié à la crème et au jaune", "Garniture à l'ancienne"],
  ingredients: [i("Épaule de veau", 220), i("Carotte", 80), i("Oignon", 0.5, "pièce"), i("Clou de girofle", 1, "pièce"), i("Poireau", 50), i("Thym", 0.5, "càc"), i("Laurier", 1, "feuille"), i("Champignons de Paris", 100), i("Petits oignons grelots", 60), i("Beurre", 30), i("Farine de blé", 15), i("Crème liquide 30 %", 50, "ml"), i("Jaune d'œuf", 0.5, "pièce"), i("Citron", 0.25, "pièce"), i("Riz basmati", 60)],
  instructions: [
    "Blanchir|Couper le veau en cubes de 4 cm, couvrir d'eau froide, porter à ébullition, écumer, égoutter et rincer la viande. Ce blanchiment retire les impuretés : la sauce sera blanche et limpide, c'est l'essence d'une blanquette.",
    "Cuire la viande|Recouvrir d'eau froide avec carotte en tronçons, oignon piqué du clou de girofle, poireau, thym et laurier. Frémir très doucement 1 h 30, à découvert, en écumant : la viande doit être fondante.",
    "Garniture|Cuire champignons en quartiers et petits oignons dans {10 g} de beurre, un fond d'eau, sel et un trait de citron, à couvert, jusqu'à ce qu'ils soient tendres et glacés.",
    "Riz pilaf|Nacrer le riz dans {5 g} de beurre, mouiller avec 1,5 fois son volume de bouillon de cuisson du veau, couvrir 12 minutes.",
    "Velouté|Filtrer le bouillon. Roux blanc avec {15 g} de beurre et la farine 2 minutes sans coloration, puis {300 ml} de bouillon en fouettant. Cuire 15 minutes en écumant : il devient lisse et nappant.",
    "Liaison|Mélanger crème et jaune d'œuf, y verser une louche de velouté chaud en fouettant (pour tempérer), puis reverser dans la sauce hors du feu. Ne plus faire bouillir. Citron, sel, poivre blanc.",
    "Assembler|Viande et garniture dans la sauce, réchauffer à feu très doux. Servir avec le riz pilaf."
  ],
  tips: ["Une blanquette ne doit jamais voir de couleur : ni viande saisie, ni roux coloré.", "La liaison crème-jaune bout ? Elle graine. D'où le geste de tempérer et de couper le feu."]
},
{
  id: "g13", name: "Linguine aux gambas et bisque express des têtes", category: "gastronomique",
  diet: [T.SP, T.SL], equipments: ["base"], prepTime: 30, cookTime: 35, difficulty: 3,
  costPerPerson: 14.0, calories: 760, protein: 36,
  skills: ["Bisque à partir des carapaces", "Décortiquer des gambas", "Lier des pâtes au jus de crustacés"],
  ingredients: [i("Gambas crues entières", 250), i("Linguine", 95), i("Échalote", 1, "pièce"), i("Ail", 2, "gousse"), i("Concentré de tomate", 1, "càs"), i("Tomates cerises", 100), i("Vin blanc", 50, "ml"), i("Piment d'Espelette", 0.25, "càc"), i("Persil plat", 10), i("Citron", 0.25, "pièce"), i("Huile d'olive", 35, "ml")],
  instructions: [
    "Décortiquer|Retirer têtes et carapaces des gambas en gardant tout. Inciser le dos et retirer le boyau noir.",
    "Torréfier les carapaces|Dans une casserole, faire rôtir têtes et carapaces dans 2 cuillères d'huile à feu vif 4 minutes en les écrasant au pilon ou au fond d'une louche : elles rougissent et libèrent leur corail. C'est là qu'est tout le goût.",
    "Bisque|Ajouter l'échalote, une gousse d'ail, le concentré 1 minute, déglacer au vin blanc, réduire. Couvrir d'eau à hauteur et frémir 20 minutes. Filtrer en pressant fort les carapaces, puis réduire jusqu'à environ {120 ml} : un jus intense et orangé.",
    "Pâtes|Cuire les linguine 2 minutes de moins que le paquet.",
    "Gambas|Poêle très chaude, huile, gambas 1 minute par face. Réserver.",
    "Assembler|Même poêle, reste de l'ail et piment, tomates coupées 2 minutes, bisque, puis linguine : finir la cuisson 2 minutes dans la bisque en remuant, elles absorbent le jus et deviennent orange et brillantes.",
    "Dresser|Gambas, persil, zeste de citron, un filet d'huile crue. Enrouler les pâtes en nid à la pince."
  ],
  tips: ["Les têtes contiennent le meilleur des crustacés : ne les jetez jamais, même les crevettes décortiquées au quotidien.", "La bisque se congèle en bac à glaçons pour relever un risotto ou une sauce."]
},
{
  id: "g14", name: "Tarte fine aux champignons, comté et œuf coulant, salade d'herbes", category: "gastronomique",
  diet: [T.SP, T.H, T.VG], equipments: ["base", "four"], prepTime: 25, cookTime: 30, difficulty: 2,
  costPerPerson: 8.0, calories: 720, protein: 26,
  skills: ["Pâte feuilletée cuite sous presse", "Duxelles", "Salade d'herbes"],
  ingredients: [i("Pâte feuilletée", 0.4, "pièce"), i("Champignons de Paris", 120), i("Girolles", 60), i("Échalote", 1, "pièce"), i("Crème fraîche épaisse", 20), i("Comté", 35), i("Œuf", 1, "pièce"), i("Thym", 0.5, "càc"), i("Beurre", 15), i("Persil plat", 5), i("Cerfeuil", 5), i("Ciboulette", 3), i("Citron", 0.25, "pièce"), i("Huile d'olive", 10, "ml")],
  instructions: [
    "Cuire sous presse|Découper la pâte en rectangle, la piquer, la poser sur une plaque avec papier cuisson, couvrir d'une feuille et d'une seconde plaque. Cuire 15 minutes à 200 °C : elle dore et croustille sans gonfler.",
    "Duxelles|Hacher très finement les champignons de Paris et l'échalote. Les cuire dans la moitié du beurre à feu moyen 10 minutes jusqu'à ce que toute l'eau soit évaporée et que la duxelles soit sèche. Ajouter la crème et le thym, saler.",
    "Girolles|Les saisir dans le reste de beurre à feu vif 3 minutes.",
    "Garnir|Étaler la duxelles sur la pâte en laissant un bord, comté râpé, girolles. Creuser un nid au centre et y casser l'œuf. Enfourner 8 à 10 minutes à 200 °C : le blanc doit être pris, le jaune coulant.",
    "Salade d'herbes|Effeuiller persil, cerfeuil et ciboulette en tronçons, assaisonner de citron, huile et fleur de sel au dernier moment.",
    "Servir|Tarte tiède, salade d'herbes dessus, poivre."
  ],
  tips: ["La duxelles est une préparation classique de la cuisine française : elle sert aussi à farcir volailles et filets.", "Une salade d'herbes uniquement est un vrai condiment : fraîche, elle équilibre le gras de la tarte."]
},
{
  id: "g15", name: "Thon mi-cuit en croûte de sésame, wok de légumes croquants et sauce gingembre", category: "gastronomique",
  diet: [T.SP, T.H, T.SL, T.SG], equipments: ["base"], prepTime: 25, cookTime: 12, difficulty: 3,
  costPerPerson: 15.0, calories: 620, protein: 46,
  skills: ["Mi-cuit (saisie extrême, cœur cru)", "Croûte de sésame", "Wok de légumes"],
  ingredients: [i("Pavé de thon", 170), i("Graines de sésame", 25), i("Tamari (sauce soja sans gluten)", 25, "ml"), i("Gingembre frais", 15), i("Citron vert", 1, "pièce"), i("Miel", 1, "càc"), i("Huile de sésame", 5, "ml"), i("Pois gourmands", 80), i("Carotte", 60), i("Poivron rouge", 0.5, "pièce"), i("Oignon vert", 1, "pièce"), i("Riz jasmin", 60), i("Huile neutre", 20, "ml")],
  instructions: [
    "Thon|Choisir un thon qualité sashimi, en pavé rectangulaire épais. Le badigeonner d'une cuillère de tamari et le rouler dans les graines de sésame en pressant sur toutes les faces.",
    "Sauce|Tamari restant, gingembre râpé, jus de citron vert, miel, huile de sésame.",
    "Riz|Cuire le riz jasmin rincé (1,3 fois son volume d'eau, 12 minutes, repos 5 minutes).",
    "Wok|Wok fumant, huile, carotte en julienne 1 minute, poivron en lanières et pois gourmands 2 minutes : croquants et brillants. Oignon vert, une cuillère de sauce.",
    "Mi-cuit|Poêle très chaude avec un filet d'huile, 30 à 45 secondes par face, bords compris : le sésame dore, la cuisson ne pénètre que sur 2 mm. Le cœur reste rouge et cru.",
    "Trancher|Couteau très affûté, tranches de 1 cm en un seul mouvement de va-et-vient, sans écraser.",
    "Dresser|Riz, légumes, tranches de thon en éventail montrant le cœur rouge, sauce en filet."
  ],
  tips: ["Le mi-cuit exige un poisson très frais vendu « qualité sashimi » : ne faites jamais ce plat avec un thon décongelé banal.", "Le contraste croûte croustillante et cœur fondant est le but : la poêle ne sera jamais trop chaude."]
},
{
  id: "g16", name: "Bouillabaisse simplifiée aux poissons de roche, rouille maison et croûtons", category: "gastronomique",
  diet: [T.SP], equipments: ["base"], prepTime: 40, cookTime: 50, difficulty: 3,
  costPerPerson: 14.0, calories: 760, protein: 44,
  skills: ["Soupe de poisson montée à l'huile", "Rouille (mayonnaise à l'ail et au safran)", "Pocher des poissons par fermeté"],
  ingredients: [i("Filet de rouget", 80), i("Filet de lotte", 100), i("Crevettes décortiquées", 60), i("Fenouil", 100), i("Oignon", 0.5, "pièce"), i("Poireau", 60), i("Tomate", 150), i("Ail", 3, "gousse"), i("Safran", 1, "pincée"), i("Zeste d'orange", 1, "pièce"), i("Concentré de tomate", 1, "càs"), i("Pomme de terre", 120), i("Jaune d'œuf", 0.5, "pièce"), i("Piment d'Espelette", 0.25, "càc"), i("Pain de campagne", 2, "tranche"), i("Huile d'olive", 70, "ml")],
  instructions: [
    "Base|Faire suer oignon, poireau, fenouil émincés et deux gousses d'ail dans 2 cuillères d'huile 10 minutes. Ajouter le concentré, les tomates concassées, le zeste d'orange et la moitié du safran.",
    "Bouillir vivement|Mouiller de {400 ml} d'eau et faire bouillir à gros bouillons 20 minutes. « Bouille-abaisse » : l'ébullition forte émulsionne l'huile dans le bouillon et lui donne son corps.",
    "Pommes de terre|Ajouter les pommes de terre en rondelles épaisses, 15 minutes.",
    "Rouille|Écraser la dernière gousse d'ail, ajouter le jaune, le reste du safran infusé dans une cuillère de bouillon chaud, le piment, sel. Monter au fouet avec l'huile versée en mince filet comme une mayonnaise, en ajoutant une cuillère de pomme de terre cuite écrasée pour la tenue.",
    "Pocher les poissons|Baisser à frémissement. Ajouter la lotte (ferme) 5 minutes, puis les rougets et les crevettes 2 minutes. Les poissons doivent rester entiers.",
    "Croûtons|Griller le pain, le frotter d'ail.",
    "Servir en deux temps|D'abord le bouillon brûlant sur les croûtons tartinés de rouille, puis les poissons et pommes de terre, comme à Marseille."
  ],
  tips: ["Plus les poissons sont variés, plus le bouillon est riche : rascasse, grondin, saint-pierre selon l'arrivage.", "La rouille, c'est « rouillée » par le safran et le piment : une couleur rouille, pas rouge vif."]
},
{
  id: "g17", name: "Chou-fleur rôti entier, sauce tahini-grenade, dukkah maison et herbes", category: "gastronomique",
  diet: [T.SP, T.H, T.SL, T.SG, T.VG, T.VN], equipments: ["base", "four"], prepTime: 25, cookTime: 60, difficulty: 2,
  costPerPerson: 8.0, calories: 580, protein: 18,
  skills: ["Précuire puis rôtir un légume entier", "Dukkah (mélange de noisettes et épices)", "Dressage à partager"],
  ingredients: [i("Chou-fleur", 400), i("Huile d'olive", 35, "ml"), i("Paprika fumé", 1, "càc"), i("Cumin moulu", 1, "càc"), i("Noisettes", 20), i("Graines de sésame", 10), i("Graines de coriandre", 0.5, "càc"), i("Graines de cumin", 0.5, "càc"), i("Tahini", 30), i("Citron", 0.5, "pièce"), i("Ail", 1, "gousse"), i("Grenade", 0.25, "pièce"), i("Mélasse de grenade", 1, "càc"), i("Persil plat", 10), i("Menthe fraîche", 5)],
  instructions: [
    "Précuire|Retirer les feuilles extérieures du chou-fleur (garder les petites tendres), le plonger entier 8 minutes dans une grande eau bouillante très salée. Égoutter tête en bas 10 minutes : il doit être sec.",
    "Rôtir|Badigeonner d'huile mélangée au paprika, au cumin et au sel. Rôtir 40 à 50 minutes à 220 °C en le badigeonnant deux fois : il devient brun profond, presque noir par endroits, et un couteau traverse le cœur sans résistance.",
    "Dukkah|Torréfier séparément noisettes, sésame, graines de coriandre et de cumin à sec. Concasser grossièrement au mortier ou au couteau, saler. C'est un condiment égyptien à saupoudrer.",
    "Sauce|Tahini, jus de citron, ail râpé, sel, puis eau froide jusqu'à une sauce lisse et coulante.",
    "Assaisonnement grenade|Égrainer la grenade, mélanger les grains avec la mélasse.",
    "Dresser|Étaler la sauce tahini en large cercle sur un plat, poser le chou-fleur entier, grains de grenade, dukkah généreux, herbes effeuillées, filet d'huile. On le découpe à table comme un rôti."
  ],
  tips: ["La précuisson à l'eau garantit un cœur tendre ; le four ne sert qu'à caraméliser l'extérieur.", "Un légume peut être la pièce maîtresse d'un repas : c'est toute la philosophie de la cuisine végétale gastronomique."]
},
{
  id: "g18", name: "Entrecôte saisie, beurre maître d'hôtel et pommes Anna", category: "gastronomique",
  diet: [T.SP, T.H, T.SG], equipments: ["base", "four"], prepTime: 30, cookTime: 50, difficulty: 3,
  costPerPerson: 15.0, calories: 980, protein: 48,
  skills: ["Saisir une pièce persillée", "Beurre composé", "Pommes Anna (gâteau de pommes de terre)"],
  ingredients: [i("Entrecôte", 250), i("Beurre", 55), i("Persil plat", 10), i("Échalote", 0.5, "pièce"), i("Citron", 0.25, "pièce"), i("Pomme de terre", 250), i("Thym", 0.5, "càc"), i("Ail", 2, "gousse"), i("Huile neutre", 10, "ml"), i("Roquette", 30)],
  instructions: [
    "Beurre maître d'hôtel|Écraser {25 g} de beurre mou avec le persil et l'échalote hachés très finement, quelques gouttes de citron, sel et poivre. Rouler en boudin dans du film et le mettre au frais : il se taillera en rondelles.",
    "Pommes Anna|Trancher les pommes de terre à 2 mm sans les rincer (l'amidon colle les couches). Beurrer généreusement un petit moule ou une poêle allant au four, disposer les tranches en rosace qui se chevauchent, en badigeonnant chaque couche de beurre fondu, sel et thym. Presser. Cuire 10 minutes sur le feu pour dorer le fond, puis 35 minutes à 200 °C. Démouler à l'envers : un gâteau doré et croustillant.",
    "Préparer la viande|Sortir l'entrecôte 45 minutes avant. L'éponger. Entailler le gras sur le bord tous les 2 cm pour qu'elle ne se courbe pas. Saler généreusement.",
    "Saisir|Poêle en fonte fumante, filet d'huile, entrecôte 2 à 3 minutes par face, puis la tenir à la pince sur la tranche de gras 1 minute pour le faire fondre et griller.",
    "Arroser|Ajouter {10 g} de beurre et l'ail écrasé, arroser 1 minute. Saignant : 50 °C, à point : 56 °C.",
    "Repos|8 minutes sur une grille. Poivrer seulement maintenant : le poivre brûle et devient amer dans la poêle.",
    "Dresser|Trancher contre les fibres en lamelles épaisses, rondelle de beurre maître d'hôtel qui fond dessus, part de pommes Anna, roquette."
  ],
  tips: ["L'entrecôte est persillée : son gras intramusculaire fond à la cuisson et la nourrit, d'où sa tendreté.", "Le beurre maître d'hôtel se congèle en rondelles : un bistrot instantané pour toutes vos grillades."]
}
);


/* ---------- PLATS CLASSIQUES : CUISINE FRANÇAISE, DU MONDE ET BATCH COOKING ---------- */
RECIPES.push(
{
  id: "p17", name: "Bœuf bourguignon mijoté, lardons, champignons et petits oignons", category: "proteine", course: "plat",
  diet: [T.SL], equipments: ["base"], prepTime: 30, cookTime: 180, difficulty: 2,
  costPerPerson: 6.0, calories: 720, protein: 48,
  skills: ["Saisir une viande à braiser par petites quantités", "Singer (lier à la farine)", "Garniture bourguignonne cuite à part"],
  ingredients: [i("Paleron de bœuf", 200), i("Vin rouge", 150, "ml"), i("Lardons", 30), i("Champignons de Paris", 80), i("Petits oignons grelots", 50), i("Carotte", 70), i("Oignon", 0.25, "pièce"), i("Ail", 1, "gousse"), i("Farine de blé", 8), i("Concentré de tomate", 1, "càc"), i("Fond de veau (déshydraté)", 0.5, "càc"), i("Thym", 0.5, "càc"), i("Laurier", 1, "feuille"), i("Huile neutre", 15, "ml"), i("Persil plat", 5)],
  instructions: [
    "Préparer la viande|Couper le paleron en cubes de 5 cm (plus petits, ils se défont pendant le mijotage) et les éponger soigneusement au papier absorbant. Saler juste avant de saisir.",
    "Lardons|Dans une cocotte froide, faire rendre les lardons à feu moyen 5 minutes jusqu'à ce qu'ils soient dorés. Les réserver en gardant leur graisse.",
    "Saisir|Monter le feu, ajouter l'huile et saisir la viande en plusieurs fois, en une seule couche, 2 minutes par face, jusqu'à une croûte brun foncé. Une cocotte trop pleine fait bouillir la viande au lieu de la dorer. Réserver.",
    "Singer|Faire revenir l'oignon émincé et la carotte en rondelles épaisses 5 minutes, ajouter l'ail et le concentré 1 minute. Remettre la viande, saupoudrer de farine et remuer 2 minutes à feu moyen : la farine grille légèrement et liera la sauce sans goût de cru.",
    "Mouiller|Verser le vin en grattant bien les sucs du fond, porter à ébullition 3 minutes pour chasser l'alcool, puis ajouter le fond dissous dans {100 ml} d'eau chaude, le thym et le laurier. Le liquide doit presque couvrir la viande.",
    "Mijoter|Couvrir et laisser frémir 2 h 30 à 3 heures à feu très doux (ou au four à 150 °C), en remuant de temps en temps. La viande est prête quand elle se coupe à la cuillère.",
    "Garniture|30 minutes avant la fin, faire dorer à la poêle les petits oignons épluchés 8 minutes avec un filet d'huile, ajouter les champignons en quartiers 5 minutes, saler. Les ajouter à la cocotte avec les lardons pour les 15 dernières minutes.",
    "Servir|Retirer le laurier, rectifier le sel et le poivre, parsemer de persil. Servir avec des pommes de terre vapeur, une purée ou des pâtes fraîches."
  ],
  tips: ["Le paleron, la macreuse ou le gîte sont faits pour ce plat : un morceau maigre et tendre (rumsteck, filet) deviendrait sec et filandreux.", "Préparé la veille, il est encore meilleur : la graisse figée se retire à la cuillère et la sauce a eu le temps de se poser."]
},
{
  id: "p18", name: "Butter chicken : poulet tandoori en sauce tomate crémeuse au beurre, riz basmati", category: "proteine", course: "plat",
  diet: [T.SP, T.H, T.SG], equipments: ["base", "four"], prepTime: 20, cookTime: 40, difficulty: 2,
  costPerPerson: 3.8, calories: 720, protein: 42,
  skills: ["Marinade au yaourt et aux épices", "Griller avant de mijoter", "Sauce tomate montée au beurre et à la crème"],
  ingredients: [i("Haut de cuisse de poulet désossé", 160), i("Yaourt grec", 40), i("Garam masala", 1.5, "càc"), i("Paprika doux", 1, "càc"), i("Piment d'Espelette", 0.25, "càc"), i("Gingembre frais", 10), i("Ail", 2, "gousse"), i("Citron", 0.25, "pièce"), i("Oignon", 0.25, "pièce"), i("Tomates concassées", 150), i("Beurre", 15), i("Crème liquide 30 %", 40, "ml"), i("Miel", 0.5, "càc"), i("Riz basmati", 65), i("Coriandre fraîche", 5), i("Huile neutre", 10, "ml")],
  instructions: [
    "Mariner|Couper le poulet en gros morceaux. Le mélanger avec le yaourt, la moitié du garam masala, la moitié du paprika, la moitié du gingembre et de l'ail râpés, le jus du citron et du sel. Laisser au moins 30 minutes au frais, idéalement plusieurs heures.",
    "Griller|Préchauffer le four en position gril, au maximum. Étaler le poulet égoutté de l'excès de marinade sur une plaque huilée et le passer 10 à 12 minutes sous le gril en le retournant une fois : les bords doivent noircir par endroits. Il finira de cuire dans la sauce.",
    "Base de sauce|Faire fondre la moitié du beurre avec l'huile à feu moyen, ajouter l'oignon finement haché 6 minutes, puis le reste de gingembre et d'ail 1 minute, le reste des épices et le piment 30 secondes.",
    "Mijoter|Ajouter les tomates et {50 ml} d'eau, cuire 12 minutes. Mixer la sauce si vous voulez la texture lisse du restaurant, ou l'écraser simplement.",
    "Riz|Pendant ce temps, cuire le riz rincé dans 1,5 fois son volume d'eau salée, couvert, 12 minutes à feu très doux, puis 5 minutes de repos.",
    "Finir|Ajouter le poulet grillé, la crème et le miel à la sauce, mijoter 8 minutes à feu doux. Hors du feu, incorporer le reste du beurre froid : la sauce devient brillante et veloutée. Goûter, saler. Servir avec le riz et la coriandre."
  ],
  tips: ["Le passage sous le gril donne le goût fumé du four tandoor : ne le sautez pas, c'est ce qui distingue ce plat d'un simple poulet à la crème.", "Le haut de cuisse supporte le double passage gril puis sauce sans sécher, contrairement au blanc."]
},
{
  id: "s17", name: "Poulet basquaise aux poivrons, tomates et piment d'Espelette, riz blanc", category: "sain", course: "plat",
  diet: [T.SP, T.H, T.SL, T.SG], equipments: ["base"], prepTime: 20, cookTime: 50, difficulty: 1,
  costPerPerson: 3.6, calories: 620, protein: 40,
  skills: ["Piperade (poivrons fondus)", "Saisir puis mijoter une volaille", "Dégraisser une sauce"],
  ingredients: [i("Haut de cuisse de poulet", 2, "pièce"), i("Poivron rouge", 1, "pièce"), i("Oignon", 0.5, "pièce"), i("Ail", 2, "gousse"), i("Tomates concassées", 150), i("Piment d'Espelette", 0.5, "càc"), i("Thym", 0.5, "càc"), i("Laurier", 1, "feuille"), i("Huile d'olive", 15, "ml"), i("Riz basmati", 65), i("Persil plat", 5)],
  instructions: [
    "Dorer le poulet|Éponger les hauts de cuisse, les saler et les faire dorer côté peau 8 minutes dans l'huile, à feu moyen, dans une sauteuse, puis 3 minutes de l'autre côté. Réserver et retirer une partie de la graisse rendue.",
    "Piperade|Dans la même sauteuse, faire fondre l'oignon et les poivrons en lanières 12 minutes à feu moyen en remuant : ils doivent devenir souples et légèrement confits. Ajouter l'ail 1 minute.",
    "Mijoter|Ajouter les tomates, le thym, le laurier, la moitié du piment et un demi-verre d'eau. Remettre le poulet, peau vers le haut et hors de la sauce. Couvrir et cuire 30 minutes à feu doux.",
    "Riz|Cuire le riz rincé dans 1,5 fois son volume d'eau salée, couvert, 12 minutes à feu très doux, puis 5 minutes de repos.",
    "Finir|Retirer le couvercle les 5 dernières minutes pour réduire la sauce. Le poulet est cuit quand le jus est clair près de l'os. Rectifier le sel, ajouter le reste du piment et le persil. Servir sur le riz."
  ],
  tips: ["Le piment d'Espelette s'ajoute en deux fois : une partie cuit avec la sauce, l'autre en finition pour garder son parfum fruité.", "Laisser la peau hors de la sauce pendant le mijotage l'empêche de devenir molle."]
},
{
  id: "m17", name: "Soupe au pistou provençale, légumes d'été et haricots blancs", category: "mediterraneen", course: "plat",
  diet: [T.SP, T.H, T.VG], equipments: ["base"], prepTime: 30, cookTime: 40, difficulty: 1,
  costPerPerson: 3.0, calories: 520, protein: 20,
  skills: ["Soupe-repas de légumes", "Pistou au mortier ou au couteau", "Ordre d'ajout des légumes"],
  ingredients: [i("Haricots blancs (boîte)", 100), i("Haricots verts", 70), i("Courgette", 100), i("Pomme de terre", 80), i("Carotte", 60), i("Tomate", 80), i("Oignon", 0.25, "pièce"), i("Ditalini", 30), i("Basilic frais", 15), i("Ail", 2, "gousse"), i("Parmesan", 20), i("Huile d'olive", 30, "ml")],
  instructions: [
    "Tailler|Couper carotte, pomme de terre et courgette en dés de 1 cm, les haricots verts en tronçons de 2 cm, l'oignon en petits dés, la tomate en morceaux.",
    "Base|Faire suer l'oignon dans un filet d'huile 5 minutes, ajouter carotte, pomme de terre et tomate, puis {400 ml} d'eau et du sel. Frémir 15 minutes.",
    "Légumes tendres|Ajouter les haricots verts et la courgette, cuire 10 minutes, puis les pâtes et les haricots blancs rincés, encore 10 minutes. Les pâtes doivent être tendres et la soupe épaisse : ajouter de l'eau si besoin.",
    "Pistou|Écraser l'ail avec une pincée de gros sel au mortier (ou le hacher très finement), ajouter le basilic et piler, puis le parmesan râpé et le reste de l'huile en filet jusqu'à une pommade verte.",
    "Servir|Couper le feu, laisser tiédir 2 minutes, puis servir avec une cuillère de pistou par bol, à mélanger à table. Cuit, le basilic perdrait son parfum."
  ],
  tips: ["Le pistou provençal ne contient pas de pignons, contrairement au pesto génois : ail, basilic, huile et fromage suffisent.", "La soupe se garde 3 jours et se congèle sans les pâtes ; le pistou se conserve à part, couvert d'un film d'huile."]
},
{
  id: "m18", name: "Couscous au poulet et légumes, bouillon aux épices et semoule beurrée", category: "mediterraneen", course: "plat",
  diet: [T.SP, T.H], equipments: ["base"], prepTime: 30, cookTime: 60, difficulty: 2,
  costPerPerson: 3.7, calories: 740, protein: 40,
  skills: ["Bouillon épicé maghrébin", "Ajout des légumes par temps de cuisson", "Rouler et aérer une semoule"],
  ingredients: [i("Cuisse de poulet", 1, "pièce"), i("Oignon", 0.5, "pièce"), i("Carotte", 80), i("Navet", 80), i("Courgette", 100), i("Pois chiches (boîte)", 60), i("Tomates concassées", 80), i("Concentré de tomate", 1, "càc"), i("Ras el hanout", 1, "càc"), i("Curcuma", 0.25, "càc"), i("Cannelle", 0.25, "càc"), i("Coriandre fraîche", 5), i("Persil plat", 5), i("Semoule", 75), i("Beurre", 10), i("Huile d'olive", 15, "ml"), i("Harissa", 0.5, "càc")],
  instructions: [
    "Bouillon|Dans une grande marmite, faire revenir le poulet salé et l'oignon émincé dans l'huile 6 minutes. Ajouter le concentré, le ras el hanout, le curcuma et la cannelle 1 minute, puis les tomates et {500 ml} d'eau. Ajouter les tiges de coriandre et de persil ficelées. Frémir 20 minutes.",
    "Légumes durs|Ajouter les carottes et les navets coupés en gros tronçons, cuire 20 minutes.",
    "Légumes tendres|Ajouter la courgette en gros tronçons et les pois chiches rincés, cuire 12 à 15 minutes : les légumes doivent être fondants mais entiers. Saler, retirer le bouquet d'herbes.",
    "Semoule|Verser la semoule dans un saladier, l'arroser d'un filet d'huile et du sel, frotter entre les mains pour enrober chaque grain. Ajouter le même volume d'eau bouillante (ou de bouillon), couvrir 5 minutes, puis égrainer à la fourchette avec le beurre en dés.",
    "Sauce relevée|Délayer la harissa dans une louche de bouillon : chacun en ajoute selon son goût.",
    "Servir|Semoule au fond, légumes et poulet dessus, bouillon dans un bol à part, herbes ciselées."
  ],
  tips: ["Ajouter les légumes en deux temps évite d'avoir des carottes crues et des courgettes en purée dans la même marmite.", "Enrober la semoule d'huile avant l'eau empêche les grains de coller entre eux."]
},
{
  id: "x17", name: "Poulet teriyaki laqué minute, riz et brocoli", category: "express", course: "plat",
  diet: [T.SP, T.H, T.SL], equipments: ["base"], prepTime: 5, cookTime: 15, difficulty: 1,
  costPerPerson: 3.3, calories: 640, protein: 38,
  skills: ["Sauce teriyaki maison", "Laquer à la poêle", "Cuisson simultanée"],
  ingredients: [i("Haut de cuisse de poulet désossé", 150), i("Sauce soja", 25, "ml"), i("Miel", 2, "càc"), i("Vinaigre de riz", 1, "càc"), i("Gingembre frais", 5), i("Ail", 1, "gousse"), i("Fécule de maïs", 2), i("Riz jasmin", 70), i("Brocoli", 120), i("Graines de sésame", 5), i("Oignon vert", 1, "pièce"), i("Huile neutre", 10, "ml")],
  instructions: [
    "Riz|Lancer en premier le riz rincé avec 1,3 fois son volume d'eau, couvert, 12 minutes à feu très doux, puis 5 minutes de repos.",
    "Sauce|Mélanger sauce soja, miel, vinaigre de riz, gingembre et ail râpés, la fécule et 2 cuillères à soupe d'eau.",
    "Brocoli|Cuire les bouquets 3 minutes à l'eau bouillante salée ou à la vapeur : ils doivent rester croquants.",
    "Saisir|Poêle chaude avec l'huile, poser le poulet côté peau (ou côté lisse) et le laisser dorer 5 minutes sans le bouger, retourner et cuire 4 minutes.",
    "Laquer|Baisser le feu, verser la sauce et retourner le poulet dedans 1 à 2 minutes : elle épaissit, réduit et devient sirupeuse. Couper le feu dès qu'elle nappe, sinon le miel brûle.",
    "Servir|Trancher le poulet, le poser sur le riz avec le brocoli, napper du reste de sauce, parsemer de sésame et d'oignon vert."
  ],
  tips: ["Une teriyaki japonaise se fait avec du mirin et du saké ; le miel et le vinaigre de riz donnent un équilibre proche sans alcool.", "Remuez la sauce juste avant de la verser : la fécule se dépose au fond du bol."]
},
{
  id: "x18", name: "Spaghetti aglio, olio e peperoncino (ail, huile, piment) et persil", category: "express", course: "plat",
  diet: [T.SP, T.H, T.SL, T.VG, T.VN], equipments: ["base"], prepTime: 3, cookTime: 12, difficulty: 2,
  costPerPerson: 1.1, calories: 600, protein: 15,
  skills: ["Infuser l'ail sans le brûler", "Émulsion huile-eau de cuisson", "Plat de placard"],
  ingredients: [i("Spaghetti", 100), i("Ail", 3, "gousse"), i("Piment d'Espelette", 0.5, "càc"), i("Huile d'olive", 30, "ml"), i("Persil plat", 8)],
  instructions: [
    "Pâtes|Cuire les spaghetti dans une eau salée, 1 minute de moins que le temps du paquet. Garder un grand verre d'eau de cuisson.",
    "Infuser|Pendant ce temps, mettre l'huile, l'ail en fines lamelles et le piment dans une grande poêle froide. Chauffer à feu doux : l'ail doit frémir 3 à 4 minutes et devenir à peine doré. Brun, il devient amer : mieux vaut recommencer.",
    "Émulsionner|Verser une demi-louche d'eau de cuisson dans la poêle (attention aux projections), puis les spaghetti égouttés. Remuer vivement 1 à 2 minutes à feu moyen en ajoutant de l'eau par petites touches : l'huile et l'amidon forment une sauce légère qui enrobe les pâtes au lieu de les graisser.",
    "Servir|Ajouter le persil ciselé, goûter, saler si besoin et servir aussitôt."
  ],
  tips: ["Le plat napolitain le plus simple, et le plus révélateur : avec si peu d'ingrédients, la qualité de l'huile et la cuisson de l'ail font tout.", "Pas de parmesan dans la version traditionnelle ; une chapelure dorée à l'huile le remplace si vous voulez du croquant."]
},
{
  id: "e19", name: "Quiche lorraine à la crème et aux lardons, salade verte", category: "economique", course: "plat",
  diet: [], equipments: ["base", "four"], prepTime: 20, cookTime: 45, difficulty: 2,
  costPerPerson: 2.4, calories: 640, protein: 22,
  skills: ["Cuire une pâte à blanc", "Appareil à quiche", "Cuisson d'une crème prise"],
  ingredients: [i("Pâte brisée", 0.17, "pièce"), i("Lardons", 35), i("Œuf", 0.5, "pièce"), i("Crème liquide 30 %", 40, "ml"), i("Lait", 40, "ml"), i("Muscade", 0.1, "càc"), i("Salade verte", 50), i("Moutarde", 0.5, "càc"), i("Vinaigre de cidre", 1, "càc"), i("Huile d'olive", 10, "ml")],
  instructions: [
    "Cuire à blanc|Préchauffer le four à 180 °C. Foncer un moule de 24 cm avec la pâte (un rouleau pour 6 parts), piquer le fond à la fourchette, couvrir de papier cuisson et de légumes secs. Cuire 15 minutes, retirer papier et poids, puis 5 minutes de plus : le fond restera croustillant sous la crème.",
    "Lardons|Faire revenir les lardons à sec 5 minutes dans une poêle, les égoutter sur du papier absorbant.",
    "Appareil|Battre les œufs avec la crème, le lait, la muscade et du poivre. Saler très peu : les lardons le sont déjà.",
    "Cuire|Répartir les lardons sur le fond de tarte, verser l'appareil et enfourner 25 à 30 minutes. La quiche est prête quand elle est dorée et que le centre tremble à peine.",
    "Reposer|Laisser tiédir 10 minutes avant de couper : la crème finit de prendre et les parts se tiennent.",
    "Salade|Vinaigrette moutarde, vinaigre, huile, sel. Assaisonner au dernier moment."
  ],
  tips: ["La quiche lorraine d'origine ne contient pas de fromage : seulement des lardons, des œufs et de la crème.", "Un centre qui tremble encore légèrement à la sortie du four donne une crème fondante ; trop cuite, elle devient granuleuse et rend de l'eau."]
},
{
  id: "e20", name: "Endives au jambon gratinées, béchamel au comté", category: "economique", course: "plat",
  diet: [T.SG], equipments: ["base", "four"], prepTime: 20, cookTime: 45, difficulty: 2,
  costPerPerson: 3.1, calories: 560, protein: 30,
  skills: ["Braiser des endives pour retirer leur eau", "Béchamel", "Gratiner"],
  ingredients: [i("Endive", 300), i("Jambon blanc", 2, "tranche"), i("Citron", 0.25, "pièce"), i("Sucre", 0.5, "càc"), i("Beurre", 20), i("Fécule de maïs", 10), i("Lait", 200, "ml"), i("Muscade", 0.25, "càc"), i("Comté", 30)],
  instructions: [
    "Braiser les endives|Retirer les feuilles abîmées et creuser un petit cône à la base pour enlever une partie de l'amertume. Les cuire entières à feu moyen dans une sauteuse avec {10 g} de beurre, le jus du citron, le sucre et une pincée de sel, à couvert 15 minutes, puis à découvert 5 minutes pour les dorer légèrement.",
    "Égoutter|Les laisser égoutter dans une passoire 10 minutes en les pressant doucement : une endive pleine d'eau donne un gratin noyé.",
    "Béchamel sans gluten|Délayer la fécule dans un peu de lait froid. Chauffer le reste du lait avec le reste du beurre, verser la fécule délayée en fouettant et cuire 2 minutes jusqu'à épaississement. Saler, poivrer, muscade, la moitié du comté râpé.",
    "Rouler|Préchauffer le four à 200 °C. Enrouler chaque endive dans une tranche de jambon et les serrer dans un plat beurré.",
    "Gratiner|Napper de béchamel, parsemer du reste de comté et cuire 20 minutes jusqu'à ce que le dessus soit doré et bouillonnant."
  ],
  tips: ["La fécule remplace le roux de farine et rend la béchamel sans gluten, sans changer le goût.", "Le sucre et le citron au braisage équilibrent l'amertume naturelle de l'endive."]
},
{
  id: "e21", name: "Moules marinières au vin blanc, échalote et persil, pain grillé", category: "economique", course: "plat",
  diet: [T.SP], equipments: ["base"], prepTime: 15, cookTime: 10, difficulty: 1,
  costPerPerson: 3.6, calories: 480, protein: 32,
  skills: ["Trier et nettoyer des moules", "Cuisson à l'étuvée", "Jus de cuisson réduit au beurre"],
  ingredients: [i("Moules", 500), i("Échalote", 1, "pièce"), i("Ail", 1, "gousse"), i("Vin blanc", 60, "ml"), i("Beurre", 15), i("Thym", 0.25, "càc"), i("Laurier", 0.5, "feuille"), i("Persil plat", 10), i("Pain de campagne", 1, "tranche")],
  instructions: [
    "Trier|Rincer les moules à l'eau froide en les frottant, retirer les filaments (le byssus) en tirant vers la pointe. Jeter les moules cassées et celles qui restent ouvertes après une petite tape sur le plan de travail : elles sont mortes.",
    "Aromates|Dans une grande cocotte, faire suer l'échalote ciselée et l'ail haché dans la moitié du beurre 2 minutes, sans coloration.",
    "Étuver|Monter le feu au maximum, ajouter le vin, le thym, le laurier, puis les moules. Couvrir et cuire 4 à 6 minutes en secouant la cocotte deux fois : elles s'ouvrent sous l'effet de la vapeur.",
    "Vérifier|Dès que toutes les moules sont ouvertes, les sortir à l'écumoire dans des bols chauds. Jeter celles qui sont restées fermées.",
    "Jus|Laisser reposer le jus 1 minute (le sable tombe au fond), en verser le dessus dans une petite casserole, faire bouillir 1 minute et monter avec le reste du beurre. Ajouter le persil ciselé et poivrer, sans saler : l'eau des moules l'est assez.",
    "Servir|Napper les moules de jus, servir avec le pain grillé pour saucer."
  ],
  tips: ["Une moule trop cuite devient caoutchouteuse et se détache de sa coquille : retirez-les dès l'ouverture.", "Avec des frites, c'est le moules-frites belge et nordiste : comptez alors 400 g de moules par personne."]
},
{
  id: "e22", name: "Galettes de sarrasin complètes (jambon, œuf, fromage) et salade", category: "economique", course: "plat",
  diet: [T.SG], equipments: ["base"], prepTime: 15, cookTime: 20, difficulty: 2,
  costPerPerson: 2.9, calories: 760, protein: 38,
  skills: ["Pâte à galette de sarrasin", "Étaler une galette à la poêle", "Plier une complète"],
  ingredients: [i("Farine de sarrasin", 70), i("Œuf", 2, "pièce"), i("Jambon blanc", 2, "tranche"), i("Emmental râpé", 50), i("Beurre", 15), i("Salade verte", 40), i("Vinaigre de cidre", 1, "càc"), i("Huile d'olive", 10, "ml")],
  instructions: [
    "Pâte|Mélanger la farine de sarrasin avec une bonne pincée de sel, verser {160 ml} d'eau froide petit à petit en fouettant, jusqu'à une pâte lisse et fluide comme une crème liquide. Laisser reposer au moins 1 heure au frais (idéalement une nuit) : la pâte s'épaissit, la ramener à la bonne consistance avec un peu d'eau.",
    "Poêle|Chauffer une grande poêle antiadhésive à feu moyen-vif et la graisser au papier absorbant imbibé de beurre fondu. Elle doit être chaude : une goutte d'eau y danse.",
    "Cuire la galette|Verser une petite louche de pâte en inclinant la poêle pour couvrir tout le fond d'une couche fine. Cuire 2 minutes jusqu'à ce que les bords dorent et se décollent.",
    "Garnir|Retourner la galette, baisser le feu, parsemer d'emmental, poser le jambon et casser un œuf au centre. Couvrir 2 à 3 minutes, le temps que le blanc prenne.",
    "Plier|Rabattre les quatre bords vers le centre pour former un carré en laissant le jaune visible, poser une noisette de beurre sur les bords. Glisser sur l'assiette.",
    "Servir|Deux galettes par personne, avec la salade assaisonnée de vinaigre, huile et sel."
  ],
  tips: ["Le sarrasin ne contient pas de gluten, mais beaucoup de farines sont moulues avec du blé : vérifiez la mention « sans gluten » sur le paquet si c'est nécessaire.", "La première galette rate presque toujours : elle sert à régler la chaleur de la poêle."]
}
);

/* ---------- NOUVEAUTÉS : PLATS DU MONDE ET CLASSIQUES QU'ON NE FAIT PAS ASSEZ ---------- */
RECIPES.push(
{
  id: "e23", name: "Okonomiyaki au chou et aux crevettes, sauce okonomi maison et mayonnaise", category: "economique", course: "plat",
  diet: [T.SP, T.SL], equipments: ["base"], prepTime: 15, cookTime: 15, difficulty: 1,
  costPerPerson: 2.82, calories: 560, protein: 26,
  skills: ["Pâte liée au chou émincé", "Cuire une galette épaisse à la poêle", "Sauce sucrée-salée express"],
  ingredients: [i("Chou blanc", 150), i("Farine de blé", 45), i("Œuf", 1, "pièce"), i("Crevettes décortiquées", 60), i("Oignon vert", 1, "pièce"), i("Gingembre frais", 3), i("Ketchup", 15), i("Sauce soja", 10, "ml"), i("Miel", 0.5, "càc"), i("Mayonnaise", 15), i("Graines de sésame", 3), i("Huile neutre", 15, "ml")],
  instructions: [
    "Émincer|Retirer le trognon du chou et l'émincer très finement, en lanières de 2 à 3 mm : plus il est fin, mieux la galette se tient. Émincer l'oignon vert en gardant un peu de vert pour la fin, râper le gingembre, couper les crevettes en morceaux.",
    "Pâte|Fouetter la farine avec l'œuf, {60 ml} d'eau froide et une pincée de sel jusqu'à une pâte lisse et épaisse. Ajouter le chou, l'oignon vert, le gingembre et les crevettes, mélanger : la pâte doit juste enrober le chou, pas le noyer.",
    "Première face|Chauffer la moitié de l'huile dans une poêle à feu moyen. Verser la préparation et former une galette de 2 cm d'épaisseur. Couvrir et cuire 6 à 7 minutes sans y toucher, jusqu'à ce que le dessous soit bien doré.",
    "Retourner|Faire glisser la galette sur une assiette, ajouter le reste d'huile dans la poêle, puis retourner la galette dedans. Cuire encore 6 minutes à couvert : le chou finit de cuire à la vapeur et devient fondant.",
    "Sauce|Mélanger le ketchup, la sauce soja et le miel : c'est une version maison de la sauce okonomi, épaisse et sucrée-salée.",
    "Servir|Badigeonner le dessus de sauce, tracer des zigzags de mayonnaise, parsemer de sésame et du vert d'oignon. Couper en parts comme une pizza."
  ],
  tips: ["Okonomi signifie « ce que vous aimez » : la base chou, œuf et farine accepte des restes de poulet, des champignons ou du fromage.", "Une galette par personne : une galette géante se retourne mal. Pour 4, cuisez-les deux par deux dans deux poêles ou l'une après l'autre."]
},
{
  id: "e24", name: "Croziflette au reblochon, oignons fondants et dés de dinde fumée, salade verte", category: "economique", course: "plat",
  diet: [T.SP, T.H], equipments: ["base", "four"], prepTime: 15, cookTime: 35, difficulty: 1,
  costPerPerson: 3.21, calories: 850, protein: 37,
  skills: ["Cuire des crozets", "Faire fondre des oignons", "Gratiner un fromage à croûte"],
  ingredients: [i("Crozets", 90), i("Reblochon", 80), i("Dés de dinde fumée", 50), i("Oignon", 0.5, "pièce"), i("Crème fraîche épaisse", 30), i("Beurre", 5), i("Salade verte", 40), i("Vinaigre de cidre", 1, "càc"), i("Moutarde", 0.5, "càc"), i("Huile d'olive", 10, "ml")],
  instructions: [
    "Crozets|Cuire les crozets 15 à 20 minutes dans une grande casserole d'eau bouillante salée : ces petits carrés de pâte savoyarde cuisent plus longtemps que des pâtes classiques. Les égoutter en gardant un peu d'eau de cuisson.",
    "Oignons|Pendant ce temps, faire fondre l'oignon émincé dans le beurre 8 minutes à feu moyen, puis ajouter les dés de dinde fumée et les dorer 3 minutes.",
    "Mélanger|Préchauffer le four à 200 °C. Mélanger les crozets avec les oignons, la dinde et la crème fraîche, poivrer et saler très peu : le reblochon et la dinde fumée le sont déjà. Détendre avec une cuillère d'eau de cuisson si le mélange est compact.",
    "Reblochon|Verser dans un plat à gratin. Couper le reblochon en deux dans l'épaisseur, sans retirer la croûte, et poser les morceaux croûte vers le haut sur les crozets.",
    "Gratiner|Enfourner 15 minutes, jusqu'à ce que le fromage ait coulé et que le dessus soit doré et bouillonnant.",
    "Salade|Vinaigrette moutarde, vinaigre, huile, sel. Assaisonner la salade au dernier moment et la servir à côté : son acidité équilibre la richesse du plat."
  ],
  tips: ["On garde la croûte du reblochon : elle fond, dore et porte une bonne partie du goût.", "Les crozets au sarrasin sont les plus courants ; ils contiennent aussi du blé, ce plat n'est donc pas sans gluten."]
},
{
  id: "f17", name: "Lahmacun : galettes fines au bœuf épicé, salade d'oignon au sumac et citron", category: "fastfood", course: "plat",
  diet: [T.SP, T.H, T.SL], equipments: ["base", "four"], prepTime: 30, cookTime: 15, difficulty: 2,
  costPerPerson: 2.98, calories: 690, protein: 33,
  skills: ["Pâte sans levure étalée très fine", "Garniture crue cuite sur la pâte", "Cuisson sur plaque très chaude"],
  ingredients: [i("Farine de blé", 90), i("Huile d'olive", 20, "ml"), i("Bœuf haché 15 % MG", 100), i("Oignon", 0.25, "pièce"), i("Poivron rouge", 0.25, "pièce"), i("Tomate", 60), i("Concentré de tomate", 1, "càc"), i("Ail", 1, "gousse"), i("Paprika doux", 0.5, "càc"), i("Cumin moulu", 0.25, "càc"), i("Piment d'Espelette", 0.25, "càc"), i("Persil plat", 10), i("Oignon rouge", 0.25, "pièce"), i("Sumac", 0.5, "càc"), i("Citron", 0.5, "pièce")],
  instructions: [
    "Pâte|Mélanger la farine, une pincée de sel, la moitié de l'huile et {50 ml} d'eau tiède, pétrir 5 minutes jusqu'à une pâte souple et lisse. Couvrir et laisser reposer 15 minutes : le gluten se détend et la pâte s'étalera sans se rétracter.",
    "Garniture|Hacher très finement l'oignon, le poivron, l'ail et la moitié du persil (ou les mixer quelques secondes), ajouter la tomate en petits dés, le concentré, les épices et du sel, puis la viande. Malaxer à la main jusqu'à une farce fine et homogène : elle cuira en même temps que la pâte.",
    "Four|Préchauffer le four à 250 °C, ou au maximum, avec la plaque à l'intérieur : la plaque brûlante saisit le dessous de la pâte comme la sole d'un four à pain.",
    "Étaler|Diviser la pâte en deux boules par personne et les étaler en disques très fins, d'à peine 2 mm, sur du papier cuisson. Répartir la farce en couche fine jusqu'aux bords, en appuyant avec le dos d'une cuillère.",
    "Cuire|Glisser les galettes avec leur papier sur la plaque chaude et cuire 7 à 9 minutes : les bords dorent, la viande est cuite, mais la pâte doit rester souple.",
    "Salade et service|Émincer l'oignon rouge très finement, le mélanger avec le sumac, le reste du persil et un peu de jus de citron. Garnir chaque lahmacun de salade, arroser de citron, rouler et manger avec les mains."
  ],
  tips: ["La viande se pose crue et en couche fine : trop épaisse, elle rend son eau et détrempe la pâte.", "Le lahmacun doit pouvoir se rouler : sorti trop tard, il devient un biscuit cassant."]
},
{
  id: "m19", name: "Bricks au thon, œuf coulant, câpres et persil, salade citronnée", category: "mediterraneen", course: "plat",
  diet: [T.SP, T.H, T.SL], equipments: ["base"], prepTime: 20, cookTime: 20, difficulty: 2,
  costPerPerson: 3.05, calories: 620, protein: 30,
  skills: ["Plier une feuille de brick", "Friture plate à la poêle", "Garder un jaune coulant"],
  ingredients: [i("Feuilles de brick", 2, "pièce"), i("Thon au naturel (boîte)", 60), i("Œuf", 2, "pièce"), i("Pomme de terre", 80), i("Persil plat", 8), i("Câpres", 1, "càc"), i("Oignon", 0.1, "pièce"), i("Harissa", 0.25, "càc"), i("Citron", 0.5, "pièce"), i("Huile neutre", 40, "ml"), i("Salade verte", 50), i("Huile d'olive", 10, "ml")],
  instructions: [
    "Pomme de terre|Cuire la pomme de terre épluchée et coupée en morceaux 12 minutes à l'eau salée, l'égoutter et l'écraser à la fourchette.",
    "Farce|Mélanger la purée avec le thon émietté, le persil ciselé, les câpres hachées, l'oignon très finement haché et la harissa. Poivrer, saler peu.",
    "Garnir|Pour chaque brick : poser une feuille à plat et déposer la moitié de la farce sur une moitié de la feuille, en formant un nid. Casser un œuf au centre du nid.",
    "Plier|Rabattre aussitôt l'autre moitié de la feuille pour former un demi-cercle, sans appuyer sur l'œuf, et glisser la brick dans la poêle sans attendre : au contact de l'œuf, la feuille ramollit vite.",
    "Frire|Chauffer l'huile neutre à feu moyen-vif (un morceau de feuille doit grésiller). Cuire chaque brick 1 min 30 à 2 minutes par face en arrosant le dessus d'huile, jusqu'à ce qu'elle soit dorée : le blanc prend, le jaune reste coulant. Égoutter sur du papier absorbant.",
    "Servir|Assaisonner la salade avec l'huile d'olive, une partie du jus de citron et du sel. Servir les bricks bien chaudes avec la salade et le reste du citron en quartiers."
  ],
  tips: ["Garnissez chaque brick juste avant de la cuire : une brick qui attend se détrempe et se déchire.", "Pour un jaune cuit, prolongez la cuisson à feu plus doux ; mais c'est le jaune coulant qui fait la brick tunisienne."]
},
{
  id: "x19", name: "Gratin de ravioles du Dauphiné à la crème et au comté, salade verte", category: "express", course: "plat",
  diet: [T.SP, T.H, T.VG], equipments: ["base", "four"], prepTime: 5, cookTime: 15, difficulty: 1,
  costPerPerson: 3.75, calories: 640, protein: 24,
  skills: ["Cuire des pâtes fraîches directement au four", "Gratiner"],
  ingredients: [i("Ravioles du Dauphiné", 140), i("Crème liquide 30 %", 60, "ml"), i("Comté", 25), i("Muscade", 0.1, "càc"), i("Ail", 0.5, "gousse"), i("Ciboulette", 3), i("Salade verte", 50), i("Vinaigre de cidre", 1, "càc"), i("Moutarde", 0.5, "càc"), i("Huile d'olive", 10, "ml")],
  instructions: [
    "Préchauffer|Préchauffer le four à 220 °C, en chaleur tournante ou grill ventilé. Frotter un plat à gratin avec la demi-gousse d'ail coupée.",
    "Monter|Détacher les ravioles des plaques en petits groupes et les répartir en couches dans le plat. Elles se mettent crues : elles cuisent en quelques minutes dans la crème.",
    "Crème|Assaisonner la crème de poivre, d'une pincée de sel et de muscade, la verser sur les ravioles et parsemer de comté râpé.",
    "Gratiner|Enfourner 12 à 15 minutes, jusqu'à ce que la crème bouillonne et que le dessus soit doré par endroits.",
    "Servir|Parsemer de ciboulette ciselée. Servir avec la salade assaisonnée d'une vinaigrette moutarde, vinaigre, huile."
  ],
  tips: ["Les ravioles du Dauphiné sont farcies au comté, au fromage blanc et au persil : salez à peine.", "Surgelées, elles se mettent dans le plat sans décongélation, avec 3 minutes de cuisson en plus."]
},
{
  id: "e25", name: "Poulet yassa : poulet mariné au citron et à la moutarde, oignons fondants, riz blanc", category: "economique", course: "plat",
  diet: [T.SP, T.H, T.SL], equipments: ["base"], prepTime: 20, cookTime: 50, difficulty: 1,
  costPerPerson: 3.88, calories: 690, protein: 40,
  skills: ["Marinade acide aux oignons", "Faire confire des oignons", "Dorer puis mijoter une volaille"],
  ingredients: [i("Haut de cuisse de poulet", 2, "pièce"), i("Oignon", 1.5, "pièce"), i("Citron", 1, "pièce"), i("Moutarde", 2, "càc"), i("Ail", 2, "gousse"), i("Bouillon de volaille (cube)", 0.25, "pièce"), i("Piment d'Espelette", 0.25, "càc"), i("Laurier", 1, "feuille"), i("Olives vertes", 20), i("Huile neutre", 20, "ml"), i("Riz basmati", 70)],
  instructions: [
    "Mariner|Émincer les oignons en demi-rondelles. Dans un saladier, mélanger le jus du citron, la moutarde, l'ail écrasé, le piment, la moitié de l'huile, du sel et du poivre. Ajouter le poulet et les oignons, bien enrober et laisser mariner au moins 1 heure au frais, idéalement une nuit.",
    "Dorer le poulet|Sortir le poulet de la marinade et l'égoutter. Le faire dorer côté peau 8 minutes dans une cocotte avec le reste d'huile, puis 3 minutes de l'autre côté. Réserver.",
    "Oignons|Égoutter les oignons en gardant le jus de marinade et les faire fondre dans la cocotte 15 minutes à feu moyen en remuant : ils doivent devenir dorés et confits. C'est le cœur du yassa.",
    "Mijoter|Verser le jus de marinade, le bouillon émietté dans {100 ml} d'eau et le laurier. Remettre le poulet, couvrir et laisser mijoter 25 minutes à feu doux. Ajouter les olives les 5 dernières minutes.",
    "Riz|Pendant ce temps, cuire le riz rincé dans 1,5 fois son volume d'eau salée, couvert, 12 minutes à feu très doux, puis 5 minutes de repos.",
    "Servir|Goûter la sauce : elle doit être acidulée et légèrement piquante. Rectifier avec un trait de citron ou une pointe de moutarde. Servir le poulet et les oignons sur le riz."
  ],
  tips: ["La quantité d'oignons surprend : ils réduisent de moitié et forment la sauce. N'en mettez pas moins.", "Une nuit de marinade change le plat : le citron attendrit le poulet et les oignons s'imprègnent de moutarde."]
},
{
  id: "s18", name: "Moqueca : poisson blanc mijoté au lait de coco, poivron, tomate et citron vert, riz blanc", category: "sain", course: "plat",
  diet: [T.SP, T.H, T.SL, T.SG], equipments: ["base"], prepTime: 15, cookTime: 25, difficulty: 1,
  costPerPerson: 5.28, calories: 600, protein: 33,
  skills: ["Mariner un poisson au citron vert", "Pocher un poisson dans sa sauce", "Équilibrer acidité et lait de coco"],
  ingredients: [i("Filet de colin", 150), i("Citron vert", 1, "pièce"), i("Ail", 1, "gousse"), i("Oignon", 0.5, "pièce"), i("Poivron rouge", 0.5, "pièce"), i("Tomate", 100), i("Lait de coco", 100, "ml"), i("Paprika doux", 1, "càc"), i("Piment d'Espelette", 0.25, "càc"), i("Coriandre fraîche", 5), i("Huile d'olive", 15, "ml"), i("Riz basmati", 65)],
  instructions: [
    "Mariner|Couper le poisson en gros morceaux de 4 cm, les mélanger avec le jus d'un demi-citron vert, l'ail écrasé, du sel et du poivre. Laisser 15 minutes au frais, pas plus : l'acidité commence à « cuire » la chair.",
    "Riz|Cuire le riz rincé dans 1,5 fois son volume d'eau salée, couvert, 12 minutes à feu très doux, puis 5 minutes de repos.",
    "Base|Dans une sauteuse, faire revenir l'oignon et le poivron émincés dans l'huile 6 minutes à feu moyen. Ajouter le paprika et le piment 30 secondes, puis la tomate en dés, et cuire 5 minutes.",
    "Mijoter|Verser le lait de coco, saler et porter à frémissement. Poser les morceaux de poisson dans la sauce avec leur marinade, couvrir et cuire 6 à 8 minutes à feu doux sans remuer : le poisson est cuit quand il se détache en lamelles.",
    "Finir|Arroser du reste de jus de citron vert et parsemer de coriandre. Servir avec le riz."
  ],
  tips: ["La moqueca de Bahia se cuisine à l'huile de palme rouge (dendê), qui lui donne sa couleur ; le paprika la remplace ici.", "Une fois le poisson ajouté, ne remuez plus : secouez simplement la sauteuse pour que les morceaux restent entiers."]
},
{
  id: "s19", name: "Khao man gai : poulet poché, riz cuit dans son bouillon, sauce gingembre-soja", category: "sain", course: "plat",
  diet: [T.SP, T.H, T.SL], equipments: ["base"], prepTime: 15, cookTime: 50, difficulty: 2,
  costPerPerson: 3.78, calories: 680, protein: 40,
  skills: ["Pocher une volaille à petits frémissements", "Riz cuit au bouillon", "Sauce crue gingembre-ail"],
  ingredients: [i("Cuisse de poulet", 1, "pièce"), i("Riz jasmin", 75), i("Gingembre frais", 20), i("Ail", 3, "gousse"), i("Oignon vert", 1, "pièce"), i("Sauce soja", 15, "ml"), i("Vinaigre de riz", 1, "càc"), i("Miel", 0.5, "càc"), i("Piment d'Espelette", 0.25, "càc"), i("Concombre", 80), i("Coriandre fraîche", 5), i("Huile neutre", 10, "ml")],
  instructions: [
    "Pocher le poulet|Mettre la cuisse dans une casserole avec la moitié du gingembre en tranches, 1 gousse d'ail écrasée, le vert de l'oignon et une cuillère à café de sel. Couvrir d'eau froide (environ {500 ml}), porter à frémissement, écumer, puis cuire 30 à 35 minutes à tout petits frémissements : un bouillon qui bout durcit la viande.",
    "Raffermir|Sortir le poulet et le plonger 2 minutes dans de l'eau glacée : la peau se raffermit et devient soyeuse. Garder le bouillon.",
    "Riz au bouillon|Rincer le riz. Faire revenir 1 gousse d'ail hachée et la moitié du gingembre restant, râpé, dans l'huile 1 minute, ajouter le riz 1 minute, puis 1,3 fois son volume de bouillon. Couvrir et cuire 12 minutes à feu très doux, puis 5 minutes hors du feu.",
    "Sauce|Mélanger la sauce soja, le vinaigre de riz, le miel, le reste du gingembre râpé, la dernière gousse d'ail râpée, le piment et le blanc d'oignon ciselé.",
    "Servir|Désosser la cuisse et la trancher. Servir sur le riz avec le concombre en rondelles et la coriandre, la sauce à part et un bol de bouillon chaud salé."
  ],
  tips: ["Le riz cuit dans le bouillon de poulet est le cœur du plat : il prend tout le goût sans ajout de matière grasse.", "Le bouillon restant se garde 3 jours au frais et sert de base à une soupe."]
},
{
  id: "p19", name: "Bibimbap au bœuf, légumes sautés, œuf au plat et sauce gochujang", category: "proteine", course: "plat",
  diet: [T.SP, T.H, T.SL], equipments: ["base"], prepTime: 25, cookTime: 25, difficulty: 2,
  costPerPerson: 4.45, calories: 780, protein: 41,
  skills: ["Cuire chaque légume séparément", "Riz croustillant au fond de la poêle", "Assaisonnement coréen"],
  ingredients: [i("Riz rond", 75), i("Bœuf haché 15 % MG", 130), i("Épinards frais", 60), i("Carotte", 60), i("Courgette", 80), i("Pousses de soja", 50), i("Œuf", 1, "pièce"), i("Gochujang", 1, "càs"), i("Sauce soja", 15, "ml"), i("Miel", 1, "càc"), i("Vinaigre de riz", 1, "càc"), i("Ail", 2, "gousse"), i("Huile de sésame", 10, "ml"), i("Graines de sésame", 5), i("Huile neutre", 20, "ml")],
  instructions: [
    "Riz|Rincer le riz jusqu'à ce que l'eau soit presque claire et le cuire avec 1,2 fois son volume d'eau, couvert, 15 minutes à feu très doux, puis 10 minutes de repos.",
    "Légumes|Couper la carotte et la courgette en fins bâtonnets. Dans une poêle avec un filet d'huile neutre, sauter séparément la carotte 3 minutes, la courgette 2 minutes, les pousses de soja 1 minute, puis les épinards jusqu'à ce qu'ils tombent. Saler chaque légume, ajouter une goutte d'huile de sésame et les garder à part.",
    "Bœuf|Dans la même poêle bien chaude, saisir le bœuf haché en l'émiettant 4 minutes. Ajouter 1 gousse d'ail hachée, la sauce soja et la moitié du miel, et cuire 1 minute jusqu'à ce que la viande soit laquée.",
    "Sauce|Mélanger le gochujang, le reste du miel, le vinaigre de riz, le reste d'huile de sésame, l'autre gousse d'ail râpée et une cuillère à soupe d'eau.",
    "Riz croustillant|Chauffer un filet d'huile neutre dans une poêle, tasser le riz cuit en une couche et le laisser 5 à 6 minutes à feu moyen sans y toucher : une croûte dorée se forme au fond. Le répartir dans les bols, croûte vers le haut.",
    "Œuf et montage|Cuire l'œuf au plat, jaune coulant. Disposer légumes et bœuf en secteurs sur le riz, l'œuf au centre, et parsemer de sésame. Servir avec la sauce : chacun mélange tout dans son bol."
  ],
  tips: ["Le gochujang est une pâte de piment fermentée. La plupart contiennent du blé, et certaines un peu d'alcool comme conservateur : pour un repas halal, choisissez un pot certifié ou lisez l'étiquette.", "Cuire chaque légume à part paraît long, mais c'est ce qui garde couleurs et textures distinctes dans le bol."]
},
{
  id: "p20", name: "Bœuf Stroganoff aux champignons, crème et paprika, tagliatelles au beurre", category: "proteine", course: "plat",
  diet: [T.SP, T.H], equipments: ["base"], prepTime: 10, cookTime: 15, difficulty: 1,
  costPerPerson: 5.1, calories: 760, protein: 46,
  skills: ["Saisir une viande en lanières", "Sauce crème déglacée", "Cuisson flash pour une viande rosée"],
  ingredients: [i("Bœuf à sauter", 150), i("Champignons de Paris", 120), i("Oignon", 0.5, "pièce"), i("Crème fraîche épaisse", 50), i("Moutarde", 1, "càc"), i("Paprika doux", 1, "càc"), i("Fond de veau (déshydraté)", 0.5, "càc"), i("Beurre", 15), i("Huile neutre", 10, "ml"), i("Tagliatelles", 90), i("Persil plat", 5)],
  instructions: [
    "Tailler|Couper le bœuf en lanières de 1 cm d'épaisseur contre les fibres, les éponger et les saler. Émincer l'oignon, couper les champignons en lamelles. Dissoudre le fond de veau dans {80 ml} d'eau chaude.",
    "Pâtes|Cuire les tagliatelles dans une grande eau salée selon le temps du paquet, les égoutter et les mélanger avec un tiers du beurre.",
    "Saisir le bœuf|Chauffer l'huile dans une grande poêle à feu vif et saisir la viande en une seule couche, 1 minute par face : elle doit dorer dehors et rester rosée. Réserver sur une assiette.",
    "Champignons|Baisser à feu moyen, ajouter le reste du beurre et l'oignon 4 minutes, puis les champignons 5 minutes, jusqu'à ce qu'ils aient rendu leur eau et doré. Ajouter le paprika 30 secondes.",
    "Sauce|Verser le fond en grattant les sucs, réduire 2 minutes, puis incorporer la crème et la moutarde. Laisser frémir 1 minute.",
    "Finir|Remettre le bœuf et son jus 1 minute seulement, juste pour le réchauffer. Parsemer de persil et servir sur les tagliatelles."
  ],
  tips: ["Le bœuf ne cuit presque pas dans la sauce : remis trop tôt, il devient caoutchouteux. Tout se joue dans la saisie.", "La crème fraîche épaisse supporte l'ébullition sans trancher, contrairement à la crème légère."]
},
{
  id: "p21", name: "Carbonade flamande : bœuf mijoté à la bière et au pain d'épices, pommes de terre vapeur", category: "proteine", course: "plat",
  diet: [T.SP], equipments: ["base"], prepTime: 25, cookTime: 150, difficulty: 1,
  costPerPerson: 5.15, calories: 780, protein: 46,
  skills: ["Saisir une viande à braiser", "Caraméliser des oignons", "Lier une sauce au pain d'épices"],
  ingredients: [i("Paleron de bœuf", 200), i("Oignon", 1, "pièce"), i("Bière brune", 150, "ml"), i("Pain d'épices", 1, "tranche"), i("Moutarde", 1, "càc"), i("Sucre", 1, "càc"), i("Vinaigre de cidre", 1, "càc"), i("Farine de blé", 8), i("Fond de veau (déshydraté)", 0.5, "càc"), i("Thym", 0.5, "càc"), i("Laurier", 1, "feuille"), i("Beurre", 15), i("Huile neutre", 10, "ml"), i("Pomme de terre", 250), i("Persil plat", 5)],
  instructions: [
    "Saisir|Couper le paleron en cubes de 5 cm, les éponger et les saler. Dans une cocotte, les faire dorer en plusieurs fois dans l'huile et la moitié du beurre, 2 minutes par face, sans surcharger. Réserver.",
    "Oignons|Baisser le feu, ajouter le reste du beurre et les oignons émincés, cuire 10 minutes en grattant le fond. Ajouter le sucre et cuire encore 5 minutes : les oignons doivent être bruns et caramélisés.",
    "Singer et mouiller|Remettre la viande, saupoudrer de farine et remuer 1 minute. Verser la bière et porter à ébullition en grattant les sucs, puis ajouter le fond dissous dans {100 ml} d'eau, le thym, le laurier et le vinaigre.",
    "Pain d'épices|Tartiner le pain d'épices de moutarde et le poser sur la viande, moutarde vers le bas. Il fond pendant la cuisson et lie la sauce.",
    "Mijoter|Couvrir et laisser frémir 2 h 30 à feu très doux (ou au four à 150 °C), en remuant de temps en temps. La viande doit se couper à la cuillère et la sauce être épaisse et brillante.",
    "Pommes de terre|30 minutes avant la fin, cuire les pommes de terre épluchées 20 minutes à la vapeur ou à l'eau salée. Servir avec la carbonade et le persil ciselé."
  ],
  tips: ["Une bière brune ou d'abbaye donne le goût caramélisé typique ; une blonde rend la sauce amère.", "Le sucre et le vinaigre équilibrent l'amertume de la bière : goûtez en fin de cuisson et ajustez."]
},
{
  id: "f18", name: "Gyozas au poulet et au chou, cuits poêle puis vapeur, sauce vinaigre-soja", category: "fastfood", course: "plat",
  diet: [T.SP, T.H, T.SL], equipments: ["base"], prepTime: 35, cookTime: 10, difficulty: 2,
  costPerPerson: 3.28, calories: 560, protein: 30,
  skills: ["Farce de raviolis", "Plier en plis", "Cuisson poêle puis vapeur"],
  ingredients: [i("Feuilles à gyoza", 10, "pièce"), i("Haut de cuisse de poulet désossé", 110), i("Chou blanc", 70), i("Oignon vert", 1, "pièce"), i("Gingembre frais", 5), i("Ail", 1, "gousse"), i("Sauce soja", 25, "ml"), i("Huile de sésame", 5, "ml"), i("Fécule de maïs", 3), i("Vinaigre de riz", 1, "càs"), i("Huile neutre", 10, "ml"), i("Concombre", 80), i("Graines de sésame", 3)],
  instructions: [
    "Chou|Hacher le chou très finement, le mélanger avec une pincée de sel et le laisser 10 minutes, puis le presser à pleines mains pour retirer son eau : une farce humide détrempe la pâte.",
    "Farce|Hacher le poulet au couteau (ou le mixer brièvement). Le mélanger avec le chou pressé, l'oignon vert ciselé, le gingembre et l'ail râpés, la moitié de la sauce soja, l'huile de sésame et la fécule. Malaxer 1 minute : la farce devient collante et se tiendra à la cuisson.",
    "Plier|Poser une cuillère à café de farce au centre d'une feuille, mouiller le bord au doigt, plier en deux et pincer en formant 4 ou 5 plis sur un seul côté. Poser les gyozas debout sur une assiette farinée, base bien à plat.",
    "Cuire|Chauffer l'huile neutre dans une poêle antiadhésive avec couvercle. Poser les gyozas sur leur base et les dorer 2 minutes. Verser {50 ml} d'eau, couvrir aussitôt et cuire 5 à 6 minutes à la vapeur. Retirer le couvercle et laisser l'eau s'évaporer : le dessous redevient croustillant.",
    "Sauce et service|Mélanger le reste de sauce soja avec le vinaigre de riz. Servir les gyozas côté doré vers le haut, avec le concombre en fines rondelles parsemé de sésame."
  ],
  tips: ["Les plis ne sont pas que décoratifs : ils donnent au gyoza une base plate qui dore et une forme qui tient debout.", "Crus, les gyozas se congèlent à plat sur une plaque, puis en sachet ; ils se cuisent sans décongélation, avec 2 minutes de vapeur en plus."]
},
{
  id: "s20", name: "Palak paneer : épinards épicés et paneer doré, riz basmati", category: "sain", course: "plat",
  diet: [T.SP, T.H, T.SG, T.VG], equipments: ["base", "mixeur"], prepTime: 15, cookTime: 25, difficulty: 1,
  costPerPerson: 4.46, calories: 620, protein: 26,
  skills: ["Blanchir et rafraîchir des épinards", "Tempérer des épices entières", "Dorer un fromage qui ne fond pas"],
  ingredients: [i("Paneer", 100), i("Épinards frais", 200), i("Oignon", 0.5, "pièce"), i("Tomate", 80), i("Ail", 2, "gousse"), i("Gingembre frais", 8), i("Graines de cumin", 0.5, "càc"), i("Garam masala", 1, "càc"), i("Curcuma", 0.25, "càc"), i("Piment d'Espelette", 0.25, "càc"), i("Crème liquide 30 %", 20, "ml"), i("Huile neutre", 15, "ml"), i("Riz basmati", 65)],
  instructions: [
    "Blanchir les épinards|Plonger les épinards 1 minute dans l'eau bouillante, puis aussitôt dans de l'eau glacée : ce choc fixe la chlorophylle et garde la sauce bien verte. Égoutter et presser légèrement.",
    "Riz|Cuire le riz rincé dans 1,5 fois son volume d'eau salée, couvert, 12 minutes à feu très doux, puis 5 minutes de repos.",
    "Paneer|Couper le paneer en cubes de 2 cm et les dorer 4 minutes sur toutes les faces dans la moitié de l'huile. Réserver. Le paneer ne fond pas : il dore comme du tofu.",
    "Base|Dans la même poêle, chauffer le reste d'huile avec les graines de cumin 30 secondes, ajouter l'oignon haché 6 minutes, puis l'ail et le gingembre râpés 1 minute, la tomate en dés, le curcuma, le garam masala et le piment. Cuire 5 minutes.",
    "Mixer|Mixer les épinards avec la base et {50 ml} d'eau jusqu'à une purée lisse, la remettre dans la poêle et chauffer 3 minutes. Saler.",
    "Finir|Ajouter la crème et le paneer, mijoter 2 minutes à feu doux. Servir avec le riz."
  ],
  tips: ["Les épinards ne doivent pas cuire longtemps dans la sauce : au-delà de quelques minutes, ils virent au kaki.", "Le paneer se trouve au rayon frais des épiceries indiennes et de certaines grandes surfaces ; l'halloumi le remplace bien, en salant moins."]
},
{
  id: "m20", name: "Gözleme épinards-feta : galettes turques farcies à la poêle, yaourt à la menthe", category: "mediterraneen", course: "plat",
  diet: [T.SP, T.H, T.VG], equipments: ["base"], prepTime: 30, cookTime: 15, difficulty: 2,
  costPerPerson: 2.64, calories: 710, protein: 27,
  skills: ["Pâte sans levure étalée très fine", "Farce de légumes bien pressée", "Cuisson à sec à la poêle"],
  ingredients: [i("Farine de blé", 100), i("Huile d'olive", 15, "ml"), i("Épinards frais", 100), i("Feta", 60), i("Oignon", 0.25, "pièce"), i("Piment d'Espelette", 0.25, "càc"), i("Beurre", 10), i("Yaourt grec", 60), i("Menthe fraîche", 3), i("Ail", 0.5, "gousse")],
  instructions: [
    "Pâte|Mélanger la farine, une pincée de sel, la moitié de l'huile et {55 ml} d'eau tiède, pétrir 5 minutes jusqu'à une pâte souple qui ne colle plus. Couvrir et laisser reposer 20 minutes.",
    "Farce|Faire tomber les épinards 2 minutes dans une poêle avec le reste d'huile et l'oignon finement haché, laisser tiédir puis presser pour retirer l'eau. Mélanger avec la feta émiettée et le piment.",
    "Étaler|Étaler la pâte en un grand rectangle très fin, presque transparent, sur un plan fariné. Répartir la farce sur le tiers central, rabattre les côtés pour former un rectangle fermé et souder les bords en appuyant.",
    "Cuire|Cuire à sec dans une grande poêle à feu moyen, 3 à 4 minutes par face, en badigeonnant de beurre fondu après chaque retournement : la pâte gonfle par endroits et se tache de doré.",
    "Sauce et service|Mélanger le yaourt avec la menthe ciselée, l'ail râpé et une pincée de sel. Couper la gözleme en parts et servir chaud avec la sauce."
  ],
  tips: ["La pâte doit être très fine : c'est le contraste entre l'extérieur croustillant et la farce fondante qui fait la gözleme.", "Sans levure, la pâte se prépare au dernier moment ; elle se garde aussi 24 heures au frais, filmée."]
},
{
  id: "m21", name: "Mücver : galettes de courgette à la feta et à l'aneth, sauce yaourt à l'ail, pita", category: "mediterraneen", course: "plat",
  diet: [T.SP, T.H, T.VG], equipments: ["base"], prepTime: 20, cookTime: 15, difficulty: 1,
  costPerPerson: 3.61, calories: 590, protein: 24,
  skills: ["Dégorger et presser un légume râpé", "Galettes poêlées qui se tiennent", "Sauce yaourt à l'ail"],
  ingredients: [i("Courgette", 250), i("Feta", 50), i("Œuf", 1, "pièce"), i("Farine de blé", 30), i("Oignon vert", 1, "pièce"), i("Aneth", 5), i("Menthe fraîche", 3), i("Huile d'olive", 25, "ml"), i("Yaourt grec", 80), i("Ail", 0.5, "gousse"), i("Citron", 0.25, "pièce"), i("Pita", 1, "pièce")],
  instructions: [
    "Dégorger|Râper les courgettes à gros trous, les mélanger avec une demi-cuillère à café de sel et les laisser 10 minutes dans une passoire. Les presser ensuite très fort dans un torchon propre : il doit sortir un grand verre d'eau. C'est cette étape qui décide si les galettes tiennent.",
    "Appareil|Mélanger les courgettes pressées avec l'œuf battu, la farine, la feta émiettée, l'oignon vert ciselé, l'aneth et la menthe hachés. Poivrer sans resaler : la feta l'est assez.",
    "Cuire|Chauffer l'huile dans une poêle à feu moyen. Déposer des cuillerées à soupe bombées d'appareil et les aplatir en galettes de 1 cm. Cuire 3 à 4 minutes par face sans les bouger, jusqu'à ce qu'elles soient bien dorées. Égoutter sur du papier absorbant.",
    "Sauce|Mélanger le yaourt avec l'ail râpé, le jus de citron et une pincée de sel.",
    "Servir|Servir les galettes chaudes avec la sauce et la pita réchauffée."
  ],
  tips: ["Trop humide, l'appareil s'étale et les galettes cassent au retournement : pressez encore les courgettes plutôt que d'ajouter de la farine.", "Une recette d'été, quand les courgettes sont fermes et bon marché."]
},
{
  id: "x20", name: "Çılbır : œufs pochés sur yaourt à l'ail, beurre au paprika et pain grillé", category: "express", course: "plat",
  diet: [T.SP, T.H, T.VG], equipments: ["base"], prepTime: 5, cookTime: 10, difficulty: 2,
  costPerPerson: 2.27, calories: 520, protein: 27,
  skills: ["Pocher un œuf", "Beurre aux épices hors du feu", "Contraste chaud-froid"],
  ingredients: [i("Œuf", 2, "pièce"), i("Yaourt grec", 120), i("Ail", 0.5, "gousse"), i("Beurre", 15), i("Paprika doux", 0.5, "càc"), i("Piment d'Espelette", 0.25, "càc"), i("Aneth", 3), i("Vinaigre de vin blanc", 1, "càs"), i("Pain de campagne", 2, "tranche")],
  instructions: [
    "Yaourt|Sortir le yaourt du réfrigérateur dès le début : il doit être à température ambiante. Le mélanger avec l'ail râpé et une pincée de sel, puis l'étaler dans une assiette creuse.",
    "Pocher|Porter une casserole d'eau à frémissement avec le vinaigre, sans sel. Casser chaque œuf dans une petite tasse, créer un léger tourbillon dans l'eau et y glisser l'œuf. Cuire 3 minutes : le blanc est pris, le jaune coulant. Égoutter à l'écumoire sur du papier absorbant.",
    "Beurre pimenté|Faire fondre le beurre à feu doux jusqu'à ce qu'il mousse, couper le feu et ajouter le paprika et le piment : il devient rouge orangé. Hors du feu, les épices ne brûlent pas.",
    "Griller|Faire griller le pain.",
    "Servir|Poser les œufs sur le yaourt, arroser de beurre pimenté et parsemer d'aneth. Saucer avec le pain."
  ],
  tips: ["Des œufs très frais se pochent bien mieux : le blanc reste groupé autour du jaune au lieu de s'effilocher.", "Le piment d'Alep (pul biber) est l'épice d'origine ; paprika et piment d'Espelette en donnent une version proche."]
},
{
  id: "x21", name: "Huevos rancheros : œufs au plat sur tortillas, sauce tomate pimentée, haricots noirs et avocat", category: "express", course: "plat",
  diet: [T.SP, T.H, T.SL, T.SG, T.VG], equipments: ["base"], prepTime: 5, cookTime: 15, difficulty: 1,
  costPerPerson: 3.18, calories: 640, protein: 26,
  skills: ["Sauce tomate minute", "Réchauffer des tortillas de maïs", "Œuf au plat jaune coulant"],
  ingredients: [i("Tortilla de maïs", 2, "pièce"), i("Œuf", 2, "pièce"), i("Haricots noirs (boîte)", 100), i("Tomates concassées", 150), i("Oignon", 0.25, "pièce"), i("Ail", 1, "gousse"), i("Cumin moulu", 0.5, "càc"), i("Piment d'Espelette", 0.25, "càc"), i("Avocat", 0.5, "pièce"), i("Citron vert", 0.5, "pièce"), i("Coriandre fraîche", 5), i("Huile neutre", 15, "ml")],
  instructions: [
    "Sauce ranchera|Faire revenir l'oignon haché dans la moitié de l'huile 4 minutes, ajouter l'ail et le cumin 30 secondes, puis les tomates et le piment. Saler et laisser mijoter 8 minutes, jusqu'à ce que la sauce épaississe.",
    "Haricots|Chauffer les haricots rincés avec 2 cuillères à soupe d'eau et une pincée de sel, puis les écraser grossièrement à la fourchette.",
    "Tortillas|Chauffer les tortillas 30 secondes par face dans une poêle sèche : elles deviennent souples et parfumées. Les garder au chaud dans un torchon.",
    "Œufs|Dans la même poêle, cuire les œufs au plat dans le reste d'huile, 3 minutes à feu moyen, jaune coulant.",
    "Servir|Tartiner chaque tortilla de haricots, poser un œuf dessus et napper de sauce. Ajouter l'avocat en tranches arrosé de citron vert et la coriandre."
  ],
  tips: ["Faites la sauce en double : elle se garde 4 jours, et le lendemain les œufs se cuisent directement dedans.", "Si le repas doit être sans gluten, vérifiez que les tortillas sont 100 % maïs : certaines contiennent de la farine de blé."]
}
);

/* ---------- LOT 3 : CLASSIQUES DU QUOTIDIEN, LÉGUMES D'HIVER ET PLATS MIJOTÉS ---------- */
RECIPES.push(
{
  id: "e26", name: "Spaghetti bolognaise au bœuf, sauce mijotée et parmesan", category: "economique", course: "plat",
  diet: [T.SP, T.H], equipments: ["base"], prepTime: 15, cookTime: 50, difficulty: 1,
  costPerPerson: 3, calories: 720, protein: 38,
  skills: ["Réussir un soffritto", "Colorer une viande hachée", "Lier des pâtes à leur sauce"],
  ingredients: [i("Spaghetti", 90), i("Bœuf haché 15 % MG", 110), i("Oignon", 0.5, "pièce"), i("Carotte", 40), i("Céleri branche", 25), i("Ail", 1, "gousse"), i("Tomates concassées", 180), i("Concentré de tomate", 1, "càs"), i("Laurier", 1, "feuille"), i("Origan", 0.5, "càc"), i("Huile d'olive", 10, "ml"), i("Parmesan", 12)],
  instructions: [
    "Soffritto|Hacher très finement l'oignon, la carotte et le céleri. Les faire suer 8 minutes dans l'huile à feu doux : ils doivent fondre sans brunir, c'est la base sucrée de la sauce. Ajouter l'ail haché 1 minute.",
    "Colorer la viande|Monter à feu vif, ajouter le bœuf et l'étaler. Le laisser 2 minutes sans y toucher, puis l'émietter et poursuivre jusqu'à ce que son eau soit évaporée et qu'il accroche légèrement. Saler et poivrer.",
    "Mijoter|Ajouter le concentré et le cuire 1 minute, puis les tomates, le laurier, l'origan et {80 ml} d'eau. Laisser frémir 35 minutes à feu doux, à demi couvert, en remuant de temps en temps.",
    "Pâtes|Cuire les spaghetti dans une grande eau salée, 1 minute de moins que le temps du paquet. Garder une tasse d'eau de cuisson.",
    "Lier|Retirer le laurier. Verser les pâtes dans la sauce avec un peu d'eau de cuisson et mélanger 1 minute à feu vif : la sauce doit enrober chaque spaghetti. Servir avec le parmesan râpé."
  ],
  tips: ["Une viande grise a bouilli, une viande brune a du goût : attendez que l'eau s'évapore avant d'ajouter la tomate.", "Doublez la quantité : la sauce se congèle très bien pendant 3 mois."]
},
{
  id: "x22", name: "One pot pasta aux tomates cerises, basilic et parmesan", category: "express", course: "plat",
  diet: [T.SP, T.H, T.VG], equipments: ["base"], prepTime: 5, cookTime: 12, difficulty: 1,
  costPerPerson: 2, calories: 560, protein: 19,
  skills: ["Cuire des pâtes par absorption", "Sauce liée à l'amidon"],
  ingredients: [i("Linguine", 100), i("Tomates cerises", 150), i("Oignon", 0.25, "pièce"), i("Ail", 2, "gousse"), i("Bouillon de légumes (cube)", 0.25, "pièce"), i("Basilic frais", 5), i("Huile d'olive", 12, "ml"), i("Parmesan", 15)],
  instructions: [
    "Réunir|Couper les tomates en deux, émincer finement l'oignon et l'ail. Mettre les linguine à plat dans une grande sauteuse avec les légumes, la moitié du basilic, l'huile, le bouillon émietté et une pincée de sel.",
    "Cuire|Verser {300 ml} d'eau bouillante et porter à ébullition. Cuire 9 à 11 minutes à feu vif en remuant très souvent : l'eau s'évapore et l'amidon des pâtes la transforme en sauce.",
    "Finir|Arrêter quand il reste un fond de sauce brillante et que les pâtes sont al dente. Couper le feu, incorporer le parmesan et le reste du basilic, puis laisser reposer 1 minute avant de servir."
  ],
  tips: ["Une sauteuse large, où les pâtes tiennent à plat, évite qu'elles collent ou cuisent inégalement.", "S'il manque de l'eau avant la fin, ajoutez-en un peu, toujours bouillante."]
},
{
  id: "p22", name: "Escalope de poulet à la crème et aux champignons, riz blanc", category: "proteine", course: "plat",
  diet: [T.SP, T.H], equipments: ["base"], prepTime: 10, cookTime: 25, difficulty: 1,
  costPerPerson: 3.6, calories: 640, protein: 44,
  skills: ["Garder un blanc de poulet moelleux", "Faire dorer des champignons", "Sauce crème déglacée"],
  ingredients: [i("Blanc de poulet", 150), i("Champignons de Paris", 130), i("Échalote", 1, "pièce"), i("Crème fraîche épaisse", 45), i("Moutarde", 1, "càc"), i("Bouillon de volaille (cube)", 0.25, "pièce"), i("Beurre", 10), i("Huile neutre", 5, "ml"), i("Persil plat", 5), i("Riz basmati", 70)],
  instructions: [
    "Préparer|Ouvrir le blanc de poulet en deux dans l'épaisseur pour obtenir une escalope régulière, l'éponger et la saler. Couper les champignons en lamelles, ciseler l'échalote.",
    "Riz|Cuire le riz rincé dans 1,5 fois son volume d'eau salée, couvert, 12 minutes à feu très doux, puis 5 minutes de repos.",
    "Dorer le poulet|Chauffer l'huile et la moitié du beurre à feu moyen-vif. Cuire l'escalope 3 à 4 minutes par face, jusqu'à ce qu'elle soit dorée. Réserver sur une assiette.",
    "Champignons|Dans la même poêle, ajouter le reste du beurre et les champignons en une seule couche. Les laisser dorer 5 minutes, sans saler au début, puis ajouter l'échalote 2 minutes.",
    "Sauce|Verser le bouillon dissous dans {70 ml} d'eau chaude en grattant les sucs, réduire de moitié, puis ajouter la crème et la moutarde. Laisser épaissir 2 minutes.",
    "Finir|Remettre le poulet et son jus dans la sauce 2 minutes à feu doux : il doit être cuit à cœur (74 °C), sans trace rosée. Parsemer de persil et servir avec le riz."
  ],
  tips: ["Salés trop tôt, les champignons rendent leur eau et bouillent au lieu de dorer.", "Des escalopes de même épaisseur cuisent en même temps : aplatissez les plus épaisses."]
},
{
  id: "f19", name: "Boulettes de bœuf moelleuses à la sauce tomate, penne et parmesan", category: "fastfood", course: "plat",
  diet: [T.SP, T.H], equipments: ["base"], prepTime: 20, cookTime: 30, difficulty: 1,
  costPerPerson: 3.4, calories: 740, protein: 41,
  skills: ["Panade pour une farce moelleuse", "Façonner des boulettes régulières", "Mijoter dans la sauce"],
  ingredients: [i("Bœuf haché 15 % MG", 120), i("Pain de mie", 1, "tranche"), i("Lait", 25, "ml"), i("Œuf", 0.25, "pièce"), i("Oignon", 0.5, "pièce"), i("Ail", 2, "gousse"), i("Persil plat", 5), i("Tomates concassées", 200), i("Origan", 0.5, "càc"), i("Huile d'olive", 12, "ml"), i("Penne", 75), i("Parmesan", 10)],
  instructions: [
    "Panade|Émietter le pain dans le lait et laisser gonfler 5 minutes, puis écraser à la fourchette. Ce mélange retient le jus de la viande et rend les boulettes tendres.",
    "Façonner|Mélanger rapidement la panade, le bœuf, l'œuf, la moitié de l'ail haché, le persil, du sel et du poivre. Former des boulettes de la taille d'une balle de ping-pong avec les mains humides, sans trop serrer.",
    "Dorer|Chauffer la moitié de l'huile à feu moyen-vif et colorer les boulettes 6 minutes sur toutes leurs faces. Réserver.",
    "Sauce|Baisser le feu, ajouter le reste d'huile et l'oignon ciselé 5 minutes, puis le reste de l'ail 30 secondes. Verser les tomates et l'origan, saler et laisser frémir 5 minutes.",
    "Mijoter|Remettre les boulettes, couvrir à demi et cuire 12 minutes à feu doux. Elles doivent être cuites à cœur, sans partie rosée.",
    "Servir|Cuire les penne al dente, les mélanger à la sauce et servir avec les boulettes et le parmesan."
  ],
  tips: ["Plus on pétrit la viande, plus les boulettes durcissent : arrêtez dès que le mélange est homogène.", "Les boulettes crues se congèlent bien : cuisez-les ensuite directement dans la sauce, 20 minutes."]
},
{
  id: "e27", name: "Tomates farcies au bœuf, riz cuit dans le jus des tomates", category: "economique", course: "plat",
  diet: [T.SP, T.H, T.SL], equipments: ["base", "four"], prepTime: 25, cookTime: 50, difficulty: 1,
  costPerPerson: 3.1, calories: 610, protein: 32,
  skills: ["Évider et faire dégorger des tomates", "Farce moelleuse", "Riz cuit au four dans un jus"],
  ingredients: [i("Tomate", 320), i("Bœuf haché 15 % MG", 115), i("Pain de mie", 0.5, "tranche"), i("Œuf", 0.25, "pièce"), i("Oignon", 0.5, "pièce"), i("Ail", 1, "gousse"), i("Persil plat", 6), i("Thym", 0.5, "càc"), i("Huile d'olive", 10, "ml"), i("Riz rond", 60)],
  instructions: [
    "Évider|Choisir de grosses tomates fermes. Couper un chapeau, retirer la pulpe à la cuillère et la garder. Saler l'intérieur et retourner les tomates 10 minutes sur une grille : elles rendent leur eau et ne détrempent pas la farce.",
    "Farce|Faire fondre l'oignon ciselé 5 minutes dans la moitié de l'huile. Mélanger le bœuf, l'oignon tiédi, le pain émietté, l'œuf, l'ail haché, le persil, du sel et du poivre.",
    "Riz|Préchauffer le four à 180 °C. Hacher la pulpe des tomates, la verser dans un plat avec le riz, le thym, {110 ml} d'eau chaude et du sel, puis mélanger.",
    "Garnir|Remplir les tomates sans tasser, poser les chapeaux et les installer sur le riz. Arroser du reste d'huile.",
    "Cuire|Enfourner 45 minutes. À mi-cuisson, vérifier le riz et ajouter un peu d'eau chaude s'il sèche. La farce doit être cuite à cœur, les tomates fondantes et légèrement fripées."
  ],
  tips: ["C'est un plat d'été : hors saison, des poivrons ou des oignons évidés donnent un meilleur résultat que des tomates fades.", "Le riz rond absorbe le jus des tomates et de la viande : c'est souvent la meilleure partie du plat."]
},
{
  id: "s21", name: "Salade César au poulet grillé, croûtons à l'ail et parmesan", category: "sain", course: "plat",
  diet: [T.SP, T.H], equipments: ["base"], prepTime: 20, cookTime: 15, difficulty: 1,
  costPerPerson: 4, calories: 560, protein: 43,
  skills: ["Monter une émulsion à la main", "Griller un blanc de poulet", "Croûtons à la poêle"],
  ingredients: [i("Blanc de poulet", 140), i("Salade verte", 120), i("Pain de campagne", 1, "tranche"), i("Parmesan", 18), i("Jaune d'œuf", 0.5, "pièce"), i("Anchois à l'huile", 1, "pièce"), i("Moutarde", 0.5, "càc"), i("Ail", 0.5, "gousse"), i("Citron", 0.25, "pièce"), i("Huile d'olive", 25, "ml")],
  instructions: [
    "Poulet|Aplatir légèrement le blanc de poulet pour qu'il soit régulier, le saler et le badigeonner d'un filet d'huile. Le griller 5 à 6 minutes par face à feu moyen-vif, jusqu'à 74 °C à cœur, puis le laisser reposer 5 minutes.",
    "Croûtons|Couper le pain en cubes et les dorer 4 minutes dans la même poêle avec un filet d'huile. Les frotter d'ail hors du feu.",
    "Sauce|Écraser l'anchois et le reste d'ail en purée. Ajouter le jaune d'œuf, la moutarde et le jus de citron, puis verser le reste d'huile en filet en fouettant : la sauce épaissit comme une mayonnaise. Incorporer un tiers du parmesan et une cuillère d'eau pour l'assouplir.",
    "Assembler|Essorer soigneusement la salade et l'enrober de sauce à la main, feuille par feuille. Ajouter le poulet tranché, les croûtons et le reste du parmesan en copeaux. Servir aussitôt."
  ],
  tips: ["La sauce contient un jaune d'œuf cru : utilisez un œuf extra-frais et consommez-la dans la journée. Pour une femme enceinte, un jeune enfant ou une personne fragile, remplacez-le par une cuillère de mayonnaise du commerce.", "Une salade mal essorée dilue la sauce, qui glisse au fond du plat."]
},
{
  id: "e28", name: "Tarte à la tomate et à la moutarde, salade verte", category: "economique", course: "plat",
  diet: [T.SP, T.H, T.VG], equipments: ["base", "four"], prepTime: 15, cookTime: 35, difficulty: 1,
  costPerPerson: 2.2, calories: 480, protein: 15,
  skills: ["Garder une pâte croustillante", "Faire dégorger des tomates"],
  ingredients: [i("Pâte feuilletée", 0.25, "pièce"), i("Tomate", 200), i("Moutarde", 2, "càc"), i("Emmental râpé", 35), i("Thym", 0.5, "càc"), i("Huile d'olive", 10, "ml"), i("Salade verte", 50), i("Vinaigre de cidre", 1, "càc")],
  instructions: [
    "Tomates|Couper les tomates en rondelles de 5 mm, les saler et les laisser 15 minutes sur du papier absorbant : moins elles contiennent d'eau, plus la pâte sera croustillante.",
    "Fond|Préchauffer le four à 200 °C. Dérouler la pâte dans un moule de 28 cm (un rouleau pour 4 personnes), piquer le fond à la fourchette et l'enfourner 8 minutes à blanc.",
    "Garnir|Étaler la moutarde sur le fond, parsemer d'emmental : il forme une barrière contre le jus. Disposer les tomates en rosace, ajouter le thym, du poivre et la moitié de l'huile.",
    "Cuire|Enfourner 25 minutes, dans le bas du four, jusqu'à ce que les bords soient bien dorés et les tomates légèrement confites.",
    "Servir|Laisser tiédir 5 minutes. Servir avec la salade assaisonnée du reste d'huile et du vinaigre."
  ],
  tips: ["Pas besoin de saler la garniture : la moutarde et le fromage s'en chargent.", "Au four, la moutarde perd son piquant et ne garde que son parfum : n'hésitez pas sur la quantité."]
},
{
  id: "e29", name: "Quiche aux poireaux fondants et au chèvre, salade verte", category: "economique", course: "plat",
  diet: [T.SP, T.H, T.VG], equipments: ["base", "four"], prepTime: 20, cookTime: 50, difficulty: 1,
  costPerPerson: 2.6, calories: 610, protein: 21,
  skills: ["Fondue de poireaux", "Appareil à quiche", "Cuisson à blanc"],
  ingredients: [i("Pâte brisée", 0.25, "pièce"), i("Poireau", 170), i("Fromage de chèvre", 40), i("Œuf", 0.75, "pièce"), i("Crème liquide 30 %", 50, "ml"), i("Lait", 40, "ml"), i("Beurre", 8), i("Muscade", 0.1, "càc"), i("Salade verte", 50), i("Huile d'olive", 5, "ml"), i("Vinaigre de cidre", 1, "càc")],
  instructions: [
    "Fondue de poireaux|Fendre les poireaux et les laver soigneusement, puis les émincer. Les cuire 15 minutes à feu doux dans le beurre avec une pincée de sel, à couvert, puis 3 minutes à découvert pour évaporer l'eau.",
    "Fond|Préchauffer le four à 180 °C. Garnir un moule de 28 cm avec la pâte (un rouleau pour 4 personnes), la piquer et la précuire 10 minutes.",
    "Appareil|Battre les œufs avec la crème, le lait, la muscade, du sel et du poivre, sans faire mousser.",
    "Cuire|Répartir les poireaux, puis le chèvre en rondelles, et verser l'appareil. Enfourner 30 minutes : la quiche est prête quand le centre tremble à peine.",
    "Servir|Laisser reposer 10 minutes pour que l'appareil se raffermisse. Servir avec la salade assaisonnée d'huile et de vinaigre."
  ],
  tips: ["Des poireaux encore humides détrempent la pâte : terminez toujours leur cuisson à découvert.", "Gardez le vert tendre des poireaux, il a autant de goût. Seules les extrémités dures partent dans un bouillon."]
},
{
  id: "e30", name: "Gratin de chou-fleur à la béchamel et à l'emmental", category: "economique", course: "plat",
  diet: [T.SP, T.H, T.VG], equipments: ["base", "four"], prepTime: 15, cookTime: 40, difficulty: 1,
  costPerPerson: 2.1, calories: 510, protein: 24,
  skills: ["Béchamel sans grumeaux", "Gratiner sans dessécher"],
  ingredients: [i("Chou-fleur", 320), i("Beurre", 15), i("Farine de blé", 15), i("Lait", 200, "ml"), i("Emmental râpé", 40), i("Moutarde", 0.5, "càc"), i("Muscade", 0.1, "càc"), i("Chapelure", 6), i("Pain complet", 1, "tranche")],
  instructions: [
    "Chou-fleur|Détailler le chou-fleur en bouquets et les cuire 8 minutes dans l'eau bouillante salée : ils doivent rester fermes. Les égoutter puis les laisser sécher 5 minutes dans la passoire.",
    "Béchamel|Faire fondre le beurre, ajouter la farine d'un coup et remuer 2 minutes sans coloration. Verser le lait froid en trois fois en fouettant, puis cuire 5 minutes à feu doux jusqu'à ce que la sauce nappe la cuillère.",
    "Assaisonner|Hors du feu, ajouter la moutarde, la muscade, du poivre et la moitié de l'emmental. Goûter avant de saler.",
    "Gratiner|Préchauffer le four à 200 °C. Mettre le chou-fleur dans un plat, napper de sauce, parsemer du reste d'emmental et de chapelure. Enfourner 20 minutes, jusqu'à ce que le dessus soit doré.",
    "Servir|Laisser reposer 5 minutes et servir avec le pain grillé."
  ],
  tips: ["Un chou-fleur mal égoutté rend la béchamel liquide : c'est la première cause de gratin raté.", "Les feuilles et le tronc se mangent aussi : émincés, ils cuisent en même temps que les bouquets."]
},
{
  id: "f20", name: "Gratin de gnocchis à la courge butternut, sauge et mozzarella", category: "fastfood", course: "plat",
  diet: [T.SP, T.H, T.VG], equipments: ["base", "four"], prepTime: 15, cookTime: 40, difficulty: 1,
  costPerPerson: 3.1, calories: 700, protein: 22,
  skills: ["Rôtir une courge", "Sauce crémeuse aux légumes", "Gratiner"],
  ingredients: [i("Gnocchis", 160), i("Courge butternut", 200), i("Ail", 1, "gousse"), i("Crème liquide 30 %", 50, "ml"), i("Mozzarella", 45), i("Parmesan", 10), i("Sauge", 2), i("Noisettes", 8), i("Huile d'olive", 10, "ml")],
  instructions: [
    "Rôtir la courge|Préchauffer le four à 210 °C. Éplucher la courge et la couper en cubes de 2 cm. Les enrober d'huile et de sel avec la gousse d'ail entière, puis les rôtir 25 minutes en les retournant une fois.",
    "Sauce|Écraser à la fourchette la moitié de la courge avec l'ail pelé, la crème et {40 ml} d'eau chaude, jusqu'à obtenir une sauce souple. Saler et poivrer.",
    "Gnocchis|Plonger les gnocchis dans l'eau bouillante salée et les retirer dès qu'ils remontent, 2 minutes environ. Bien les égoutter.",
    "Monter|Mélanger gnocchis, sauce, cubes de courge restants et sauge ciselée dans un plat. Couvrir de mozzarella égouttée et déchirée, puis de parmesan.",
    "Gratiner|Enfourner 12 minutes, puis passer 2 minutes sous le gril. Parsemer de noisettes concassées au moment de servir."
  ],
  tips: ["Ne laissez pas les gnocchis dans l'eau après leur remontée : ils continuent de cuire dans le plat.", "Avec un potimarron, inutile d'éplucher : la peau fond à la cuisson."]
},
{
  id: "v19", name: "Minestrone aux légumes d'hiver, haricots blancs et petites pâtes", category: "vegan", course: "plat",
  diet: [T.SP, T.H, T.SL, T.VG, T.VN], equipments: ["base"], prepTime: 20, cookTime: 40, difficulty: 1,
  costPerPerson: 2, calories: 470, protein: 17,
  skills: ["Construire une soupe par étapes", "Lier une soupe avec des haricots"],
  ingredients: [i("Oignon", 0.5, "pièce"), i("Carotte", 70), i("Céleri branche", 40), i("Poireau", 60), i("Chou blanc", 50), i("Pomme de terre", 80), i("Haricots blancs (boîte)", 90), i("Tomates concassées", 100), i("Ditalini", 35), i("Ail", 1, "gousse"), i("Bouillon de légumes (cube)", 0.5, "pièce"), i("Romarin", 0.5, "càc"), i("Huile d'olive", 15, "ml")],
  instructions: [
    "Base|Couper tous les légumes en petits dés de même taille. Faire suer l'oignon, la carotte, le céleri et le poireau 10 minutes dans les deux tiers de l'huile, à feu doux, avec une pincée de sel.",
    "Mouiller|Ajouter l'ail et le romarin 1 minute, puis les tomates, le chou, la pomme de terre, le bouillon et {400 ml} d'eau. Laisser frémir 20 minutes.",
    "Lier|Écraser un tiers des haricots à la fourchette et les ajouter avec les haricots entiers : leur amidon épaissit le bouillon sans crème.",
    "Pâtes|Ajouter les pâtes et cuire le temps indiqué sur le paquet, en remuant pour qu'elles n'accrochent pas. Rallonger d'un peu d'eau si la soupe épaissit trop.",
    "Servir|Laisser reposer 5 minutes hors du feu, poivrer et arroser du reste d'huile."
  ],
  tips: ["Pour en préparer d'avance, cuisez les pâtes à part et ajoutez-les au service : elles gonflent et boivent tout le bouillon.", "Le minestrone suit les saisons : courgettes, haricots verts et basilic en été."]
},
{
  id: "s22", name: "Velouté de potimarron et châtaignes, graines grillées et pain de campagne", category: "sain", course: "plat",
  diet: [T.SP, T.H, T.VG], equipments: ["base", "mixeur"], prepTime: 15, cookTime: 30, difficulty: 1,
  costPerPerson: 3, calories: 480, protein: 12,
  skills: ["Velouté lisse", "Torréfier des graines", "Équilibrer une soupe sucrée"],
  ingredients: [i("Potimarron", 280), i("Châtaignes cuites", 70), i("Oignon", 0.5, "pièce"), i("Bouillon de légumes (cube)", 0.5, "pièce"), i("Crème liquide 30 %", 30, "ml"), i("Muscade", 0.1, "càc"), i("Graines de courge", 8), i("Huile d'olive", 10, "ml"), i("Pain de campagne", 1, "tranche")],
  instructions: [
    "Préparer|Laver et brosser le potimarron, le couper en deux et retirer les graines. Le détailler en cubes sans l'éplucher : la peau fond à la cuisson.",
    "Suer|Faire revenir l'oignon émincé 5 minutes dans l'huile, ajouter le potimarron et cuire 5 minutes en remuant pour concentrer son goût.",
    "Cuire|Ajouter les trois quarts des châtaignes, le bouillon et {350 ml} d'eau. Laisser frémir 20 minutes, jusqu'à ce que le potimarron s'écrase sans résistance.",
    "Graines|Pendant ce temps, griller les graines de courge 3 minutes à sec dans une poêle, jusqu'à ce qu'elles commencent à éclater. Ajouter le reste des châtaignes émiettées 1 minute.",
    "Mixer|Mixer longuement avec la crème et la muscade. Ajuster la texture avec un peu d'eau chaude, puis saler et poivrer.",
    "Servir|Verser dans des bols, parsemer de graines et d'éclats de châtaigne, et servir avec le pain grillé."
  ],
  tips: ["Potimarron et châtaigne sont doux : un peu de poivre et quelques gouttes de citron ou de vinaigre évitent l'effet dessert.", "Laissez toujours la vapeur s'échapper en mixant une soupe chaude, pour éviter les projections."]
},
{
  id: "p23", name: "Pot-au-feu au paleron, légumes d'hiver, moutarde et cornichons", category: "proteine", course: "plat",
  diet: [T.SP, T.H, T.SL, T.SG], equipments: ["base"], prepTime: 25, cookTime: 210, difficulty: 1,
  costPerPerson: 5, calories: 610, protein: 48,
  skills: ["Démarrer une viande à l'eau froide", "Écumer un bouillon", "Cuire les légumes par étapes"],
  ingredients: [i("Paleron de bœuf", 210), i("Carotte", 120), i("Poireau", 100), i("Navet", 100), i("Pomme de terre", 180), i("Céleri branche", 30), i("Oignon", 0.25, "pièce"), i("Clou de girofle", 1, "pièce"), i("Laurier", 1, "feuille"), i("Thym", 0.25, "càc"), i("Poivre noir", 0.25, "càc"), i("Moutarde à l'ancienne", 1, "càc"), i("Cornichons", 15)],
  instructions: [
    "Démarrer à froid|Mettre la viande en gros morceaux dans une grande marmite et la couvrir largement d'eau froide. Porter doucement à frémissement et retirer l'écume pendant 10 minutes : c'est ce qui donne un bouillon clair.",
    "Parfumer|Ajouter l'oignon piqué du clou de girofle, le céleri, le laurier, le thym, le poivre et du sel. Laisser frémir 2 heures 15 à demi couvert. Le bouillon doit à peine trembler.",
    "Légumes|Ajouter les carottes et les navets en gros tronçons et cuire 25 minutes, puis les poireaux ficelés pour 20 minutes de plus.",
    "Pommes de terre|Cuire les pommes de terre à part, 20 à 25 minutes, dans un peu de bouillon prélevé : elles le troubleraient dans la marmite.",
    "Vérifier|La viande est prête quand une fourchette s'y enfonce sans effort. Sinon, prolonger de 20 à 30 minutes.",
    "Servir|Servir d'abord une tasse de bouillon, puis la viande et les légumes avec la moutarde, les cornichons et du gros sel."
  ],
  tips: ["Un bouillon qui bout fort durcit la viande et se trouble : gardez un simple frémissement.", "Les restes font un excellent hachis parmentier, et le bouillon se garde 3 jours au frais ou se congèle."]
},
{
  id: "p24", name: "Navarin d'agneau aux carottes, navets et petits pois", category: "proteine", course: "plat",
  diet: [T.SP, T.H, T.SL], equipments: ["base"], prepTime: 25, cookTime: 100, difficulty: 2,
  costPerPerson: 5.6, calories: 680, protein: 42,
  skills: ["Singer une viande", "Braiser à couvert", "Ajouter les légumes par temps de cuisson"],
  ingredients: [i("Épaule d'agneau", 190), i("Carotte", 100), i("Navet", 100), i("Pomme de terre grenaille", 150), i("Petits pois surgelés", 50), i("Oignon", 0.5, "pièce"), i("Ail", 1, "gousse"), i("Farine de blé", 5), i("Concentré de tomate", 1, "càs"), i("Thym", 0.5, "càc"), i("Laurier", 1, "feuille"), i("Huile neutre", 10, "ml"), i("Persil plat", 4)],
  instructions: [
    "Colorer|Couper l'agneau en cubes de 4 cm, les éponger et les saler. Les dorer dans l'huile à feu vif, en plusieurs fois, 8 minutes environ. Retirer l'excès de gras.",
    "Singer|Ajouter l'oignon émincé 4 minutes, puis saupoudrer de farine et remuer 2 minutes : elle blondit et liera la sauce. Ajouter le concentré et l'ail, 1 minute.",
    "Braiser|Verser {250 ml} d'eau chaude en grattant les sucs, ajouter le thym et le laurier. Couvrir et laisser mijoter 50 minutes à feu très doux.",
    "Légumes|Ajouter les carottes et les navets en tronçons ainsi que les pommes de terre entières. Poursuivre 30 minutes à couvert, en ajoutant un peu d'eau si nécessaire.",
    "Petits pois|Ajouter les petits pois pour les 5 dernières minutes : ils restent verts et fermes.",
    "Finir|Dégraisser la surface à la cuillère, rectifier l'assaisonnement et parsemer de persil."
  ],
  tips: ["L'épaule est un peu grasse et supporte bien les longues cuissons ; le gigot, plus maigre, serait sec.", "Préparé la veille, le navarin se dégraisse tout seul : le gras fige en surface au froid."]
},
{
  id: "f21", name: "Tartiflette au reblochon, lardons et oignons fondants, salade verte", category: "fastfood", course: "plat",
  diet: [T.SG], equipments: ["base", "four"], prepTime: 20, cookTime: 45, difficulty: 1,
  costPerPerson: 3.3, calories: 830, protein: 34,
  skills: ["Cuire des pommes de terre sans les défaire", "Compoter des oignons", "Gratiner un fromage à croûte"],
  ingredients: [i("Pomme de terre", 280), i("Reblochon", 110), i("Lardons", 50), i("Oignon", 0.75, "pièce"), i("Vin blanc", 25, "ml"), i("Crème fraîche épaisse", 20), i("Salade verte", 50), i("Huile neutre", 5, "ml"), i("Vinaigre de cidre", 1, "càc")],
  instructions: [
    "Pommes de terre|Cuire les pommes de terre entières avec leur peau 20 minutes à l'eau salée : un couteau doit y entrer avec une légère résistance. Les éplucher tièdes et les couper en rondelles épaisses.",
    "Garniture|Faire dorer les lardons 5 minutes sans matière grasse. Ajouter les oignons émincés et les cuire 12 minutes à feu moyen, jusqu'à ce qu'ils soient fondants. Verser le vin et le laisser s'évaporer entièrement.",
    "Monter|Préchauffer le four à 200 °C. Alterner pommes de terre et garniture dans un plat, puis répartir la crème et du poivre. Ne pas saler : lardons et fromage suffisent.",
    "Reblochon|Couper le reblochon en deux dans l'épaisseur, puis en morceaux, et les poser sur le plat, croûte vers le haut.",
    "Gratiner|Enfourner 20 minutes, jusqu'à ce que le fromage ait coulé et que la croûte dore. Servir avec la salade assaisonnée d'huile et de vinaigre."
  ],
  tips: ["Choisissez des pommes de terre à chair ferme (charlotte, amandine) : les autres s'écrasent.", "Le reblochon est au lait cru : déconseillé aux femmes enceintes, aux jeunes enfants et aux personnes fragiles, même en gratin si le cœur n'est pas bien chaud."]
},
{
  id: "s23", name: "Risotto au potimarron, sauge croustillante et parmesan", category: "sain", course: "plat",
  diet: [T.SP, T.SG, T.VG], equipments: ["base"], prepTime: 15, cookTime: 35, difficulty: 2,
  costPerPerson: 3.1, calories: 640, protein: 16,
  skills: ["Nacrer un riz", "Mouiller louche par louche", "Mantecare au beurre froid"],
  ingredients: [i("Riz arborio", 80), i("Potimarron", 200), i("Échalote", 1, "pièce"), i("Vin blanc", 40, "ml"), i("Bouillon de légumes (cube)", 0.5, "pièce"), i("Beurre", 15), i("Parmesan", 20), i("Sauge", 3), i("Huile d'olive", 10, "ml")],
  instructions: [
    "Potimarron|Couper le potimarron non épluché en dés de 1 cm. Les cuire 12 minutes dans la moitié de l'huile avec 3 cuillères d'eau, à couvert. En écraser la moitié et garder le reste en morceaux.",
    "Sauge|Faire mousser un tiers du beurre dans une petite poêle et y frire les feuilles de sauge 1 minute. Les égoutter sur du papier absorbant et garder ce beurre parfumé.",
    "Nacrer|Maintenir au chaud le bouillon dissous dans {350 ml} d'eau. Faire suer l'échalote ciselée 3 minutes dans le reste d'huile, ajouter le riz et remuer 2 minutes, jusqu'à ce que les grains soient translucides.",
    "Mouiller|Verser le vin et le laisser s'évaporer. Ajouter le bouillon chaud louche par louche, en remuant souvent et en attendant que chaque ajout soit absorbé, 17 minutes environ. Incorporer la purée de potimarron à mi-cuisson.",
    "Mantecare|Hors du feu, ajouter le reste du beurre bien froid et le parmesan. Remuer vivement puis couvrir 2 minutes : le risotto doit couler lentement dans l'assiette.",
    "Servir|Ajouter les dés de potimarron, la sauge croustillante et un filet de beurre parfumé."
  ],
  tips: ["Un bouillon froid arrête la cuisson à chaque louche : gardez-le frémissant à côté.", "Le riz doit garder un cœur légèrement ferme. Trop épais, il se détend avec un peu de bouillon."]
},
{
  id: "s24", name: "Colombo de poulet aux patates douces et citron vert, riz blanc", category: "sain", course: "plat",
  diet: [T.SP, T.H, T.SL, T.SG], equipments: ["base"], prepTime: 20, cookTime: 45, difficulty: 1,
  costPerPerson: 3.8, calories: 690, protein: 39,
  skills: ["Mariner aux épices", "Torréfier un mélange d'épices", "Mijoter une volaille"],
  ingredients: [i("Haut de cuisse de poulet", 2, "pièce"), i("Épices à colombo", 2, "càc"), i("Citron vert", 0.5, "pièce"), i("Oignon", 0.5, "pièce"), i("Ail", 2, "gousse"), i("Patate douce", 130), i("Carotte", 60), i("Thym", 0.5, "càc"), i("Piment d'Espelette", 0.25, "càc"), i("Huile neutre", 15, "ml"), i("Persil plat", 4), i("Riz basmati", 65)],
  instructions: [
    "Mariner|Mélanger le poulet avec la moitié du jus de citron vert, la moitié des épices, l'ail écrasé, du sel et du poivre. Laisser 30 minutes au frais, ou une nuit.",
    "Dorer|Égoutter le poulet et le dorer dans l'huile 8 minutes côté peau, puis 3 minutes de l'autre côté. Réserver.",
    "Épices|Dans la même cocotte, faire revenir l'oignon émincé 5 minutes. Ajouter le reste des épices et remuer 30 secondes à feu doux : la chaleur réveille leurs arômes, mais elles brûlent vite.",
    "Mijoter|Remettre le poulet et la marinade, ajouter la carotte en rondelles, le thym, le piment et {200 ml} d'eau. Couvrir et laisser mijoter 15 minutes, puis ajouter la patate douce en gros cubes pour 20 minutes.",
    "Riz|Pendant ce temps, cuire le riz rincé dans 1,5 fois son volume d'eau salée, couvert, 12 minutes à feu très doux, puis 5 minutes de repos.",
    "Finir|Le poulet doit être cuit jusqu'à l'os, avec un jus clair. Ajouter le reste de citron vert et le persil, et servir avec le riz."
  ],
  tips: ["Le mélange à colombo réunit souvent curcuma, coriandre, cumin, fenugrec et moutarde : lisez l'étiquette en cas d'allergie.", "Aux Antilles, on ajoute volontiers aubergine, courgette ou christophine selon la saison."]
},
{
  id: "e31", name: "Rougail saucisse à la tomate et au gingembre, riz et haricots rouges", category: "economique", course: "plat",
  diet: [T.SL, T.SG], equipments: ["base"], prepTime: 15, cookTime: 45, difficulty: 1,
  costPerPerson: 3, calories: 780, protein: 31,
  skills: ["Dégraisser des saucisses", "Compoter une base tomate-oignon", "Doser le piment"],
  ingredients: [i("Saucisse de Toulouse", 1.5, "pièce"), i("Tomates concassées", 160), i("Oignon", 0.75, "pièce"), i("Ail", 2, "gousse"), i("Gingembre frais", 5), i("Curcuma", 0.25, "càc"), i("Thym", 0.5, "càc"), i("Piment d'Espelette", 0.5, "càc"), i("Huile neutre", 5, "ml"), i("Riz basmati", 70), i("Haricots rouges (boîte)", 70)],
  instructions: [
    "Pocher|Piquer les saucisses et les plonger 10 minutes dans l'eau frémissante : elles perdent une partie de leur gras. Les égoutter et les couper en tronçons de 2 cm.",
    "Dorer|Saisir les tronçons 5 minutes dans l'huile à feu moyen-vif, puis les réserver et ne garder qu'une cuillère de gras.",
    "Base|Faire revenir les oignons émincés 8 minutes. Ajouter l'ail et le gingembre râpés, le curcuma, le thym et le piment, 1 minute.",
    "Mijoter|Verser les tomates et {60 ml} d'eau, remettre les saucisses et laisser mijoter 20 minutes à feu doux, à demi couvert, jusqu'à ce que la sauce soit épaisse.",
    "Riz et haricots|Cuire le riz rincé dans 1,5 fois son volume d'eau salée, couvert, 12 minutes, puis 5 minutes de repos. Réchauffer les haricots 5 minutes avec un peu de sauce.",
    "Servir|Servir le rougail sur le riz, avec les haricots à côté."
  ],
  tips: ["À La Réunion, le plat se fait avec des saucisses fumées : si vous en trouvez, pochez-les deux fois pour les dessaler.", "Le piment se dose à table autant qu'à la cuisson : commencez doucement."]
},
{
  id: "p25", name: "Mafé de bœuf à la sauce cacahuète, patate douce et riz blanc", category: "proteine", course: "plat",
  diet: [T.SP, T.H, T.SL, T.SG], equipments: ["base"], prepTime: 20, cookTime: 120, difficulty: 2,
  costPerPerson: 4.2, calories: 820, protein: 47,
  skills: ["Braiser un morceau à collagène", "Lier une sauce à la cacahuète", "Cuire jusqu'à ce que l'huile remonte"],
  ingredients: [i("Paleron de bœuf", 160), i("Beurre de cacahuète", 35), i("Concentré de tomate", 1, "càs"), i("Oignon", 0.5, "pièce"), i("Ail", 1, "gousse"), i("Carotte", 80), i("Patate douce", 100), i("Chou blanc", 60), i("Laurier", 1, "feuille"), i("Piment d'Espelette", 0.25, "càc"), i("Huile neutre", 10, "ml"), i("Riz basmati", 65)],
  instructions: [
    "Colorer|Couper le bœuf en cubes de 4 cm, les éponger, les saler et les dorer dans l'huile à feu vif, en plusieurs fois.",
    "Base|Baisser le feu, ajouter l'oignon émincé 5 minutes, puis l'ail et le concentré. Remuer 2 minutes : le concentré fonce et perd son acidité.",
    "Braiser|Verser {300 ml} d'eau chaude, ajouter le laurier et le piment. Couvrir et laisser mijoter 1 heure 15 à feu doux.",
    "Cacahuète|Délayer le beurre de cacahuète dans une louche de bouillon chaud pour éviter les grumeaux, puis le verser dans la cocotte.",
    "Légumes|Ajouter la carotte et le chou en gros morceaux, puis la patate douce 10 minutes plus tard. Cuire 30 minutes en remuant le fond, car la sauce accroche. Elle est prête quand une fine couche d'huile remonte en surface.",
    "Servir|Cuire le riz rincé dans 1,5 fois son volume d'eau salée, couvert, 12 minutes, puis 5 minutes de repos. Servir la viande et les légumes nappés de sauce."
  ],
  tips: ["Prenez un beurre de cacahuète sans sucre ni huile ajoutés : la liste d'ingrédients doit se limiter à l'arachide, avec éventuellement du sel.", "L'arachide est un allergène majeur : prévenez vos invités."]
},
{
  id: "p26", name: "Coq au vin, lardons, champignons et petits oignons, pommes vapeur", category: "proteine", course: "plat",
  diet: [], equipments: ["base"], prepTime: 35, cookTime: 100, difficulty: 3,
  costPerPerson: 6.1, calories: 760, protein: 44,
  skills: ["Mariner au vin et le réduire", "Lier au beurre manié", "Cuire une garniture à part"],
  ingredients: [i("Cuisse de poulet", 1, "pièce"), i("Vin rouge", 200, "ml"), i("Lardons", 30), i("Champignons de Paris", 80), i("Petits oignons grelots", 60), i("Carotte", 60), i("Ail", 1, "gousse"), i("Fond de volaille (déshydraté)", 0.5, "càc"), i("Farine de blé", 6), i("Beurre", 12), i("Thym", 0.5, "càc"), i("Laurier", 1, "feuille"), i("Pomme de terre", 200), i("Persil plat", 4), i("Huile neutre", 5, "ml")],
  instructions: [
    "Mariner|La veille, couvrir le poulet de vin avec la carotte en rondelles, l'ail, le thym et le laurier. Laisser au réfrigérateur 12 heures : la viande se colore et se parfume.",
    "Colorer|Égoutter et bien éponger le poulet, en gardant la marinade. Dorer les lardons, les réserver, puis colorer le poulet 10 minutes dans leur gras avec l'huile. Ajouter les carottes 3 minutes.",
    "Réduire le vin|Verser la marinade et la faire bouillir 8 minutes à découvert, en écumant : l'alcool s'évapore et l'acidité s'adoucit.",
    "Mijoter|Ajouter le fond dissous dans {100 ml} d'eau. Couvrir et laisser frémir 1 heure à feu très doux. La chair doit se détacher facilement de l'os.",
    "Garniture|Glacer les petits oignons épluchés 15 minutes avec un quart du beurre et un fond d'eau. Dorer les champignons à part 6 minutes à feu vif dans un autre quart du beurre.",
    "Lier|Retirer le poulet et réduire la sauce 5 minutes. Pétrir le reste du beurre avec la farine et l'incorporer par petits morceaux en fouettant : la sauce devient brillante et nappe la cuillère. Cuire 3 minutes.",
    "Finir|Remettre le poulet, les lardons et la garniture 5 minutes. Servir avec les pommes de terre cuites 20 minutes à l'eau ou à la vapeur, et le persil."
  ],
  tips: ["Un vrai coq, plus ferme, demande 2 h 30 à 3 heures de cuisson ; avec du poulet, une heure suffit.", "Le vin n'a pas besoin d'être cher, mais un vin que vous ne boiriez pas donnera une sauce que vous n'aimerez pas."]
}
);

/* ---------- LOT 4 : FAMILIAUX ET PLATS DU MONDE ---------- */
RECIPES.push(
{
  id: "x23", name: "Tagliatelles crémeuses au saumon, citron et aneth", category: "express", course: "plat",
  diet: [T.SP, T.H], equipments: ["base"], prepTime: 5, cookTime: 13, difficulty: 1,
  costPerPerson: 4, calories: 690, protein: 36,
  skills: ["Garder un saumon nacré", "Sauce crème au citron", "Lier à l'eau de cuisson"],
  ingredients: [i("Tagliatelles", 90), i("Pavé de saumon", 110), i("Échalote", 1, "pièce"), i("Crème fraîche épaisse", 45), i("Citron", 0.25, "pièce"), i("Aneth", 4), i("Huile d'olive", 8, "ml")],
  instructions: [
    "Pâtes|Cuire les tagliatelles dans une grande eau salée, 1 minute de moins que le temps du paquet. Garder une tasse d'eau de cuisson.",
    "Saumon|Pendant ce temps, retirer la peau du saumon et le couper en cubes de 2 cm. Le saler et le saisir 2 minutes dans l'huile à feu moyen-vif, puis le réserver : il finira de cuire dans la sauce.",
    "Sauce|Dans la même poêle, faire fondre l'échalote ciselée 2 minutes. Ajouter la crème et une petite louche d'eau de cuisson, puis laisser frémir 2 minutes.",
    "Lier|Ajouter les pâtes et mélanger 1 minute. Couper le feu, incorporer le saumon, le zeste, un trait de jus de citron et l'aneth. Poivrer généreusement et servir aussitôt."
  ],
  tips: ["Le citron s'ajoute hors du feu : dans une crème qui bout, il peut la faire trancher.", "Remuez délicatement après avoir remis le saumon, sinon il s'émiette dans la sauce."]
},
{
  id: "f22", name: "Cordon bleu maison à la dinde et au comté, haricots verts", category: "fastfood", course: "plat",
  diet: [T.SP, T.H], equipments: ["base"], prepTime: 25, cookTime: 20, difficulty: 1,
  costPerPerson: 4, calories: 640, protein: 52,
  skills: ["Fermer une escalope farcie", "Paner à l'anglaise", "Cuire une panure sans la brûler"],
  ingredients: [i("Escalope de dinde", 150), i("Jambon de dinde", 1, "tranche"), i("Comté", 30), i("Farine de blé", 10), i("Œuf", 0.5, "pièce"), i("Chapelure", 30), i("Huile neutre", 20, "ml"), i("Haricots verts", 180), i("Beurre", 5), i("Ail", 0.5, "gousse"), i("Citron", 0.25, "pièce")],
  instructions: [
    "Aplatir|Poser l'escalope entre deux feuilles de papier cuisson et l'aplatir à 5 mm avec une casserole, sans la déchirer. Saler légèrement et poivrer.",
    "Garnir|Poser le jambon et le comté en lamelles sur une moitié, en laissant 1 cm de bord libre. Replier et presser les bords : c'est ce bord sans garniture qui retient le fromage.",
    "Paner|Passer le cordon bleu dans la farine, l'œuf battu puis la chapelure, sans oublier la tranche. Laisser 10 minutes au frais pour que la panure adhère.",
    "Haricots verts|Cuire les haricots 8 minutes dans l'eau bouillante salée, les égoutter, puis les faire sauter 2 minutes avec le beurre et l'ail haché.",
    "Cuire|Chauffer l'huile à feu moyen et cuire le cordon bleu 5 à 6 minutes par face, jusqu'à ce qu'il soit bien doré et la viande cuite à cœur (74 °C).",
    "Servir|Égoutter 1 minute sur du papier absorbant et servir avec les haricots et le citron."
  ],
  tips: ["À feu trop vif, la panure brunit avant que la dinde soit cuite : restez à feu moyen.", "Panés à l'avance, les cordons bleus se congèlent crus. Finissez-les alors 20 minutes au four à 180 °C après les avoir dorés."]
},
{
  id: "e32", name: "Saucisse de Toulouse et purée maison, jus aux oignons", category: "economique", course: "plat",
  diet: [], equipments: ["base"], prepTime: 15, cookTime: 35, difficulty: 1,
  costPerPerson: 2.9, calories: 740, protein: 26,
  skills: ["Purée lisse", "Cuire une saucisse sans l'éclater", "Jus aux oignons"],
  ingredients: [i("Saucisse de Toulouse", 1.25, "pièce"), i("Pomme de terre", 300), i("Lait", 60, "ml"), i("Beurre", 20), i("Muscade", 0.1, "càc"), i("Oignon", 0.75, "pièce"), i("Fond de veau (déshydraté)", 0.5, "càc"), i("Moutarde", 1, "càc"), i("Huile neutre", 5, "ml")],
  instructions: [
    "Pommes de terre|Éplucher les pommes de terre, les couper en gros morceaux et les cuire 20 minutes dans l'eau salée, en partant à froid.",
    "Saucisses|Pendant ce temps, cuire les saucisses 15 à 18 minutes dans l'huile à feu moyen-doux en les retournant souvent. Ne pas les piquer : elles garderaient moins de jus. Elles doivent être cuites à cœur, sans rosé.",
    "Jus|Réserver les saucisses. Dans la même poêle, faire dorer les oignons émincés 8 minutes. Verser le fond dissous dans {80 ml} d'eau chaude, gratter les sucs, réduire de moitié et ajouter la moutarde hors du feu.",
    "Purée|Égoutter les pommes de terre et les laisser sécher 1 minute sur le feu éteint. Les passer au presse-purée, incorporer le beurre, puis le lait chaud peu à peu. Assaisonner de sel et de muscade.",
    "Servir|Creuser un puits dans la purée, y verser le jus aux oignons et poser les saucisses."
  ],
  tips: ["Jamais de mixeur pour une purée : il libère l'amidon et la rend élastique.", "Le lait doit être chaud : froid, il refroidit la purée et l'absorption se fait mal."]
},
{
  id: "e33", name: "Quiche au saumon et aux épinards, salade verte", category: "economique", course: "plat",
  diet: [T.SP, T.H], equipments: ["base", "four"], prepTime: 20, cookTime: 45, difficulty: 1,
  costPerPerson: 3.5, calories: 620, protein: 28,
  skills: ["Essorer des épinards", "Cuisson à blanc", "Appareil à quiche"],
  ingredients: [i("Pâte brisée", 0.25, "pièce"), i("Pavé de saumon", 75), i("Épinards frais", 100), i("Œuf", 0.75, "pièce"), i("Crème liquide 30 %", 50, "ml"), i("Lait", 40, "ml"), i("Emmental râpé", 15), i("Muscade", 0.1, "càc"), i("Salade verte", 50), i("Huile d'olive", 8, "ml"), i("Vinaigre de cidre", 1, "càc")],
  instructions: [
    "Fond|Préchauffer le four à 180 °C. Garnir un moule de 28 cm avec la pâte (un rouleau pour 4 personnes), la piquer et la précuire 10 minutes.",
    "Épinards|Faire tomber les épinards 2 minutes à la poêle avec la moitié de l'huile. Les laisser tiédir, puis les presser fortement dans les mains : ils ne doivent plus rendre d'eau.",
    "Appareil|Battre les œufs avec la crème, le lait, la muscade, du sel et du poivre.",
    "Garnir|Répartir les épinards hachés et le saumon cru en cubes de 2 cm, sans peau ni arêtes. Verser l'appareil et parsemer d'emmental.",
    "Cuire|Enfourner 30 à 35 minutes, jusqu'à ce que le dessus soit doré et le centre à peine tremblant.",
    "Servir|Laisser reposer 10 minutes. Servir avec la salade assaisonnée du reste d'huile et du vinaigre."
  ],
  tips: ["L'eau des épinards est l'ennemie de la quiche : pressez-les deux fois plutôt qu'une.", "Le saumon se met cru : précuit, il serait sec à la sortie du four."]
},
{
  id: "p27", name: "Poule au pot, légumes d'hiver, riz et sauce crémeuse au bouillon", category: "proteine", course: "plat",
  diet: [T.SP, T.H], equipments: ["base"], prepTime: 25, cookTime: 80, difficulty: 2,
  costPerPerson: 4.2, calories: 720, protein: 42,
  skills: ["Pocher une volaille", "Velouté au bouillon", "Lier au jaune d'œuf"],
  ingredients: [i("Cuisse de poulet", 1, "pièce"), i("Carotte", 100), i("Poireau", 80), i("Navet", 70), i("Céleri branche", 30), i("Oignon", 0.25, "pièce"), i("Clou de girofle", 1, "pièce"), i("Laurier", 1, "feuille"), i("Thym", 0.25, "càc"), i("Riz basmati", 60), i("Beurre", 10), i("Farine de blé", 10), i("Crème fraîche épaisse", 25), i("Jaune d'œuf", 0.5, "pièce"), i("Citron", 0.25, "pièce")],
  instructions: [
    "Pocher|Mettre le poulet dans une marmite, le couvrir d'eau froide et porter doucement à frémissement. Écumer 5 minutes, puis ajouter l'oignon piqué du clou de girofle, le céleri, le laurier, le thym et du sel. Laisser frémir 25 minutes.",
    "Légumes|Ajouter les carottes et les navets en tronçons, cuire 15 minutes, puis les poireaux pour 20 minutes de plus. La chair du poulet doit se détacher de l'os.",
    "Riz|Cuire le riz rincé dans 1,5 fois son volume de bouillon prélevé dans la marmite, couvert, 12 minutes à feu très doux, puis 5 minutes de repos.",
    "Sauce|Faire fondre le beurre, ajouter la farine et remuer 2 minutes sans coloration. Verser {150 ml} de bouillon chaud en fouettant et cuire 5 minutes.",
    "Lier|Mélanger la crème et le jaune d'œuf, les délayer avec une louche de sauce, puis verser le tout dans la casserole. Chauffer 1 minute en remuant, sans faire bouillir. Finir avec un trait de citron.",
    "Servir|Dresser le poulet et les légumes égouttés avec le riz, et napper de sauce."
  ],
  tips: ["Une vraie poule, plus ferme et plus goûteuse, demande 2 h 30 à 3 heures de frémissement.", "Après l'ajout du jaune, la sauce ne doit plus bouillir : il coagulerait en grains."]
},
{
  id: "p28", name: "Parmentier de canard confit, purée dorée au four et salade", category: "proteine", course: "plat",
  diet: [T.SP, T.H], equipments: ["base", "four"], prepTime: 25, cookTime: 50, difficulty: 2,
  costPerPerson: 5.6, calories: 780, protein: 34,
  skills: ["Dégraisser et effilocher un confit", "Purée lisse", "Gratiner"],
  ingredients: [i("Confit de canard", 0.75, "pièce"), i("Pomme de terre", 300), i("Lait", 60, "ml"), i("Beurre", 10), i("Échalote", 1.5, "pièce"), i("Ail", 0.5, "gousse"), i("Persil plat", 5), i("Muscade", 0.1, "càc"), i("Chapelure", 6), i("Salade verte", 50), i("Huile d'olive", 5, "ml"), i("Vinaigre de cidre", 1, "càc")],
  instructions: [
    "Purée|Cuire les pommes de terre épluchées 20 minutes dans l'eau salée, en partant à froid. Les écraser au presse-purée avec le beurre, puis incorporer le lait chaud et la muscade.",
    "Confit|Pendant ce temps, faire fondre le gras du confit 10 minutes à la poêle à feu doux, côté peau. Retirer la peau et les os, puis effilocher la chair en vérifiant qu'il ne reste aucun petit os.",
    "Garniture|Garder une cuillère de gras dans la poêle et y faire fondre les échalotes émincées 6 minutes. Ajouter l'ail, le canard et le persil, et mélanger 2 minutes. Goûter avant de saler : le confit l'est déjà.",
    "Monter|Préchauffer le four à 200 °C. Étaler le canard dans un plat, couvrir de purée, strier la surface à la fourchette et parsemer de chapelure.",
    "Gratiner|Enfourner 20 minutes, jusqu'à ce que le dessus soit doré. Servir avec la salade assaisonnée d'huile et de vinaigre."
  ],
  tips: ["Gardez le gras du confit au réfrigérateur : il fait des pommes de terre sautées remarquables.", "Salez peu la purée, elle compense une garniture naturellement salée."]
},
{
  id: "m22", name: "Parmigiana d'aubergines à la mozzarella et au basilic", category: "mediterraneen", course: "plat",
  diet: [T.SP, T.H, T.SG, T.VG], equipments: ["base", "four"], prepTime: 25, cookTime: 65, difficulty: 2,
  costPerPerson: 4.2, calories: 560, protein: 24,
  skills: ["Rôtir des aubergines sans excès d'huile", "Monter un plat en couches", "Laisser reposer un gratin"],
  ingredients: [i("Aubergine", 350), i("Tomates concassées", 220), i("Mozzarella", 80), i("Parmesan", 20), i("Oignon", 0.25, "pièce"), i("Ail", 1, "gousse"), i("Basilic frais", 6), i("Origan", 0.25, "càc"), i("Huile d'olive", 25, "ml")],
  instructions: [
    "Aubergines|Préchauffer le four à 210 °C. Couper les aubergines en tranches de 1 cm, les badigeonner d'huile des deux côtés et les saler. Les rôtir 25 minutes sur une plaque en les retournant une fois : elles doivent être souples et dorées.",
    "Sauce|Faire suer l'oignon ciselé 5 minutes dans le reste d'huile, ajouter l'ail 30 secondes, puis les tomates et l'origan. Laisser réduire 20 minutes à feu doux : la sauce doit être épaisse.",
    "Mozzarella|Couper la mozzarella en tranches et la laisser égoutter sur du papier absorbant pendant la cuisson de la sauce.",
    "Monter|Alterner dans un plat une fine couche de sauce, des aubergines, du basilic, de la mozzarella et du parmesan. Répéter, puis terminer par de la sauce et du parmesan.",
    "Cuire|Enfourner 30 minutes à 190 °C, jusqu'à ce que le dessus soit gratiné et que la sauce bouillonne sur les bords.",
    "Reposer|Attendre 15 minutes avant de couper : les couches se tiennent et les goûts se fondent."
  ],
  tips: ["La recette traditionnelle frit les aubergines. Rôties, elles absorbent beaucoup moins d'huile.", "Comme les lasagnes, la parmigiana est meilleure le lendemain."]
},
{
  id: "m23", name: "Tajine de poulet au citron confit et aux olives, semoule", category: "mediterraneen", course: "plat",
  diet: [T.SP, T.H, T.SL], equipments: ["base"], prepTime: 15, cookTime: 60, difficulty: 1,
  costPerPerson: 3.9, calories: 670, protein: 38,
  skills: ["Mijoter à l'étouffée", "Doser le citron confit", "Égrainer une semoule"],
  ingredients: [i("Haut de cuisse de poulet", 2, "pièce"), i("Citron confit", 0.5, "pièce"), i("Olives vertes", 25), i("Oignon", 1, "pièce"), i("Ail", 1, "gousse"), i("Gingembre frais", 4), i("Curcuma", 0.5, "càc"), i("Cumin moulu", 0.5, "càc"), i("Coriandre fraîche", 6), i("Huile d'olive", 15, "ml"), i("Semoule", 65)],
  instructions: [
    "Dorer|Dorer le poulet côté peau 8 minutes dans les deux tiers de l'huile, puis 3 minutes de l'autre côté. Réserver et ne garder qu'une cuillère de gras.",
    "Épices|Faire fondre les oignons émincés 8 minutes. Ajouter l'ail, le gingembre râpé, le curcuma et le cumin, et remuer 1 minute.",
    "Mijoter|Remettre le poulet, verser {180 ml} d'eau et ajouter la moitié de la coriandre. Couvrir et cuire 30 minutes à feu doux.",
    "Citron et olives|Rincer le citron confit, retirer la pulpe et couper l'écorce en lanières. L'ajouter avec les olives rincées et poursuivre 10 minutes à découvert, le temps que la sauce réduise.",
    "Semoule|Verser le même volume d'eau bouillante salée sur la semoule, couvrir 5 minutes, puis l'égrainer à la fourchette avec le reste d'huile.",
    "Servir|Goûter avant de saler, car le citron et les olives le sont déjà. Parsemer du reste de coriandre."
  ],
  tips: ["Seule l'écorce du citron confit se mange : la pulpe est très salée et amère.", "Pas besoin de plat à tajine : une cocotte à couvercle lourd donne le même résultat."]
},
{
  id: "s25", name: "Bo bun au bœuf et à la citronnelle, vermicelles, herbes et cacahuètes", category: "sain", course: "plat",
  diet: [T.SP, T.H, T.SL, T.SG], equipments: ["base"], prepTime: 25, cookTime: 10, difficulty: 2,
  costPerPerson: 5.6, calories: 610, protein: 38,
  skills: ["Mariner et saisir un bœuf émincé", "Équilibrer une sauce nuoc-cham", "Monter un bol chaud-froid"],
  ingredients: [i("Bœuf à sauter", 130), i("Nouilles de riz", 65), i("Citronnelle", 0.5, "pièce"), i("Ail", 2, "gousse"), i("Oignon", 0.25, "pièce"), i("Sauce nuoc-mâm", 5, "càc"), i("Citron vert", 0.5, "pièce"), i("Sucre", 3, "càc"), i("Carotte", 60), i("Concombre", 70), i("Salade verte", 40), i("Pousses de soja", 40), i("Menthe fraîche", 5), i("Cacahuètes", 15), i("Huile neutre", 10, "ml"), i("Piment d'Espelette", 0.25, "càc")],
  instructions: [
    "Mariner|Émincer le bœuf très finement contre les fibres. Le mélanger avec la citronnelle hachée menu, la moitié de l'ail, un quart du nuoc-mâm et un tiers du sucre. Laisser 15 minutes.",
    "Sauce|Dissoudre le reste du sucre dans {50 ml} d'eau tiède. Ajouter le reste du nuoc-mâm, le jus de citron vert, le reste d'ail et le piment. La sauce doit être à la fois salée, sucrée et acide.",
    "Crudités|Râper la carotte, couper le concombre en bâtonnets et ciseler la salade. Rincer les pousses de soja et les blanchir 30 secondes à l'eau bouillante.",
    "Nouilles|Cuire les nouilles selon le paquet, puis les rincer aussitôt à l'eau froide et bien les égoutter pour qu'elles ne collent pas.",
    "Bœuf|Chauffer l'huile dans un wok à feu très vif. Saisir l'oignon 1 minute, puis le bœuf 2 minutes en une seule couche : il doit colorer sans rendre d'eau.",
    "Monter|Répartir salade, nouilles et crudités dans un bol, poser le bœuf chaud et parsemer de menthe et de cacahuètes concassées. Verser la sauce au dernier moment et mélanger."
  ],
  tips: ["Tout le plaisir vient du contraste entre le bœuf brûlant et les crudités froides : saisissez la viande en dernier.", "Au restaurant, le bo bun est souvent servi avec un nem coupé en morceaux : à ajouter si vous en avez."]
},
{
  id: "f23", name: "Fajitas au bœuf, poivrons et oignons grillés, guacamole", category: "fastfood", course: "plat",
  diet: [T.SP, T.H, T.SL], equipments: ["base"], prepTime: 20, cookTime: 15, difficulty: 1,
  costPerPerson: 5.6, calories: 690, protein: 38,
  skills: ["Griller à feu vif", "Marinade sèche aux épices", "Réchauffer des tortillas"],
  ingredients: [i("Bœuf à sauter", 130), i("Poivron rouge", 0.75, "pièce"), i("Oignon rouge", 0.5, "pièce"), i("Tortilla de blé", 2, "pièce"), i("Avocat", 0.5, "pièce"), i("Citron vert", 0.5, "pièce"), i("Tomate", 50), i("Ail", 1, "gousse"), i("Cumin moulu", 0.5, "càc"), i("Paprika fumé", 0.5, "càc"), i("Origan", 0.25, "càc"), i("Piment d'Espelette", 0.25, "càc"), i("Coriandre fraîche", 4), i("Huile neutre", 12, "ml")],
  instructions: [
    "Mariner|Couper le bœuf en lanières contre les fibres. Le mélanger avec le cumin, le paprika, l'origan, le piment, l'ail râpé, la moitié de l'huile et un trait de citron vert. Laisser 10 minutes.",
    "Guacamole|Écraser l'avocat à la fourchette avec le reste du citron vert, la tomate épépinée en petits dés, la coriandre et du sel.",
    "Légumes|Chauffer une grande poêle à feu vif avec le reste d'huile. Griller le poivron et l'oignon en lanières 6 à 7 minutes : ils doivent brunir par endroits et rester croquants. Réserver.",
    "Bœuf|Dans la même poêle très chaude, saisir la viande 2 minutes en une seule couche, puis la retourner 1 minute. Saler et remettre les légumes pour les mélanger.",
    "Tortillas|Réchauffer les tortillas 20 secondes par face dans une poêle sèche et les garder sous un torchon propre.",
    "Servir|Tout poser sur la table : chacun garnit ses tortillas de bœuf, de légumes et de guacamole."
  ],
  tips: ["Le citron ne reste que 10 minutes sur la viande : au-delà, il en modifie la texture.", "Une poêle surchargée bout au lieu de griller. Cuisez en deux fois dès 3 personnes."]
}
);

/* ---------- LOT 5 : PLATS SIMPLES DU QUOTIDIEN ---------- */
RECIPES.push(
{
  id: "x24", name: "Penne au gorgonzola et aux noix, roquette", category: "express", course: "plat",
  diet: [T.SP, T.H, T.VG], equipments: ["base"], prepTime: 5, cookTime: 12, difficulty: 1,
  costPerPerson: 1.79, calories: 720, protein: 25,
  skills: ["Faire fondre un bleu sans le faire trancher", "Lier à l'eau de cuisson"],
  ingredients: [i("Penne", 95), i("Gorgonzola", 50), i("Crème liquide 30 %", 40, "ml"), i("Noix", 15), i("Roquette", 20), i("Poivre noir", 0.25, "càc")],
  instructions: [
    "Pâtes|Cuire les penne dans une grande eau peu salée, car le gorgonzola l'est déjà. Garder une tasse d'eau de cuisson.",
    "Noix|Pendant ce temps, griller les noix 3 minutes à sec dans une poêle, puis les concasser.",
    "Sauce|Dans la même poêle, chauffer la crème à feu doux, ajouter le gorgonzola en morceaux et remuer jusqu'à ce qu'il fonde. Ne pas faire bouillir.",
    "Lier|Ajouter les pâtes et un peu d'eau de cuisson, puis mélanger 1 minute : la sauce doit napper. Poivrer, parsemer de noix et de roquette, et servir aussitôt."
  ],
  tips: ["Le gorgonzola doux fond mieux et plaît davantage que le piquant.", "La sauce épaissit en refroidissant : servez dans des assiettes chaudes."]
},
{
  id: "x25", name: "Spaghetti au thon, tomate et olives noires", category: "express", course: "plat",
  diet: [T.SP, T.H, T.SL], equipments: ["base"], prepTime: 5, cookTime: 14, difficulty: 1,
  costPerPerson: 2.39, calories: 600, protein: 33,
  skills: ["Sauce tomate rapide", "Ajouter le thon sans le dessécher"],
  ingredients: [i("Spaghetti", 95), i("Thon au naturel (boîte)", 75), i("Tomates concassées", 180), i("Oignon", 0.5, "pièce"), i("Ail", 1, "gousse"), i("Olives noires", 15), i("Origan", 0.5, "càc"), i("Persil plat", 4), i("Huile d'olive", 12, "ml")],
  instructions: [
    "Sauce|Faire fondre l'oignon ciselé 4 minutes dans l'huile, ajouter l'ail 30 secondes, puis les tomates et l'origan. Laisser frémir 8 minutes.",
    "Pâtes|Pendant ce temps, cuire les spaghetti al dente dans l'eau salée et garder une tasse d'eau de cuisson.",
    "Thon|Égoutter le thon, l'émietter en gros morceaux et l'ajouter à la sauce avec les olives. Chauffer 1 minute seulement.",
    "Lier|Mélanger les pâtes à la sauce avec un peu d'eau de cuisson. Parsemer de persil et servir."
  ],
  tips: ["Le thon en boîte est déjà cuit : trop chauffé, il devient sec et filandreux.", "Une pincée de sucre corrige une tomate trop acide."]
},
{
  id: "s26", name: "Salade de pâtes à l'italienne, mozzarella, tomates et basilic", category: "sain", course: "plat",
  diet: [T.SP, T.H, T.VG], equipments: ["base"], prepTime: 15, cookTime: 10, difficulty: 1,
  costPerPerson: 2.81, calories: 590, protein: 22,
  skills: ["Cuire des pâtes pour une salade", "Assaisonner à tiède"],
  ingredients: [i("Penne", 80), i("Tomates cerises", 120), i("Mozzarella", 65), i("Olives noires", 20), i("Roquette", 25), i("Basilic frais", 5), i("Pignons de pin", 6), i("Huile d'olive", 15, "ml"), i("Citron", 0.25, "pièce")],
  instructions: [
    "Pâtes|Cuire les pâtes 1 minute de plus que pour un plat chaud : froides, elles raffermissent. Les égoutter et les passer rapidement sous l'eau fraîche.",
    "Assaisonner|Les mélanger encore tièdes avec l'huile, le jus de citron, du sel et du poivre : elles absorbent mieux la sauce. Laisser refroidir 10 minutes.",
    "Garniture|Couper les tomates en deux, la mozzarella en dés, et griller les pignons 2 minutes à sec.",
    "Assembler|Mélanger le tout avec les olives et le basilic. Ajouter la roquette au dernier moment pour qu'elle reste croquante."
  ],
  tips: ["Goûtez avant de servir : le froid atténue le sel et l'acidité.", "Se garde 2 jours au frais, sans la roquette."]
},
{
  id: "x26", name: "Riz sauté aux crevettes et à l'ananas", category: "express", course: "plat",
  diet: [T.SP, T.SL], equipments: ["base"], prepTime: 8, cookTime: 12, difficulty: 1,
  costPerPerson: 4.17, calories: 560, protein: 29,
  skills: ["Sauter un riz froid", "Saisir des crevettes sans les durcir"],
  ingredients: [i("Riz jasmin", 70), i("Crevettes décortiquées", 110), i("Ananas", 90), i("Petits pois surgelés", 40), i("Œuf", 0.5, "pièce"), i("Oignon vert", 1, "pièce"), i("Ail", 1, "gousse"), i("Curry en poudre", 0.5, "càc"), i("Sauce soja", 12, "ml"), i("Huile neutre", 12, "ml")],
  instructions: [
    "Riz|Utiliser un riz cuit la veille et refroidi au réfrigérateur. L'émietter à la main pour séparer les grains.",
    "Crevettes|Chauffer la moitié de l'huile dans un wok à feu vif. Saisir les crevettes épongées 1 minute par face et les réserver.",
    "Ananas|Dans le même wok, colorer l'ananas en dés 2 minutes, puis ajouter l'ail haché, le curry et les petits pois 1 minute.",
    "Sauter|Ajouter le reste d'huile et le riz, et le laisser 2 minutes sans remuer pour qu'il grille. Pousser le riz sur le côté, brouiller l'œuf, puis tout mélanger.",
    "Finir|Remettre les crevettes, verser la sauce soja sur les bords du wok et parsemer d'oignon vert."
  ],
  tips: ["Un riz fraîchement cuit colle. À défaut, étalez-le sur une plaque et laissez-le sécher 15 minutes au frais.", "Le riz cuit doit être mis au froid dans l'heure et consommé sous 24 heures."]
},
{
  id: "p29", name: "Sauté de dinde au paprika et aux poivrons, riz blanc", category: "proteine", course: "plat",
  diet: [T.SP, T.H, T.SG], equipments: ["base"], prepTime: 15, cookTime: 25, difficulty: 1,
  costPerPerson: 3.8, calories: 590, protein: 44,
  skills: ["Mijoter une viande maigre sans la sécher", "Chauffer le paprika sans le brûler"],
  ingredients: [i("Escalope de dinde", 150), i("Poivron rouge", 0.75, "pièce"), i("Oignon", 0.5, "pièce"), i("Ail", 1, "gousse"), i("Tomates concassées", 100), i("Paprika doux", 1.5, "càc"), i("Crème fraîche épaisse", 30), i("Huile neutre", 10, "ml"), i("Riz basmati", 70)],
  instructions: [
    "Dorer|Couper la dinde en cubes de 3 cm, les saler et les dorer 4 minutes dans l'huile à feu vif. Réserver.",
    "Légumes|Faire revenir l'oignon et le poivron en lanières 8 minutes à feu moyen dans la même sauteuse.",
    "Paprika|Baisser le feu, ajouter l'ail et le paprika et remuer 30 secondes : trop chauffé, il devient amer. Verser aussitôt les tomates et {60 ml} d'eau, puis cuire 8 minutes.",
    "Riz|Cuire le riz rincé dans 1,5 fois son volume d'eau salée, couvert, 12 minutes, puis 5 minutes de repos.",
    "Finir|Remettre la dinde 5 minutes à feu doux, jusqu'à ce qu'elle soit cuite à cœur, puis incorporer la crème hors du feu."
  ],
  tips: ["La dinde sèche vite : elle ne revient dans la sauce que pour les dernières minutes.", "Mélangez paprika doux et fumé pour un goût plus profond."]
},
{
  id: "p30", name: "Bavette à l'échalote, haricots verts et pommes grenaille", category: "proteine", course: "plat",
  diet: [T.SP, T.H, T.SG], equipments: ["base"], prepTime: 10, cookTime: 25, difficulty: 1,
  costPerPerson: 6.47, calories: 620, protein: 42,
  skills: ["Saisir une viande à fibres longues", "Compotée d'échalotes", "Laisser reposer une viande"],
  ingredients: [i("Bavette de bœuf", 160), i("Échalote", 3, "pièce"), i("Haricots verts", 150), i("Pomme de terre grenaille", 180), i("Beurre", 15), i("Huile neutre", 8, "ml"), i("Vinaigre de vin blanc", 0.5, "càs"), i("Thym", 0.25, "càc"), i("Persil plat", 3)],
  instructions: [
    "Légumes|Cuire les pommes de terre 15 minutes à l'eau salée et ajouter les haricots verts pour les 8 dernières minutes. Égoutter.",
    "Viande|Sortir la bavette 15 minutes avant et l'éponger. La saisir dans l'huile très chaude, 2 à 3 minutes par face pour une viande saignante, puis saler. La laisser reposer 5 minutes sous une feuille de papier cuisson.",
    "Échalotes|Baisser le feu et faire fondre les échalotes émincées 6 minutes dans la moitié du beurre avec le thym. Déglacer au vinaigre et {40 ml} d'eau, puis réduire de moitié.",
    "Finir|Incorporer hors du feu le reste du beurre et le jus rendu par la viande.",
    "Servir|Trancher la bavette perpendiculairement aux fibres, napper d'échalotes et servir avec les légumes et le persil."
  ],
  tips: ["Couper contre les fibres change tout : dans l'autre sens, la bavette est dure.", "Au-delà de rosée, cette pièce devient sèche : évitez de la servir bien cuite."]
},
{
  id: "e34", name: "Côtes de porc à la moutarde, pommes de terre sautées", category: "economique", course: "plat",
  diet: [T.SG], equipments: ["base"], prepTime: 10, cookTime: 30, difficulty: 1,
  costPerPerson: 3.31, calories: 690, protein: 41,
  skills: ["Cuire une côte sans la dessécher", "Sauce moutarde minute", "Pommes de terre sautées"],
  ingredients: [i("Côte de porc", 200), i("Moutarde à l'ancienne", 2, "càc"), i("Crème fraîche épaisse", 35), i("Échalote", 1, "pièce"), i("Pomme de terre", 250), i("Ail", 1, "gousse"), i("Persil plat", 4), i("Huile neutre", 15, "ml"), i("Beurre", 5)],
  instructions: [
    "Pommes de terre|Couper les pommes de terre en dés, les rincer et bien les sécher. Les cuire 20 minutes à la poêle dans les deux tiers de l'huile, à feu moyen, en ne les remuant que toutes les 4 minutes. Ajouter l'ail haché et le persil à la fin.",
    "Porc|Inciser le gras des côtes pour qu'elles restent plates. Les saler et les cuire 4 à 5 minutes par face dans le reste d'huile et le beurre. La viande doit être cuite à cœur, encore juteuse. Réserver au chaud.",
    "Sauce|Faire fondre l'échalote ciselée 2 minutes dans la poêle, verser {50 ml} d'eau et gratter les sucs. Ajouter la crème et laisser épaissir 2 minutes.",
    "Finir|Hors du feu, incorporer la moutarde et le jus des côtes. Napper et servir avec les pommes de terre."
  ],
  tips: ["La moutarde perd son goût si elle bout : ajoutez-la hors du feu.", "Rincer les pommes de terre retire l'amidon de surface : elles n'accrochent plus et dorent mieux."]
},
{
  id: "x27", name: "Colin meunière, beurre citronné et pommes vapeur", category: "express", course: "plat",
  diet: [T.SP, T.H], equipments: ["base"], prepTime: 5, cookTime: 15, difficulty: 1,
  costPerPerson: 4.08, calories: 510, protein: 32,
  skills: ["Fariner un poisson", "Beurre noisette au citron"],
  ingredients: [i("Filet de colin", 160), i("Farine de blé", 10), i("Beurre", 20), i("Huile neutre", 5, "ml"), i("Citron", 0.5, "pièce"), i("Persil plat", 5), i("Pomme de terre grenaille", 200)],
  instructions: [
    "Pommes de terre|Cuire les pommes de terre 15 minutes à la vapeur ou à l'eau salée : la pointe d'un couteau doit y entrer facilement.",
    "Fariner|Éponger le poisson, le saler et le passer dans la farine juste avant la cuisson. Tapoter pour retirer l'excédent.",
    "Cuire|Chauffer l'huile et un tiers du beurre à feu moyen. Cuire le poisson 3 minutes, le retourner avec une spatule large et cuire encore 2 minutes. Il est prêt quand la chair se détache en lamelles.",
    "Beurre citronné|Réserver le poisson et essuyer la poêle. Y faire mousser le reste du beurre jusqu'à ce qu'il sente la noisette, puis ajouter hors du feu le jus de citron et le persil.",
    "Servir|Verser le beurre sur le poisson et servir aussitôt avec les pommes de terre."
  ],
  tips: ["Un poisson fariné trop tôt devient collant : faites-le au dernier moment.", "Le beurre passe de noisette à brûlé en quelques secondes : gardez le citron à portée de main."]
},
{
  id: "s27", name: "Curry de crevettes au lait de coco, riz basmati", category: "sain", course: "plat",
  diet: [T.SP, T.SL, T.SG], equipments: ["base"], prepTime: 10, cookTime: 20, difficulty: 1,
  costPerPerson: 5.02, calories: 570, protein: 29,
  skills: ["Réveiller des épices dans l'huile", "Pocher des crevettes dans une sauce"],
  ingredients: [i("Crevettes décortiquées", 130), i("Lait de coco", 110, "ml"), i("Tomates concassées", 80), i("Oignon", 0.5, "pièce"), i("Ail", 1, "gousse"), i("Gingembre frais", 5), i("Curry en poudre", 1.5, "càc"), i("Citron vert", 0.5, "pièce"), i("Coriandre fraîche", 5), i("Huile neutre", 10, "ml"), i("Riz basmati", 70)],
  instructions: [
    "Riz|Cuire le riz rincé dans 1,5 fois son volume d'eau salée, couvert, 12 minutes à feu très doux, puis 5 minutes de repos.",
    "Base|Faire dorer l'oignon ciselé 6 minutes dans l'huile. Ajouter l'ail et le gingembre râpés, puis le curry, et remuer 30 secondes.",
    "Sauce|Verser les tomates et les cuire 4 minutes, puis ajouter le lait de coco. Laisser frémir 6 minutes, jusqu'à ce que la sauce nappe la cuillère. Saler.",
    "Crevettes|Ajouter les crevettes et cuire 2 à 3 minutes à feu doux : elles sont prêtes dès qu'elles sont roses et opaques.",
    "Finir|Hors du feu, ajouter le jus de citron vert et la coriandre. Servir avec le riz."
  ],
  tips: ["Une crevette en C est cuite, une crevette en O est trop cuite.", "Décongelez les crevettes au réfrigérateur et épongez-les, sinon elles diluent la sauce."]
},
{
  id: "s28", name: "Maquereau au four à la moutarde, pommes de terre et oignons rouges", category: "sain", course: "plat",
  diet: [T.SP, T.H, T.SL, T.SG], equipments: ["base", "four"], prepTime: 15, cookTime: 40, difficulty: 1,
  costPerPerson: 3.56, calories: 620, protein: 34,
  skills: ["Cuire un poisson entier", "Équilibrer un poisson gras"],
  ingredients: [i("Maquereau", 250), i("Pomme de terre", 220), i("Oignon rouge", 0.5, "pièce"), i("Moutarde", 2, "càc"), i("Citron", 0.5, "pièce"), i("Thym", 0.5, "càc"), i("Laurier", 1, "feuille"), i("Huile d'olive", 10, "ml"), i("Persil plat", 4)],
  instructions: [
    "Pommes de terre|Préchauffer le four à 200 °C. Couper les pommes de terre en rondelles de 5 mm et l'oignon en quartiers. Les mélanger avec l'huile, le thym, le laurier et du sel, puis enfourner 22 minutes.",
    "Poisson|Pendant ce temps, rincer les maquereaux vidés et bien les éponger. Les inciser trois fois de chaque côté et badigeonner de moutarde l'intérieur et les entailles.",
    "Cuire|Poser les maquereaux sur les pommes de terre avec des rondelles de citron. Enfourner 15 minutes : la chair doit se détacher de l'arête.",
    "Servir|Arroser de citron, parsemer de persil et servir directement dans le plat."
  ],
  tips: ["Le maquereau se mange très frais : œil brillant, chair ferme, aucune odeur forte.", "Demandez au poissonnier de le vider, ou de lever les filets : ils cuisent alors en 6 à 8 minutes."]
},
{
  id: "e35", name: "Salade piémontaise au jambon, œuf et cornichons", category: "economique", course: "plat",
  diet: [T.SG], equipments: ["base"], prepTime: 15, cookTime: 20, difficulty: 1,
  costPerPerson: 2.63, calories: 530, protein: 22,
  skills: ["Cuire des pommes de terre fermes", "Alléger une sauce mayonnaise"],
  ingredients: [i("Pomme de terre grenaille", 230), i("Jambon blanc", 1.5, "tranche"), i("Œuf", 1, "pièce"), i("Tomate", 80), i("Cornichons", 25), i("Mayonnaise", 20), i("Yaourt grec", 20), i("Moutarde", 0.5, "càc"), i("Persil plat", 3)],
  instructions: [
    "Cuire|Cuire les pommes de terre entières 15 à 18 minutes à l'eau salée. Cuire l'œuf 10 minutes à l'eau bouillante, puis le refroidir sous l'eau froide.",
    "Couper|Éplucher les pommes de terre tièdes et les couper en dés de 2 cm. Couper le jambon et la tomate épépinée en dés, les cornichons en rondelles.",
    "Sauce|Mélanger la mayonnaise, le yaourt, la moutarde et une cuillère de vinaigre des cornichons. Poivrer.",
    "Assembler|Enrober délicatement les pommes de terre de sauce, puis ajouter le reste et l'œuf en quartiers.",
    "Reposer|Laisser 30 minutes au réfrigérateur : les saveurs se mélangent. Parsemer de persil."
  ],
  tips: ["Une chair ferme (charlotte, ratte) est indispensable, sinon la salade tourne en purée.", "Avec de la mayonnaise, la salade se garde 24 heures au frais, pas plus."]
},
{
  id: "s29", name: "Taboulé au poulet, menthe et citron", category: "sain", course: "plat",
  diet: [T.SP, T.H, T.SL], equipments: ["base"], prepTime: 20, cookTime: 12, difficulty: 1,
  costPerPerson: 3.51, calories: 520, protein: 36,
  skills: ["Hydrater une semoule à froid", "Doser citron et herbes"],
  ingredients: [i("Semoule", 65), i("Blanc de poulet", 120), i("Tomate", 100), i("Concombre", 80), i("Oignon vert", 1, "pièce"), i("Citron", 0.75, "pièce"), i("Menthe fraîche", 6), i("Persil plat", 12), i("Huile d'olive", 15, "ml"), i("Cumin moulu", 0.25, "càc")],
  instructions: [
    "Poulet|Badigeonner le blanc d'un filet d'huile, de cumin et de sel. Le cuire 6 minutes par face à feu moyen, jusqu'à 74 °C à cœur. Laisser refroidir et couper en dés.",
    "Semoule|Mélanger la semoule avec le jus de citron, {50 ml} d'eau froide et du sel. Ajouter la tomate en petits dés avec son jus : la semoule gonfle en l'absorbant.",
    "Herbes|Ciseler finement la menthe et le persil. Couper le concombre épépiné en petits dés et émincer l'oignon vert.",
    "Assembler|Mélanger le tout avec le poulet et le reste d'huile. Laisser 20 minutes au réfrigérateur, puis goûter et rectifier en citron et en sel."
  ],
  tips: ["La semoule fine s'hydrate à froid ; la moyenne demande un peu plus d'eau et 10 minutes de repos en plus.", "Coupez les herbes au couteau bien aiguisé : hachées au robot, elles noircissent."]
},
{
  id: "x28", name: "Tartines gratinées chèvre-miel, noix et salade", category: "express", course: "plat",
  diet: [T.SP, T.H, T.VG], equipments: ["base", "four"], prepTime: 8, cookTime: 8, difficulty: 1,
  costPerPerson: 2.9, calories: 540, protein: 21,
  skills: ["Gratiner sous le gril", "Vinaigrette au miel"],
  ingredients: [i("Pain de campagne", 2, "tranche"), i("Fromage de chèvre", 70), i("Miel", 1.5, "càc"), i("Noix", 12), i("Thym", 0.25, "càc"), i("Salade verte", 70), i("Pomme", 0.25, "pièce"), i("Huile d'olive", 10, "ml"), i("Vinaigre de cidre", 1, "càc")],
  instructions: [
    "Pain|Préchauffer le four à 210 °C. Toaster les tranches 3 minutes : un pain déjà sec ne ramollit pas sous le fromage.",
    "Garnir|Couvrir de rondelles de chèvre jusqu'aux bords, parsemer de thym et arroser d'un filet de miel.",
    "Gratiner|Enfourner 5 minutes, puis finir 1 minute sous le gril en surveillant. Ajouter les noix concassées à la sortie.",
    "Salade|Mélanger le reste de miel, le vinaigre, l'huile, du sel et du poivre. Assaisonner la salade et la pomme en lamelles, et servir avec les tartines chaudes."
  ],
  tips: ["Le miel brûle vite sous le gril : ne quittez pas le four des yeux.", "Poivrez généreusement, cela équilibre le sucré."]
},
{
  id: "f24", name: "Pizza express sur naan, mozzarella, champignons et roquette", category: "fastfood", course: "plat",
  diet: [T.SP, T.H, T.VG], equipments: ["base", "four"], prepTime: 10, cookTime: 12, difficulty: 1,
  costPerPerson: 2.47, calories: 610, protein: 26,
  skills: ["Garnir sans détremper", "Cuisson vive"],
  ingredients: [i("Naan", 1, "pièce"), i("Tomates concassées", 70), i("Concentré de tomate", 1, "càc"), i("Mozzarella", 70), i("Champignons de Paris", 60), i("Origan", 0.5, "càc"), i("Roquette", 15), i("Huile d'olive", 8, "ml")],
  instructions: [
    "Four|Préchauffer le four à 230 °C avec une plaque à l'intérieur : la plaque chaude rend le dessous croustillant.",
    "Champignons|Émincer les champignons et les saisir 4 minutes dans la moitié de l'huile pour évaporer leur eau.",
    "Garnir|Mélanger les tomates égouttées, le concentré et l'origan. Étaler une fine couche sur le naan, puis ajouter les champignons et la mozzarella égouttée et déchirée.",
    "Cuire|Glisser sur la plaque chaude et cuire 7 à 8 minutes, jusqu'à ce que le fromage bulle. Finir avec la roquette et le reste d'huile."
  ],
  tips: ["Trop de sauce ramollit le pain : une couche fine suffit.", "Épongez la mozzarella 10 minutes sur du papier absorbant."]
},
{
  id: "f25", name: "Flammekueche aux lardons et oignons, salade verte", category: "fastfood", course: "plat",
  diet: [], equipments: ["base", "four"], prepTime: 20, cookTime: 15, difficulty: 1,
  costPerPerson: 1.57, calories: 640, protein: 22,
  skills: ["Étaler une pâte très fine", "Cuisson à four très chaud"],
  ingredients: [i("Farine de blé", 70), i("Huile neutre", 10, "ml"), i("Fromage blanc", 40), i("Crème fraîche épaisse", 30), i("Oignon", 0.75, "pièce"), i("Lardons", 50), i("Muscade", 0.1, "càc"), i("Salade verte", 50), i("Vinaigre de cidre", 1, "càc")],
  instructions: [
    "Pâte|Mélanger la farine, les deux tiers de l'huile, {35 ml} d'eau tiède et une pincée de sel. Pétrir 3 minutes, jusqu'à une pâte lisse, et laisser reposer 20 minutes sous un torchon.",
    "Garniture|Mélanger le fromage blanc, la crème, la muscade et du poivre. Émincer l'oignon le plus finement possible : il cuit cru sur la pâte.",
    "Étaler|Préchauffer le four au maximum, 250 °C si possible, avec une plaque dedans. Étaler la pâte à 2 mm sur du papier cuisson.",
    "Garnir|Étaler la crème jusqu'à 1 cm du bord, puis répartir les oignons et les lardons.",
    "Cuire|Glisser sur la plaque brûlante et cuire 10 à 12 minutes : les bords doivent être très dorés, presque noircis par endroits. Servir avec la salade assaisonnée du reste d'huile et du vinaigre."
  ],
  tips: ["Sans levure, la pâte se prépare vite : tout est dans la finesse et la chaleur du four.", "Ne salez pas la garniture, les lardons suffisent."]
},
{
  id: "e36", name: "Tarte au thon, tomate et moutarde", category: "economique", course: "plat",
  diet: [T.SP, T.H], equipments: ["base", "four"], prepTime: 15, cookTime: 40, difficulty: 1,
  costPerPerson: 2.83, calories: 560, protein: 27,
  skills: ["Précuire un fond de tarte", "Appareil aux œufs"],
  ingredients: [i("Pâte brisée", 0.25, "pièce"), i("Thon au naturel (boîte)", 60), i("Tomate", 130), i("Moutarde", 1.5, "càc"), i("Œuf", 0.75, "pièce"), i("Crème liquide 30 %", 45, "ml"), i("Emmental râpé", 25), i("Origan", 0.25, "càc"), i("Salade verte", 50), i("Huile d'olive", 5, "ml"), i("Vinaigre de cidre", 1, "càc")],
  instructions: [
    "Fond|Préchauffer le four à 190 °C. Garnir un moule de 28 cm avec la pâte (un rouleau pour 4 personnes), la piquer et la précuire 10 minutes.",
    "Tomates|Couper les tomates en rondelles, les saler et les laisser rendre leur eau sur du papier absorbant.",
    "Garnir|Étaler la moutarde sur le fond, puis le thon bien égoutté et émietté.",
    "Appareil|Battre les œufs avec la crème et du poivre. Verser sur le thon, disposer les tomates, puis parsemer d'emmental et d'origan.",
    "Cuire|Enfourner 28 à 30 minutes, jusqu'à ce que la tarte soit gonflée et dorée. Laisser tiédir et servir avec la salade assaisonnée."
  ],
  tips: ["Pressez le thon dans une passoire : son eau détrempe la pâte.", "Se mange aussi froide : pratique pour un déjeuner à emporter."]
},
{
  id: "e37", name: "Gratin de courgettes au riz et à la feta", category: "economique", course: "plat",
  diet: [T.SP, T.H, T.VG, T.SG], equipments: ["base", "four"], prepTime: 15, cookTime: 45, difficulty: 1,
  costPerPerson: 2.53, calories: 500, protein: 21,
  skills: ["Évaporer l'eau des courgettes", "Lier un gratin sans béchamel"],
  ingredients: [i("Courgette", 280), i("Riz rond", 45), i("Feta", 45), i("Œuf", 0.75, "pièce"), i("Lait", 50, "ml"), i("Oignon", 0.5, "pièce"), i("Ail", 1, "gousse"), i("Emmental râpé", 15), i("Menthe fraîche", 3), i("Huile d'olive", 10, "ml")],
  instructions: [
    "Riz|Cuire le riz 10 minutes dans l'eau salée, puis l'égoutter : il finira au four en absorbant le jus des courgettes.",
    "Courgettes|Faire fondre l'oignon émincé 4 minutes dans l'huile. Ajouter les courgettes en fines rondelles et l'ail, et cuire 12 minutes à feu vif en remuant, jusqu'à ce que l'eau soit évaporée.",
    "Mélanger|Battre les œufs et le lait. Incorporer le riz, les courgettes, la feta émiettée et la menthe. Poivrer et saler très peu.",
    "Gratiner|Préchauffer le four à 190 °C. Verser dans un plat, parsemer d'emmental et enfourner 25 minutes, jusqu'à ce que le gratin soit pris et doré.",
    "Servir|Laisser reposer 10 minutes avant de couper."
  ],
  tips: ["Les courgettes contiennent beaucoup d'eau : c'est la première cuisson à la poêle qui évite un gratin liquide.", "Choisissez de petites courgettes, plus fermes et moins riches en graines."]
},
{
  id: "e38", name: "Soupe de pois cassés aux lardons et croûtons", category: "economique", course: "plat",
  diet: [T.SL], equipments: ["base", "mixeur"], prepTime: 10, cookTime: 60, difficulty: 1,
  costPerPerson: 1.57, calories: 560, protein: 30,
  skills: ["Cuire des légumineuses sans trempage", "Mixer une soupe épaisse"],
  ingredients: [i("Pois cassés", 90), i("Lardons", 40), i("Carotte", 60), i("Oignon", 0.5, "pièce"), i("Poireau", 50), i("Laurier", 1, "feuille"), i("Thym", 0.25, "càc"), i("Pain de campagne", 1, "tranche"), i("Huile d'olive", 8, "ml")],
  instructions: [
    "Lardons|Faire dorer les lardons 5 minutes dans une cocotte sans matière grasse. Les réserver sur du papier absorbant.",
    "Base|Faire suer l'oignon, la carotte et le poireau en dés 6 minutes dans le gras des lardons.",
    "Cuire|Rincer les pois cassés et les ajouter avec le laurier, le thym et {500 ml} d'eau froide. Écumer, puis laisser frémir 45 minutes à demi couvert, jusqu'à ce que les pois s'écrasent. Ne pas saler avant la fin.",
    "Mixer|Retirer le laurier et mixer. Allonger d'eau chaude si la soupe est trop épaisse, puis goûter avant de saler.",
    "Servir|Dorer le pain en dés dans l'huile. Servir la soupe avec les croûtons et les lardons."
  ],
  tips: ["Les pois cassés n'ont pas besoin de tremper, mais ils accrochent : remuez le fond de temps en temps.", "La soupe épaissit beaucoup au réfrigérateur : rallongez-la d'eau en la réchauffant."]
},
{
  id: "v20", name: "Soupe turque de lentilles corail, citron et pita", category: "vegan", course: "plat",
  diet: [T.SP, T.H, T.SL, T.VG, T.VN], equipments: ["base", "mixeur"], prepTime: 10, cookTime: 30, difficulty: 1,
  costPerPerson: 1.89, calories: 490, protein: 22,
  skills: ["Lier une soupe aux lentilles", "Huile parfumée au paprika"],
  ingredients: [i("Lentilles corail", 80), i("Oignon", 0.5, "pièce"), i("Carotte", 60), i("Pomme de terre", 60), i("Ail", 1, "gousse"), i("Concentré de tomate", 1, "càs"), i("Cumin moulu", 0.5, "càc"), i("Bouillon de légumes (cube)", 0.5, "pièce"), i("Paprika doux", 0.5, "càc"), i("Menthe fraîche", 2), i("Citron", 0.5, "pièce"), i("Huile d'olive", 15, "ml"), i("Pita", 1, "pièce")],
  instructions: [
    "Base|Faire fondre l'oignon ciselé 5 minutes dans la moitié de l'huile. Ajouter l'ail, le concentré et le cumin, et remuer 1 minute.",
    "Cuire|Ajouter les lentilles rincées, la carotte et la pomme de terre en petits dés, le bouillon et {450 ml} d'eau. Laisser frémir 20 minutes.",
    "Mixer|Mixer jusqu'à obtenir une texture veloutée et allonger d'eau chaude si besoin. Saler et poivrer.",
    "Huile au paprika|Chauffer le reste d'huile 30 secondes à feu doux avec le paprika, puis retirer du feu avant qu'il ne brunisse.",
    "Servir|Verser la soupe dans les bols, ajouter un filet d'huile rouge et la menthe. Servir avec le citron à presser et la pita chaude."
  ],
  tips: ["Le citron n'est pas une option : il réveille toute la soupe.", "Rincez les lentilles jusqu'à ce que l'eau soit claire, elles moussent moins."]
}
);

/* ---------- LOT 6 : CLASSIQUES FRANÇAIS, ITALIENS ET DU MONDE ---------- */
RECIPES.push(
{
  id: "p31", name: "Veau Marengo aux champignons et à la tomate, tagliatelles", category: "proteine", course: "plat",
  diet: [T.SP, T.SL], equipments: ["base"], prepTime: 20, cookTime: 95, difficulty: 2,
  costPerPerson: 6.11, calories: 690, protein: 45,
  skills: ["Colorer puis braiser du veau", "Lier une sauce à la farine"],
  ingredients: [i("Épaule de veau", 170), i("Tomates concassées", 120), i("Champignons de Paris", 90), i("Petits oignons grelots", 50), i("Ail", 1, "gousse"), i("Vin blanc", 50, "ml"), i("Farine de blé", 5), i("Thym", 0.5, "càc"), i("Laurier", 1, "feuille"), i("Huile d'olive", 12, "ml"), i("Tagliatelles", 70), i("Persil plat", 4)],
  instructions: [
    "Colorer|Couper le veau en cubes de 4 cm, l'éponger et le saler. Le dorer dans les deux tiers de l'huile, en plusieurs fois, 8 minutes environ.",
    "Singer|Saupoudrer de farine et remuer 2 minutes. Verser le vin, gratter les sucs et laisser réduire de moitié.",
    "Braiser|Ajouter les tomates, l'ail, le thym, le laurier et {120 ml} d'eau. Couvrir et laisser mijoter 1 heure à feu très doux.",
    "Garniture|Dorer les champignons et les petits oignons 8 minutes dans le reste d'huile. Les ajouter à la viande pour les 20 dernières minutes.",
    "Servir|Le veau est prêt quand il se coupe à la fourchette. Cuire les tagliatelles, napper de sauce et parsemer de persil."
  ],
  tips: ["Une viande serrée dans la cocotte rend de l'eau : colorez en deux ou trois fois.", "Meilleur réchauffé le lendemain, comme tous les plats en sauce."]
},
{
  id: "p32", name: "Paupiettes de veau maison aux champignons, carottes fondantes", category: "proteine", course: "plat",
  diet: [T.SP], equipments: ["base"], prepTime: 35, cookTime: 55, difficulty: 2,
  costPerPerson: 6.13, calories: 570, protein: 47,
  skills: ["Aplatir et rouler une escalope", "Ficeler", "Braiser à court mouillement"],
  ingredients: [i("Escalope de veau", 130), i("Dinde hachée", 50), i("Champignons de Paris", 80), i("Échalote", 1, "pièce"), i("Pain de mie", 0.5, "tranche"), i("Lait", 15, "ml"), i("Persil plat", 5), i("Carotte", 180), i("Vin blanc", 60, "ml"), i("Fond de veau (déshydraté)", 0.5, "càc"), i("Crème fraîche épaisse", 20), i("Beurre", 10), i("Huile neutre", 8, "ml")],
  instructions: [
    "Farce|Hacher un tiers des champignons et la moitié de l'échalote, et les faire sécher 5 minutes à la poêle. Les mélanger avec la dinde, le pain trempé dans le lait, le persil, du sel et du poivre.",
    "Rouler|Aplatir les escalopes à 4 mm. Déposer la farce au centre, rabattre les côtés, rouler et ficeler comme un petit paquet.",
    "Colorer|Dorer les paupiettes sur toutes les faces dans l'huile et la moitié du beurre, 8 minutes. Réserver.",
    "Braiser|Faire suer le reste d'échalote, verser le vin et réduire de moitié. Ajouter le fond dissous dans {100 ml} d'eau et les paupiettes. Couvrir et cuire 30 minutes à feu doux, jusqu'à 74 °C au cœur de la farce.",
    "Carottes|Pendant ce temps, cuire les carottes en rondelles 20 minutes à couvert avec le reste du beurre et un fond d'eau. Dorer le reste des champignons.",
    "Finir|Retirer la ficelle. Réduire la sauce, ajouter la crème et les champignons, et napper les paupiettes."
  ],
  tips: ["La farce contient de la volaille : elle doit être cuite à cœur, vérifiez au thermomètre.", "Demandez au boucher des escalopes larges et fines, prises dans la noix."]
},
{
  id: "s30", name: "Axoa de veau aux poivrons et piment d'Espelette, riz", category: "sain", course: "plat",
  diet: [T.SP, T.H, T.SL], equipments: ["base"], prepTime: 20, cookTime: 50, difficulty: 2,
  costPerPerson: 5.74, calories: 590, protein: 40,
  skills: ["Couper une viande au couteau en petits dés", "Mijoter à découvert"],
  ingredients: [i("Épaule de veau", 160), i("Poivron rouge", 1, "pièce"), i("Oignon", 0.75, "pièce"), i("Ail", 2, "gousse"), i("Piment d'Espelette", 0.5, "càc"), i("Thym", 0.25, "càc"), i("Laurier", 1, "feuille"), i("Bouillon de volaille (cube)", 0.25, "pièce"), i("Huile d'olive", 12, "ml"), i("Riz basmati", 65)],
  instructions: [
    "Tailler|Couper le veau en dés de 1 cm au couteau : c'est la texture de l'axoa, ni hachée ni en gros morceaux. Couper le poivron et l'oignon en petits dés.",
    "Légumes|Faire fondre l'oignon et le poivron 10 minutes dans l'huile à feu moyen, sans trop les colorer.",
    "Viande|Monter le feu, ajouter le veau et le saisir 5 minutes en remuant. Ajouter l'ail, le thym, le laurier et la moitié du piment.",
    "Mijoter|Verser le bouillon dissous dans {150 ml} d'eau chaude. Cuire 30 minutes à feu doux, à demi couvert : il doit rester peu de jus.",
    "Servir|Cuire le riz dans 1,5 fois son volume d'eau, couvert, 12 minutes, puis 5 minutes de repos. Ajouter le reste du piment au dernier moment pour garder son parfum."
  ],
  tips: ["Placez la viande 20 minutes au congélateur avant de la couper : les dés seront nets.", "Le piment d'Espelette parfume plus qu'il ne pique : ne craignez pas la dose."]
},
{
  id: "p33", name: "Lapin à la moutarde, pommes de terre fondantes", category: "proteine", course: "plat",
  diet: [T.SP, T.SG], equipments: ["base"], prepTime: 15, cookTime: 65, difficulty: 2,
  costPerPerson: 5.4, calories: 640, protein: 46,
  skills: ["Badigeonner une viande de moutarde", "Mijoter une viande maigre"],
  ingredients: [i("Cuisse de lapin", 1, "pièce"), i("Moutarde", 2, "càc"), i("Moutarde à l'ancienne", 1, "càc"), i("Échalote", 1.5, "pièce"), i("Vin blanc", 80, "ml"), i("Crème fraîche épaisse", 35), i("Thym", 0.5, "càc"), i("Laurier", 1, "feuille"), i("Pomme de terre", 230), i("Beurre", 8), i("Huile neutre", 8, "ml"), i("Persil plat", 3)],
  instructions: [
    "Enrober|Saler les cuisses de lapin et les badigeonner de moutarde forte.",
    "Dorer|Les colorer 5 minutes par face dans l'huile et le beurre, à feu moyen : la moutarde forme une croûte. Réserver.",
    "Mijoter|Faire suer les échalotes 4 minutes, verser le vin et réduire de moitié. Remettre le lapin avec le thym, le laurier et {100 ml} d'eau. Couvrir et cuire 45 minutes à feu doux.",
    "Pommes de terre|Ajouter les pommes de terre en quartiers dans la cocotte 25 minutes avant la fin, en les immergeant dans le jus.",
    "Finir|Retirer le lapin quand la chair se détache de l'os. Réduire le jus, puis incorporer hors du feu la crème, la moutarde à l'ancienne et le persil."
  ],
  tips: ["Le lapin est très maigre : un feu trop fort le rend sec en quelques minutes.", "Ne salez pas trop au départ, la moutarde concentre en cuisant."]
},
{
  id: "p34", name: "Poulet chasseur, champignons, tomate et estragon", category: "proteine", course: "plat",
  diet: [T.SP, T.SL], equipments: ["base"], prepTime: 15, cookTime: 55, difficulty: 2,
  costPerPerson: 4.27, calories: 620, protein: 40,
  skills: ["Découper et dorer une volaille", "Construire une sauce chasseur"],
  ingredients: [i("Haut de cuisse de poulet", 2, "pièce"), i("Champignons de Paris", 120), i("Échalote", 1.5, "pièce"), i("Tomates concassées", 100), i("Vin blanc", 60, "ml"), i("Fond de veau (déshydraté)", 0.5, "càc"), i("Farine de blé", 4), i("Estragon", 2), i("Huile neutre", 10, "ml"), i("Pomme de terre", 220), i("Persil plat", 3)],
  instructions: [
    "Dorer|Saler le poulet et le dorer dans l'huile, 8 minutes côté peau et 3 minutes de l'autre. Réserver et garder une cuillère de gras.",
    "Champignons|Saisir les champignons en quartiers 6 minutes à feu vif. Ajouter les échalotes 2 minutes, puis la farine 1 minute.",
    "Mouiller|Verser le vin, gratter les sucs et réduire de moitié. Ajouter les tomates et le fond dissous dans {100 ml} d'eau.",
    "Mijoter|Remettre le poulet, peau vers le haut et hors de la sauce. Cuire 30 minutes à feu doux, à demi couvert.",
    "Servir|Cuire les pommes de terre 20 minutes à l'eau salée. Ajouter l'estragon et le persil dans la sauce au dernier moment et servir."
  ],
  tips: ["Gardez la peau au-dessus de la sauce : elle reste dorée au lieu de ramollir.", "L'estragon perd son parfum à la cuisson : toujours à la fin."]
},
{
  id: "p35", name: "Poulet vallée d'Auge, pommes, cidre et crème", category: "proteine", course: "plat",
  diet: [T.SP, T.SG], equipments: ["base"], prepTime: 15, cookTime: 50, difficulty: 2,
  costPerPerson: 4.1, calories: 710, protein: 38,
  skills: ["Réduire un cidre", "Caraméliser des pommes", "Sauce crème"],
  ingredients: [i("Haut de cuisse de poulet", 2, "pièce"), i("Cidre brut", 150, "ml"), i("Pomme", 0.75, "pièce"), i("Champignons de Paris", 80), i("Échalote", 1, "pièce"), i("Crème fraîche épaisse", 45), i("Beurre", 15), i("Huile neutre", 5, "ml"), i("Thym", 0.25, "càc"), i("Riz basmati", 65)],
  instructions: [
    "Dorer|Dorer le poulet salé dans l'huile et un tiers du beurre, 8 minutes côté peau et 3 minutes de l'autre. Réserver.",
    "Garniture|Dans la même cocotte, faire suer l'échalote et les champignons émincés 6 minutes.",
    "Cidre|Verser le cidre, gratter les sucs et faire bouillir 4 minutes. Remettre le poulet et le thym, couvrir et cuire 25 minutes à feu doux.",
    "Pommes|Pendant ce temps, dorer les quartiers de pomme 6 minutes dans le reste du beurre, sans les remuer trop souvent.",
    "Sauce|Retirer le poulet, réduire le jus d'un tiers et incorporer la crème. Laisser frémir 3 minutes, puis remettre le poulet et les pommes.",
    "Riz|Cuire le riz dans 1,5 fois son volume d'eau salée, couvert, 12 minutes, puis 5 minutes de repos. Servir."
  ],
  tips: ["Un cidre brut est indispensable : un cidre doux rendrait la sauce trop sucrée.", "Choisissez des pommes qui tiennent à la cuisson, comme la reinette ou la boskoop."]
},
{
  id: "e39", name: "Truffade auvergnate à la tomme fraîche et aux lardons", category: "economique", course: "plat",
  diet: [T.SG], equipments: ["base"], prepTime: 15, cookTime: 35, difficulty: 2,
  costPerPerson: 3, calories: 780, protein: 31,
  skills: ["Cuire des pommes de terre à la graisse", "Faire filer une tomme"],
  ingredients: [i("Pomme de terre", 300), i("Tomme fraîche", 100), i("Lardons", 45), i("Ail", 1, "gousse"), i("Persil plat", 4), i("Huile neutre", 10, "ml"), i("Salade verte", 60), i("Vinaigre de cidre", 1, "càc")],
  instructions: [
    "Préparer|Éplucher les pommes de terre et les couper en rondelles de 3 mm. Les rincer et bien les sécher. Couper la tomme en fines lamelles.",
    "Lardons|Faire dorer les lardons 4 minutes dans une grande poêle, puis les réserver en gardant leur gras.",
    "Pommes de terre|Ajouter les deux tiers de l'huile et les pommes de terre. Couvrir et cuire 22 minutes à feu moyen en les retournant délicatement : elles doivent être fondantes, dorées par endroits.",
    "Fromage|Ajouter l'ail et les lardons, puis la tomme. Couper le feu et mélanger en soulevant jusqu'à ce que le fromage file.",
    "Croûte|Tasser en galette et remettre 4 minutes à feu moyen sans remuer : le dessous forme une croûte. Servir avec le persil et la salade assaisonnée."
  ],
  tips: ["La tomme fraîche (ou « tome fraîche de Cantal ») ne se remplace pas par une tomme affinée, qui ne file pas.", "Ne salez qu'à la fin, après avoir goûté."]
},
{
  id: "e40", name: "Aligot et saucisse de Toulouse grillée", category: "economique", course: "plat",
  diet: [T.SG], equipments: ["base"], prepTime: 15, cookTime: 40, difficulty: 2,
  costPerPerson: 3.74, calories: 880, protein: 38,
  skills: ["Travailler une purée pour la faire filer", "Cuire une saucisse à feu doux"],
  ingredients: [i("Pomme de terre", 280), i("Tomme fraîche", 110), i("Crème fraîche épaisse", 30), i("Beurre", 15), i("Ail", 1, "gousse"), i("Saucisse de Toulouse", 1, "pièce"), i("Huile neutre", 3, "ml")],
  instructions: [
    "Pommes de terre|Cuire les pommes de terre épluchées 20 minutes à l'eau salée avec la gousse d'ail. Égoutter et laisser sécher 1 minute sur le feu éteint.",
    "Saucisses|Pendant ce temps, cuire les saucisses 16 minutes dans l'huile à feu moyen-doux en les retournant, jusqu'à ce qu'elles soient cuites à cœur.",
    "Purée|Passer les pommes de terre et l'ail au presse-purée au-dessus d'une casserole. Incorporer le beurre puis la crème, à feu très doux. Saler légèrement.",
    "Filer|Ajouter la tomme en fines lamelles, en deux ou trois fois, en tournant vigoureusement toujours dans le même sens avec une spatule en bois. Continuer 5 à 8 minutes, jusqu'à ce que l'aligot se détache des parois et file en ruban.",
    "Servir|Servir immédiatement : l'aligot fige en refroidissant."
  ],
  tips: ["Un feu trop fort sépare le gras du fromage : restez très doux, quitte à prendre plus de temps.", "Une variété farineuse (bintje) donne une purée plus lisse."]
},
{
  id: "e41", name: "Petit salé aux lentilles vertes et carottes", category: "economique", course: "plat",
  diet: [T.SL, T.SG], equipments: ["base"], prepTime: 15, cookTime: 120, difficulty: 2,
  costPerPerson: 2.98, calories: 640, protein: 45,
  skills: ["Dessaler une viande", "Cuire des lentilles fermes"],
  ingredients: [i("Petit salé", 170), i("Lentilles vertes", 80), i("Carotte", 100), i("Oignon", 0.5, "pièce"), i("Clou de girofle", 1, "pièce"), i("Laurier", 1, "feuille"), i("Thym", 0.5, "càc"), i("Ail", 1, "gousse"), i("Moutarde", 1, "càc"), i("Huile neutre", 5, "ml"), i("Persil plat", 3)],
  instructions: [
    "Dessaler|Faire tremper le petit salé 2 heures dans l'eau froide en la changeant deux fois. Le mettre ensuite dans une marmite d'eau froide, porter à ébullition 5 minutes et jeter l'eau.",
    "Pocher|Couvrir d'eau froide propre avec le laurier, le thym et l'oignon piqué du clou de girofle. Laisser frémir 1 heure.",
    "Base|Faire suer la carotte en dés et l'ail 5 minutes dans l'huile. Ajouter les lentilles rincées et mélanger.",
    "Lentilles|Mouiller les lentilles avec {280 ml} de bouillon de cuisson, sans saler. Poser la viande dessus et cuire 25 à 30 minutes à feu doux, à demi couvert.",
    "Servir|Trancher la viande, incorporer la moutarde aux lentilles, goûter et parsemer de persil."
  ],
  tips: ["Goûtez le bouillon avant de l'utiliser : s'il est trop salé, coupez-le d'eau.", "Le sel durcit la peau des lentilles : n'en ajoutez qu'à la fin, si besoin."]
},
{
  id: "e42", name: "Potée auvergnate au chou, petit salé et saucisse", category: "economique", course: "plat",
  diet: [T.SL, T.SG], equipments: ["base"], prepTime: 25, cookTime: 135, difficulty: 2,
  costPerPerson: 3.32, calories: 700, protein: 42,
  skills: ["Blanchir un chou", "Échelonner les cuissons"],
  ingredients: [i("Petit salé", 120), i("Saucisse de Toulouse", 0.5, "pièce"), i("Chou vert", 180), i("Carotte", 90), i("Navet", 80), i("Pomme de terre", 160), i("Poireau", 50), i("Oignon", 0.25, "pièce"), i("Clou de girofle", 1, "pièce"), i("Laurier", 1, "feuille"), i("Poivre noir", 0.25, "càc"), i("Moutarde", 1, "càc")],
  instructions: [
    "Dessaler|Faire tremper la viande 2 heures dans l'eau froide, en changeant l'eau deux fois.",
    "Départ|Mettre la viande dans une marmite, couvrir largement d'eau froide, porter à frémissement et écumer. Ajouter l'oignon piqué du clou de girofle, le laurier et le poivre. Cuire 1 heure 15 à petits frémissements.",
    "Chou|Couper le chou en quartiers et le blanchir 5 minutes à l'eau bouillante, puis l'égoutter : il devient plus digeste.",
    "Légumes|Ajouter les carottes, les navets et le chou dans la marmite pour 25 minutes. Ajouter ensuite les pommes de terre, le poireau et la saucisse, et poursuivre 25 minutes.",
    "Servir|Goûter le bouillon avant de saler. Servir les viandes tranchées et les légumes avec la moutarde, et le bouillon à part."
  ],
  tips: ["Le bouillon de potée fait une soupe parfaite le lendemain, avec du pain et du fromage.", "Gardez un frémissement léger : à gros bouillons, les légumes se défont."]
},
{
  id: "m24", name: "Brandade de morue gratinée, salade verte", category: "mediterraneen", course: "plat",
  diet: [T.SP, T.H], equipments: ["base", "four"], prepTime: 25, cookTime: 45, difficulty: 2,
  costPerPerson: 4.63, calories: 620, protein: 42,
  skills: ["Dessaler et pocher de la morue", "Monter une brandade à l'huile d'olive"],
  ingredients: [i("Morue dessalée", 150), i("Pomme de terre", 200), i("Lait", 120, "ml"), i("Ail", 2, "gousse"), i("Huile d'olive", 30, "ml"), i("Laurier", 1, "feuille"), i("Citron", 0.25, "pièce"), i("Persil plat", 4), i("Chapelure", 5), i("Salade verte", 50)],
  instructions: [
    "Pommes de terre|Cuire les pommes de terre épluchées 20 minutes à l'eau non salée, puis les écraser.",
    "Pocher|Mettre la morue dans le lait froid avec le laurier et une gousse d'ail. Chauffer doucement et laisser 8 minutes dans le lait frémissant, sans bouillir. Égoutter en gardant le lait, puis effeuiller en retirant peau et arêtes.",
    "Monter|Écraser la morue à la spatule sur feu très doux avec le reste d'ail râpé. Verser les trois quarts de l'huile en filet, en alternant avec quelques cuillères de lait chaud, jusqu'à une texture crémeuse.",
    "Mélanger|Incorporer les pommes de terre, le jus de citron et le persil. Goûter avant de saler.",
    "Gratiner|Verser dans un plat, parsemer de chapelure et arroser du reste d'huile. Enfourner 12 minutes à 210 °C. Servir avec la salade."
  ],
  tips: ["Avec de la morue salée, comptez 24 à 48 heures de dessalage au réfrigérateur en changeant l'eau 4 à 5 fois.", "La morue ne doit pas bouillir, elle deviendrait dure."]
},
{
  id: "s31", name: "Parmentier de poisson aux poireaux", category: "sain", course: "plat",
  diet: [T.SP, T.H], equipments: ["base", "four"], prepTime: 20, cookTime: 50, difficulty: 2,
  costPerPerson: 4.49, calories: 570, protein: 36,
  skills: ["Pocher un poisson au lait", "Velouté au lait parfumé"],
  ingredients: [i("Filet de colin", 100), i("Pavé de saumon", 50), i("Pomme de terre", 250), i("Poireau", 120), i("Lait", 170, "ml"), i("Beurre", 18), i("Farine de blé", 8), i("Citron", 0.25, "pièce"), i("Aneth", 3), i("Muscade", 0.1, "càc"), i("Chapelure", 5)],
  instructions: [
    "Purée|Cuire les pommes de terre épluchées 20 minutes à l'eau salée. Les écraser avec un tiers du beurre, {40 ml} de lait chaud et la muscade.",
    "Poireaux|Faire fondre les poireaux émincés 12 minutes dans un tiers du beurre, à couvert puis à découvert.",
    "Poisson|Porter le reste du lait à frémissement, y pocher les poissons 5 minutes à feu très doux, puis les égoutter et les effeuiller. Garder le lait.",
    "Sauce|Faire un roux avec le reste du beurre et la farine, verser le lait de cuisson en fouettant et cuire 4 minutes. Ajouter le citron et l'aneth.",
    "Gratiner|Mélanger poisson, poireaux et sauce dans un plat. Couvrir de purée, strier à la fourchette, parsemer de chapelure et enfourner 20 minutes à 200 °C."
  ],
  tips: ["Le poisson finit de cuire au four : pochez-le juste assez pour l'effeuiller.", "Vérifiez les arêtes à la main avant de monter le plat, surtout pour des enfants."]
},
{
  id: "m25", name: "Osso buco à la gremolata, polenta crémeuse", category: "mediterraneen", course: "plat",
  diet: [T.SP], equipments: ["base"], prepTime: 20, cookTime: 120, difficulty: 2,
  costPerPerson: 7.2, calories: 720, protein: 50,
  skills: ["Braiser un jarret", "Gremolata", "Polenta sans grumeaux"],
  ingredients: [i("Jarret de veau", 300), i("Farine de blé", 6), i("Oignon", 0.5, "pièce"), i("Carotte", 60), i("Céleri branche", 30), i("Tomates concassées", 120), i("Vin blanc", 80, "ml"), i("Ail", 1.5, "gousse"), i("Citron", 0.25, "pièce"), i("Persil plat", 6), i("Laurier", 1, "feuille"), i("Huile d'olive", 12, "ml"), i("Polenta", 55), i("Parmesan", 12), i("Beurre", 8)],
  instructions: [
    "Fariner et dorer|Inciser le bord des tranches pour qu'elles restent plates. Les saler, les fariner et les dorer 4 minutes par face dans l'huile. Réserver.",
    "Base|Faire suer l'oignon, la carotte et le céleri en petits dés 8 minutes. Verser le vin et réduire de moitié.",
    "Braiser|Ajouter les tomates, le laurier, les deux tiers de l'ail et {120 ml} d'eau. Remettre la viande à plat, couvrir et cuire 1 heure 30 à feu très doux, en retournant une fois.",
    "Gremolata|Hacher ensemble le zeste du citron, le persil et le reste d'ail.",
    "Polenta|Verser la polenta en pluie dans {250 ml} d'eau bouillante salée en fouettant. Cuire selon le paquet en remuant, puis incorporer le beurre et le parmesan.",
    "Servir|La viande doit se détacher de l'os. Parsemer de gremolata au dernier moment."
  ],
  tips: ["Ne jetez pas la moelle : étalée sur du pain, c'est le meilleur morceau.", "Une seule couche dans la cocotte, sinon les tranches se défont en les retournant."]
},
{
  id: "m26", name: "Saltimbocca de veau, jambon cru et sauge, haricots verts", category: "mediterraneen", course: "plat",
  diet: [], equipments: ["base"], prepTime: 15, cookTime: 15, difficulty: 2,
  costPerPerson: 6.63, calories: 480, protein: 45,
  skills: ["Cuisson minute d'une escalope", "Déglacer au vin blanc"],
  ingredients: [i("Escalope de veau", 140), i("Jambon cru", 1.5, "tranche"), i("Sauge", 3), i("Farine de blé", 5), i("Vin blanc", 60, "ml"), i("Beurre", 15), i("Huile d'olive", 8, "ml"), i("Haricots verts", 170)],
  instructions: [
    "Haricots verts|Cuire les haricots 8 minutes à l'eau bouillante salée et les égoutter.",
    "Préparer|Aplatir les escalopes à 4 mm et les couper en morceaux de la taille d'une main. Poser sur chacune une feuille de sauge et une tranche de jambon, et fixer avec une pique en bois. Ne pas saler. Fariner seulement le côté sans jambon.",
    "Saisir|Chauffer l'huile et un tiers du beurre à feu vif. Cuire 1 minute côté jambon, retourner et cuire 2 minutes. Réserver au chaud.",
    "Sauce|Verser le vin, gratter les sucs et réduire de moitié. Incorporer le reste du beurre froid hors du feu en remuant la poêle.",
    "Servir|Réchauffer les haricots dans la sauce 30 secondes, retirer les piques et servir aussitôt."
  ],
  tips: ["Tout se joue en 3 minutes : préparez la garniture avant d'allumer la poêle.", "Le jambon apporte tout le sel nécessaire."]
},
{
  id: "m27", name: "Risotto à la milanaise, safran et parmesan", category: "mediterraneen", course: "plat",
  diet: [T.SP], equipments: ["base"], prepTime: 10, cookTime: 28, difficulty: 2,
  costPerPerson: 2.44, calories: 610, protein: 17,
  skills: ["Infuser du safran", "Cuisson d'un risotto louche par louche"],
  ingredients: [i("Riz carnaroli", 85), i("Safran", 1, "pincée"), i("Bouillon de volaille (cube)", 0.5, "pièce"), i("Oignon", 0.25, "pièce"), i("Vin blanc", 50, "ml"), i("Beurre", 20), i("Parmesan", 25)],
  instructions: [
    "Safran|Infuser le safran dans deux cuillères de bouillon chaud pendant 10 minutes. Garder le reste du bouillon, dissous dans {380 ml} d'eau, frémissant à côté.",
    "Nacrer|Faire suer l'oignon ciselé très finement 4 minutes dans un tiers du beurre, sans coloration. Ajouter le riz et remuer 2 minutes.",
    "Mouiller|Verser le vin et le laisser s'évaporer. Ajouter le bouillon louche par louche, en remuant souvent, pendant 17 minutes environ. Verser le safran et son infusion à mi-cuisson.",
    "Mantecare|Hors du feu, ajouter le reste du beurre très froid et le parmesan. Remuer énergiquement, couvrir 2 minutes et rectifier la texture avec un peu de bouillon.",
    "Servir|Le risotto doit s'étaler tout seul dans l'assiette. Servir immédiatement."
  ],
  tips: ["Utilisez du safran en pistils : la poudre bon marché n'est souvent que du colorant.", "Le beurre froid fait l'émulsion : tiède, il rend le risotto gras."]
},
{
  id: "m28", name: "Lasagnes aux épinards et à la ricotta", category: "mediterraneen", course: "plat",
  diet: [T.SP, T.H, T.VG], equipments: ["base", "four"], prepTime: 25, cookTime: 55, difficulty: 2,
  costPerPerson: 4, calories: 660, protein: 32,
  skills: ["Essorer des épinards", "Monter des lasagnes sans excès de liquide"],
  ingredients: [i("Feuilles de lasagne", 65), i("Épinards frais", 200), i("Ricotta", 90), i("Lait", 170, "ml"), i("Beurre", 12), i("Farine de blé", 12), i("Parmesan", 15), i("Mozzarella", 40), i("Ail", 1, "gousse"), i("Muscade", 0.15, "càc"), i("Huile d'olive", 5, "ml")],
  instructions: [
    "Épinards|Faire tomber les épinards avec l'ail dans l'huile 3 minutes. Les presser fortement, les hacher et les mélanger avec la ricotta, la moitié du parmesan, la muscade, du sel et du poivre.",
    "Béchamel|Faire fondre le beurre, ajouter la farine et remuer 2 minutes. Verser le lait en fouettant et cuire 5 minutes. Elle doit rester assez fluide pour cuire les pâtes.",
    "Monter|Étaler un peu de béchamel au fond du plat. Alterner pâtes, garniture et béchamel sur trois ou quatre couches. Finir par la béchamel, la mozzarella égouttée et le reste du parmesan.",
    "Cuire|Enfourner 35 minutes à 180 °C, sous une feuille de papier cuisson les 20 premières minutes.",
    "Reposer|Attendre 10 minutes avant de couper : les couches se tiennent."
  ],
  tips: ["Des épinards mal pressés font des lasagnes noyées : prenez-les à pleines mains.", "Avec des pâtes sèches sans précuisson, prévoyez une béchamel plus liquide."]
},
{
  id: "m29", name: "Tajine d'agneau aux pruneaux et amandes, semoule", category: "mediterraneen", course: "plat",
  diet: [T.SP, T.H, T.SL], equipments: ["base"], prepTime: 20, cookTime: 120, difficulty: 2,
  costPerPerson: 5.01, calories: 780, protein: 41,
  skills: ["Braiser de l'agneau aux épices", "Glacer des pruneaux au miel"],
  ingredients: [i("Épaule d'agneau", 180), i("Pruneaux", 50), i("Amandes", 12), i("Oignon", 1, "pièce"), i("Ail", 1, "gousse"), i("Miel", 1.5, "càc"), i("Cannelle", 0.5, "càc"), i("Gingembre frais", 4), i("Curcuma", 0.25, "càc"), i("Ras el hanout", 0.5, "càc"), i("Huile d'olive", 12, "ml"), i("Graines de sésame", 3), i("Semoule", 60), i("Coriandre fraîche", 3)],
  instructions: [
    "Épices|Mélanger l'agneau en gros cubes avec le gingembre, le curcuma, le ras el hanout, la moitié de la cannelle, du sel et la moitié de l'huile.",
    "Dorer|Colorer la viande 8 minutes à feu moyen dans une cocotte. Ajouter les oignons émincés et l'ail, et les faire fondre 8 minutes.",
    "Mijoter|Verser {250 ml} d'eau, couvrir et cuire 1 heure 20 à feu très doux. Ajouter un peu d'eau si le fond accroche.",
    "Pruneaux|Prélever une louche de sauce dans une petite casserole avec les pruneaux, le miel et le reste de cannelle. Laisser frémir 12 minutes, jusqu'à ce que les pruneaux soient gonflés et brillants.",
    "Finir|Dorer les amandes 3 minutes dans le reste d'huile. Faire gonfler la semoule 5 minutes dans son volume d'eau bouillante, puis l'égrainer.",
    "Servir|Disposer les pruneaux sur la viande, napper de sirop et parsemer d'amandes, de sésame et de coriandre."
  ],
  tips: ["La sauce doit être courte et sirupeuse : découvrez en fin de cuisson si elle est trop liquide.", "Des pruneaux dénoyautés mais entiers tiennent mieux que des pruneaux très moelleux."]
},
{
  id: "m30", name: "Harira, soupe marocaine au bœuf, pois chiches et lentilles", category: "mediterraneen", course: "plat",
  diet: [T.SP, T.H, T.SL], equipments: ["base"], prepTime: 20, cookTime: 75, difficulty: 2,
  costPerPerson: 3.2, calories: 540, protein: 36,
  skills: ["Lier une soupe à la farine délayée", "Superposer herbes et épices"],
  ingredients: [i("Paleron de bœuf", 80), i("Pois chiches (boîte)", 70), i("Lentilles vertes", 35), i("Tomates concassées", 150), i("Oignon", 0.5, "pièce"), i("Céleri branche", 40), i("Concentré de tomate", 1, "càs"), i("Coriandre fraîche", 8), i("Persil plat", 6), i("Curcuma", 0.25, "càc"), i("Gingembre frais", 3), i("Cannelle", 0.25, "càc"), i("Ditalini", 20), i("Farine de blé", 8), i("Citron", 0.25, "pièce"), i("Huile d'olive", 10, "ml")],
  instructions: [
    "Viande|Couper le bœuf en dés de 1 cm. Le faire revenir 6 minutes dans l'huile avec l'oignon ciselé et le céleri en petits dés.",
    "Épices|Ajouter le gingembre râpé, le curcuma et la cannelle 1 minute, puis les tomates et la moitié des herbes hachées.",
    "Mijoter|Verser {600 ml} d'eau et laisser frémir 30 minutes. Ajouter les lentilles rincées et poursuivre 25 minutes.",
    "Garnir|Ajouter les pois chiches, le concentré et les pâtes, et cuire 10 minutes.",
    "Lier|Délayer la farine dans {50 ml} d'eau froide sans grumeaux. La verser en filet dans la soupe en remuant sans arrêt, puis cuire encore 8 minutes : la harira devient veloutée.",
    "Servir|Saler, ajouter le reste des herbes et servir avec le citron."
  ],
  tips: ["Remuez bien après avoir versé la farine, sinon elle tombe au fond et accroche.", "Elle épaissit en refroidissant : rallongez-la d'eau avant de la réchauffer."]
},
{
  id: "p36", name: "Goulash hongrois au bœuf et paprika, pommes de terre", category: "proteine", course: "plat",
  diet: [T.SP, T.H, T.SL, T.SG], equipments: ["base"], prepTime: 20, cookTime: 140, difficulty: 2,
  costPerPerson: 4.45, calories: 640, protein: 45,
  skills: ["Mijoter un bœuf à collagène", "Travailler le paprika en quantité"],
  ingredients: [i("Paleron de bœuf", 180), i("Oignon", 1, "pièce"), i("Poivron rouge", 0.5, "pièce"), i("Paprika doux", 3, "càc"), i("Cumin moulu", 0.25, "càc"), i("Ail", 1, "gousse"), i("Concentré de tomate", 1, "càs"), i("Pomme de terre", 230), i("Laurier", 1, "feuille"), i("Huile neutre", 12, "ml"), i("Vinaigre de cidre", 1, "càc")],
  instructions: [
    "Oignons|Faire fondre les oignons émincés 12 minutes dans l'huile à feu moyen : ils forment le liant de la sauce.",
    "Viande|Ajouter le bœuf en cubes de 3 cm et le saisir 5 minutes en remuant.",
    "Paprika|Retirer la cocotte du feu, ajouter le paprika, le cumin et l'ail, puis mélanger. Verser aussitôt {350 ml} d'eau, le concentré et le laurier, pour que le paprika ne brûle pas.",
    "Mijoter|Remettre sur le feu, couvrir et cuire 1 heure 30 à feu très doux.",
    "Légumes|Ajouter le poivron en lanières et les pommes de terre en cubes. Poursuivre 30 minutes. Saler et finir avec le vinaigre."
  ],
  tips: ["Le paprika fait tout le plat : un pot ouvert depuis deux ans n'a plus de goût.", "Pour une sauce plus épaisse, écrasez quelques morceaux de pomme de terre."]
},
{
  id: "p37", name: "Bœuf lôc lac, sauce citron-poivre, riz et tomates", category: "proteine", course: "plat",
  diet: [T.SP, T.H, T.SL], equipments: ["base"], prepTime: 20, cookTime: 10, difficulty: 2,
  costPerPerson: 5.06, calories: 620, protein: 40,
  skills: ["Saisir des cubes à feu très vif", "Sauce citron-poivre"],
  ingredients: [i("Bœuf à sauter", 150), i("Sauce soja", 12, "ml"), i("Sauce d'huître", 2, "càc"), i("Ail", 2, "gousse"), i("Sucre", 1, "càc"), i("Fécule de maïs", 3), i("Poivre noir", 1, "càc"), i("Citron vert", 0.5, "pièce"), i("Oignon rouge", 0.5, "pièce"), i("Tomate", 80), i("Concombre", 60), i("Salade verte", 30), i("Huile neutre", 12, "ml"), i("Riz jasmin", 70)],
  instructions: [
    "Mariner|Couper le bœuf en cubes de 2 cm. Le mélanger avec la sauce soja, la sauce d'huître, l'ail écrasé, le sucre et la fécule. Laisser 20 minutes.",
    "Riz|Cuire le riz rincé dans 1,3 fois son volume d'eau, couvert, 12 minutes, puis 5 minutes de repos.",
    "Sauce|Mélanger le poivre concassé, une pincée de sel et le jus de citron vert : c'est la sauce dans laquelle on trempe chaque bouchée.",
    "Saisir|Chauffer l'huile dans un wok jusqu'à ce qu'elle fume légèrement. Saisir la viande 1 minute sans remuer, puis 1 à 2 minutes en la faisant sauter. Ajouter l'oignon en lamelles 30 secondes.",
    "Servir|Dresser sur la salade, la tomate et le concombre en rondelles, avec le riz et la sauce."
  ],
  tips: ["Sortez la viande du froid 15 minutes avant : trop froide, elle fait chuter la chaleur du wok.", "Du poivre de Kampot, si vous en trouvez, est l'accord d'origine."]
},
{
  id: "p38", name: "Porc au caramel, riz jasmin et concombre", category: "proteine", course: "plat",
  diet: [T.SL, T.SG], equipments: ["base"], prepTime: 15, cookTime: 75, difficulty: 2,
  costPerPerson: 3.25, calories: 700, protein: 38,
  skills: ["Réussir un caramel à sec", "Mijoter et glacer une viande"],
  ingredients: [i("Échine de porc", 180), i("Sucre", 18), i("Sauce nuoc-mâm", 4, "càc"), i("Ail", 2, "gousse"), i("Gingembre frais", 6), i("Oignon", 0.5, "pièce"), i("Poivre noir", 0.25, "càc"), i("Oignon vert", 1, "pièce"), i("Concombre", 80), i("Huile neutre", 8, "ml"), i("Riz jasmin", 70)],
  instructions: [
    "Préparer|Couper le porc en cubes de 3 cm et les éponger. Émincer l'oignon, hacher l'ail et le gingembre.",
    "Caramel|Faire fondre le sucre à sec dans une cocotte, sans remuer, jusqu'à une couleur ambre foncé. Retirer du feu et ajouter {60 ml} d'eau chaude avec précaution : cela projette.",
    "Enrober|Remettre sur le feu, ajouter l'huile et le porc, et remuer 5 minutes pour l'enrober de caramel. Ajouter l'oignon, l'ail et le gingembre 3 minutes.",
    "Mijoter|Verser le nuoc-mâm et {150 ml} d'eau. Couvrir et cuire 40 minutes à feu doux.",
    "Glacer|Découvrir et réduire 12 à 15 minutes en remuant : la sauce devient sirupeuse et nappe la viande. Poivrer.",
    "Servir|Cuire le riz dans 1,3 fois son volume d'eau, couvert, 12 minutes, puis 5 minutes de repos. Servir avec le concombre et l'oignon vert."
  ],
  tips: ["Un caramel trop clair ne donne que du sucre ; trop foncé, il devient amer. Visez la couleur du thé fort.", "Rien ne remplace le nuoc-mâm ici : c'est lui qui équilibre le sucre."]
},
{
  id: "f26", name: "Poulet aigre-doux à l'ananas et aux poivrons, riz", category: "fastfood", course: "plat",
  diet: [T.SP, T.H, T.SL], equipments: ["base"], prepTime: 20, cookTime: 20, difficulty: 2,
  costPerPerson: 3.44, calories: 680, protein: 37,
  skills: ["Enrober à la fécule", "Équilibrer sucre et acidité"],
  ingredients: [i("Blanc de poulet", 140), i("Fécule de maïs", 18), i("Ananas", 90), i("Poivron rouge", 0.5, "pièce"), i("Oignon", 0.5, "pièce"), i("Ketchup", 20), i("Vinaigre de riz", 1.5, "càs"), i("Sucre", 2, "càc"), i("Sauce soja", 12, "ml"), i("Gingembre frais", 4), i("Huile neutre", 20, "ml"), i("Riz jasmin", 70)],
  instructions: [
    "Sauce|Mélanger le ketchup, le vinaigre, le sucre, la sauce soja, un sixième de la fécule et {60 ml} d'eau.",
    "Riz|Cuire le riz rincé dans 1,3 fois son volume d'eau, couvert, 12 minutes, puis 5 minutes de repos.",
    "Poulet|Couper le poulet en cubes de 2,5 cm, le saler et l'enrober du reste de fécule. Le dorer 6 minutes dans les trois quarts de l'huile bien chaude, sans surcharger la poêle. Vérifier qu'il est cuit à cœur et réserver.",
    "Légumes|Dans le reste d'huile, saisir le poivron et l'oignon en gros carrés 3 minutes, puis l'ananas et le gingembre râpé 2 minutes.",
    "Napper|Verser la sauce : elle épaissit et brille en 1 minute. Remettre le poulet, mélanger 30 secondes et servir aussitôt."
  ],
  tips: ["La sauce s'ajoute au dernier moment, sinon la croûte ramollit.", "L'ananas frais est meilleur ; en boîte, prenez-le au jus et non au sirop."]
},
{
  id: "e43", name: "Nasi goreng, riz frit indonésien au poulet et œuf au plat", category: "economique", course: "plat",
  diet: [T.SP, T.H, T.SL], equipments: ["base"], prepTime: 15, cookTime: 15, difficulty: 2,
  costPerPerson: 3.05, calories: 640, protein: 36,
  skills: ["Griller un riz au wok", "Pâte aromatique"],
  ingredients: [i("Riz jasmin", 75), i("Blanc de poulet", 80), i("Œuf", 1, "pièce"), i("Chou blanc", 60), i("Carotte", 40), i("Échalote", 1, "pièce"), i("Ail", 2, "gousse"), i("Sauce soja", 15, "ml"), i("Sucre", 1.5, "càc"), i("Piment d'Espelette", 0.5, "càc"), i("Sauce nuoc-mâm", 0.5, "càc"), i("Concombre", 50), i("Oignon vert", 1, "pièce"), i("Huile neutre", 18, "ml")],
  instructions: [
    "Riz|Utiliser un riz cuit la veille et bien froid, émietté à la main.",
    "Sauce|Mélanger la sauce soja et le sucre : ce mélange remplace le kecap manis, la sauce soja sucrée indonésienne.",
    "Pâte|Écraser ensemble l'échalote, l'ail et le piment. Les faire revenir 2 minutes dans la moitié de l'huile, à feu moyen.",
    "Sauter|Monter à feu vif, ajouter le poulet en petits dés 3 minutes, puis la carotte râpée et le chou émincé 2 minutes. Ajouter le riz, le laisser griller 1 minute, puis le faire sauter 2 minutes avec la sauce et le nuoc-mâm.",
    "Œuf|Cuire l'œuf au plat dans le reste d'huile chaude : les bords doivent être croustillants, le jaune coulant.",
    "Servir|Poser l'œuf sur le riz et servir avec le concombre et l'oignon vert."
  ],
  tips: ["Le sucre de la sauce caramélise au contact du wok : c'est ce qui donne la couleur brune.", "Le riz cuit doit être mis au froid dans l'heure et consommé sous 24 heures."]
},
{
  id: "p39", name: "Oyakodon, bol de riz japonais au poulet et à l'œuf", category: "proteine", course: "plat",
  diet: [T.SP, T.H, T.SL], equipments: ["base"], prepTime: 10, cookTime: 20, difficulty: 2,
  costPerPerson: 2.71, calories: 620, protein: 41,
  skills: ["Cuire un œuf juste pris", "Bouillon sucré-salé"],
  ingredients: [i("Haut de cuisse de poulet désossé", 120), i("Œuf", 2, "pièce"), i("Oignon", 0.5, "pièce"), i("Sauce soja", 20, "ml"), i("Sucre", 2, "càc"), i("Vinaigre de riz", 0.5, "càc"), i("Riz rond", 80), i("Oignon vert", 1, "pièce")],
  instructions: [
    "Riz|Rincer le riz jusqu'à ce que l'eau soit claire. Le cuire dans 1,2 fois son volume d'eau, couvert, 12 minutes à feu très doux, puis 10 minutes de repos.",
    "Bouillon|Dans une petite poêle, porter à frémissement {80 ml} d'eau, la sauce soja, le sucre et le vinaigre. Ajouter l'oignon en lamelles et cuire 3 minutes.",
    "Poulet|Ajouter le poulet en morceaux de 2 cm et cuire 6 minutes à feu moyen en le retournant, jusqu'à ce qu'il soit cuit à cœur.",
    "Œufs|Battre les œufs très légèrement, blanc et jaune encore visibles. En verser les deux tiers en filet, couvrir 1 minute, puis ajouter le reste et couvrir 30 secondes.",
    "Servir|Faire glisser le tout sur le riz chaud et parsemer d'oignon vert."
  ],
  tips: ["L'œuf doit rester baveux : préférez des œufs extra-frais, et cuisez-les entièrement pour une personne fragile.", "Une petite poêle par portion donne le bon résultat, comme au Japon."]
},
{
  id: "f27", name: "Enchiladas au poulet, sauce tomate épicée et cheddar", category: "fastfood", course: "plat",
  diet: [T.SP, T.H], equipments: ["base", "four"], prepTime: 25, cookTime: 40, difficulty: 2,
  costPerPerson: 4.52, calories: 740, protein: 45,
  skills: ["Effilocher un poulet poché", "Sauce pimentée", "Gratiner"],
  ingredients: [i("Tortilla de maïs", 3, "pièce"), i("Blanc de poulet", 110), i("Haricots noirs (boîte)", 50), i("Tomates concassées", 180), i("Oignon", 0.5, "pièce"), i("Ail", 1, "gousse"), i("Cumin moulu", 0.5, "càc"), i("Paprika fumé", 0.5, "càc"), i("Piment d'Espelette", 0.5, "càc"), i("Cheddar", 45), i("Yaourt grec", 25), i("Citron vert", 0.25, "pièce"), i("Coriandre fraîche", 4), i("Huile neutre", 8, "ml")],
  instructions: [
    "Poulet|Plonger le poulet dans l'eau frémissante salée et le cuire 14 minutes à feu très doux, jusqu'à 74 °C à cœur. L'effilocher à la fourchette.",
    "Sauce|Faire fondre l'oignon 5 minutes dans l'huile, ajouter l'ail et les épices 30 secondes, puis les tomates. Cuire 10 minutes et écraser grossièrement.",
    "Garniture|Mélanger le poulet, les haricots égouttés, un tiers de la sauce et un tiers du cheddar.",
    "Rouler|Préchauffer le four à 200 °C. Réchauffer les tortillas 20 secondes par face pour les assouplir, les garnir, les rouler et les ranger serrées dans un plat, pli en dessous.",
    "Gratiner|Napper du reste de sauce et de cheddar. Enfourner 15 minutes, jusqu'à ce que le fromage bulle.",
    "Servir|Ajouter le yaourt au citron vert et la coriandre."
  ],
  tips: ["Une tortilla froide se casse en la roulant : réchauffez-les une par une et gardez-les sous un torchon.", "Avec un reste de poulet rôti, le plat est prêt en 30 minutes."]
},
{
  id: "f28", name: "Empanadas argentines au bœuf, olives et œuf", category: "fastfood", course: "plat",
  diet: [T.SP, T.H], equipments: ["base", "four"], prepTime: 40, cookTime: 40, difficulty: 2,
  costPerPerson: 2.64, calories: 700, protein: 31,
  skills: ["Pâte brisée souple", "Fermer des chaussons au repulgue"],
  ingredients: [i("Farine de blé", 85), i("Beurre", 25), i("Bœuf haché 15 % MG", 100), i("Oignon", 0.75, "pièce"), i("Œuf", 0.75, "pièce"), i("Olives vertes", 15), i("Paprika doux", 0.75, "càc"), i("Cumin moulu", 0.5, "càc"), i("Piment d'Espelette", 0.25, "càc"), i("Huile neutre", 6, "ml"), i("Salade verte", 40)],
  instructions: [
    "Pâte|Mélanger la farine et une pincée de sel, incorporer le beurre fondu puis {35 ml} d'eau tiède. Pétrir 2 minutes et laisser reposer 30 minutes au frais.",
    "Garniture|Faire fondre l'oignon ciselé 8 minutes dans l'huile. Ajouter le bœuf 5 minutes, puis les épices et du sel. Laisser refroidir complètement.",
    "Œufs|Cuire deux tiers des œufs 10 minutes, les écaler et les hacher. Les ajouter à la viande avec les olives en morceaux.",
    "Façonner|Étaler la pâte à 3 mm et découper des disques de 12 cm. Garnir d'une bonne cuillère, humidifier le bord, plier en demi-lune et presser. Replier le bord en petite torsade.",
    "Cuire|Dorer au reste d'œuf battu et enfourner 20 à 22 minutes à 200 °C, jusqu'à ce que les empanadas soient bien colorées. Servir avec la salade."
  ],
  tips: ["Une garniture tiède fait fondre le beurre de la pâte, et les chaussons s'ouvrent : attendez qu'elle soit froide.", "Crues, elles se congèlent très bien ; cuisez-les alors 5 minutes de plus."]
},
{
  id: "f29", name: "Jambalaya au poulet, chorizo et crevettes", category: "fastfood", course: "plat",
  diet: [], equipments: ["base"], prepTime: 20, cookTime: 45, difficulty: 2,
  costPerPerson: 4.65, calories: 740, protein: 45,
  skills: ["Cuire un riz dans un bouillon garni", "Base oignon, céleri, poivron"],
  ingredients: [i("Riz basmati", 75), i("Haut de cuisse de poulet désossé", 80), i("Chorizo", 30), i("Crevettes décortiquées", 60), i("Oignon", 0.5, "pièce"), i("Céleri branche", 30), i("Poivron rouge", 0.5, "pièce"), i("Tomates concassées", 100), i("Ail", 1, "gousse"), i("Paprika fumé", 0.75, "càc"), i("Thym", 0.5, "càc"), i("Piment d'Espelette", 0.5, "càc"), i("Laurier", 1, "feuille"), i("Bouillon de volaille (cube)", 0.25, "pièce"), i("Oignon vert", 1, "pièce"), i("Huile neutre", 6, "ml")],
  instructions: [
    "Viandes|Faire dorer le chorizo en rondelles 3 minutes dans l'huile, puis le réserver. Colorer le poulet en morceaux 5 minutes dans le gras rendu.",
    "Base|Ajouter l'oignon, le céleri et le poivron en dés et les faire fondre 8 minutes. Ajouter l'ail et les épices, 30 secondes.",
    "Riz|Ajouter le riz non rincé et remuer 1 minute. Verser les tomates et le bouillon dissous dans {170 ml} d'eau chaude, avec le laurier et le chorizo.",
    "Cuire|Porter à frémissement, couvrir et cuire 16 minutes à feu très doux, sans soulever le couvercle ni remuer.",
    "Crevettes|Poser les crevettes sur le riz, couvrir et cuire 4 minutes. Laisser reposer 5 minutes hors du feu.",
    "Servir|Mélanger délicatement à la fourchette et parsemer d'oignon vert."
  ],
  tips: ["Remuer pendant la cuisson libère l'amidon et donne un riz pâteux.", "En Louisiane, on utilise de l'andouille fumée locale ; le chorizo en est l'équivalent le plus facile à trouver."]
}
);

/* ---------- LOT 7 : GRANDES OCCASIONS ET TECHNIQUES AVANCÉES ---------- */
RECIPES.push(
{
  id: "g19", name: "Bœuf Wellington, duxelles de champignons et jambon cru", category: "gastronomique", course: "plat",
  diet: [], equipments: ["base", "four"], prepTime: 50, cookTime: 55, difficulty: 3,
  costPerPerson: 13.4, calories: 780, protein: 48,
  skills: ["Duxelles sèche", "Envelopper une viande en croûte", "Maîtriser une cuisson à cœur"],
  ingredients: [i("Filet de bœuf", 170), i("Pâte feuilletée", 0.25, "pièce"), i("Champignons de Paris", 120), i("Échalote", 1, "pièce"), i("Jambon cru", 1.5, "tranche"), i("Moutarde", 1, "càc"), i("Jaune d'œuf", 0.5, "pièce"), i("Thym", 0.25, "càc"), i("Beurre", 8), i("Huile neutre", 5, "ml"), i("Haricots verts", 120)],
  instructions: [
    "Saisir|Ficeler le filet entier, le saler et le saisir 1 minute par face dans l'huile fumante. Le badigeonner aussitôt de moutarde et le laisser refroidir complètement.",
    "Duxelles|Hacher très finement les champignons et l'échalote. Les cuire dans le beurre avec le thym 12 à 15 minutes, jusqu'à ce qu'il ne reste plus aucune humidité. Refroidir.",
    "Envelopper|Sur du film alimentaire, faire se chevaucher les tranches de jambon et étaler la duxelles. Poser le filet, rouler très serré et mettre 30 minutes au frais.",
    "Croûte|Retirer le film, enrouler la viande dans la pâte et souder les bords, jointure en dessous. Dorer au jaune d'œuf, strier légèrement et remettre 30 minutes au frais.",
    "Cuire|Enfourner à 210 °C sur une plaque chaude, 25 à 30 minutes. Sortir à 48 °C à cœur pour une viande saignante, 52 °C pour rosée.",
    "Reposer|Laisser reposer 10 minutes avant de trancher au couteau à pain. Servir avec les haricots verts cuits 8 minutes à l'eau salée."
  ],
  tips: ["L'humidité est l'ennemie : duxelles sèche, viande froide et plaque brûlante donnent un dessous croustillant.", "Un thermomètre à sonde est presque indispensable : la croûte empêche de juger au toucher."]
},
{
  id: "p40", name: "Cassoulet au canard confit et à la saucisse de Toulouse", category: "proteine", course: "plat",
  diet: [T.SL], equipments: ["base", "four"], prepTime: 35, cookTime: 240, difficulty: 3,
  costPerPerson: 5.18, calories: 980, protein: 58,
  skills: ["Cuire des haricots secs", "Construire un cassoulet en couches", "Former la croûte"],
  ingredients: [i("Haricots blancs secs", 100), i("Confit de canard", 0.5, "pièce"), i("Saucisse de Toulouse", 0.75, "pièce"), i("Échine de porc", 60), i("Oignon", 0.5, "pièce"), i("Carotte", 50), i("Ail", 2, "gousse"), i("Concentré de tomate", 1, "càs"), i("Laurier", 1, "feuille"), i("Thym", 0.5, "càc"), i("Clou de girofle", 1, "pièce"), i("Chapelure", 5)],
  instructions: [
    "Haricots|Faire tremper les haricots 12 heures dans un grand volume d'eau froide. Les égoutter, les couvrir d'eau froide, porter à ébullition 10 minutes et jeter cette eau.",
    "Première cuisson|Remettre les haricots dans {600 ml} d'eau avec l'oignon piqué du clou de girofle, la carotte, le laurier et le thym. Cuire 1 heure à petits frémissements, sans sel. Ils doivent être tendres mais entiers. Garder le bouillon.",
    "Viandes|Dégraisser le confit 8 minutes à la poêle. Dans ce gras, dorer l'échine en cubes 8 minutes, puis la saucisse 6 minutes. Ajouter l'ail et le concentré, 1 minute.",
    "Monter|Préchauffer le four à 150 °C. Alterner haricots et viandes dans un plat profond, en terminant par la saucisse et le confit à moitié enfoncés. Verser le bouillon à hauteur.",
    "Cuire|Enfourner 2 heures 30. Quand une croûte se forme, l'enfoncer à la cuillère et rajouter un peu de bouillon. Répéter trois ou quatre fois.",
    "Finir|Parsemer de chapelure et laisser dorer 20 minutes sans y toucher. Goûter le jus avant de saler."
  ],
  tips: ["Des haricots secs doivent bouillir franchement 10 minutes au début : c'est ce qui les rend digestes et sans risque.", "Réchauffé le lendemain à four doux, il est encore meilleur."]
},
{
  id: "p41", name: "Choucroute garnie, petit salé et saucisses d'Alsace", category: "proteine", course: "plat",
  diet: [T.SL, T.SG], equipments: ["base"], prepTime: 25, cookTime: 150, difficulty: 3,
  costPerPerson: 5.1, calories: 820, protein: 45,
  skills: ["Laver et braiser une choucroute", "Échelonner les viandes"],
  ingredients: [i("Choucroute crue", 250), i("Petit salé", 100), i("Saucisse de Montbéliard", 0.5, "pièce"), i("Saucisse de Strasbourg", 1, "pièce"), i("Oignon", 0.5, "pièce"), i("Vin blanc", 100, "ml"), i("Baies de genièvre", 4, "pièce"), i("Clou de girofle", 1, "pièce"), i("Laurier", 1, "feuille"), i("Graisse de canard", 10), i("Pomme de terre", 180), i("Moutarde", 2, "càc")],
  instructions: [
    "Dessaler|Faire tremper le petit salé 2 heures dans l'eau froide, en changeant l'eau deux fois.",
    "Laver|Rincer la choucroute deux fois à l'eau froide et la presser dans les mains. Goûter : elle doit rester acidulée, sans agresser.",
    "Braiser|Faire fondre l'oignon émincé 6 minutes dans la graisse. Ajouter la choucroute démêlée, le genièvre, le clou de girofle, le laurier, le vin et {150 ml} d'eau. Enfouir le petit salé, couvrir et cuire 1 heure 30 à feu très doux.",
    "Pommes de terre|Ajouter les pommes de terre et la saucisse de Montbéliard, et poursuivre 35 minutes. Remettre un peu d'eau si le fond sèche.",
    "Saucisses|Réchauffer les saucisses de Strasbourg 8 minutes dans une eau frémissante, sans bouillir, sinon elles éclatent.",
    "Servir|Dresser la choucroute en dôme, disposer les viandes tranchées et servir avec la moutarde."
  ],
  tips: ["Une choucroute vendue déjà cuite ne demande que 30 à 40 minutes : lisez l'étiquette.", "Ne salez pas : chou, petit salé et saucisses s'en chargent."]
},
{
  id: "g20", name: "Gigot d'agneau de sept heures, haricots blancs et jus court", category: "gastronomique", course: "plat",
  diet: [T.SP, T.SL, T.SG], equipments: ["base", "four"], prepTime: 25, cookTime: 440, difficulty: 3,
  costPerPerson: 8.75, calories: 760, protein: 55,
  skills: ["Cuisson très longue à basse température", "Luter ou fermer une cocotte", "Réduire un jus"],
  ingredients: [i("Gigot d'agneau", 280), i("Oignon", 0.75, "pièce"), i("Carotte", 80), i("Ail", 5, "gousse"), i("Tomate", 60), i("Vin blanc", 100, "ml"), i("Thym", 0.75, "càc"), i("Romarin", 0.5, "càc"), i("Laurier", 1, "feuille"), i("Haricots blancs (boîte)", 130), i("Huile d'olive", 10, "ml"), i("Persil plat", 3)],
  instructions: [
    "Dorer|Préchauffer le four à 120 °C. Saler le gigot et le dorer sur toutes ses faces dans l'huile, 12 minutes, dans une cocotte juste à sa taille. Réserver.",
    "Garniture|Faire colorer les oignons et les carottes 6 minutes, ajouter la tomate, l'ail en chemise et les herbes. Verser le vin et réduire de moitié.",
    "Enfermer|Remettre le gigot, ajouter {150 ml} d'eau et poser une feuille de papier cuisson directement sur la viande, puis le couvercle. L'ensemble doit être bien fermé.",
    "Cuire|Enfourner 7 heures, en retournant le gigot à mi-cuisson et en vérifiant qu'il reste du liquide.",
    "Jus|Retirer délicatement la viande, qui se sert à la cuillère. Filtrer le jus en pressant l'ail, dégraisser et réduire 10 minutes.",
    "Haricots|Réchauffer les haricots rincés 8 minutes dans un peu de jus et parsemer de persil. Napper et servir."
  ],
  tips: ["Un gigot entier, de 2 à 2,5 kg avec os, convient pour 7 à 8 personnes.", "Une cocotte trop grande laisse le jus s'évaporer : choisissez la plus petite possible."]
},
{
  id: "g21", name: "Canard à l'orange, cuisses laquées et sauce bigarade", category: "gastronomique", course: "plat",
  diet: [T.SP, T.H, T.SG], equipments: ["base", "four"], prepTime: 30, cookTime: 100, difficulty: 3,
  costPerPerson: 5.16, calories: 760, protein: 42,
  skills: ["Gastrique caramel-vinaigre", "Prélever des zestes et des suprêmes", "Rôtir une cuisse de canard"],
  ingredients: [i("Cuisse de canard", 1, "pièce"), i("Orange", 1.5, "pièce"), i("Sucre", 12), i("Vinaigre de cidre", 1, "càs"), i("Fécule de maïs", 2), i("Échalote", 1, "pièce"), i("Thym", 0.25, "càc"), i("Beurre", 12), i("Carotte", 60), i("Pomme de terre grenaille", 200)],
  instructions: [
    "Canard|Préchauffer le four à 170 °C. Piquer la peau des cuisses sans toucher la chair et les saler. Les faire fondre 12 minutes à la poêle côté peau, à feu moyen, en partant à froid. Garder la graisse.",
    "Rôtir|Poser les cuisses, peau vers le haut, sur la carotte et l'échalote émincées avec le thym et {120 ml} d'eau. Enfourner 1 heure 20.",
    "Orange|Prélever le zeste d'une demi-orange en fins filaments et le blanchir 2 minutes. Peler à vif et détacher les suprêmes d'une partie des oranges, puis presser le reste.",
    "Gastrique|Cuire le sucre à sec jusqu'à un caramel blond. Verser le vinaigre hors du feu, avec précaution, puis le jus d'orange. Réduire de moitié.",
    "Sauce|Filtrer le jus de cuisson, le dégraisser et l'ajouter. Lier avec la fécule délayée dans un peu d'eau froide, cuire 2 minutes, puis monter au beurre hors du feu. Ajouter les zestes.",
    "Servir|Dorer les pommes de terre déjà cuites à l'eau dans la graisse de canard. Napper les cuisses et ajouter les suprêmes au dernier moment."
  ],
  tips: ["L'équilibre se fait à la fin : trop sucré, un trait de vinaigre ; trop acide, une noix de beurre.", "La graisse de canard se garde plusieurs semaines au réfrigérateur dans un bocal propre."]
},
{
  id: "g22", name: "Confit de canard maison, pommes sarladaises à l'ail", category: "gastronomique", course: "plat",
  diet: [T.SP, T.H, T.SL, T.SG], equipments: ["base", "four"], prepTime: 30, cookTime: 200, difficulty: 3,
  costPerPerson: 5.72, calories: 920, protein: 41,
  skills: ["Saler une viande à sec", "Confire dans la graisse", "Pommes sarladaises"],
  ingredients: [i("Cuisse de canard", 1, "pièce"), i("Graisse de canard", 120), i("Ail", 3, "gousse"), i("Thym", 0.75, "càc"), i("Laurier", 1, "feuille"), i("Poivre noir", 0.25, "càc"), i("Pomme de terre", 250), i("Persil plat", 6), i("Salade verte", 50), i("Vinaigre de cidre", 1, "càc")],
  instructions: [
    "Saler|Frotter les cuisses de gros sel, à raison d'une cuillère à soupe rase par cuisse, avec du poivre, la moitié du thym et une gousse d'ail écrasée. Laisser 12 heures au réfrigérateur, pas plus de 24.",
    "Rincer|Rincer les cuisses à l'eau froide et les sécher parfaitement : l'humidité ferait gicler la graisse.",
    "Confire|Faire fondre la graisse dans une cocotte, y immerger les cuisses avec le reste de thym, le laurier et une gousse d'ail. Cuire 2 heures 30 au four à 120 °C. La graisse ne doit jamais bouillir. La chair se détache alors de l'os.",
    "Pommes sarladaises|Couper les pommes de terre en rondelles de 4 mm, les rincer et les sécher. Les cuire 20 minutes à la poêle dans deux cuillères de graisse, en les retournant peu. Ajouter le reste d'ail et le persil hachés à la fin.",
    "Dorer|Égoutter les cuisses et les faire croustiller 8 minutes à la poêle, côté peau, à feu moyen.",
    "Servir|Servir avec les pommes de terre et la salade assaisonnée d'un filet de graisse tiède et de vinaigre."
  ],
  tips: ["Conservé au réfrigérateur dans sa graisse, bien recouvert, consommez-le sous une semaine. Une conservation plus longue demande une vraie stérilisation.", "Filtrez la graisse et réutilisez-la : elle sert deux ou trois fois."]
},
{
  id: "g23", name: "Vol-au-vent au poulet et aux champignons, sauce suprême", category: "gastronomique", course: "plat",
  diet: [T.SP, T.H], equipments: ["base", "four"], prepTime: 30, cookTime: 55, difficulty: 3,
  costPerPerson: 3.98, calories: 720, protein: 40,
  skills: ["Pocher une volaille pour en tirer une sauce", "Velouté lié à la crème et au jaune"],
  ingredients: [i("Croûte de vol-au-vent", 1, "pièce"), i("Haut de cuisse de poulet désossé", 130), i("Champignons de Paris", 100), i("Carotte", 40), i("Oignon", 0.25, "pièce"), i("Laurier", 1, "feuille"), i("Beurre", 20), i("Farine de blé", 15), i("Crème liquide 30 %", 40, "ml"), i("Jaune d'œuf", 0.5, "pièce"), i("Citron", 0.25, "pièce"), i("Muscade", 0.1, "càc"), i("Salade verte", 40)],
  instructions: [
    "Pocher|Couvrir le poulet de {350 ml} d'eau froide avec la carotte, l'oignon, le laurier et du sel. Cuire 25 minutes à petits frémissements. Couper la chair en dés et filtrer le bouillon.",
    "Champignons|Couper les champignons en quartiers. Les cuire 6 minutes à couvert avec un quart du beurre, un trait de citron et deux cuillères d'eau. Garder leur jus.",
    "Velouté|Faire un roux blond avec le reste du beurre et la farine. Verser {200 ml} de bouillon et le jus des champignons en fouettant, puis cuire 10 minutes à feu doux.",
    "Lier|Mélanger la crème et le jaune, les détendre avec un peu de sauce chaude et les verser dans la casserole. Chauffer 1 minute sans bouillir. Ajouter le citron et la muscade.",
    "Croûtes|Réchauffer les croûtes vides 6 minutes au four à 180 °C : elles doivent être croustillantes au moment de garnir.",
    "Garnir|Incorporer poulet et champignons à la sauce, remplir les croûtes en laissant déborder et servir aussitôt avec la salade."
  ],
  tips: ["Garnissez à la dernière seconde : la pâte ramollit en 5 minutes.", "La sauce doit napper épais : trop liquide, elle traverse la croûte."]
},
{
  id: "g24", name: "Quenelles de poisson maison, sauce Nantua aux gambas", category: "gastronomique", course: "plat",
  diet: [T.SP], equipments: ["base", "four", "mixeur"], prepTime: 50, cookTime: 60, difficulty: 3,
  costPerPerson: 6.96, calories: 690, protein: 40,
  skills: ["Panade et farce fine", "Mouler et pocher des quenelles", "Sauce aux carapaces"],
  ingredients: [i("Filet de colin", 120), i("Lait", 70, "ml"), i("Beurre", 35), i("Farine de blé", 28), i("Œuf", 1, "pièce"), i("Gambas crues entières", 90), i("Crème liquide 30 %", 70, "ml"), i("Échalote", 1, "pièce"), i("Concentré de tomate", 1, "càs"), i("Vin blanc", 40, "ml"), i("Muscade", 0.1, "càc"), i("Riz basmati", 50)],
  instructions: [
    "Panade|Porter à ébullition le lait et un tiers du beurre. Verser les deux tiers de la farine d'un coup et dessécher 2 minutes à feu doux en remuant. Refroidir complètement.",
    "Farce|Mixer le poisson bien froid et épongé avec du sel et la muscade. Ajouter la panade, puis l'œuf et un tiers du beurre mou. Mixer jusqu'à une pâte lisse et la laisser 1 heure au réfrigérateur.",
    "Pocher|Former les quenelles avec deux cuillères mouillées. Les pocher 10 à 12 minutes dans une eau salée frémissante, sans bouillir : elles remontent et gonflent. Égoutter.",
    "Sauce|Décortiquer les gambas. Faire revenir têtes et carapaces 5 minutes avec l'échalote dans le reste du beurre, en les écrasant. Ajouter le reste de farine, le concentré, le vin et {180 ml} d'eau. Cuire 15 minutes, puis filtrer en pressant.",
    "Finir la sauce|Ajouter la crème, réduire 5 minutes et y pocher les queues de gambas 2 minutes.",
    "Gratiner|Disposer les quenelles dans un plat en les espaçant, napper de sauce et enfourner 15 minutes à 190 °C. Elles doublent presque de volume. Servir tout de suite avec le riz."
  ],
  tips: ["Tout doit être froid pour la farce : le poisson, la panade et même le bol du mixeur.", "La recette lyonnaise utilise du brochet et des écrevisses ; colin et gambas sont plus faciles à trouver."]
},
{
  id: "g25", name: "Pithiviers aux champignons, épinards et comté", category: "gastronomique", course: "plat",
  diet: [T.SP, T.H, T.VG], equipments: ["base", "four"], prepTime: 40, cookTime: 60, difficulty: 3,
  costPerPerson: 4.7, calories: 700, protein: 23,
  skills: ["Monter un pithiviers", "Chiqueter et rayer une pâte", "Garniture sans humidité"],
  ingredients: [i("Pâte feuilletée", 0.5, "pièce"), i("Champignons de Paris", 180), i("Épinards frais", 120), i("Comté", 45), i("Échalote", 1, "pièce"), i("Ail", 1, "gousse"), i("Noisettes", 10), i("Œuf", 0.25, "pièce"), i("Jaune d'œuf", 0.5, "pièce"), i("Thym", 0.25, "càc"), i("Beurre", 8), i("Salade verte", 40)],
  instructions: [
    "Champignons|Émincer les champignons et les cuire 12 minutes à feu vif dans le beurre avec l'échalote, l'ail et le thym, jusqu'à évaporation complète.",
    "Épinards|Faire tomber les épinards 2 minutes, les presser très fortement et les hacher.",
    "Garniture|Mélanger champignons, épinards, comté râpé, noisettes concassées et œuf. Poivrer, saler légèrement et refroidir totalement.",
    "Monter|Poser un disque de pâte sur une plaque, garnir en dôme en laissant 3 cm de bord. Humidifier le bord, couvrir d'un second disque un peu plus grand et souder. Laisser 45 minutes au réfrigérateur.",
    "Décorer|Dorer au jaune d'œuf. Percer une petite cheminée au centre et tracer des arcs de cercle à la pointe du couteau, sans traverser la pâte.",
    "Cuire|Enfourner 15 minutes à 210 °C, puis 25 minutes à 180 °C, jusqu'à une couleur brun doré uniforme. Attendre 10 minutes avant de couper. Servir avec la salade."
  ],
  tips: ["Le passage au froid empêche la pâte de se rétracter et fait lever les feuillets.", "Ne laissez pas couler de dorure sur la tranche : elle soude les feuilles entre elles."]
},
{
  id: "g26", name: "Pâté en croûte au porc, veau et pistaches", category: "gastronomique", course: "plat",
  diet: [], equipments: ["base", "four"], prepTime: 70, cookTime: 80, difficulty: 3,
  costPerPerson: 4.18, calories: 690, protein: 33,
  skills: ["Pâte à pâté", "Farce assaisonnée au gramme", "Chemiser un moule et ménager des cheminées"],
  ingredients: [i("Farine de blé", 70), i("Beurre", 30), i("Œuf", 0.25, "pièce"), i("Échine de porc", 100), i("Épaule de veau", 60), i("Poitrine de porc", 30), i("Pistaches", 8), i("Échalote", 0.5, "pièce"), i("Vin blanc", 15, "ml"), i("Muscade", 0.1, "càc"), i("Poivre noir", 0.25, "càc"), i("Thym", 0.25, "càc"), i("Bouillon de volaille (cube)", 0.1, "pièce"), i("Agar-agar", 0.4), i("Cornichons", 20), i("Salade verte", 30)],
  instructions: [
    "Pâte|Sabler la farine et le beurre avec une pincée de sel. Ajouter l'œuf, moins une cuillère pour la dorure, et {15 ml} d'eau froide. Former une boule et laisser au frais 1 heure au moins.",
    "Farce|Hacher grossièrement le porc, la poitrine et la moitié du veau ; couper le reste en dés. Mélanger avec l'échalote, le vin, les épices, les pistaches et {3 g} de sel. Couvrir et laisser au réfrigérateur 2 heures ou une nuit.",
    "Tester|Cuire une petite noix de farce à la poêle et la goûter : c'est la seule façon de vérifier l'assaisonnement avant qu'il soit trop tard.",
    "Monter|Étaler la pâte à 4 mm et chemiser un moule à cake en laissant dépasser les bords. Garnir en tassant sans laisser d'air, couvrir de pâte et souder. Percer deux cheminées, y glisser un petit tube de papier cuisson et dorer.",
    "Cuire|Enfourner 15 minutes à 210 °C, puis 50 à 60 minutes à 170 °C, jusqu'à atteindre 72 °C au centre de la farce. Laisser refroidir complètement.",
    "Gelée|Dissoudre le bouillon et l'agar-agar dans {40 ml} d'eau et faire bouillir 2 minutes. Verser tiède par les cheminées, en plusieurs fois. Réserver 12 heures au réfrigérateur avant de trancher. Servir avec les cornichons et la salade."
  ],
  tips: ["Le thermomètre est obligatoire : 72 °C à cœur, sans exception, avec du porc haché.", "Se conserve 3 à 4 jours au réfrigérateur. Préparez-le pour 8 personnes, c'est la bonne taille de moule."]
},
{
  id: "g27", name: "Filet mignon de porc en croûte, moutarde et comté", category: "gastronomique", course: "plat",
  diet: [], equipments: ["base", "four"], prepTime: 25, cookTime: 50, difficulty: 3,
  costPerPerson: 5.37, calories: 760, protein: 49,
  skills: ["Saisir et refroidir une viande avant enrobage", "Souder une pâte feuilletée"],
  ingredients: [i("Filet mignon de porc", 170), i("Pâte feuilletée", 0.25, "pièce"), i("Comté", 30), i("Jambon blanc", 0.75, "tranche"), i("Moutarde à l'ancienne", 1.5, "càc"), i("Champignons de Paris", 60), i("Jaune d'œuf", 0.5, "pièce"), i("Huile neutre", 6, "ml"), i("Haricots verts", 140)],
  instructions: [
    "Saisir|Éponger et saler le filet mignon. Le dorer 5 minutes sur toutes ses faces dans l'huile très chaude, puis le laisser refroidir complètement sur une grille.",
    "Champignons|Hacher les champignons et les cuire à sec 8 minutes, jusqu'à évaporation de leur eau. Refroidir.",
    "Garnir|Étaler la pâte, badigeonner le centre de moutarde, puis poser le jambon, le comté en lamelles, les champignons et la viande.",
    "Fermer|Rabattre la pâte, couper l'excédent et souder à l'eau, jointure en dessous. Dorer au jaune d'œuf, strier et laisser 20 minutes au frais.",
    "Cuire|Enfourner 30 à 35 minutes à 200 °C, jusqu'à 68 °C au centre. Laisser reposer 8 minutes avant de trancher.",
    "Servir|Servir en tranches épaisses avec les haricots verts cuits 8 minutes à l'eau salée."
  ],
  tips: ["Une viande encore tiède fait fondre le beurre de la pâte, qui ne lève plus.", "Entaillez la pâte pour que la vapeur s'échappe, sinon le dessous détrempe."]
},
{
  id: "g28", name: "Soufflé au comté, salade de jeunes pousses", category: "gastronomique", course: "plat",
  diet: [T.SP, T.H, T.VG], equipments: ["base", "four"], prepTime: 20, cookTime: 40, difficulty: 3,
  costPerPerson: 2.27, calories: 560, protein: 30,
  skills: ["Béchamel épaisse aux jaunes", "Monter et incorporer des blancs", "Cuisson sans ouvrir le four"],
  ingredients: [i("Œuf", 1.5, "pièce"), i("Lait", 100, "ml"), i("Beurre", 18), i("Farine de blé", 15), i("Comté", 50), i("Muscade", 0.1, "càc"), i("Moutarde", 0.25, "càc"), i("Salade verte", 60), i("Huile d'olive", 8, "ml"), i("Vinaigre de cidre", 1, "càc")],
  instructions: [
    "Moule|Préchauffer le four à 190 °C, sans chaleur tournante si possible. Beurrer le moule au pinceau, de bas en haut, et le fariner : le soufflé grimpe en suivant ces traces.",
    "Base|Faire un roux avec le reste du beurre et de la farine, verser le lait et cuire 3 minutes : la béchamel doit être très épaisse. Hors du feu, ajouter la moutarde, la muscade et les jaunes un à un, puis le comté râpé.",
    "Blancs|Monter les blancs avec une pincée de sel, jusqu'à ce qu'ils soient fermes mais encore brillants. Trop battus, ils grainent et retombent.",
    "Incorporer|Mélanger vivement un tiers des blancs à la base pour la détendre, puis ajouter le reste en soulevant délicatement à la maryse.",
    "Cuire|Remplir le moule aux trois quarts, passer le pouce sur le bord intérieur et enfourner 28 à 32 minutes. Ne pas ouvrir la porte pendant les 25 premières minutes.",
    "Servir|Apporter immédiatement à table avec la salade assaisonnée : un soufflé commence à retomber en 3 minutes."
  ],
  tips: ["Le soufflé n'attend pas : ce sont les convives qui attendent le soufflé.", "Des blancs à température ambiante montent mieux ; la moindre trace de jaune ou de gras les en empêche."]
},
{
  id: "g29", name: "Koulibiac de saumon, riz, épinards et œufs", category: "gastronomique", course: "plat",
  diet: [T.SP, T.H], equipments: ["base", "four"], prepTime: 45, cookTime: 60, difficulty: 3,
  costPerPerson: 7.14, calories: 800, protein: 41,
  skills: ["Superposer des garnitures froides", "Envelopper un poisson en croûte"],
  ingredients: [i("Pâte feuilletée", 0.5, "pièce"), i("Pavé de saumon", 140), i("Riz basmati", 30), i("Épinards frais", 100), i("Champignons de Paris", 60), i("Œuf", 0.5, "pièce"), i("Jaune d'œuf", 0.5, "pièce"), i("Échalote", 1, "pièce"), i("Aneth", 4), i("Citron", 0.5, "pièce"), i("Crème fraîche épaisse", 35), i("Beurre", 8)],
  instructions: [
    "Riz|Cuire le riz à l'eau salée, l'égoutter et le mélanger avec l'aneth. Refroidir rapidement.",
    "Garnitures|Faire tomber les épinards et les presser fortement. Cuire l'échalote et les champignons hachés 8 minutes dans le beurre, jusqu'à ce qu'ils soient secs. Cuire l'œuf 10 minutes et l'émincer.",
    "Monter|Sur un rectangle de pâte, étaler le riz, puis les épinards, l'œuf et les champignons. Poser le saumon sans peau ni arêtes, salé et poivré.",
    "Fermer|Couvrir d'un second rectangle, souder et retirer l'excédent. Percer deux cheminées, dorer au jaune et laisser 30 minutes au frais.",
    "Cuire|Enfourner 15 minutes à 210 °C, puis 20 minutes à 180 °C. Un couteau planté au centre 10 secondes doit ressortir chaud.",
    "Servir|Mélanger la crème, le jus de citron et un peu d'aneth. Laisser reposer 8 minutes, trancher et servir avec cette sauce."
  ],
  tips: ["Toutes les garnitures doivent être froides et sèches avant le montage.", "Le riz n'est pas là pour nourrir : il absorbe le jus du saumon et garde la pâte croustillante."]
},
{
  id: "g30", name: "Paupiettes de sole aux épinards, sauce au vin blanc", category: "gastronomique", course: "plat",
  diet: [T.SP, T.SG], equipments: ["base"], prepTime: 35, cookTime: 35, difficulty: 3,
  costPerPerson: 10.52, calories: 540, protein: 40,
  skills: ["Rouler des filets fragiles", "Pocher à court mouillement", "Réduire un fumet"],
  ingredients: [i("Filet de sole", 160), i("Épinards frais", 130), i("Échalote", 1.5, "pièce"), i("Vin blanc", 80, "ml"), i("Crème liquide 30 %", 60, "ml"), i("Beurre", 20), i("Citron", 0.25, "pièce"), i("Muscade", 0.1, "càc"), i("Pomme de terre grenaille", 150), i("Ciboulette", 3)],
  instructions: [
    "Épinards|Faire tomber les épinards 2 minutes dans un quart du beurre, les presser, les hacher et les assaisonner de muscade et de sel.",
    "Rouler|Saler les filets de sole et les poser côté peau vers le haut : ce côté se rétracte et maintient la forme. Étaler une fine couche d'épinards, rouler et fixer avec une pique.",
    "Pocher|Beurrer une sauteuse, répartir les échalotes ciselées et y serrer les paupiettes debout. Verser le vin et {60 ml} d'eau. Couvrir de papier cuisson et pocher 7 à 8 minutes à très petits frémissements.",
    "Réduire|Réserver les paupiettes au chaud. Filtrer le jus, le réduire des deux tiers, ajouter la crème et réduire encore 3 minutes.",
    "Monter|Hors du feu, incorporer le reste du beurre très froid en fouettant, puis un trait de citron. La sauce doit napper la cuillère.",
    "Servir|Cuire les pommes de terre 15 minutes à la vapeur. Napper les paupiettes et parsemer de ciboulette."
  ],
  tips: ["Une sole trop cuite devient cotonneuse : la chair doit juste passer du translucide au blanc.", "Demandez les arêtes au poissonnier : 20 minutes de cuisson dans l'eau donnent un vrai fumet."]
},
{
  id: "g31", name: "Homard à l'armoricaine, riz pilaf", category: "gastronomique", course: "plat",
  diet: [T.SP, T.SG], equipments: ["base"], prepTime: 40, cookTime: 45, difficulty: 3,
  costPerPerson: 12.47, calories: 640, protein: 38,
  skills: ["Tronçonner un homard", "Sauce aux carapaces", "Lier avec le corail"],
  ingredients: [i("Homard", 0.5, "pièce"), i("Tomates concassées", 120), i("Vin blanc", 100, "ml"), i("Échalote", 1.5, "pièce"), i("Carotte", 40), i("Ail", 1, "gousse"), i("Concentré de tomate", 1, "càs"), i("Estragon", 2), i("Piment d'Espelette", 0.25, "càc"), i("Beurre", 20), i("Huile d'olive", 10, "ml"), i("Riz basmati", 65)],
  instructions: [
    "Homard|Demander au poissonnier de préparer le homard le jour même, ou l'endormir 20 minutes au congélateur, puis fendre la tête d'un coup net. Séparer la queue en tronçons, briser les pinces et garder le corail et le jus.",
    "Saisir|Chauffer l'huile à feu vif et saisir les morceaux 3 minutes, jusqu'à ce que la carapace soit rouge. Réserver.",
    "Sauce|Faire suer l'échalote, la carotte et l'ail hachés 5 minutes. Ajouter la tête concassée 3 minutes, puis le concentré et le vin. Réduire de moitié.",
    "Mijoter|Ajouter les tomates, le piment, la moitié de l'estragon et {100 ml} d'eau. Cuire 20 minutes, puis filtrer en pressant fort.",
    "Finir|Remettre la sauce et le homard 5 à 6 minutes à feu doux. Mélanger le corail et le beurre, et l'incorporer hors du feu pour lier.",
    "Riz|Cuire le riz nacré dans 1,5 fois son volume d'eau, couvert, 12 minutes, puis 5 minutes de repos. Parsemer d'estragon et servir."
  ],
  tips: ["La chair doit rester nacrée au centre des tronçons quand elle quitte la poêle : elle finit dans la sauce.", "Congelez les carapaces restantes : elles font une excellente bisque."]
},
{
  id: "g32", name: "Ris de veau croustillants, sauce crémeuse aux morilles", category: "gastronomique", course: "plat",
  diet: [T.SP], equipments: ["base"], prepTime: 40, cookTime: 45, difficulty: 3,
  costPerPerson: 12.56, calories: 690, protein: 36,
  skills: ["Dégorger et blanchir des ris", "Réhydrater des morilles", "Arroser au beurre mousseux"],
  ingredients: [i("Ris de veau", 180), i("Morilles séchées", 6), i("Échalote", 1, "pièce"), i("Vin blanc", 40, "ml"), i("Crème liquide 30 %", 80, "ml"), i("Fond de veau (déshydraté)", 0.5, "càc"), i("Farine de blé", 8), i("Beurre", 25), i("Huile neutre", 5, "ml"), i("Thym", 0.25, "càc"), i("Petits pois surgelés", 80)],
  instructions: [
    "Dégorger|Laisser les ris 2 heures dans l'eau très froide, au réfrigérateur, en changeant l'eau deux fois.",
    "Blanchir|Les mettre dans une casserole d'eau froide salée, porter à frémissement et cuire 5 minutes. Rafraîchir, puis retirer la membrane et les parties grasses. Presser 1 heure entre deux assiettes avec un poids.",
    "Morilles|Réhydrater les morilles 30 minutes dans {120 ml} d'eau tiède. Les rincer soigneusement pour enlever le sable et filtrer l'eau dans un papier absorbant.",
    "Sauce|Faire suer l'échalote dans un quart du beurre, ajouter les morilles 5 minutes, le vin, puis le fond et l'eau filtrée. Réduire de moitié, verser la crème et laisser frémir au moins 15 minutes : les morilles doivent être parfaitement cuites.",
    "Ris|Couper les ris en tranches épaisses, les saler et les fariner. Les dorer 4 à 5 minutes par face dans l'huile et le reste du beurre mousseux, en les arrosant sans arrêt, avec le thym.",
    "Servir|Poser les ris sur la sauce, pas dessous, pour garder leur croûte. Servir avec les petits pois cuits 4 minutes."
  ],
  tips: ["Les morilles sont toxiques crues ou mal cuites : jamais moins de 15 minutes de cuisson, même séchées.", "Préférez la noix de ris, ronde et ferme, à la gorge, plus irrégulière."]
},
{
  id: "g33", name: "Agnolotti au bœuf braisé, beurre de sauge et parmesan", category: "gastronomique", course: "plat",
  diet: [T.SP], equipments: ["base", "mixeur"], prepTime: 80, cookTime: 170, difficulty: 3,
  costPerPerson: 4.26, calories: 740, protein: 42,
  skills: ["Pâtes fraîches aux œufs", "Farce de viande braisée", "Pincer des agnolotti"],
  ingredients: [i("Farine T00", 85), i("Œuf", 0.75, "pièce"), i("Jaune d'œuf", 0.5, "pièce"), i("Paleron de bœuf", 100), i("Vin rouge", 80, "ml"), i("Oignon", 0.25, "pièce"), i("Carotte", 30), i("Céleri branche", 15), i("Épinards frais", 40), i("Parmesan", 20), i("Muscade", 0.1, "càc"), i("Beurre", 25), i("Sauge", 3), i("Laurier", 1, "feuille"), i("Huile d'olive", 6, "ml")],
  instructions: [
    "Braiser|Dorer le bœuf dans l'huile avec l'oignon, la carotte et le céleri en dés, 10 minutes. Verser le vin, réduire de moitié, ajouter le laurier et {180 ml} d'eau. Couvrir et cuire 2 heures 30 à feu très doux.",
    "Pâte|Pétrir la farine avec l'œuf et le jaune 10 minutes, jusqu'à une pâte lisse et élastique. Filmer et laisser reposer 45 minutes.",
    "Farce|Égoutter la viande en gardant le jus. La mixer avec les légumes, les épinards tombés et pressés, la moitié du parmesan et la muscade. La farce doit être ferme. Refroidir.",
    "Façonner|Étaler la pâte à 1 mm en longues bandes. Déposer des noisettes de farce, replier la pâte, pincer entre chaque tas et couper à la roulette en rabattant : le pli forme une petite poche.",
    "Cuire|Réduire le jus de braisage. Pocher les agnolotti 3 minutes dans l'eau frémissante salée.",
    "Servir|Faire mousser le beurre avec la sauge, y rouler les agnolotti avec une cuillère de jus réduit et parsemer du reste de parmesan."
  ],
  tips: ["Une farce humide perce la pâte : resserrez-la avec un peu de parmesan ou de chapelure.", "Crus, ils se congèlent à plat sur une plaque, puis en sachet. Cuisez-les encore congelés, 1 minute de plus."]
},
{
  id: "g34", name: "Porchetta rôtie au fenouil et à l'ail, pommes de terre", category: "gastronomique", course: "plat",
  diet: [T.SL, T.SG], equipments: ["base", "four"], prepTime: 35, cookTime: 210, difficulty: 3,
  costPerPerson: 4.31, calories: 960, protein: 42,
  skills: ["Inciser et sécher une couenne", "Rouler et ficeler un rôti", "Obtenir une peau soufflée"],
  ingredients: [i("Poitrine de porc", 260), i("Graines de fenouil", 1, "càc"), i("Ail", 2, "gousse"), i("Romarin", 1, "càc"), i("Sauge", 2), i("Citron", 0.25, "pièce"), i("Poivre noir", 0.25, "càc"), i("Pomme de terre", 230), i("Huile d'olive", 5, "ml"), i("Roquette", 30)],
  instructions: [
    "Parfumer|Griller les graines de fenouil 2 minutes à sec, puis les écraser avec l'ail, le romarin, la sauge, le zeste du citron, le poivre et {3 g} de sel.",
    "Inciser|Quadriller la couenne au cutter, sans atteindre la viande. Retourner la poitrine, entailler la chair et la masser avec le mélange.",
    "Rouler|Rouler très serré, couenne à l'extérieur, et ficeler tous les 2 cm. Frotter la couenne de sel et laisser 12 heures au réfrigérateur, sans couvrir : elle doit sécher.",
    "Cuire doucement|Éponger la couenne, poser la porchetta sur une grille et enfourner 2 heures 30 à 150 °C.",
    "Pommes de terre|Mettre les pommes de terre en quartiers huilées sous la grille pour la dernière heure : elles rôtissent dans le jus.",
    "Souffler|Monter le four à 240 °C et poursuivre 15 à 20 minutes en surveillant, jusqu'à ce que la couenne cloque et craque. Laisser reposer 20 minutes et trancher au couteau à pain. Servir avec la roquette."
  ],
  tips: ["Une couenne humide ne croustille jamais : la nuit à découvert au frais fait tout.", "Pour 8 personnes, demandez au boucher une poitrine entière avec sa couenne, de 2 kg environ."]
},
{
  id: "m31", name: "Pastilla au poulet, amandes et cannelle", category: "mediterraneen", course: "plat",
  diet: [T.SP, T.H], equipments: ["base", "four"], prepTime: 40, cookTime: 75, difficulty: 3,
  costPerPerson: 3.83, calories: 720, protein: 44,
  skills: ["Réduire une garniture à sec", "Monter des feuilles de brick", "Marier sucré et salé"],
  ingredients: [i("Haut de cuisse de poulet désossé", 140), i("Feuilles de brick", 2.5, "pièce"), i("Œuf", 1, "pièce"), i("Amandes", 25), i("Oignon", 0.75, "pièce"), i("Gingembre frais", 3), i("Curcuma", 0.25, "càc"), i("Cannelle", 0.75, "càc"), i("Safran", 0.5, "pincée"), i("Coriandre fraîche", 6), i("Persil plat", 5), i("Sucre", 6), i("Beurre", 18), i("Huile neutre", 6, "ml")],
  instructions: [
    "Poulet|Faire fondre l'oignon ciselé 8 minutes dans l'huile. Ajouter le poulet, le gingembre, le curcuma, le safran, un tiers de la cannelle et {150 ml} d'eau. Couvrir et cuire 30 minutes. Effilocher la viande.",
    "Œufs|Réduire le jus de cuisson des deux tiers. Verser les œufs battus et les herbes hachées, et remuer à feu doux jusqu'à obtenir des œufs brouillés bien secs.",
    "Amandes|Dorer les amandes 8 minutes au four à 170 °C, puis les concasser avec la moitié du sucre et de la cannelle.",
    "Monter|Beurrer un moule rond. Y disposer des feuilles de brick beurrées qui se chevauchent et débordent. Étaler le poulet, les œufs, puis les amandes.",
    "Fermer|Rabattre les feuilles, couvrir de deux feuilles beurrées et rentrer les bords sous la tourte.",
    "Cuire|Enfourner 25 minutes à 180 °C, en retournant la pastilla à mi-cuisson pour dorer les deux faces. Décorer du reste de sucre et de cannelle."
  ],
  tips: ["Chaque couche doit être sèche : une goutte de jus en trop et les feuilles ramollissent.", "Les feuilles de brick sèchent en quelques minutes : gardez-les sous un torchon humide."]
},
{
  id: "s32", name: "Biryani de poulet au safran, raïta au concombre", category: "sain", course: "plat",
  diet: [T.SP, T.H, T.SG], equipments: ["base"], prepTime: 35, cookTime: 60, difficulty: 3,
  costPerPerson: 3.92, calories: 760, protein: 45,
  skills: ["Précuire un riz aux trois quarts", "Cuisson dum à l'étouffée", "Oignons frits"],
  ingredients: [i("Haut de cuisse de poulet désossé", 140), i("Riz basmati", 85), i("Yaourt grec", 80), i("Oignon", 1, "pièce"), i("Ail", 2, "gousse"), i("Gingembre frais", 6), i("Garam masala", 1.25, "càc"), i("Curcuma", 0.25, "càc"), i("Piment d'Espelette", 0.5, "càc"), i("Safran", 0.5, "pincée"), i("Lait", 20, "ml"), i("Cannelle", 0.1, "càc"), i("Clou de girofle", 1, "pièce"), i("Laurier", 1, "feuille"), i("Menthe fraîche", 4), i("Coriandre fraîche", 5), i("Concombre", 60), i("Huile neutre", 20, "ml")],
  instructions: [
    "Mariner|Mélanger le poulet en morceaux avec la moitié du yaourt, l'ail et le gingembre râpés, le garam masala, le curcuma, le piment et du sel. Laisser 1 heure au frais.",
    "Oignons|Frire les oignons très finement émincés dans l'huile 12 à 15 minutes à feu moyen, jusqu'à un brun doré uniforme. Égoutter. Garder l'huile.",
    "Riz|Rincer le riz et le faire tremper 20 minutes. Le cuire 5 minutes dans une grande eau bouillante très salée avec le laurier, le clou de girofle et la cannelle : il doit rester ferme au cœur. Égoutter.",
    "Poulet|Cuire le poulet et sa marinade 12 minutes dans l'huile des oignons, à feu moyen, jusqu'à ce que la sauce épaississe.",
    "Dum|Infuser le safran dans le lait tiède. Couvrir le poulet de la moitié des oignons et des herbes, puis du riz sans tasser. Arroser du lait safrané. Fermer avec un torchon sous le couvercle et cuire 20 minutes à feu très doux.",
    "Servir|Laisser reposer 10 minutes sans ouvrir. Mélanger le reste du yaourt et le concombre râpé et pressé. Servir en prélevant jusqu'au fond, avec le reste des oignons."
  ],
  tips: ["Le riz finit de cuire à la vapeur du poulet : trop cuit au départ, il devient collant.", "Glissez une plaque ou une poêle sous la cocotte si votre feu le plus doux reste trop fort."]
},
{
  id: "f30", name: "Ramen tonkotsu maison, porc braisé et œuf mariné", category: "fastfood", course: "plat",
  diet: [T.SL], equipments: ["base"], prepTime: 60, cookTime: 420, difficulty: 3,
  costPerPerson: 4.83, calories: 860, protein: 47,
  skills: ["Bouillon blanc par ébullition longue", "Chashu roulé", "Œuf mollet mariné"],
  ingredients: [i("Os de porc", 350), i("Poitrine de porc", 100), i("Nouilles ramen", 100), i("Œuf", 1, "pièce"), i("Sauce soja", 35, "ml"), i("Sucre", 8), i("Vinaigre de riz", 1, "càc"), i("Gingembre frais", 8), i("Ail", 3, "gousse"), i("Oignon", 0.5, "pièce"), i("Oignon vert", 1, "pièce"), i("Maïs (boîte)", 30), i("Feuille de nori", 1, "pièce"), i("Huile de sésame", 3, "ml")],
  instructions: [
    "Blanchir|Couvrir les os d'eau froide, porter à ébullition 10 minutes, jeter l'eau et brosser les os sous le robinet pour ôter le sang : le bouillon restera blanc.",
    "Bouillon|Remettre les os dans une marmite propre avec {900 ml} d'eau, l'oignon, la moitié du gingembre et de l'ail. Faire bouillir franchement 6 heures à couvert, en rajoutant de l'eau chaude au besoin. L'ébullition émulsionne le gras et la moelle.",
    "Chashu|Rouler et ficeler la poitrine, la dorer, puis la braiser 1 heure 45 à couvert avec les deux tiers de la sauce soja, le sucre, le reste du gingembre et de l'ail, et {150 ml} d'eau. Laisser refroidir dans le jus.",
    "Œuf|Cuire l'œuf 6 minutes 30 à l'eau bouillante, le refroidir et l'écaler. Le mariner 4 heures au réfrigérateur dans un peu de jus de braisage froid et le vinaigre.",
    "Assembler|Filtrer le bouillon et le garder bouillant. Mettre dans chaque bol le reste de sauce soja et deux cuillères de jus de braisage, puis verser le bouillon.",
    "Servir|Cuire les nouilles selon le paquet, les égoutter et les ajouter. Garnir de porc tranché et doré à la poêle, de l'œuf coupé en deux, de maïs, d'oignon vert, de nori et d'huile de sésame."
  ],
  tips: ["À l'inverse d'un bouillon français, celui-ci doit bouillir fort : c'est ce qui le rend laiteux.", "Préparez une grande marmite : le bouillon se congèle 3 mois en portions."]
},
{
  id: "f31", name: "Sushis et makis maison au saumon et à l'avocat", category: "fastfood", course: "plat",
  diet: [T.SP, T.H, T.SL], equipments: ["base"], prepTime: 60, cookTime: 20, difficulty: 3,
  costPerPerson: 4.8, calories: 610, protein: 30,
  skills: ["Assaisonner un riz à sushi", "Rouler un maki", "Trancher un poisson cru en sécurité"],
  ingredients: [i("Riz rond", 90), i("Pavé de saumon", 110), i("Feuille de nori", 1.5, "pièce"), i("Avocat", 0.5, "pièce"), i("Concombre", 60), i("Vinaigre de riz", 1.5, "càs"), i("Sucre", 2, "càc"), i("Sauce soja", 20, "ml"), i("Graines de sésame", 4), i("Gingembre frais", 4)],
  instructions: [
    "Poisson|Utiliser un poisson destiné à être mangé cru, ou l'avoir congelé au moins 7 jours dans un congélateur domestique, pour éliminer les parasites. Le décongeler au réfrigérateur et le garder au froid jusqu'au dernier moment.",
    "Riz|Rincer le riz jusqu'à ce que l'eau soit claire, puis l'égoutter 15 minutes. Le cuire dans 1,1 fois son volume d'eau, couvert, 12 minutes à feu doux, puis 10 minutes de repos.",
    "Assaisonner|Tiédir le vinaigre avec le sucre et une pincée de sel. L'incorporer au riz étalé, en coupant avec une spatule sans écraser. Couvrir d'un torchon humide jusqu'à température ambiante.",
    "Makis|Poser une feuille de nori, côté brillant dessous, sur une natte. Étaler une fine couche de riz avec les mains mouillées, en laissant 1 cm en haut. Garnir de saumon, d'avocat ou de concombre, et rouler en serrant.",
    "Trancher|Couper chaque rouleau en 6 avec un couteau très aiguisé, mouillé entre chaque coupe.",
    "Nigiris|Façonner de petits blocs de riz et poser dessus une tranche de saumon coupée en biais. Parsemer de sésame et servir aussitôt avec la sauce soja et le gingembre en fines lamelles."
  ],
  tips: ["Le poisson cru est déconseillé aux femmes enceintes, aux jeunes enfants, aux personnes âgées et immunodéprimées.", "Trop de riz et de garniture font éclater le rouleau : la couche doit laisser deviner le nori."]
},
{
  id: "f32", name: "Baos au porc laqué, concombre et cacahuètes", category: "fastfood", course: "plat",
  diet: [], equipments: ["base", "vapeur"], prepTime: 60, cookTime: 140, difficulty: 3,
  costPerPerson: 3.13, calories: 830, protein: 36,
  skills: ["Pâte levée cuite à la vapeur", "Braiser puis laquer une poitrine", "Pickles minute"],
  ingredients: [i("Farine de blé", 80), i("Levure boulangère", 1.5), i("Lait", 45, "ml"), i("Sucre", 8), i("Huile neutre", 5, "ml"), i("Poitrine de porc", 140), i("Sauce soja", 15, "ml"), i("Sauce hoisin", 1.5, "càs"), i("Gingembre frais", 5), i("Ail", 1, "gousse"), i("Concombre", 70), i("Vinaigre de riz", 1, "càs"), i("Cacahuètes", 10), i("Oignon vert", 0.5, "pièce"), i("Coriandre fraîche", 3)],
  instructions: [
    "Porc|Faire dorer la poitrine 8 minutes. Ajouter la sauce soja, le gingembre, l'ail, un tiers du sucre et {200 ml} d'eau. Couvrir et braiser 2 heures à feu très doux. Refroidir dans le jus.",
    "Pâte|Délayer la levure dans le lait tiède. Ajouter la farine, un tiers du sucre, l'huile et une pincée de sel. Pétrir 8 minutes et laisser lever 1 heure, jusqu'à ce que la pâte double.",
    "Façonner|Diviser en boules de 40 g chacune. Étaler chacune en ovale, huiler légèrement la surface et plier en deux. Poser sur des carrés de papier cuisson et laisser lever 30 minutes.",
    "Pickles|Mélanger le concombre en fines rondelles avec le vinaigre, le reste du sucre et une pincée de sel. Laisser 20 minutes.",
    "Vapeur|Cuire les baos 9 à 10 minutes à la vapeur, sans soulever le couvercle. Éteindre et attendre 2 minutes avant d'ouvrir, sinon ils se rident.",
    "Laquer|Trancher le porc et le saisir 2 minutes par face. Ajouter la sauce hoisin et une cuillère de jus, et laisser caraméliser. Garnir les baos avec les pickles, les cacahuètes concassées, l'oignon vert et la coriandre."
  ],
  tips: ["Huiler l'intérieur du pli permet au bao de s'ouvrir sans se déchirer.", "Les baos cuits se congèlent et se réchauffent 4 minutes à la vapeur."]
},
{
  id: "e44", name: "Pierogi aux pommes de terre et fromage, oignons dorés", category: "economique", course: "plat",
  diet: [T.SP, T.H, T.VG], equipments: ["base"], prepTime: 60, cookTime: 45, difficulty: 3,
  costPerPerson: 1.61, calories: 720, protein: 23,
  skills: ["Pâte souple à l'eau chaude", "Souder des raviolis", "Pocher puis dorer"],
  ingredients: [i("Farine de blé", 95), i("Œuf", 0.25, "pièce"), i("Beurre", 25), i("Pomme de terre", 160), i("Fromage blanc", 50), i("Emmental râpé", 15), i("Oignon", 1, "pièce"), i("Crème fraîche épaisse", 30), i("Ciboulette", 3), i("Poivre noir", 0.25, "càc")],
  instructions: [
    "Pâte|Mélanger la farine, l'œuf, un cinquième du beurre fondu, {40 ml} d'eau chaude et une pincée de sel. Pétrir 6 minutes, jusqu'à une pâte souple, et laisser reposer 30 minutes sous un bol.",
    "Garniture|Cuire les pommes de terre 20 minutes et les écraser. Faire fondre la moitié des oignons ciselés 10 minutes dans un quart du beurre. Mélanger avec le fromage blanc bien égoutté, l'emmental, du sel et beaucoup de poivre. Refroidir.",
    "Façonner|Étaler la pâte à 2 mm et découper des disques de 8 cm. Garnir d'une cuillère à café bombée, plier et pincer fermement le bord, sans laisser d'air.",
    "Pocher|Plonger les pierogi par petites quantités dans l'eau frémissante salée. Ils remontent : compter alors 2 à 3 minutes, puis égoutter.",
    "Dorer|Faire caraméliser le reste des oignons émincés 12 minutes dans le reste du beurre. Y dorer les pierogi 2 minutes par face.",
    "Servir|Napper d'oignons et servir avec la crème et la ciboulette."
  ],
  tips: ["Un bord mal soudé s'ouvre à la cuisson : farinez peu et pincez deux fois.", "Crus, congelez-les à plat. Ils se cuisent ensuite sans décongeler."]
}
);

/* ---------- CUISINE DU MONDE : EUROPE ---------- */
RECIPES.push(
{
  id: "w01", name: "Rouladen : roulades de bœuf à la moutarde et aux cornichons, chou rouge", category: "monde", course: "plat",
  diet: [T.SP, T.SL], equipments: ["base"], prepTime: 25, cookTime: 110, difficulty: 2,
  costPerPerson: 5.26, calories: 640, protein: 47,
  skills: ["Rouler et ficeler une viande fine", "Braiser au vin rouge"],
  ingredients: [i("Steak de bœuf fin", 170), i("Moutarde", 2, "càc"), i("Cornichons", 25), i("Oignon", 0.75, "pièce"), i("Carotte", 40), i("Vin rouge", 60, "ml"), i("Fond de veau (déshydraté)", 0.5, "càc"), i("Farine de blé", 4), i("Chou rouge", 150), i("Pomme", 0.25, "pièce"), i("Vinaigre de cidre", 1, "càs"), i("Pomme de terre", 200), i("Huile neutre", 12, "ml")],
  instructions: [
    "Garnir|Aplatir les tranches à 4 mm, les saler et les badigeonner de moutarde. Poser au bout des lamelles d'oignon et un cornichon, rouler serré et ficeler.",
    "Colorer|Fariner les roulades et les dorer 8 minutes sur toutes les faces dans les deux tiers de l'huile. Réserver, puis colorer la carotte et le reste d'oignon 5 minutes.",
    "Braiser|Verser le vin et réduire de moitié. Ajouter le fond dissous dans {200 ml} d'eau et les roulades. Couvrir et cuire 1 heure 20 à feu très doux.",
    "Chou rouge|Pendant ce temps, faire suer le chou émincé et la pomme râpée 5 minutes dans le reste d'huile. Ajouter le vinaigre, un fond d'eau et du sel, puis cuire 40 minutes à couvert.",
    "Servir|Cuire les pommes de terre 20 minutes à l'eau salée. Réduire la sauce 5 minutes, retirer la ficelle et napper."
  ],
  tips: ["Demandez au boucher des tranches larges et fines, comme pour des paupiettes.", "Le cornichon n'est pas un détail : son acidité équilibre la sauce."]
},
{
  id: "w02", name: "Käsespätzle : petites pâtes fraîches au fromage et oignons frits", category: "monde", course: "plat",
  diet: [T.SP, T.H, T.VG], equipments: ["base"], prepTime: 20, cookTime: 30, difficulty: 2,
  costPerPerson: 2.03, calories: 780, protein: 34,
  skills: ["Pâte à spätzle", "Frire des oignons", "Pocher par petites quantités"],
  ingredients: [i("Farine de blé", 95), i("Œuf", 1.25, "pièce"), i("Lait", 25, "ml"), i("Emmental râpé", 60), i("Oignon", 1, "pièce"), i("Beurre", 18), i("Muscade", 0.1, "càc"), i("Ciboulette", 3), i("Salade verte", 50)],
  instructions: [
    "Oignons|Faire dorer les oignons en fines rondelles 18 minutes dans les deux tiers du beurre à feu moyen, jusqu'à ce qu'ils soient bruns et croustillants.",
    "Pâte|Battre la farine, les œufs, le lait, la muscade et du sel 3 minutes à la cuillère en bois. La pâte doit être épaisse, élastique et faire des bulles. Laisser reposer 10 minutes.",
    "Pocher|Au-dessus d'une eau salée frémissante, faire passer la pâte à travers une râpe à gros trous ou une passoire avec une spatule. Récupérer les spätzle dès qu'ils remontent, 1 à 2 minutes.",
    "Fromage|Les verser égouttés dans une poêle avec le reste du beurre, ajouter le fromage par couches et remuer 2 minutes jusqu'à ce qu'il file.",
    "Servir|Couvrir d'oignons et de ciboulette. Servir avec la salade."
  ],
  tips: ["Une pâte qui coule toute seule est trop liquide ; elle doit tomber en grosses gouttes lourdes.", "Travaillez vite et par petites quantités, sinon les spätzle se collent."]
},
{
  id: "w03", name: "Wiener Schnitzel : escalope viennoise et salade tiède de pommes de terre", category: "monde", course: "plat",
  diet: [T.SP, T.H, T.SL], equipments: ["base"], prepTime: 25, cookTime: 30, difficulty: 2,
  costPerPerson: 5.4, calories: 700, protein: 44,
  skills: ["Paner sans tasser", "Frire dans une panure qui gonfle"],
  ingredients: [i("Escalope de veau", 140), i("Farine de blé", 12), i("Œuf", 0.5, "pièce"), i("Chapelure", 30), i("Huile neutre", 35, "ml"), i("Pomme de terre grenaille", 220), i("Bouillon de volaille (cube)", 0.25, "pièce"), i("Moutarde", 1, "càc"), i("Vinaigre de cidre", 1, "càs"), i("Oignon rouge", 0.25, "pièce"), i("Citron", 0.25, "pièce"), i("Persil plat", 4)],
  instructions: [
    "Salade|Cuire les pommes de terre 18 minutes, les éplucher tièdes et les couper en rondelles. Verser dessus {60 ml} de bouillon chaud, le vinaigre, la moutarde, l'oignon ciselé et un cinquième de l'huile. Mélanger et laisser boire 10 minutes.",
    "Aplatir|Aplatir les escalopes à 4 mm entre deux feuilles de papier cuisson et les saler.",
    "Paner|Passer dans la farine, l'œuf battu, puis la chapelure sans appuyer : une panure non tassée souffle et se détache joliment de la viande.",
    "Frire|Chauffer le reste d'huile à 170 °C. Cuire 2 minutes par face en agitant la poêle pour arroser le dessus. Égoutter.",
    "Servir|Servir aussitôt avec le citron, le persil et la salade tiède."
  ],
  tips: ["Panez au dernier moment : l'attente humidifie la chapelure.", "L'escalope doit nager un peu dans l'huile ; dans trop peu de matière grasse, elle attache."]
},
{
  id: "w04", name: "Émincé de veau à la zurichoise, rösti", category: "monde", course: "plat",
  diet: [T.SP, T.SG], equipments: ["base"], prepTime: 20, cookTime: 40, difficulty: 2,
  costPerPerson: 6.22, calories: 690, protein: 41,
  skills: ["Saisir un émincé très vite", "Rösti croustillant"],
  ingredients: [i("Escalope de veau", 140), i("Champignons de Paris", 100), i("Échalote", 1, "pièce"), i("Vin blanc", 60, "ml"), i("Crème liquide 30 %", 60, "ml"), i("Pomme de terre", 250), i("Beurre", 20), i("Huile neutre", 8, "ml"), i("Citron", 0.1, "pièce"), i("Persil plat", 4)],
  instructions: [
    "Rösti|Cuire les pommes de terre 12 minutes avec leur peau, les refroidir, les éplucher et les râper. Tasser dans une poêle avec la moitié du beurre et cuire 10 minutes par face à feu moyen.",
    "Veau|Couper le veau en lanières fines et l'éponger. Le saisir 1 minute 30 dans l'huile fumante, en deux fois. Réserver et saler.",
    "Champignons|Faire fondre le reste du beurre, y dorer les champignons émincés 5 minutes, puis l'échalote 2 minutes.",
    "Sauce|Verser le vin, réduire presque à sec, puis ajouter la crème et laisser épaissir 3 minutes. Ajouter un trait de citron.",
    "Finir|Remettre le veau et son jus 1 minute, sans bouillir. Parsemer de persil et servir avec le rösti."
  ],
  tips: ["Le veau cuit trop longtemps durcit : il ne fait que se réchauffer dans la sauce.", "Des pommes de terre cuites la veille se râpent mieux."]
},
{
  id: "w05", name: "Älplermagronen : macaronis des alpages, pommes de terre, fromage et compote", category: "monde", course: "plat",
  diet: [T.SP, T.H, T.VG], equipments: ["base"], prepTime: 15, cookTime: 30, difficulty: 1,
  costPerPerson: 2.4, calories: 790, protein: 30,
  skills: ["Cuire pâtes et pommes de terre ensemble", "Accord salé-sucré"],
  ingredients: [i("Macaroni", 70), i("Pomme de terre", 120), i("Comté", 50), i("Crème liquide 30 %", 60, "ml"), i("Oignon", 0.75, "pièce"), i("Beurre", 12), i("Muscade", 0.1, "càc"), i("Pomme", 1, "pièce"), i("Cannelle", 0.1, "càc")],
  instructions: [
    "Compote|Cuire les pommes en morceaux 12 minutes à couvert avec deux cuillères d'eau et la cannelle, puis les écraser grossièrement.",
    "Oignons|Faire dorer les oignons émincés 15 minutes dans le beurre, à feu moyen, jusqu'à une belle couleur brune.",
    "Pâtes|Plonger les pommes de terre en dés de 1,5 cm dans l'eau bouillante salée. Ajouter les macaronis de façon à finir les deux en même temps, 10 minutes environ. Égoutter.",
    "Lier|Chauffer la crème et la muscade dans la même casserole, ajouter pâtes, pommes de terre et fromage râpé, puis mélanger jusqu'à ce que tout file.",
    "Servir|Couvrir d'oignons et servir avec la compote tiède à côté : l'accord surprend, puis on y revient."
  ],
  tips: ["La compote se fait sans sucre : elle doit rester un peu acide.", "Au four 10 minutes à 200 °C, le plat devient un gratin."]
},
{
  id: "w06", name: "Bacalhau à Brás : morue, œufs crémeux et pommes paille", category: "monde", course: "plat",
  diet: [T.SP, T.H, T.SL, T.SG], equipments: ["base"], prepTime: 20, cookTime: 25, difficulty: 2,
  costPerPerson: 4.3, calories: 650, protein: 42,
  skills: ["Pommes paille maison", "Lier aux œufs hors du feu"],
  ingredients: [i("Morue dessalée", 130), i("Pomme de terre", 200), i("Œuf", 1.5, "pièce"), i("Oignon", 0.75, "pièce"), i("Ail", 1, "gousse"), i("Olives noires", 20), i("Persil plat", 6), i("Huile d'olive", 15, "ml"), i("Huile neutre", 20, "ml"), i("Laurier", 1, "feuille")],
  instructions: [
    "Pommes paille|Couper les pommes de terre en très fines allumettes, les rincer et bien les sécher. Les frire en deux fois dans l'huile neutre 5 minutes, jusqu'à ce qu'elles soient dorées. Égoutter.",
    "Morue|Pocher la morue 6 minutes dans l'eau frémissante avec le laurier. L'effeuiller en retirant peau et arêtes.",
    "Base|Faire fondre les oignons émincés 10 minutes dans l'huile d'olive. Ajouter l'ail et la morue 3 minutes.",
    "Lier|Ajouter les pommes paille, puis baisser le feu au minimum. Verser les œufs battus et remuer 1 minute : ils doivent rester crémeux, à peine pris.",
    "Servir|Retirer du feu aussitôt. Parsemer d'olives et de persil, poivrer et servir."
  ],
  tips: ["Les œufs continuent de cuire hors du feu : arrêtez avant qu'ils vous semblent prêts.", "Goûtez avant de saler, la morue garde toujours du sel."]
},
{
  id: "w07", name: "Caldo verde : soupe de chou vert, pommes de terre et chorizo", category: "monde", course: "plat",
  diet: [T.SG], equipments: ["base", "mixeur"], prepTime: 15, cookTime: 35, difficulty: 1,
  costPerPerson: 1.59, calories: 470, protein: 17,
  skills: ["Émincer un chou en chiffonnade", "Soupe liée à la pomme de terre"],
  ingredients: [i("Pomme de terre", 230), i("Chou vert", 120), i("Chorizo", 35), i("Oignon", 0.5, "pièce"), i("Ail", 2, "gousse"), i("Huile d'olive", 12, "ml")],
  instructions: [
    "Base|Faire suer l'oignon et l'ail émincés 5 minutes dans les deux tiers de l'huile. Ajouter les pommes de terre en morceaux et {450 ml} d'eau. Cuire 20 minutes.",
    "Chorizo|Dorer le chorizo en rondelles 3 minutes à sec, puis le réserver avec son huile rouge.",
    "Chou|Retirer les côtes du chou, rouler les feuilles et les couper en lanières de 2 mm : c'est la finesse qui fait la soupe.",
    "Mixer|Mixer les pommes de terre jusqu'à un velouté souple. Saler légèrement.",
    "Finir|Porter à frémissement, ajouter le chou et cuire 5 minutes : il doit rester vert vif. Servir avec le chorizo et un filet d'huile."
  ],
  tips: ["N'ajoutez le chou qu'au moment de servir, il jaunit s'il attend.", "Un pain de maïs grillé est l'accompagnement traditionnel."]
},
{
  id: "w08", name: "Fideuà aux crevettes et au safran, aïoli minute", category: "monde", course: "plat",
  diet: [T.SP, T.SL], equipments: ["base"], prepTime: 20, cookTime: 30, difficulty: 2,
  costPerPerson: 4.8, calories: 620, protein: 30,
  skills: ["Griller des pâtes à sec", "Cuire des pâtes comme une paella"],
  ingredients: [i("Spaghetti", 85), i("Crevettes décortiquées", 110), i("Tomates concassées", 80), i("Oignon", 0.5, "pièce"), i("Poivron rouge", 0.25, "pièce"), i("Ail", 2, "gousse"), i("Safran", 1, "pincée"), i("Paprika fumé", 0.5, "càc"), i("Mayonnaise", 15), i("Citron", 0.25, "pièce"), i("Huile d'olive", 15, "ml")],
  instructions: [
    "Pâtes|Casser les spaghetti en morceaux de 2 cm. Les faire griller 4 minutes dans un tiers de l'huile en remuant, jusqu'à une couleur noisette. Réserver.",
    "Sofrito|Faire fondre l'oignon et le poivron hachés 8 minutes dans le reste d'huile. Ajouter la moitié de l'ail, le paprika et les tomates, et réduire 6 minutes.",
    "Cuire|Verser {260 ml} d'eau chaude avec le safran et du sel. Ajouter les pâtes, étaler et cuire 8 minutes à feu vif sans remuer.",
    "Crevettes|Poser les crevettes sur les pâtes pour les 4 dernières minutes. Quand le liquide est absorbé, laisser accrocher légèrement 1 minute.",
    "Aïoli|Mélanger la mayonnaise, le reste d'ail râpé et un trait de citron. Servir la fideuà dans la poêle avec l'aïoli."
  ],
  tips: ["Ne remuez pas après avoir ajouté l'eau : les pâtes se redressent et grillent en surface.", "Un bouillon de carapaces à la place de l'eau change tout."]
},
{
  id: "w09", name: "Pisto manchego : légumes confits à la tomate et œuf au plat", category: "monde", course: "plat",
  diet: [T.SP, T.H, T.SL, T.VG], equipments: ["base"], prepTime: 20, cookTime: 45, difficulty: 1,
  costPerPerson: 3.21, calories: 460, protein: 16,
  skills: ["Confire des légumes séparément", "Œuf frit à l'huile d'olive"],
  ingredients: [i("Courgette", 150), i("Aubergine", 120), i("Poivron rouge", 0.75, "pièce"), i("Oignon", 0.75, "pièce"), i("Tomates concassées", 180), i("Ail", 1, "gousse"), i("Cumin moulu", 0.25, "càc"), i("Œuf", 1, "pièce"), i("Pain de campagne", 1, "tranche"), i("Huile d'olive", 22, "ml")],
  instructions: [
    "Base|Faire fondre l'oignon et le poivron en dés 12 minutes dans un tiers de l'huile, à feu doux.",
    "Légumes|Dans une autre poêle, dorer l'aubergine en dés 8 minutes dans un tiers de l'huile, puis la courgette 6 minutes.",
    "Mijoter|Réunir les légumes, ajouter l'ail, le cumin et les tomates. Cuire 20 minutes à découvert, jusqu'à ce que l'eau soit évaporée et l'ensemble presque confit.",
    "Œuf|Frire l'œuf dans le reste d'huile bien chaude, en arrosant le blanc : les bords deviennent croustillants.",
    "Servir|Poser l'œuf sur le pisto et servir avec le pain grillé."
  ],
  tips: ["Coupez tous les légumes en petits dés de même taille : c'est ce qui le distingue d'une ratatouille.", "Excellent froid, en tapas sur du pain."]
},
{
  id: "w10", name: "Spanakopita : tourte croustillante aux épinards et à la feta", category: "monde", course: "plat",
  diet: [T.SP, T.H, T.VG], equipments: ["base", "four"], prepTime: 30, cookTime: 45, difficulty: 2,
  costPerPerson: 5.1, calories: 590, protein: 24,
  skills: ["Travailler des feuilles fines", "Garniture bien pressée"],
  ingredients: [i("Épinards frais", 220), i("Feta", 70), i("Ricotta", 40), i("Œuf", 0.5, "pièce"), i("Oignon vert", 2, "pièce"), i("Aneth", 5), i("Muscade", 0.1, "càc"), i("Feuilles de brick", 3, "pièce"), i("Huile d'olive", 20, "ml"), i("Salade verte", 40)],
  instructions: [
    "Épinards|Faire tomber les épinards 3 minutes avec les oignons verts dans un quart de l'huile. Refroidir et presser très fortement, puis hacher.",
    "Garniture|Mélanger avec la feta émiettée, la ricotta, l'œuf, l'aneth et la muscade. Poivrer sans saler.",
    "Monter|Préchauffer le four à 180 °C. Huiler un moule et y superposer les deux tiers des feuilles, huilées une à une et débordantes. Verser la garniture.",
    "Fermer|Rabattre les bords, couvrir du reste des feuilles huilées et froissées. Prédécouper le dessus en parts au couteau.",
    "Cuire|Enfourner 35 minutes, jusqu'à ce que la tourte soit très dorée et croustillante. Laisser tiédir 10 minutes et servir avec la salade."
  ],
  tips: ["Avec de la pâte filo, comptez deux fois plus de feuilles et gardez-les sous un torchon humide.", "Prédécouper évite que les feuilles éclatent au service."]
},
{
  id: "w11", name: "Pastitsio : gratin de macaronis au bœuf à la cannelle et béchamel", category: "monde", course: "plat",
  diet: [T.SP, T.H], equipments: ["base", "four"], prepTime: 30, cookTime: 75, difficulty: 2,
  costPerPerson: 3.28, calories: 820, protein: 43,
  skills: ["Sauce à la viande épicée", "Béchamel épaisse aux œufs"],
  ingredients: [i("Macaroni", 75), i("Bœuf haché 15 % MG", 100), i("Oignon", 0.5, "pièce"), i("Ail", 1, "gousse"), i("Tomates concassées", 120), i("Concentré de tomate", 1, "càc"), i("Cannelle", 0.5, "càc"), i("Clou de girofle", 1, "pièce"), i("Lait", 190, "ml"), i("Beurre", 18), i("Farine de blé", 18), i("Œuf", 0.5, "pièce"), i("Parmesan", 20), i("Huile d'olive", 6, "ml")],
  instructions: [
    "Viande|Faire fondre l'oignon 5 minutes dans l'huile, ajouter le bœuf et l'ail et colorer 6 minutes. Ajouter les tomates, le concentré, la cannelle et le clou de girofle. Mijoter 20 minutes : la sauce doit être presque sèche.",
    "Pâtes|Cuire les macaronis 2 minutes de moins que le paquet, les égoutter et les mélanger avec un tiers du parmesan.",
    "Béchamel|Faire un roux avec le beurre et la farine, verser le lait et cuire 6 minutes. Hors du feu, ajouter l'œuf battu et un tiers du parmesan.",
    "Monter|Étaler les pâtes dans un plat profond, puis la viande sans le clou de girofle, puis la béchamel en couche épaisse. Parsemer du reste de parmesan.",
    "Cuire|Enfourner 40 minutes à 180 °C, jusqu'à une croûte dorée. Laisser reposer 20 minutes : il se coupe alors en parts nettes."
  ],
  tips: ["Le repos est aussi important que la cuisson, sinon tout s'effondre.", "La cannelle se devine sans dominer : ne doublez pas la dose."]
},
{
  id: "w12", name: "Irish stew : ragoût d'agneau, pommes de terre et carottes", category: "monde", course: "plat",
  diet: [T.SP, T.H, T.SL, T.SG], equipments: ["base"], prepTime: 20, cookTime: 110, difficulty: 1,
  costPerPerson: 4.28, calories: 660, protein: 38,
  skills: ["Mijoter sans coloration", "Lier un ragoût avec la pomme de terre"],
  ingredients: [i("Épaule d'agneau", 180), i("Pomme de terre", 280), i("Carotte", 110), i("Oignon", 0.75, "pièce"), i("Céleri branche", 30), i("Thym", 0.75, "càc"), i("Laurier", 1, "feuille"), i("Persil plat", 5), i("Poivre noir", 0.25, "càc")],
  instructions: [
    "Couches|Couper l'agneau en gros cubes, un tiers des pommes de terre en fines rondelles et le reste en gros morceaux. Mettre au fond d'une cocotte les rondelles, puis la viande, l'oignon et le céleri.",
    "Mouiller|Ajouter le thym, le laurier, le poivre, du sel et {350 ml} d'eau. Porter à frémissement et écumer.",
    "Mijoter|Couvrir et cuire 1 heure à feu très doux. Les rondelles fondent et épaississent le bouillon.",
    "Légumes|Ajouter les carottes et le reste des pommes de terre, et poursuivre 40 minutes.",
    "Finir|Dégraisser la surface, rectifier l'assaisonnement et servir avec beaucoup de persil."
  ],
  tips: ["Pas de coloration ici : c'est un ragoût clair, au goût franc d'agneau.", "Deux variétés de pommes de terre font la différence : une farineuse pour lier, une ferme pour les morceaux."]
},
{
  id: "w13", name: "Chicken pie : tourte anglaise au poulet et aux poireaux", category: "monde", course: "plat",
  diet: [T.SP, T.H], equipments: ["base", "four"], prepTime: 25, cookTime: 60, difficulty: 2,
  costPerPerson: 3.27, calories: 760, protein: 38,
  skills: ["Garniture crémeuse qui ne détrempe pas", "Couvrir et souder une tourte"],
  ingredients: [i("Haut de cuisse de poulet désossé", 130), i("Poireau", 120), i("Champignons de Paris", 60), i("Beurre", 15), i("Farine de blé", 12), i("Lait", 110, "ml"), i("Crème fraîche épaisse", 20), i("Moutarde", 1, "càc"), i("Thym", 0.25, "càc"), i("Pâte feuilletée", 0.25, "pièce"), i("Jaune d'œuf", 0.25, "pièce"), i("Petits pois surgelés", 80)],
  instructions: [
    "Poulet|Saisir le poulet en morceaux 5 minutes dans un tiers du beurre. Réserver.",
    "Légumes|Faire fondre les poireaux et les champignons 10 minutes dans le reste du beurre, à découvert, jusqu'à évaporation de l'eau.",
    "Sauce|Ajouter la farine 1 minute, puis le lait en remuant. Cuire 4 minutes, incorporer la crème, la moutarde, le thym et le poulet. Laisser tiédir.",
    "Couvrir|Verser dans un plat à tourte, humidifier le bord, couvrir de pâte et souder. Percer une cheminée et dorer au jaune.",
    "Cuire|Enfourner 30 à 35 minutes à 200 °C, jusqu'à ce que la pâte soit gonflée et brune. Servir avec les petits pois cuits 4 minutes."
  ],
  tips: ["Une garniture brûlante fait fondre le beurre de la pâte avant cuisson : attendez 20 minutes.", "Un entonnoir en papier dans la cheminée évite les débordements."]
},
{
  id: "w14", name: "Köttbullar : boulettes suédoises, sauce crème, purée et airelles", category: "monde", course: "plat",
  diet: [T.SP, T.H], equipments: ["base"], prepTime: 25, cookTime: 35, difficulty: 2,
  costPerPerson: 3.04, calories: 790, protein: 37,
  skills: ["Petites boulettes tendres", "Sauce crème au fond brun"],
  ingredients: [i("Bœuf haché 15 % MG", 120), i("Pain de mie", 0.75, "tranche"), i("Lait", 80, "ml"), i("Œuf", 0.25, "pièce"), i("Oignon", 0.25, "pièce"), i("Muscade", 0.1, "càc"), i("Beurre", 22), i("Farine de blé", 6), i("Fond de veau (déshydraté)", 1, "càc"), i("Crème liquide 30 %", 35, "ml"), i("Pomme de terre", 230), i("Confiture d'airelles", 2, "càc")],
  instructions: [
    "Panade|Tremper le pain 5 minutes dans un quart du lait et l'écraser. Mélanger avec le bœuf, l'oignon râpé, l'œuf, la muscade, du sel et du poivre.",
    "Façonner|Former des boulettes de 2,5 cm avec les mains humides et les mettre 15 minutes au frais.",
    "Purée|Cuire les pommes de terre 20 minutes à l'eau salée, les écraser avec la moitié du beurre et le reste du lait chaud.",
    "Cuire|Dorer les boulettes 8 à 10 minutes dans le reste du beurre à feu moyen, en les faisant rouler, jusqu'à ce qu'elles soient cuites à cœur. Réserver.",
    "Sauce|Saupoudrer de farine, remuer 1 minute, verser le fond dissous dans {120 ml} d'eau, puis la crème. Cuire 4 minutes et remettre les boulettes. Servir avec la purée et les airelles."
  ],
  tips: ["De petites boulettes cuisent vite et restent moelleuses : c'est la taille suédoise.", "À défaut d'airelles, de la confiture de groseilles peu sucrée."]
},
{
  id: "w15", name: "Lohikeitto : soupe crémeuse de saumon à l'aneth", category: "monde", course: "plat",
  diet: [T.SP, T.H, T.SG], equipments: ["base"], prepTime: 15, cookTime: 30, difficulty: 1,
  costPerPerson: 4.64, calories: 580, protein: 31,
  skills: ["Pocher un poisson dans une soupe", "Soupe au lait sans la faire trancher"],
  ingredients: [i("Pavé de saumon", 120), i("Pomme de terre", 180), i("Poireau", 80), i("Carotte", 60), i("Lait", 150, "ml"), i("Crème liquide 30 %", 35, "ml"), i("Beurre", 10), i("Aneth", 6), i("Laurier", 1, "feuille"), i("Poivre noir", 0.25, "càc")],
  instructions: [
    "Base|Faire suer le poireau émincé 5 minutes dans le beurre, sans coloration.",
    "Cuire|Ajouter les pommes de terre et la carotte en dés, le laurier, le poivre, du sel et {250 ml} d'eau. Cuire 14 minutes, jusqu'à ce que les légumes soient tendres.",
    "Lait|Verser le lait et la crème et chauffer sans jamais faire bouillir.",
    "Saumon|Ajouter le saumon en gros cubes, couper le feu et couvrir 5 minutes : il cuit dans la chaleur de la soupe et reste fondant.",
    "Servir|Ajouter l'aneth ciselé et servir sans trop remuer."
  ],
  tips: ["Si la soupe bout après l'ajout du lait, elle tranche et le saumon sèche.", "Elle est encore meilleure après 15 minutes de repos."]
},
{
  id: "w16", name: "Smørrebrød : tartines danoises au saumon fumé, œuf et concombre", category: "monde", course: "plat",
  diet: [T.SP, T.H], equipments: ["base"], prepTime: 15, cookTime: 10, difficulty: 1,
  costPerPerson: 3.34, calories: 470, protein: 27,
  skills: ["Construire une tartine en couches", "Pickles express"],
  ingredients: [i("Pain complet", 2, "tranche"), i("Saumon fumé", 60), i("Œuf", 1, "pièce"), i("Concombre", 60), i("Beurre", 10), i("Fromage blanc", 30), i("Moutarde", 0.5, "càc"), i("Vinaigre de cidre", 1, "càs"), i("Sucre", 0.5, "càc"), i("Aneth", 3), i("Radis", 20)],
  instructions: [
    "Pickles|Mélanger le concombre en fines rondelles avec le vinaigre, le sucre et une pincée de sel. Laisser pendant la préparation du reste.",
    "Œuf|Cuire l'œuf 9 minutes à l'eau bouillante, le refroidir et le couper en rondelles.",
    "Base|Beurrer le pain jusqu'aux bords : le beurre l'isole de l'humidité. Mélanger le fromage blanc, la moutarde et la moitié de l'aneth.",
    "Dresser|Sur une tartine, disposer le saumon et la crème à l'aneth ; sur l'autre, l'œuf, les radis et les pickles égouttés. Finir avec le reste d'aneth et du poivre."
  ],
  tips: ["Le pain de seigle noir et dense est le vrai support ; un pain complet compact s'en approche.", "Se mange au couteau et à la fourchette, une tartine à la fois."]
},
{
  id: "w17", name: "Bigos : ragoût de choucroute, viandes et pruneaux", category: "monde", course: "plat",
  diet: [T.SL, T.SG], equipments: ["base"], prepTime: 25, cookTime: 150, difficulty: 2,
  costPerPerson: 4.38, calories: 620, protein: 35,
  skills: ["Mijoter longuement une choucroute", "Équilibrer acide, fumé et sucré"],
  ingredients: [i("Choucroute crue", 150), i("Chou blanc", 100), i("Échine de porc", 100), i("Saucisse de Montbéliard", 0.5, "pièce"), i("Cèpes séchés", 4), i("Pruneaux", 20), i("Oignon", 0.5, "pièce"), i("Tomates concassées", 60), i("Vin rouge", 50, "ml"), i("Laurier", 1, "feuille"), i("Baies de genièvre", 2, "pièce"), i("Paprika doux", 0.5, "càc"), i("Huile neutre", 8, "ml"), i("Pomme de terre", 150)],
  instructions: [
    "Cèpes|Réhydrater les cèpes 20 minutes dans {100 ml} d'eau chaude. Filtrer et garder cette eau.",
    "Viandes|Dorer l'échine en cubes 8 minutes dans l'huile, puis la saucisse en rondelles 4 minutes et l'oignon 5 minutes.",
    "Chou|Ajouter le chou blanc émincé et la choucroute rincée et pressée. Remuer 5 minutes.",
    "Mijoter|Ajouter le vin, les tomates, les cèpes et leur eau, le laurier, le genièvre, le paprika et {150 ml} d'eau. Couvrir et cuire 1 heure 45 à feu très doux.",
    "Finir|Ajouter les pruneaux et poursuivre 20 minutes à découvert : le bigos doit être épais et brun. Servir avec les pommes de terre cuites à l'eau."
  ],
  tips: ["En Pologne, on le réchauffe deux ou trois jours de suite : il ne cesse de s'améliorer.", "Rincez la choucroute selon son acidité, mais pas entièrement."]
},
{
  id: "w18", name: "Bortsch au bœuf, betterave et crème", category: "monde", course: "plat",
  diet: [T.SP, T.H, T.SG], equipments: ["base"], prepTime: 25, cookTime: 120, difficulty: 2,
  costPerPerson: 3.74, calories: 540, protein: 38,
  skills: ["Garder la couleur de la betterave", "Bouillon de bœuf"],
  ingredients: [i("Paleron de bœuf", 130), i("Betterave crue", 150), i("Chou blanc", 80), i("Carotte", 60), i("Pomme de terre", 130), i("Oignon", 0.5, "pièce"), i("Concentré de tomate", 1, "càs"), i("Ail", 1, "gousse"), i("Vinaigre de cidre", 1, "càs"), i("Laurier", 1, "feuille"), i("Aneth", 4), i("Crème fraîche épaisse", 30), i("Huile neutre", 10, "ml")],
  instructions: [
    "Bouillon|Couvrir la viande de {650 ml} d'eau froide, porter à frémissement et écumer. Ajouter le laurier et cuire 1 heure 15.",
    "Betterave|Râper ou couper la betterave en bâtonnets. La faire revenir 10 minutes dans l'huile avec l'oignon et la carotte, puis ajouter le vinaigre et le concentré : l'acidité fixe la couleur rouge.",
    "Légumes|Ajouter les pommes de terre et le chou au bouillon et cuire 12 minutes. Verser la betterave et poursuivre 12 minutes, sans gros bouillons.",
    "Finir|Couper la viande en morceaux et la remettre avec l'ail écrasé. Couvrir 10 minutes hors du feu.",
    "Servir|Servir avec une cuillère de crème et l'aneth."
  ],
  tips: ["Sans vinaigre, la betterave vire à l'orangé en cuisant.", "Comme tous les bortschs, il est meilleur le lendemain."]
},
{
  id: "w19", name: "Sarmale : choux farcis au bœuf et au riz, polenta", category: "monde", course: "plat",
  diet: [T.SP, T.H, T.SG], equipments: ["base", "four"], prepTime: 45, cookTime: 130, difficulty: 3,
  costPerPerson: 3.12, calories: 640, protein: 32,
  skills: ["Assouplir des feuilles de chou", "Rouler des petits farcis"],
  ingredients: [i("Chou vert", 200), i("Bœuf haché 15 % MG", 115), i("Riz rond", 20), i("Oignon", 0.75, "pièce"), i("Paprika doux", 1, "càc"), i("Thym", 0.5, "càc"), i("Aneth", 4), i("Tomates concassées", 150), i("Laurier", 1, "feuille"), i("Vinaigre de cidre", 1, "càs"), i("Polenta", 50), i("Crème fraîche épaisse", 25), i("Huile neutre", 8, "ml")],
  instructions: [
    "Chou|Détacher les feuilles et les blanchir 4 minutes dans l'eau bouillante salée avec le vinaigre. Égoutter et amincir la côte centrale au couteau.",
    "Farce|Faire fondre l'oignon ciselé 8 minutes dans l'huile. Le mélanger refroidi avec le bœuf, le riz cru rincé, le paprika, le thym, la moitié de l'aneth, du sel et du poivre.",
    "Rouler|Poser une cuillère de farce sur chaque feuille, rabattre les côtés et rouler, pas trop serré : le riz gonfle.",
    "Cuire|Tapisser une cocotte du reste de chou émincé, ranger les rouleaux serrés, couvrir de tomates, de laurier et de {200 ml} d'eau. Couvrir et enfourner 2 heures à 160 °C.",
    "Servir|Cuire la polenta dans {220 ml} d'eau salée en remuant. Servir avec les sarmale, la crème et le reste d'aneth."
  ],
  tips: ["En Roumanie, on utilise des feuilles de chou fermentées, vendues en épicerie d'Europe de l'Est.", "Préparez-en beaucoup : ils se congèlent et se réchauffent parfaitement."]
},
{
  id: "w20", name: "Ćevapi : saucisses grillées sans peau, pita et caviar de poivron", category: "monde", course: "plat",
  diet: [T.SP, T.H, T.SL], equipments: ["base", "four", "mixeur"], prepTime: 30, cookTime: 40, difficulty: 2,
  costPerPerson: 4.28, calories: 680, protein: 37,
  skills: ["Façonner une viande hachée ferme", "Ajvar maison"],
  ingredients: [i("Bœuf haché 15 % MG", 100), i("Agneau haché", 50), i("Ail", 1, "gousse"), i("Paprika doux", 0.5, "càc"), i("Levure chimique", 0.25, "càc"), i("Poivre noir", 0.25, "càc"), i("Poivron rouge", 1, "pièce"), i("Aubergine", 80), i("Huile d'olive", 15, "ml"), i("Vinaigre de vin blanc", 0.5, "càs"), i("Oignon", 0.5, "pièce"), i("Pita", 1, "pièce")],
  instructions: [
    "Viande|Pétrir 4 minutes les deux viandes avec la moitié de l'ail, le paprika, la levure, le poivre, du sel et {20 ml} d'eau : la masse devient collante. Laisser 1 heure au frais.",
    "Ajvar|Rôtir les poivrons et l'aubergine entiers 35 minutes à 220 °C, jusqu'à ce que la peau noircisse. Les peler et les mixer avec le reste d'ail, le vinaigre, les deux tiers de l'huile et du sel.",
    "Façonner|Former des boudins de 7 cm sur 2 cm avec les mains mouillées.",
    "Griller|Les cuire 8 minutes dans une poêle-gril très chaude avec le reste d'huile, en les retournant, jusqu'à ce qu'ils soient bien cuits à cœur.",
    "Servir|Réchauffer la pita, la garnir de ćevapi, d'oignon cru haché et d'ajvar."
  ],
  tips: ["Le repos au froid et le long pétrissage remplacent la peau : les ćevapi se tiennent.", "L'ajvar se garde 5 jours au frais sous un filet d'huile."]
},
{
  id: "w21", name: "Khachapuri : pain bateau au fromage et œuf coulant", category: "monde", course: "plat",
  diet: [T.SP, T.H, T.VG], equipments: ["base", "four"], prepTime: 20, cookTime: 20, difficulty: 2,
  costPerPerson: 2.87, calories: 760, protein: 33,
  skills: ["Façonner une barquette de pâte", "Cuire un œuf dans le fromage fondu"],
  ingredients: [i("Pâte à pizza", 140), i("Mozzarella", 70), i("Feta", 45), i("Yaourt grec", 15), i("Œuf", 0.25, "pièce"), i("Jaune d'œuf", 1, "pièce"), i("Beurre", 8), i("Salade verte", 50)],
  instructions: [
    "Four|Préchauffer le four à 230 °C avec une plaque à l'intérieur. Sortir la pâte 20 minutes avant.",
    "Fromage|Mélanger la mozzarella bien égouttée et râpée, la feta émiettée et le yaourt.",
    "Façonner|Étaler la pâte en ovale de 5 mm. Répartir un tiers du fromage le long des bords, les rouler vers l'intérieur et pincer les extrémités pour former un bateau. Remplir du reste de fromage et dorer à l'œuf battu.",
    "Cuire|Glisser sur la plaque chaude et cuire 14 minutes, jusqu'à ce que la pâte soit brune et le fromage bouillonnant.",
    "Œuf|Creuser le centre à la cuillère, y déposer le jaune et remettre 1 minute au four. Ajouter le beurre et servir aussitôt avec la salade."
  ],
  tips: ["À table, on mélange le jaune et le beurre dans le fromage, puis on y trempe des morceaux de croûte.", "Le jaune reste coulant : utilisez un œuf extra-frais, ou cuisez-le 3 minutes de plus pour une personne fragile."]
},
{
  id: "w22", name: "Waterzooi de poulet à la gantoise, légumes et crème", category: "monde", course: "plat",
  diet: [T.SP, T.H, T.SG], equipments: ["base"], prepTime: 20, cookTime: 50, difficulty: 2,
  costPerPerson: 3.62, calories: 610, protein: 39,
  skills: ["Pocher une volaille en douceur", "Lier un bouillon au jaune et à la crème"],
  ingredients: [i("Haut de cuisse de poulet", 2, "pièce"), i("Poireau", 100), i("Carotte", 80), i("Céleri branche", 50), i("Pomme de terre", 180), i("Laurier", 1, "feuille"), i("Thym", 0.25, "càc"), i("Crème liquide 30 %", 50, "ml"), i("Jaune d'œuf", 0.5, "pièce"), i("Citron", 0.25, "pièce"), i("Beurre", 8), i("Persil plat", 5)],
  instructions: [
    "Légumes|Couper le poireau, la carotte et le céleri en bâtonnets de 5 cm. Les faire suer 6 minutes dans le beurre, sans coloration.",
    "Pocher|Ajouter le poulet sans sa peau, le laurier, le thym, du sel et {450 ml} d'eau. Cuire 20 minutes à petits frémissements.",
    "Pommes de terre|Ajouter les pommes de terre en morceaux et poursuivre 18 minutes. Le poulet doit se détacher de l'os.",
    "Lier|Mélanger la crème et le jaune, les détendre avec une louche de bouillon et reverser hors du feu. Réchauffer 2 minutes sans faire bouillir.",
    "Servir|Ajouter le citron et le persil. Servir en assiettes creuses, avec beaucoup de bouillon."
  ],
  tips: ["Entre la soupe et le plat en sauce : le bouillon doit rester fluide.", "Après la liaison, plus d'ébullition, sinon le jaune coagule."]
}
);

/* ---------- CUISINE DU MONDE : ASIE, MOYEN-ORIENT, AFRIQUE ET AMÉRIQUES ---------- */
RECIPES.push(
{
  id: "w23", name: "Mapo tofu : tofu fondant, bœuf haché et poivre du Sichuan", category: "monde", course: "plat",
  diet: [T.SP, T.H, T.SL], equipments: ["base"], prepTime: 15, cookTime: 15, difficulty: 2,
  costPerPerson: 3.64, calories: 600, protein: 35,
  skills: ["Pocher un tofu pour l'attendrir", "Lier une sauce à la fécule"],
  ingredients: [i("Tofu ferme", 170), i("Bœuf haché 15 % MG", 60), i("Gochujang", 1, "càs"), i("Sauce soja", 10, "ml"), i("Ail", 2, "gousse"), i("Gingembre frais", 5), i("Oignon vert", 1, "pièce"), i("Fécule de maïs", 5), i("Poivre du Sichuan", 0.5, "càc"), i("Sucre", 0.5, "càc"), i("Huile neutre", 12, "ml"), i("Riz jasmin", 65)],
  instructions: [
    "Tofu|Couper le tofu en cubes de 2 cm et le pocher 3 minutes dans l'eau salée frémissante : il devient plus tendre et ne se casse plus. Égoutter.",
    "Viande|Griller le poivre du Sichuan 1 minute à sec et l'écraser. Dans l'huile chaude, faire croustiller le bœuf 5 minutes.",
    "Base|Ajouter la pâte de piment, l'ail et le gingembre hachés et remuer 1 minute à feu moyen, jusqu'à ce que l'huile rougisse.",
    "Mijoter|Verser {130 ml} d'eau, la sauce soja et le sucre. Ajouter le tofu et cuire 5 minutes en secouant le wok au lieu de remuer.",
    "Lier|Délayer la fécule dans un peu d'eau froide et la verser en deux fois. Finir avec le poivre du Sichuan et l'oignon vert, et servir sur le riz cuit."
  ],
  tips: ["La recette d'origine utilise du doubanjiang, une pâte de fèves pimentée ; le gochujang en est un substitut plus doux.", "Le poivre du Sichuan engourdit légèrement la langue : c'est normal et recherché."]
},
{
  id: "w24", name: "Poulet kung pao aux cacahuètes et poivron", category: "monde", course: "plat",
  diet: [T.SP, T.H, T.SL], equipments: ["base"], prepTime: 20, cookTime: 12, difficulty: 2,
  costPerPerson: 4.03, calories: 650, protein: 41,
  skills: ["Velouter un poulet", "Sauce aigre-douce minute"],
  ingredients: [i("Blanc de poulet", 140), i("Cacahuètes", 20), i("Poivron rouge", 0.5, "pièce"), i("Oignon vert", 2, "pièce"), i("Ail", 2, "gousse"), i("Gingembre frais", 5), i("Piment d'Espelette", 0.5, "càc"), i("Poivre du Sichuan", 0.25, "càc"), i("Sauce soja", 18, "ml"), i("Vinaigre de riz", 1, "càs"), i("Sucre", 2, "càc"), i("Fécule de maïs", 8), i("Huile neutre", 15, "ml"), i("Riz jasmin", 65)],
  instructions: [
    "Velouter|Couper le poulet en dés de 2 cm. Le mélanger avec un tiers de la sauce soja et la moitié de la fécule, et laisser 15 minutes.",
    "Sauce|Mélanger le reste de sauce soja et de fécule, le vinaigre, le sucre et {30 ml} d'eau.",
    "Saisir|Chauffer l'huile à feu vif et saisir le poulet 4 minutes, jusqu'à ce qu'il soit doré et cuit à cœur. Réserver.",
    "Parfumer|Faire sauter le poivron en dés 2 minutes. Ajouter l'ail, le gingembre, le piment, le poivre du Sichuan et le blanc des oignons, 30 secondes.",
    "Napper|Remettre le poulet, verser la sauce et remuer 1 minute : elle devient brillante. Ajouter les cacahuètes et le vert d'oignon. Servir avec le riz cuit."
  ],
  tips: ["Des cacahuètes ajoutées trop tôt ramollissent : toujours en dernier.", "Préparez tout avant d'allumer le feu, la cuisson dure moins de 8 minutes."]
},
{
  id: "w25", name: "Nouilles dan dan au bœuf, sésame et épinards", category: "monde", course: "plat",
  diet: [T.SP, T.H, T.SL], equipments: ["base"], prepTime: 15, cookTime: 15, difficulty: 2,
  costPerPerson: 3.48, calories: 720, protein: 36,
  skills: ["Sauce au sésame émulsionnée", "Faire croustiller une viande"],
  ingredients: [i("Nouilles chinoises", 90), i("Bœuf haché 15 % MG", 85), i("Tahini", 20), i("Sauce soja", 18, "ml"), i("Vinaigre de riz", 2, "càc"), i("Sucre", 1, "càc"), i("Gochujang", 0.5, "càs"), i("Ail", 2, "gousse"), i("Gingembre frais", 4), i("Poivre du Sichuan", 0.25, "càc"), i("Épinards frais", 80), i("Oignon vert", 1, "pièce"), i("Huile neutre", 10, "ml")],
  instructions: [
    "Sauce|Fouetter le tahini avec les deux tiers de la sauce soja, le vinaigre, le sucre, le gochujang et {50 ml} d'eau chaude, jusqu'à une crème fluide.",
    "Viande|Saisir le bœuf 6 minutes dans l'huile à feu vif, jusqu'à ce qu'il soit brun et croustillant. Ajouter l'ail, le gingembre et le reste de sauce soja, 1 minute.",
    "Nouilles|Cuire les nouilles selon le paquet et plonger les épinards dans la même eau pour les 30 dernières secondes. Égoutter en gardant un peu d'eau.",
    "Assembler|Répartir la sauce au fond des bols, ajouter les nouilles et les épinards, puis la viande.",
    "Servir|Parsemer d'oignon vert et de poivre du Sichuan écrasé. Mélanger au dernier moment, avec un peu d'eau de cuisson si la sauce épaissit."
  ],
  tips: ["Le tahini épaissit avant de se détendre : continuez d'ajouter l'eau chaude petit à petit.", "La viande doit être presque frite, c'est elle qui apporte le croquant."]
},
{
  id: "w26", name: "Japchae : vermicelles de patate douce sautés au bœuf et légumes", category: "monde", course: "plat",
  diet: [T.SP, T.H, T.SL], equipments: ["base"], prepTime: 25, cookTime: 20, difficulty: 2,
  costPerPerson: 4.27, calories: 560, protein: 25,
  skills: ["Cuire chaque élément séparément", "Assaisonner des vermicelles translucides"],
  ingredients: [i("Vermicelles de patate douce", 70), i("Bœuf à sauter", 80), i("Épinards frais", 70), i("Carotte", 50), i("Champignons de Paris", 50), i("Poivron rouge", 0.25, "pièce"), i("Oignon", 0.25, "pièce"), i("Ail", 1, "gousse"), i("Sauce soja", 20, "ml"), i("Sucre", 2, "càc"), i("Huile de sésame", 10, "ml"), i("Graines de sésame", 5), i("Huile neutre", 10, "ml")],
  instructions: [
    "Mariner|Couper le bœuf en fines lanières et le mélanger avec un quart de la sauce soja, un quart du sucre et l'ail écrasé.",
    "Vermicelles|Cuire les vermicelles 6 à 7 minutes à l'eau bouillante, les rincer à l'eau froide et les couper aux ciseaux. Les enrober d'un tiers de l'huile de sésame.",
    "Légumes|Blanchir les épinards 30 secondes et les presser. Sauter séparément la carotte, l'oignon, le poivron et les champignons émincés, 2 minutes chacun, dans l'huile neutre.",
    "Bœuf|Saisir la viande 2 minutes à feu vif.",
    "Mélanger|Remettre les vermicelles 2 minutes dans la poêle avec le reste de sauce soja et de sucre. Ajouter tout le reste hors du feu, l'huile de sésame et les graines. Servir tiède."
  ],
  tips: ["Se mange aussi à température ambiante : idéal pour un repas à emporter.", "Mélangez à la main, avec des gants : les vermicelles s'enrobent mieux."]
},
{
  id: "w27", name: "Kimchi jjigae : ragoût de kimchi, porc et tofu", category: "monde", course: "plat",
  diet: [T.SL], equipments: ["base"], prepTime: 10, cookTime: 35, difficulty: 1,
  costPerPerson: 4.62, calories: 600, protein: 30,
  skills: ["Faire revenir du kimchi", "Construire un bouillon pimenté"],
  ingredients: [i("Kimchi", 140), i("Poitrine de porc", 80), i("Tofu ferme", 100), i("Oignon", 0.5, "pièce"), i("Ail", 1, "gousse"), i("Gochujang", 0.5, "càs"), i("Sauce soja", 8, "ml"), i("Sucre", 0.5, "càc"), i("Oignon vert", 1, "pièce"), i("Huile de sésame", 4, "ml"), i("Riz rond", 65)],
  instructions: [
    "Porc|Faire dorer la poitrine en morceaux 6 minutes dans une cocotte, sans matière grasse.",
    "Kimchi|Ajouter l'oignon et le kimchi coupé, en gardant son jus. Faire revenir 6 minutes : son acidité s'arrondit.",
    "Mijoter|Ajouter le jus du kimchi, l'ail, le gochujang, la sauce soja, le sucre et {350 ml} d'eau. Cuire 18 minutes à petits frémissements.",
    "Tofu|Ajouter le tofu en tranches épaisses et poursuivre 5 minutes sans remuer.",
    "Servir|Finir avec l'huile de sésame et l'oignon vert. Servir très chaud, avec le riz cuit à part."
  ],
  tips: ["Un kimchi vieux et bien acide donne le meilleur ragoût ; un kimchi trop jeune reste plat.", "Lisez l'étiquette : la plupart des kimchis contiennent du poisson ou des crevettes fermentés."]
},
{
  id: "w28", name: "Phở bò : soupe de nouilles au bœuf et aux épices", category: "monde", course: "plat",
  diet: [T.SP, T.H, T.SL, T.SG], equipments: ["base"], prepTime: 25, cookTime: 150, difficulty: 2,
  costPerPerson: 5.51, calories: 570, protein: 43,
  skills: ["Brûler oignon et gingembre", "Bouillon clair épicé", "Cuire une viande dans le bouillon"],
  ingredients: [i("Paleron de bœuf", 130), i("Bœuf à sauter", 60), i("Nouilles de riz", 80), i("Oignon", 0.75, "pièce"), i("Gingembre frais", 15), i("Badiane", 1, "pièce"), i("Cannelle", 0.25, "càc"), i("Clou de girofle", 1, "pièce"), i("Sauce nuoc-mâm", 3, "càc"), i("Sucre", 1, "càc"), i("Pousses de soja", 40), i("Citron vert", 0.5, "pièce"), i("Coriandre fraîche", 5), i("Menthe fraîche", 3), i("Oignon vert", 1, "pièce")],
  instructions: [
    "Griller|Passer l'oignon coupé en deux et le gingembre 8 minutes sous le gril ou dans une poêle sèche, jusqu'à ce qu'ils noircissent en surface. Griller les épices 1 minute.",
    "Blanchir|Couvrir le paleron d'eau froide, porter à ébullition 5 minutes, jeter l'eau et rincer.",
    "Bouillon|Remettre la viande avec {800 ml} d'eau, l'oignon, le gingembre et les épices. Cuire 2 heures à très petits frémissements en écumant. Filtrer, puis assaisonner de nuoc-mâm et de sucre.",
    "Préparer|Cuire les nouilles selon le paquet. Trancher le paleron, et couper le bœuf cru en tranches aussi fines que possible.",
    "Servir|Répartir nouilles, paleron et bœuf cru dans les bols. Verser le bouillon bouillant dessus : il cuit les tranches. Garnir d'herbes, d'oignon vert, de pousses blanchies et de citron vert."
  ],
  tips: ["Un bouillon qui bout fort devient trouble : gardez-le à peine tremblant.", "Le bouillon doit être vraiment bouillant au service. Pour une personne fragile, cuisez la viande dans la casserole."]
},
{
  id: "w29", name: "Curry vert de poulet, courgette et basilic", category: "monde", course: "plat",
  diet: [T.SP, T.SL, T.SG], equipments: ["base"], prepTime: 15, cookTime: 25, difficulty: 1,
  costPerPerson: 3.87, calories: 640, protein: 37,
  skills: ["Faire rendre son huile à une pâte de curry", "Équilibrer salé, sucré et acide"],
  ingredients: [i("Blanc de poulet", 130), i("Lait de coco", 130, "ml"), i("Pâte de curry vert", 3, "càc"), i("Courgette", 100), i("Petits pois surgelés", 50), i("Sauce nuoc-mâm", 1.5, "càc"), i("Sucre", 1, "càc"), i("Citron vert", 0.5, "pièce"), i("Basilic frais", 5), i("Huile neutre", 5, "ml"), i("Riz jasmin", 65)],
  instructions: [
    "Pâte|Chauffer l'huile avec trois cuillères de lait de coco et la pâte de curry. Remuer 3 minutes : l'huile se sépare et le parfum se développe.",
    "Poulet|Ajouter le poulet en fines lamelles et l'enrober 2 minutes.",
    "Mijoter|Verser le reste du lait de coco et {60 ml} d'eau. Ajouter la courgette en demi-rondelles et cuire 8 minutes à petits frémissements.",
    "Finir|Ajouter les petits pois, le nuoc-mâm et le sucre, 3 minutes. Vérifier que le poulet est cuit à cœur.",
    "Servir|Hors du feu, ajouter le jus de citron vert et le basilic. Servir avec le riz cuit."
  ],
  tips: ["Les pâtes de curry thaïes contiennent presque toujours de la pâte de crevettes : lisez l'étiquette en cas d'allergie.", "Leur force varie beaucoup : commencez avec deux tiers de la dose."]
},
{
  id: "w30", name: "Laksa aux crevettes, nouilles de riz et bouillon coco", category: "monde", course: "plat",
  diet: [T.SP, T.SL, T.SG], equipments: ["base", "mixeur"], prepTime: 25, cookTime: 25, difficulty: 2,
  costPerPerson: 6.08, calories: 610, protein: 29,
  skills: ["Pâte d'épices maison", "Bouillon au coco"],
  ingredients: [i("Crevettes décortiquées", 120), i("Nouilles de riz", 65), i("Lait de coco", 120, "ml"), i("Échalote", 1.5, "pièce"), i("Ail", 2, "gousse"), i("Gingembre frais", 8), i("Citronnelle", 0.5, "pièce"), i("Curry en poudre", 1.5, "càc"), i("Piment d'Espelette", 0.5, "càc"), i("Sauce nuoc-mâm", 2, "càc"), i("Sucre", 1, "càc"), i("Pousses de soja", 50), i("Citron vert", 0.5, "pièce"), i("Coriandre fraîche", 4), i("Huile neutre", 12, "ml")],
  instructions: [
    "Pâte|Mixer l'échalote, l'ail, le gingembre, le cœur de la citronnelle, le curry et le piment avec l'huile, jusqu'à une pâte lisse.",
    "Cuire la pâte|La faire revenir 6 minutes à feu moyen en remuant : elle fonce et l'huile s'en sépare.",
    "Bouillon|Verser {350 ml} d'eau, le nuoc-mâm et le sucre, et laisser frémir 10 minutes. Ajouter le lait de coco et chauffer sans bouillir.",
    "Crevettes|Pocher les crevettes 2 à 3 minutes dans le bouillon. Cuire les nouilles à part et blanchir les pousses de soja 30 secondes.",
    "Servir|Répartir nouilles et pousses dans les bols, verser le bouillon et les crevettes. Finir avec le citron vert et la coriandre."
  ],
  tips: ["Ne sautez pas la cuisson de la pâte d'épices : crue, elle donne un goût âpre.", "La pâte se congèle en petits cubes, prête pour un prochain laksa."]
},
{
  id: "w31", name: "Adobo de poulet au vinaigre et à la sauce soja", category: "monde", course: "plat",
  diet: [T.SP, T.H, T.SL], equipments: ["base"], prepTime: 10, cookTime: 50, difficulty: 1,
  costPerPerson: 3.34, calories: 650, protein: 41,
  skills: ["Mijoter dans un liquide acide", "Réduire une sauce jusqu'au glaçage"],
  ingredients: [i("Haut de cuisse de poulet", 2, "pièce"), i("Sauce soja", 25, "ml"), i("Vinaigre de cidre", 2, "càs"), i("Ail", 4, "gousse"), i("Laurier", 2, "feuille"), i("Poivre noir", 0.5, "càc"), i("Sucre", 1.5, "càc"), i("Oignon", 0.5, "pièce"), i("Huile neutre", 6, "ml"), i("Riz jasmin", 70)],
  instructions: [
    "Dorer|Dorer le poulet 8 minutes côté peau dans l'huile, puis 3 minutes de l'autre côté. Réserver.",
    "Base|Faire fondre l'oignon 4 minutes dans le gras rendu et ajouter l'ail écrasé 1 minute.",
    "Mijoter|Ajouter la sauce soja, le vinaigre, le laurier, le poivre, le sucre et {120 ml} d'eau. Remettre le poulet et porter à frémissement sans remuer pendant 5 minutes : l'acidité s'évapore. Couvrir et cuire 25 minutes.",
    "Glacer|Découvrir et réduire 8 minutes en arrosant, jusqu'à ce que la sauce nappe la viande.",
    "Servir|Servir avec le riz cuit et toute la sauce."
  ],
  tips: ["C'est le plat national philippin, et l'un des plus simples du catalogue : tout est dans le placard.", "Se garde très bien 3 jours, et il est meilleur le lendemain."]
},
{
  id: "w32", name: "Aloo gobi : pommes de terre et chou-fleur aux épices", category: "monde", course: "plat",
  diet: [T.SP, T.H, T.SL, T.SG, T.VG, T.VN], equipments: ["base"], prepTime: 15, cookTime: 35, difficulty: 1,
  costPerPerson: 2.01, calories: 430, protein: 13,
  skills: ["Faire éclater des graines dans l'huile", "Cuire à l'étouffée sans eau"],
  ingredients: [i("Chou-fleur", 220), i("Pomme de terre", 180), i("Tomates concassées", 80), i("Oignon", 0.5, "pièce"), i("Ail", 1, "gousse"), i("Gingembre frais", 6), i("Graines de cumin", 0.75, "càc"), i("Curcuma", 0.5, "càc"), i("Coriandre moulue", 1, "càc"), i("Garam masala", 0.5, "càc"), i("Piment d'Espelette", 0.25, "càc"), i("Coriandre fraîche", 5), i("Huile neutre", 15, "ml"), i("Riz basmati", 50)],
  instructions: [
    "Épices|Chauffer l'huile et y jeter les graines de cumin 30 secondes, jusqu'à ce qu'elles crépitent. Ajouter l'oignon et le faire dorer 7 minutes.",
    "Base|Ajouter l'ail, le gingembre, le curcuma, la coriandre moulue et le piment 1 minute, puis les tomates 4 minutes.",
    "Légumes|Ajouter les pommes de terre en dés de 2 cm et le chou-fleur en petits bouquets. Saler et bien enrober.",
    "Étouffer|Verser {50 ml} d'eau, couvrir et cuire 18 minutes à feu doux en remuant deux fois. Découvrir 4 minutes pour faire griller légèrement.",
    "Servir|Parsemer de garam masala et de coriandre. Servir avec le riz cuit."
  ],
  tips: ["C'est un curry sec : trop d'eau donnerait une purée.", "Le garam masala s'ajoute à la fin, son parfum ne supporte pas une longue cuisson."]
},
{
  id: "w33", name: "Plov : riz pilaf à l'agneau, carottes et cumin", category: "monde", course: "plat",
  diet: [T.SP, T.H, T.SL, T.SG], equipments: ["base"], prepTime: 20, cookTime: 80, difficulty: 2,
  costPerPerson: 4.11, calories: 760, protein: 36,
  skills: ["Zirvak : la base du plov", "Cuire un riz en couche sans remuer"],
  ingredients: [i("Épaule d'agneau", 150), i("Riz basmati", 80), i("Carotte", 150), i("Oignon", 0.75, "pièce"), i("Ail", 4, "gousse"), i("Graines de cumin", 1, "càc"), i("Coriandre moulue", 0.5, "càc"), i("Paprika doux", 0.5, "càc"), i("Huile neutre", 18, "ml")],
  instructions: [
    "Viande|Dorer l'agneau en cubes 8 minutes dans l'huile bien chaude. Ajouter l'oignon émincé et colorer 6 minutes.",
    "Carottes|Ajouter les carottes en bâtonnets épais et les épices, 5 minutes, en remuant délicatement.",
    "Zirvak|Verser {250 ml} d'eau, saler franchement et mijoter 40 minutes à couvert. Rincer le riz jusqu'à ce que l'eau soit claire et le faire tremper pendant ce temps.",
    "Riz|Étaler le riz égoutté sur la viande sans mélanger, enfoncer les gousses d'ail entières et verser doucement {60 ml} d'eau chaude. Cuire à découvert jusqu'à ce que l'eau disparaisse de la surface.",
    "Étouffer|Percer quelques trous jusqu'au fond, couvrir d'un torchon et du couvercle et cuire 15 minutes à feu minimal. Retourner sur un plat : le riz dessous, la viande dessus."
  ],
  tips: ["Ne mélangez jamais avant le service, c'est la règle absolue du plov.", "Pressez l'ail fondant sur le riz au moment de manger."]
},
{
  id: "w34", name: "Fesenjan : poulet aux noix et à la mélasse de grenade", category: "monde", course: "plat",
  diet: [T.SP, T.H, T.SL, T.SG], equipments: ["base", "mixeur"], prepTime: 15, cookTime: 75, difficulty: 2,
  costPerPerson: 4.19, calories: 860, protein: 42,
  skills: ["Sauce liée aux noix", "Doser l'acidité de la grenade"],
  ingredients: [i("Haut de cuisse de poulet", 2, "pièce"), i("Noix", 50), i("Mélasse de grenade", 5, "càc"), i("Oignon", 0.75, "pièce"), i("Cannelle", 0.25, "càc"), i("Curcuma", 0.25, "càc"), i("Sucre", 1, "càc"), i("Grenade", 0.1, "pièce"), i("Huile neutre", 8, "ml"), i("Riz basmati", 65)],
  instructions: [
    "Noix|Griller les noix 5 minutes à sec, les laisser refroidir et les mixer en poudre fine.",
    "Poulet|Dorer le poulet sans sa peau 8 minutes dans l'huile. Réserver, puis faire fondre l'oignon émincé 8 minutes avec la cannelle et le curcuma.",
    "Sauce|Ajouter les noix et {260 ml} d'eau. Laisser frémir 20 minutes en remuant : la sauce fonce et l'huile des noix remonte.",
    "Mijoter|Ajouter la mélasse, le sucre et le poulet. Couvrir et cuire 35 minutes à feu très doux.",
    "Servir|Goûter : la sauce doit être à la fois acide et douce. Parsemer de graines de grenade et servir avec le riz cuit."
  ],
  tips: ["La sauce accroche facilement : feu minimal et cuillère en bois.", "Patience : sa couleur passe de beige à brun chocolat, c'est le signe qu'elle est prête."]
},
{
  id: "w35", name: "Chich taouk : brochettes de poulet au yaourt et citron, sauce à l'ail", category: "monde", course: "plat",
  diet: [T.SP, T.H], equipments: ["base"], prepTime: 20, cookTime: 15, difficulty: 1,
  costPerPerson: 4.25, calories: 610, protein: 46,
  skills: ["Marinade au yaourt", "Griller des brochettes"],
  ingredients: [i("Blanc de poulet", 160), i("Yaourt grec", 60), i("Citron", 0.5, "pièce"), i("Ail", 3, "gousse"), i("Concentré de tomate", 1, "càc"), i("Paprika doux", 0.5, "càc"), i("Origan", 0.5, "càc"), i("Huile d'olive", 12, "ml"), i("Mayonnaise", 12), i("Pita", 1, "pièce"), i("Tomate", 80), i("Concombre", 60), i("Persil plat", 6)],
  instructions: [
    "Mariner|Mélanger la moitié du yaourt, la moitié du citron, deux tiers de l'ail râpé, le concentré, le paprika, l'origan, la moitié de l'huile et du sel. Enrober le poulet en cubes de 3 cm et laisser 1 heure au frais, ou une nuit.",
    "Sauce|Mélanger le reste de yaourt, la mayonnaise, le reste d'ail et un trait de citron.",
    "Salade|Couper la tomate et le concombre en dés, ajouter le persil, le reste de citron et d'huile.",
    "Griller|Enfiler le poulet sur des piques et le griller 10 à 12 minutes à feu vif en le tournant, jusqu'à 74 °C à cœur.",
    "Servir|Réchauffer la pita et servir avec la sauce et la salade."
  ],
  tips: ["Trempez les piques en bois 20 minutes dans l'eau, elles ne brûleront pas.", "Le yaourt attendrit sans durcir la viande, contrairement à un excès de citron."]
},
{
  id: "w36", name: "Koshari : riz, lentilles, macaronis, sauce tomate épicée et oignons frits", category: "monde", course: "plat",
  diet: [T.SP, T.H, T.SL, T.VG, T.VN], equipments: ["base"], prepTime: 20, cookTime: 50, difficulty: 2,
  costPerPerson: 1.95, calories: 690, protein: 24,
  skills: ["Cuire plusieurs féculents ensemble", "Oignons frits croustillants", "Sauce tomate vinaigrée"],
  ingredients: [i("Riz rond", 40), i("Lentilles vertes", 45), i("Macaroni", 35), i("Pois chiches (boîte)", 60), i("Tomates concassées", 170), i("Oignon", 1, "pièce"), i("Ail", 3, "gousse"), i("Vinaigre de cidre", 1, "càs"), i("Cumin moulu", 0.75, "càc"), i("Coriandre moulue", 0.5, "càc"), i("Piment d'Espelette", 0.5, "càc"), i("Huile neutre", 25, "ml")],
  instructions: [
    "Oignons|Couper les oignons en fines rondelles et les frire 15 minutes dans l'huile, jusqu'à ce qu'ils soient brun foncé et croustillants. Égoutter et garder l'huile parfumée.",
    "Lentilles et riz|Cuire les lentilles 15 minutes dans l'eau. Les égoutter, les remettre avec le riz, une cuillère d'huile d'oignon, la moitié du cumin et {130 ml} d'eau salée. Couvrir et cuire 15 minutes.",
    "Sauce|Faire revenir l'ail 1 minute dans une cuillère d'huile d'oignon, ajouter la coriandre, le reste de cumin, le piment, les tomates et la moitié du vinaigre. Réduire 15 minutes.",
    "Pâtes|Cuire les macaronis à part et réchauffer les pois chiches avec le reste de vinaigre.",
    "Monter|Superposer riz et lentilles, macaronis, sauce, pois chiches et une belle couche d'oignons."
  ],
  tips: ["Le plat de rue du Caire : bon marché, nourrissant et entièrement végétal.", "Les oignons font la moitié du goût, n'en réduisez pas la quantité."]
},
{
  id: "w37", name: "Ojja aux merguez, tomates, poivrons et œufs", category: "monde", course: "plat",
  diet: [T.SP, T.H, T.SL], equipments: ["base"], prepTime: 10, cookTime: 30, difficulty: 1,
  costPerPerson: 3.8, calories: 620, protein: 31,
  skills: ["Réduire une base tomate-harissa", "Pocher des œufs dans une sauce"],
  ingredients: [i("Merguez", 1.5, "pièce"), i("Œuf", 1.5, "pièce"), i("Tomates concassées", 200), i("Poivron rouge", 0.75, "pièce"), i("Ail", 2, "gousse"), i("Harissa", 0.75, "càc"), i("Cumin moulu", 0.5, "càc"), i("Concentré de tomate", 1, "càc"), i("Huile d'olive", 8, "ml"), i("Coriandre fraîche", 4), i("Pain de campagne", 1, "tranche")],
  instructions: [
    "Merguez|Couper les merguez en tronçons et les dorer 6 minutes dans une poêle. Réserver et garder une cuillère de gras.",
    "Légumes|Ajouter l'huile et le poivron en lanières, et cuire 8 minutes. Ajouter l'ail, le cumin, la harissa et le concentré, 1 minute.",
    "Sauce|Verser les tomates et réduire 10 minutes : la sauce doit être épaisse, sinon les œufs s'y noient.",
    "Œufs|Remettre les merguez, creuser des puits et y casser les œufs. Couvrir et cuire 4 à 5 minutes à feu doux, blancs pris et jaunes coulants.",
    "Servir|Parsemer de coriandre et servir dans la poêle avec le pain grillé."
  ],
  tips: ["Dosez la harissa selon la marque, leur force va du simple au triple.", "En Tunisie, on brouille souvent légèrement les œufs dans la sauce."]
},
{
  id: "w38", name: "Doro wat : poulet mijoté aux oignons et épices, œuf dur", category: "monde", course: "plat",
  diet: [T.SP, T.H], equipments: ["base"], prepTime: 20, cookTime: 95, difficulty: 2,
  costPerPerson: 4.45, calories: 640, protein: 46,
  skills: ["Compoter des oignons à sec", "Recomposer un mélange berbéré"],
  ingredients: [i("Haut de cuisse de poulet", 2, "pièce"), i("Oignon", 1.75, "pièce"), i("Œuf", 1, "pièce"), i("Beurre", 20), i("Paprika doux", 2, "càc"), i("Piment d'Espelette", 1, "càc"), i("Gingembre frais", 6), i("Ail", 3, "gousse"), i("Coriandre moulue", 0.5, "càc"), i("Cannelle", 0.1, "càc"), i("Muscade", 0.1, "càc"), i("Clou de girofle", 1, "pièce"), i("Citron", 0.25, "pièce"), i("Concentré de tomate", 1, "càs"), i("Pita", 1, "pièce")],
  instructions: [
    "Poulet|Retirer la peau, inciser la chair et la frotter de citron et de sel. Laisser pendant la cuisson des oignons.",
    "Oignons|Hacher très finement les oignons. Les cuire à sec dans une cocotte, à feu doux, 25 minutes en remuant souvent : ils fondent et brunissent sans matière grasse.",
    "Épices|Ajouter le beurre, le paprika, le piment, l'ail, le gingembre, la coriandre, la cannelle, la muscade et le clou de girofle. Remuer 4 minutes à feu doux, puis ajouter le concentré.",
    "Mijoter|Verser {180 ml} d'eau, ajouter le poulet, couvrir et cuire 45 minutes à feu très doux.",
    "Servir|Cuire l'œuf 9 minutes, l'écaler, le piquer et le réchauffer 5 minutes dans la sauce. Servir avec le pain chaud."
  ],
  tips: ["Les oignons sont la sauce : ne raccourcissez pas leur cuisson.", "Avec du vrai mélange berbéré, remplacez toutes les épices par deux cuillères à café."]
},
{
  id: "w39", name: "Bobotie : gratin de bœuf au curry, abricots et crème d'œuf", category: "monde", course: "plat",
  diet: [T.SP, T.H], equipments: ["base", "four"], prepTime: 20, cookTime: 55, difficulty: 1,
  costPerPerson: 3.04, calories: 720, protein: 36,
  skills: ["Assaisonner une viande hachée sucrée-salée", "Appareil pris au four"],
  ingredients: [i("Bœuf haché 15 % MG", 125), i("Pain de mie", 0.75, "tranche"), i("Lait", 90, "ml"), i("Œuf", 0.75, "pièce"), i("Oignon", 0.75, "pièce"), i("Curry en poudre", 1.5, "càc"), i("Curcuma", 0.25, "càc"), i("Abricots secs", 20), i("Amandes", 8), i("Vinaigre de cidre", 2, "càc"), i("Laurier", 2, "feuille"), i("Beurre", 8), i("Riz basmati", 55)],
  instructions: [
    "Pain|Tremper le pain dans le lait 5 minutes, puis le presser en gardant le lait.",
    "Viande|Faire fondre l'oignon 7 minutes dans le beurre. Ajouter le curry et le curcuma 1 minute, puis le bœuf 6 minutes en l'émiettant.",
    "Mélanger|Hors du feu, ajouter le pain écrasé, les abricots en dés, les amandes hachées, le vinaigre et du sel. Tasser dans un plat.",
    "Appareil|Battre les œufs avec le lait réservé, verser sur la viande et poser les feuilles de laurier.",
    "Cuire|Enfourner 35 minutes à 180 °C, jusqu'à ce que le dessus soit pris et doré. Servir avec le riz cuit avec une pincée de curcuma."
  ],
  tips: ["L'association curry et abricot vient de la cuisine malaise du Cap.", "Accompagnez d'un chutney de mangue, si vous en avez."]
},
{
  id: "w40", name: "Jollof rice : riz rouge épicé au poulet", category: "monde", course: "plat",
  diet: [T.SP, T.H, T.SL], equipments: ["base", "mixeur"], prepTime: 20, cookTime: 65, difficulty: 2,
  costPerPerson: 4.03, calories: 700, protein: 40,
  skills: ["Réduire une base tomate-poivron", "Cuire un riz dans une sauce"],
  ingredients: [i("Haut de cuisse de poulet", 2, "pièce"), i("Riz basmati", 80), i("Tomates concassées", 130), i("Poivron rouge", 0.75, "pièce"), i("Oignon", 0.75, "pièce"), i("Concentré de tomate", 1, "càs"), i("Ail", 1, "gousse"), i("Gingembre frais", 5), i("Curry en poudre", 0.5, "càc"), i("Thym", 0.5, "càc"), i("Piment d'Espelette", 0.5, "càc"), i("Laurier", 1, "feuille"), i("Bouillon de volaille (cube)", 0.25, "pièce"), i("Huile neutre", 15, "ml")],
  instructions: [
    "Poulet|Frotter le poulet de sel, de curry et de la moitié du thym. Le dorer 10 minutes dans l'huile, puis le réserver.",
    "Base|Mixer les tomates, le poivron, la moitié de l'oignon, l'ail, le gingembre et le piment.",
    "Réduire|Faire fondre le reste d'oignon 5 minutes, ajouter le concentré 2 minutes, puis la base mixée. Réduire 15 minutes, jusqu'à ce que l'huile remonte : c'est ce qui donne le goût du jollof.",
    "Riz|Ajouter le riz rincé, le laurier, le reste de thym et le bouillon dissous dans {130 ml} d'eau. Poser le poulet dessus, couvrir et cuire 25 minutes à feu très doux.",
    "Finir|Laisser accrocher légèrement 2 minutes à feu moyen pour le goût fumé, puis reposer 5 minutes et égrainer."
  ],
  tips: ["Placez une feuille de papier cuisson sous le couvercle : la vapeur reste et le riz cuit uniformément.", "Nigérians et Ghanéens se disputent la meilleure recette depuis des décennies."]
},
{
  id: "w41", name: "Thiéboudienne : riz au poisson et légumes à la tomate", category: "monde", course: "plat",
  diet: [T.SP, T.H, T.SL, T.SG], equipments: ["base"], prepTime: 30, cookTime: 75, difficulty: 3,
  costPerPerson: 6.59, calories: 680, protein: 38,
  skills: ["Farcir un poisson aux herbes", "Cuire le riz dans le bouillon des légumes"],
  ingredients: [i("Filet de dorade", 150), i("Riz jasmin", 75), i("Concentré de tomate", 2, "càs"), i("Tomates concassées", 60), i("Carotte", 70), i("Chou blanc", 80), i("Aubergine", 60), i("Patate douce", 80), i("Oignon", 0.5, "pièce"), i("Ail", 2, "gousse"), i("Persil plat", 8), i("Piment d'Espelette", 0.5, "càc"), i("Sauce nuoc-mâm", 1, "càc"), i("Citron vert", 0.5, "pièce"), i("Huile neutre", 20, "ml")],
  instructions: [
    "Rof|Piler le persil, l'ail, la moitié du piment et du sel. Inciser le poisson et le farcir de ce mélange.",
    "Poisson|Le saisir 2 minutes par face dans l'huile et le réserver.",
    "Sauce|Dans la même huile, faire fondre l'oignon 5 minutes, puis cuire le concentré 6 minutes en remuant, jusqu'à ce qu'il brunisse. Ajouter les tomates, le nuoc-mâm, le reste du piment et {550 ml} d'eau.",
    "Légumes|Ajouter la carotte et le chou en gros morceaux 15 minutes, puis la patate douce et l'aubergine 15 minutes de plus. Pocher le poisson les 5 dernières minutes. Retirer le tout et le garder au chaud.",
    "Riz|Verser le riz rincé dans le bouillon, qui doit le recouvrir de 1 cm. Couvrir et cuire 18 minutes à feu très doux, en laissant le fond croûter.",
    "Servir|Étaler le riz, disposer les légumes et le poisson dessus, gratter la croûte et servir avec le citron vert."
  ],
  tips: ["Le plat est inscrit au patrimoine immatériel de l'Unesco depuis 2021.", "Le concentré doit vraiment cuire : cru, il laisse une acidité métallique."]
},
{
  id: "w42", name: "Lomo saltado : bœuf sauté, oignons rouges, tomates et frites", category: "monde", course: "plat",
  diet: [T.SP, T.H, T.SL], equipments: ["base"], prepTime: 20, cookTime: 30, difficulty: 2,
  costPerPerson: 4.99, calories: 740, protein: 38,
  skills: ["Sauté à feu très vif", "Marier wok chinois et cuisine péruvienne"],
  ingredients: [i("Bœuf à sauter", 140), i("Pomme de terre", 200), i("Oignon rouge", 0.75, "pièce"), i("Tomate", 120), i("Sauce soja", 18, "ml"), i("Vinaigre de vin blanc", 1, "càs"), i("Ail", 2, "gousse"), i("Cumin moulu", 0.25, "càc"), i("Piment d'Espelette", 0.5, "càc"), i("Coriandre fraîche", 6), i("Huile neutre", 28, "ml"), i("Riz basmati", 45)],
  instructions: [
    "Frites|Couper les pommes de terre en bâtonnets, les rincer et les sécher. Les cuire 18 minutes à la poêle dans les deux tiers de l'huile, en les retournant, jusqu'à ce qu'elles soient dorées. Saler.",
    "Riz|Cuire le riz pendant ce temps.",
    "Bœuf|Couper la viande en lanières épaisses, l'assaisonner de cumin et de sel. La saisir 2 minutes dans le reste d'huile fumante, en deux fois. Réserver.",
    "Légumes|Saisir l'oignon en gros quartiers 1 minute 30, puis la tomate épépinée en quartiers et l'ail 1 minute. Ils doivent rester croquants.",
    "Finir|Verser le vinaigre et la sauce soja sur les bords, remettre la viande et le piment 30 secondes. Mélanger avec les frites et la coriandre, et servir avec le riz."
  ],
  tips: ["Riz et frites ensemble, c'est voulu : le plat est né de l'immigration chinoise au Pérou.", "Un wok tiède fait bouillir la viande : attendez que l'huile fume."]
},
{
  id: "w43", name: "Ceviche de dorade au citron vert, patate douce et maïs", category: "monde", course: "plat",
  diet: [T.SP, T.H, T.SL, T.SG], equipments: ["base"], prepTime: 25, cookTime: 15, difficulty: 2,
  costPerPerson: 6.5, calories: 390, protein: 33,
  skills: ["Mariner un poisson cru au citron", "Préparer un poisson cru en sécurité"],
  ingredients: [i("Filet de dorade", 150), i("Citron vert", 2.5, "pièce"), i("Oignon rouge", 0.5, "pièce"), i("Patate douce", 150), i("Maïs (boîte)", 40), i("Coriandre fraîche", 6), i("Piment d'Espelette", 0.5, "càc"), i("Gingembre frais", 3), i("Salade verte", 20), i("Huile d'olive", 5, "ml")],
  instructions: [
    "Poisson|Utiliser un poisson vendu pour être mangé cru, ou l'avoir congelé au moins 7 jours dans un congélateur domestique. Le décongeler au réfrigérateur : le citron ne tue pas les parasites.",
    "Garniture|Cuire la patate douce en rondelles 12 minutes à l'eau et la refroidir. Émincer l'oignon très finement et le rincer 5 minutes à l'eau glacée.",
    "Leche de tigre|Mélanger le jus des citrons verts, le gingembre râpé, le piment, la moitié de la coriandre et du sel.",
    "Mariner|Couper le poisson bien froid en cubes de 1,5 cm. Le mélanger avec l'oignon et la marinade, et laisser 8 à 10 minutes au réfrigérateur : la surface blanchit, le cœur reste nacré.",
    "Servir|Dresser aussitôt avec la patate douce, le maïs, la salade et le reste de coriandre."
  ],
  tips: ["Le poisson cru est déconseillé aux femmes enceintes, aux jeunes enfants, aux personnes âgées et immunodéprimées.", "Au-delà de 15 minutes, l'acidité rend le poisson caoutchouteux."]
},
{
  id: "w44", name: "Feijoada : haricots noirs mijotés au porc, riz, chou et orange", category: "monde", course: "plat",
  diet: [T.SL, T.SG], equipments: ["base"], prepTime: 25, cookTime: 100, difficulty: 2,
  costPerPerson: 4.23, calories: 800, protein: 45,
  skills: ["Mijoter des viandes fumées", "Épaissir avec les haricots"],
  ingredients: [i("Haricots noirs (boîte)", 170), i("Échine de porc", 100), i("Saucisse de Montbéliard", 0.5, "pièce"), i("Lardons", 25), i("Oignon", 0.75, "pièce"), i("Ail", 3, "gousse"), i("Laurier", 2, "feuille"), i("Cumin moulu", 0.25, "càc"), i("Chou vert", 100), i("Orange", 0.5, "pièce"), i("Huile neutre", 8, "ml"), i("Riz basmati", 55)],
  instructions: [
    "Viandes|Dorer les lardons 4 minutes, puis l'échine en cubes 8 minutes dans leur gras. Ajouter l'oignon et les deux tiers de l'ail, 6 minutes.",
    "Mijoter|Ajouter le laurier, le cumin et {350 ml} d'eau. Couvrir et cuire 50 minutes à feu doux.",
    "Haricots|Ajouter la saucisse en rondelles et les haricots rincés. Cuire 25 minutes à découvert et écraser une louche de haricots pour épaissir.",
    "Chou|Couper le chou en lanières très fines et le sauter 4 minutes dans l'huile avec le reste d'ail : il doit rester croquant.",
    "Servir|Servir avec le riz cuit, le chou et l'orange en quartiers, qui allège le plat."
  ],
  tips: ["Ne salez qu'à la fin : lardons et saucisse suffisent souvent.", "Avec des haricots secs, comptez un trempage d'une nuit et 1 heure 30 de cuisson."]
},
{
  id: "w45", name: "Arepas reina pepiada : galettes de maïs au poulet et à l'avocat", category: "monde", course: "plat",
  diet: [T.SP, T.H, T.SL, T.SG], equipments: ["base"], prepTime: 25, cookTime: 35, difficulty: 2,
  costPerPerson: 2.78, calories: 660, protein: 36,
  skills: ["Hydrater une farine de maïs précuite", "Cuire une galette creuse"],
  ingredients: [i("Farine de maïs précuite", 75), i("Blanc de poulet", 110), i("Avocat", 0.5, "pièce"), i("Mayonnaise", 15), i("Citron vert", 0.5, "pièce"), i("Oignon rouge", 0.1, "pièce"), i("Coriandre fraîche", 6), i("Huile neutre", 6, "ml")],
  instructions: [
    "Poulet|Pocher le poulet 14 minutes dans l'eau frémissante salée, jusqu'à 74 °C à cœur. Le laisser tiédir et l'effilocher.",
    "Pâte|Verser la farine en pluie dans {95 ml} d'eau tiède salée en mélangeant à la main. Laisser gonfler 5 minutes : la pâte doit être souple et ne pas craqueler.",
    "Cuire|Former des disques de 1,5 cm d'épaisseur. Les dorer 6 minutes par face dans l'huile à feu moyen, puis couvrir 5 minutes à feu doux. Elles sonnent creux quand on les tapote.",
    "Garniture|Écraser l'avocat avec le citron vert et la mayonnaise. Ajouter le poulet, l'oignon haché, la coriandre et du sel.",
    "Servir|Ouvrir les arepas chaudes sur le côté et les remplir généreusement."
  ],
  tips: ["Il faut de la farine de maïs précuite (type P.A.N.) ; ni la polenta ni la fécule ne conviennent.", "Si la pâte se fend en la façonnant, ajoutez une cuillère d'eau."]
},
{
  id: "w46", name: "Ropa vieja : bœuf effiloché aux poivrons, riz et haricots noirs", category: "monde", course: "plat",
  diet: [T.SP, T.H, T.SL, T.SG], equipments: ["base"], prepTime: 20, cookTime: 150, difficulty: 2,
  costPerPerson: 5.39, calories: 710, protein: 47,
  skills: ["Braiser puis effilocher", "Réduire une sauce créole"],
  ingredients: [i("Paleron de bœuf", 170), i("Poivron rouge", 1, "pièce"), i("Oignon", 0.75, "pièce"), i("Ail", 2, "gousse"), i("Tomates concassées", 130), i("Cumin moulu", 0.75, "càc"), i("Origan", 0.5, "càc"), i("Laurier", 1, "feuille"), i("Olives vertes", 20), i("Vinaigre de cidre", 2, "càc"), i("Haricots noirs (boîte)", 70), i("Huile d'olive", 12, "ml"), i("Riz basmati", 55)],
  instructions: [
    "Braiser|Dorer la viande en gros morceaux 8 minutes dans la moitié de l'huile. Couvrir de {350 ml} d'eau, ajouter le laurier et du sel, et cuire 1 heure 50 à couvert, à feu très doux.",
    "Effilocher|Séparer la viande à la fourchette quand elle ne résiste plus. Garder le bouillon.",
    "Sofrito|Faire fondre l'oignon et le poivron en lanières 12 minutes dans le reste d'huile. Ajouter l'ail, le cumin et l'origan, 1 minute.",
    "Réunir|Ajouter les tomates, la viande et une louche de bouillon. Mijoter 15 minutes, puis ajouter les olives et le vinaigre 5 minutes.",
    "Servir|Réchauffer les haricots avec un peu de bouillon et servir avec le riz cuit."
  ],
  tips: ["Le nom veut dire « vieux vêtements », à cause de la viande en lambeaux.", "Un reste de pot-au-feu fait une ropa vieja en 30 minutes."]
},
{
  id: "w47", name: "Jerk chicken : poulet épicé au four, riz coco et haricots rouges", category: "monde", course: "plat",
  diet: [T.SP, T.H, T.SL], equipments: ["base", "four", "mixeur"], prepTime: 20, cookTime: 50, difficulty: 1,
  costPerPerson: 4.49, calories: 780, protein: 43,
  skills: ["Marinade épicée mixée", "Riz cuit au lait de coco"],
  ingredients: [i("Haut de cuisse de poulet", 2, "pièce"), i("Oignon vert", 2, "pièce"), i("Ail", 2, "gousse"), i("Gingembre frais", 6), i("Thym", 1, "càc"), i("Cannelle", 0.25, "càc"), i("Muscade", 0.25, "càc"), i("Poivre noir", 0.5, "càc"), i("Piment d'Espelette", 1, "càc"), i("Citron vert", 0.75, "pièce"), i("Sauce soja", 12, "ml"), i("Miel", 1.5, "càc"), i("Riz basmati", 60), i("Lait de coco", 60, "ml"), i("Haricots rouges (boîte)", 60), i("Huile neutre", 8, "ml")],
  instructions: [
    "Mariner|Mixer les oignons verts, l'ail, le gingembre, les trois quarts du thym, les épices, le jus de citron vert, la sauce soja, le miel et l'huile. Inciser le poulet, l'enrober et laisser 2 heures au frais, ou une nuit.",
    "Rôtir|Préchauffer le four à 200 °C. Poser le poulet sur une grille et cuire 40 minutes en le badigeonnant à mi-cuisson, jusqu'à ce que le jus soit clair.",
    "Griller|Finir 3 à 4 minutes sous le gril : la peau doit noircir par endroits.",
    "Riz|Porter à ébullition le lait de coco, {60 ml} d'eau, le reste de thym et du sel. Ajouter le riz rincé et les haricots, couvrir et cuire 13 minutes à feu très doux, puis reposer 5 minutes.",
    "Servir|Servir avec des quartiers de citron vert."
  ],
  tips: ["En Jamaïque, on utilise du piment habanero et du piment de la Jamaïque : très fort et très parfumé.", "Au barbecue, avec couvercle, c'est encore mieux."]
},
{
  id: "w48", name: "Pulled pork burger : porc effiloché fumé, sauce barbecue et coleslaw", category: "monde", course: "plat",
  diet: [], equipments: ["base", "four"], prepTime: 25, cookTime: 270, difficulty: 2,
  costPerPerson: 3.31, calories: 860, protein: 45,
  skills: ["Cuisson longue à basse température", "Sauce barbecue maison"],
  ingredients: [i("Échine de porc", 200), i("Paprika fumé", 1.5, "càc"), i("Cumin moulu", 0.25, "càc"), i("Sucre", 8), i("Ketchup", 45), i("Vinaigre de cidre", 2, "càs"), i("Moutarde", 1, "càc"), i("Pain à burger", 1, "pièce"), i("Chou blanc", 70), i("Carotte", 30), i("Mayonnaise", 12), i("Oignon rouge", 0.25, "pièce")],
  instructions: [
    "Frotter|Mélanger le paprika, le cumin, la moitié du sucre, du sel et du poivre. En masser la viande.",
    "Cuire|Poser l'échine dans une cocotte avec {80 ml} d'eau et la moitié du vinaigre. Couvrir et enfourner 4 heures à 140 °C, jusqu'à ce qu'elle se défasse à la fourchette.",
    "Sauce|Mijoter 8 minutes le ketchup, le reste de sucre, un quart du vinaigre, la moutarde et une louche de jus de cuisson dégraissé.",
    "Coleslaw|Émincer finement le chou, la carotte et l'oignon. Mélanger avec la mayonnaise et le reste de vinaigre.",
    "Monter|Effilocher la viande, l'enrober de sauce et garnir le pain toasté, avec le coleslaw dessus."
  ],
  tips: ["Prévoyez au moins 1 kg d'échine : la cuisson est plus régulière et les restes se congèlent.", "La viande est prête à 92-95 °C à cœur, bien au-delà du simple « cuit »."]
},
{
  id: "w49", name: "Poutine québécoise : frites, fromage fondant et sauce brune", category: "monde", course: "plat",
  diet: [T.SP, T.H], equipments: ["base", "four"], prepTime: 15, cookTime: 45, difficulty: 1,
  costPerPerson: 2.02, calories: 790, protein: 25,
  skills: ["Frites croustillantes au four", "Sauce brune liée"],
  ingredients: [i("Pomme de terre", 320), i("Huile neutre", 20, "ml"), i("Mozzarella", 80), i("Fond de veau (déshydraté)", 1.5, "càc"), i("Beurre", 12), i("Farine de blé", 10), i("Échalote", 0.5, "pièce"), i("Vinaigre de cidre", 1, "càc"), i("Poivre noir", 0.25, "càc"), i("Oignon vert", 0.5, "pièce")],
  instructions: [
    "Frites|Couper les pommes de terre en bâtonnets, les tremper 15 minutes dans l'eau froide et les sécher parfaitement. Les enrober d'huile et enfourner 35 minutes à 220 °C en les retournant deux fois.",
    "Fromage|Sortir le fromage 30 minutes avant, l'égoutter et le déchirer en morceaux : il doit être à température ambiante.",
    "Sauce|Faire fondre l'échalote hachée 3 minutes dans le beurre, ajouter la farine et la laisser brunir 3 minutes. Verser le fond dissous dans {180 ml} d'eau en fouettant et cuire 6 minutes. Ajouter le vinaigre et le poivre.",
    "Monter|Saler les frites, répartir le fromage et napper de sauce brûlante. Servir dans la minute."
  ],
  tips: ["Au Québec, on utilise du fromage en grains, qui couine sous la dent ; la mozzarella en est l'équivalent le plus simple.", "La sauce doit être très chaude : c'est elle qui fait fondre le fromage."]
},
{
  id: "w50", name: "Poke bowl au saumon mariné, mangue et avocat", category: "monde", course: "plat",
  diet: [T.SP, T.H, T.SL], equipments: ["base"], prepTime: 25, cookTime: 15, difficulty: 1,
  costPerPerson: 5.36, calories: 670, protein: 31,
  skills: ["Mariner un poisson cru", "Composer un bol équilibré"],
  ingredients: [i("Pavé de saumon", 120), i("Riz rond", 70), i("Avocat", 0.5, "pièce"), i("Mangue", 0.25, "pièce"), i("Concombre", 60), i("Carotte", 40), i("Sauce soja", 15, "ml"), i("Huile de sésame", 5, "ml"), i("Citron vert", 0.5, "pièce"), i("Gingembre frais", 3), i("Vinaigre de riz", 0.5, "càs"), i("Graines de sésame", 4), i("Oignon vert", 0.5, "pièce")],
  instructions: [
    "Poisson|Utiliser un saumon vendu pour être mangé cru, ou congelé au moins 7 jours dans un congélateur domestique, puis décongelé au réfrigérateur.",
    "Riz|Cuire le riz rincé dans 1,2 fois son volume d'eau, couvert, 12 minutes, puis 10 minutes de repos. Mélanger avec le vinaigre et laisser tiédir.",
    "Mariner|Couper le saumon en cubes de 1,5 cm. Le mélanger avec la sauce soja, l'huile de sésame, le jus de citron vert et le gingembre râpé. Laisser 10 minutes au frais.",
    "Garnitures|Couper la mangue, l'avocat et le concombre en dés, râper la carotte.",
    "Dresser|Répartir le riz tiède, disposer les garnitures en secteurs et le saumon au centre. Parsemer de sésame et d'oignon vert."
  ],
  tips: ["Le poisson cru est déconseillé aux femmes enceintes, aux jeunes enfants, aux personnes âgées et immunodéprimées.", "Assaisonnez le poisson, pas tout le bol : les légumes doivent rester frais."]
},
{
  id: "w51", name: "Kedjenou : poulet à l'étouffée aux légumes, sans eau", category: "monde", course: "plat",
  diet: [T.SP, T.H, T.SL, T.SG], equipments: ["base"], prepTime: 20, cookTime: 65, difficulty: 1,
  costPerPerson: 4.41, calories: 560, protein: 38,
  skills: ["Cuire à l'étouffée dans le jus des légumes"],
  ingredients: [i("Haut de cuisse de poulet", 2, "pièce"), i("Tomate", 180), i("Aubergine", 120), i("Oignon", 1, "pièce"), i("Poivron rouge", 0.5, "pièce"), i("Ail", 2, "gousse"), i("Gingembre frais", 6), i("Thym", 0.75, "càc"), i("Laurier", 1, "feuille"), i("Piment d'Espelette", 0.75, "càc"), i("Riz jasmin", 65)],
  instructions: [
    "Couper|Couper la tomate, l'aubergine, l'oignon et le poivron en gros morceaux. Hacher l'ail et le gingembre.",
    "Assembler|Mettre dans une cocotte les légumes, puis le poulet sans sa peau, l'ail, le gingembre, le thym, le laurier, le piment et du sel. N'ajouter ni eau ni matière grasse.",
    "Fermer|Poser une feuille de papier cuisson sous le couvercle pour que la vapeur ne s'échappe pas.",
    "Étouffer|Cuire 1 heure à feu très doux. Secouer la cocotte toutes les 15 minutes au lieu d'ouvrir et de remuer : c'est le sens du mot kedjenou.",
    "Servir|Vérifier que la chair se détache de l'os. Servir avec le riz cuit et tout le jus."
  ],
  tips: ["Une cocotte à fond épais est indispensable : une casserole fine brûlerait avant que les légumes rendent leur eau.", "L'attiéké, une semoule de manioc, est l'accompagnement traditionnel."]
},
{
  id: "w52", name: "Poulet DG : poulet sauté, bananes plantains et légumes", category: "monde", course: "plat",
  diet: [T.SP, T.H, T.SL, T.SG], equipments: ["base"], prepTime: 25, cookTime: 50, difficulty: 2,
  costPerPerson: 4.39, calories: 780, protein: 38,
  skills: ["Frire des plantains mûrs", "Mijoter puis assembler"],
  ingredients: [i("Haut de cuisse de poulet", 2, "pièce"), i("Banane plantain", 180), i("Carotte", 80), i("Haricots verts", 60), i("Poivron rouge", 0.5, "pièce"), i("Tomates concassées", 100), i("Oignon", 0.5, "pièce"), i("Ail", 2, "gousse"), i("Gingembre frais", 6), i("Poivre noir", 0.25, "càc"), i("Thym", 0.5, "càc"), i("Persil plat", 4), i("Huile neutre", 25, "ml")],
  instructions: [
    "Plantains|Éplucher les plantains bien mûrs et les couper en rondelles épaisses. Les dorer 3 minutes par face dans les deux tiers de l'huile, puis les égoutter.",
    "Poulet|Assaisonner le poulet de gingembre, d'ail, de poivre et de sel. Le dorer 12 minutes dans le reste d'huile et le réserver.",
    "Sauce|Faire fondre l'oignon 5 minutes, ajouter les tomates et le thym et réduire 8 minutes.",
    "Légumes|Ajouter la carotte en bâtonnets, les haricots verts, le poivron, le poulet et {120 ml} d'eau. Couvrir et cuire 20 minutes à feu doux.",
    "Finir|Ajouter les plantains et le persil, mélanger délicatement et laisser 3 minutes, le temps qu'ils prennent la sauce."
  ],
  tips: ["Choisissez des plantains à la peau jaune tachée de noir : verts, ils restent farineux et peu sucrés.", "DG pour « directeur général » : le plat était réservé aux invités de marque."]
},
{
  id: "w53", name: "Misir wat : lentilles corail aux oignons et épices", category: "monde", course: "plat",
  diet: [T.SP, T.H, T.SL, T.VG, T.VN], equipments: ["base"], prepTime: 15, cookTime: 50, difficulty: 1,
  costPerPerson: 2.06, calories: 510, protein: 25,
  skills: ["Compoter des oignons à sec", "Cuire des lentilles en ragoût épais"],
  ingredients: [i("Lentilles corail", 85), i("Oignon", 1, "pièce"), i("Ail", 3, "gousse"), i("Gingembre frais", 6), i("Paprika doux", 1.5, "càc"), i("Piment d'Espelette", 1, "càc"), i("Coriandre moulue", 0.5, "càc"), i("Cannelle", 0.1, "càc"), i("Concentré de tomate", 1, "càs"), i("Huile neutre", 15, "ml"), i("Citron", 0.25, "pièce"), i("Pita", 1, "pièce")],
  instructions: [
    "Oignons|Hacher finement les oignons et les cuire à sec 15 minutes à feu doux, en remuant souvent, jusqu'à ce qu'ils soient bruns et fondants.",
    "Épices|Ajouter l'huile, l'ail, le gingembre, le paprika, le piment, la coriandre et la cannelle. Remuer 3 minutes à feu doux, puis ajouter le concentré 2 minutes.",
    "Lentilles|Ajouter les lentilles rincées et {330 ml} d'eau. Cuire 25 minutes en remuant, jusqu'à obtenir un ragoût épais.",
    "Finir|Saler, ajouter un trait de citron et laisser reposer 5 minutes : le misir wat se mange tiède.",
    "Servir|Servir avec le pain chaud, qui sert de couvert."
  ],
  tips: ["Le sel s'ajoute à la fin : il ralentit la cuisson des lentilles.", "Se congèle très bien en portions."]
},
{
  id: "w54", name: "Bunny chow : curry de bœuf servi dans un pain creusé", category: "monde", course: "plat",
  diet: [T.SP, T.H, T.SL], equipments: ["base"], prepTime: 20, cookTime: 110, difficulty: 2,
  costPerPerson: 4.74, calories: 790, protein: 45,
  skills: ["Mijoter un curry de bœuf", "Servir dans un pain"],
  ingredients: [i("Paleron de bœuf", 160), i("Pomme de terre", 130), i("Oignon", 0.75, "pièce"), i("Tomates concassées", 110), i("Ail", 2, "gousse"), i("Gingembre frais", 6), i("Curry en poudre", 2, "càc"), i("Cannelle", 0.1, "càc"), i("Graines de cumin", 0.5, "càc"), i("Laurier", 1, "feuille"), i("Carotte", 40), i("Vinaigre de cidre", 1, "càc"), i("Coriandre fraîche", 4), i("Pain de campagne", 2.5, "tranche"), i("Huile neutre", 12, "ml")],
  instructions: [
    "Colorer|Dorer le bœuf en cubes de 2 cm dans l'huile, 8 minutes. Réserver.",
    "Épices|Faire crépiter le cumin 30 secondes, ajouter l'oignon 8 minutes, puis l'ail, le gingembre, le curry et la cannelle 1 minute.",
    "Mijoter|Ajouter les tomates, la viande, le laurier et {280 ml} d'eau. Couvrir et cuire 1 heure 10 à feu doux.",
    "Pommes de terre|Ajouter les pommes de terre en cubes et poursuivre 25 minutes : la sauce doit être épaisse pour ne pas traverser le pain.",
    "Servir|Creuser un pain entier à croûte ferme en gardant la mie, le remplir de curry et servir avec la mie, la carotte râpée au vinaigre et la coriandre."
  ],
  tips: ["Comptez un petit pain rond ou un quart de grand pain par personne.", "Né à Durban, dans la communauté indienne, il se mange avec les doigts."]
},
{
  id: "w55", name: "Cari poulet : poulet au curcuma, tomate et thym, riz et haricots", category: "monde", course: "plat",
  diet: [T.SP, T.H, T.SL, T.SG], equipments: ["base"], prepTime: 15, cookTime: 55, difficulty: 1,
  costPerPerson: 3.64, calories: 660, protein: 40,
  skills: ["Roussir une volaille", "Construire un cari sans poudre de curry"],
  ingredients: [i("Haut de cuisse de poulet", 2, "pièce"), i("Oignon", 0.75, "pièce"), i("Tomate", 130), i("Ail", 3, "gousse"), i("Gingembre frais", 7), i("Curcuma", 0.75, "càc"), i("Thym", 0.75, "càc"), i("Clou de girofle", 1, "pièce"), i("Poivre noir", 0.25, "càc"), i("Huile neutre", 10, "ml"), i("Riz basmati", 65), i("Haricots blancs (boîte)", 70)],
  instructions: [
    "Roussir|Faire dorer le poulet 12 minutes dans l'huile, sur toutes ses faces : cette couleur fait le goût du cari.",
    "Base|Ajouter les oignons émincés 6 minutes, puis l'ail et le gingembre écrasés avec le poivre et le sel, 2 minutes.",
    "Tomate|Ajouter le curcuma, le thym et le clou de girofle, puis les tomates en dés. Cuire 6 minutes, jusqu'à ce qu'elles soient fondues.",
    "Mijoter|Verser {120 ml} d'eau, couvrir et cuire 25 minutes à feu doux. Découvrir à la fin : la sauce doit rester courte.",
    "Servir|Servir avec le riz cuit et les haricots réchauffés dans un peu de sauce."
  ],
  tips: ["Un cari réunionnais ne contient pas de poudre de curry : curcuma, thym et gingembre suffisent.", "Un rougail tomate, très frais et pimenté, s'ajoute à table."]
},
{
  id: "w56", name: "Romazava : bouillon de bœuf au gingembre et feuilles vertes", category: "monde", course: "plat",
  diet: [T.SP, T.H, T.SL, T.SG], equipments: ["base"], prepTime: 15, cookTime: 110, difficulty: 1,
  costPerPerson: 5.15, calories: 560, protein: 42,
  skills: ["Mijoter un bouillon clair", "Ajouter des feuilles au dernier moment"],
  ingredients: [i("Paleron de bœuf", 170), i("Épinards frais", 120), i("Roquette", 30), i("Tomate", 100), i("Oignon", 0.5, "pièce"), i("Ail", 2, "gousse"), i("Gingembre frais", 10), i("Huile neutre", 8, "ml"), i("Riz rond", 75)],
  instructions: [
    "Colorer|Dorer le bœuf en cubes 8 minutes dans l'huile. Ajouter l'oignon émincé 5 minutes.",
    "Parfumer|Ajouter l'ail et le gingembre écrasés, puis la tomate en dés, et cuire 5 minutes.",
    "Mijoter|Verser {450 ml} d'eau, saler, couvrir et cuire 1 heure 25 à feu doux, jusqu'à ce que la viande soit tendre.",
    "Feuilles|Ajouter les épinards et la roquette et cuire 4 minutes : la roquette apporte le piquant des brèdes mafana.",
    "Servir|Servir en assiette creuse, le bouillon à côté ou sur le riz cuit."
  ],
  tips: ["Les brèdes mafana, qui font picoter la langue, se trouvent surgelées en épicerie malgache.", "Le bouillon doit rester abondant et clair."]
}
);

/* ---------- ENTRÉES ---------- */
RECIPES.push(
{
  id: "a01", name: "Gaspacho andalou de tomates, concombre et poivron", category: "vegan", course: "entree",
  diet: [T.SP, T.H, T.SL, T.SG, T.VG, T.VN], equipments: ["mixeur"], prepTime: 15, cookTime: 0, difficulty: 1,
  costPerPerson: 1.6, calories: 190, protein: 3,
  skills: ["Soupe froide émulsionnée", "Assaisonner une préparation froide"],
  ingredients: [i("Tomate", 250), i("Concombre", 60), i("Poivron rouge", 0.25, "pièce"), i("Oignon rouge", 0.1, "pièce"), i("Ail", 0.25, "gousse"), i("Vinaigre de vin blanc", 1, "càs"), i("Huile d'olive", 20, "ml"), i("Basilic frais", 2)],
  instructions: [
    "Couper|Couper grossièrement les tomates bien mûres, le concombre épluché, le poivron épépiné et l'oignon. Garder quelques petits dés de chaque légume pour la garniture.",
    "Mixer|Mixer les légumes avec l'ail, le vinaigre et du sel jusqu'à une texture très lisse, 2 minutes au moins.",
    "Émulsionner|Ajouter l'huile en filet en mixant encore : elle donne au gaspacho sa texture crémeuse et sa couleur orangée.",
    "Refroidir|Goûter, ajuster sel et vinaigre, puis réserver au moins 1 heure au réfrigérateur. Le froid atténue les saveurs : l'assaisonnement doit être un peu plus marqué qu'une soupe chaude.",
    "Servir|Bien froid, avec les petits dés de légumes, un filet d'huile et le basilic."
  ],
  tips: ["Le gaspacho n'a d'intérêt qu'avec des tomates de saison très mûres : hors saison, préférez une autre entrée.", "Passé au chinois, il devient parfaitement soyeux ; c'est facultatif."]
},
{
  id: "a02", name: "Œufs mimosa à la ciboulette et salade", category: "economique", course: "entree",
  diet: [T.SP, T.H, T.SL, T.SG, T.VG], equipments: ["base"], prepTime: 15, cookTime: 10, difficulty: 1,
  costPerPerson: 0.9, calories: 260, protein: 11,
  skills: ["Œuf dur sans cerne vert", "Garnir à la poche ou à la cuillère"],
  ingredients: [i("Œuf", 1.5, "pièce"), i("Mayonnaise", 15), i("Moutarde", 0.5, "càc"), i("Ciboulette", 3), i("Paprika doux", 0.1, "càc"), i("Salade verte", 20)],
  instructions: [
    "Œufs durs|Plonger les œufs à température ambiante dans l'eau bouillante et cuire exactement 10 minutes, puis les refroidir 5 minutes dans l'eau glacée. Trop cuit, le jaune prend un cerne vert et un goût soufré.",
    "Écaler|Écaler sous un filet d'eau froide, couper les œufs en deux dans la longueur et retirer les jaunes.",
    "Farce|Écraser finement les jaunes à la fourchette en gardant une cuillère de côté pour le décor. Mélanger avec la mayonnaise, la moutarde, la moitié de la ciboulette ciselée, sel et poivre.",
    "Garnir|Remplir les blancs à la cuillère ou à la poche, en dôme.",
    "Mimosa|Passer le jaune réservé à travers une passoire fine au-dessus des œufs : il tombe en petites boules jaunes, comme la fleur. Parsemer de ciboulette et d'une pointe de paprika. Servir sur la salade."
  ],
  tips: ["Des œufs de quelques jours s'écalent beaucoup plus facilement que des œufs du jour.", "Une mayonnaise maison (jaune, moutarde, huile) rend la farce plus fine ; elle se garde alors 24 heures seulement."]
},
{
  id: "a03", name: "Carottes râpées au citron, huile d'olive et persil", category: "vegan", course: "entree",
  diet: [T.SP, T.H, T.SL, T.SG, T.VG, T.VN], equipments: [], prepTime: 10, cookTime: 0, difficulty: 1,
  costPerPerson: 0.6, calories: 130, protein: 1,
  skills: ["Râper fin ou gros selon l'usage", "Faire mariner une crudité"],
  ingredients: [i("Carotte", 150), i("Citron", 0.25, "pièce"), i("Huile d'olive", 10, "ml"), i("Persil plat", 3), i("Cumin moulu", 0.1, "càc")],
  instructions: [
    "Râper|Éplucher les carottes et les râper avec la grille fine : plus fines, elles absorbent mieux la vinaigrette et deviennent plus tendres.",
    "Assaisonner|Mélanger le jus de citron avec du sel, la pointe de cumin, puis l'huile.",
    "Mariner|Verser sur les carottes, mélanger et laisser 10 minutes à température ambiante : le citron et le sel les attendrissent.",
    "Servir|Ajouter le persil ciselé au moment de servir."
  ],
  tips: ["Un zeste et un trait de jus d'orange remplacent bien une partie du citron, pour une version plus douce.", "Préparées trop à l'avance, elles rendent de l'eau : 2 heures maximum avant de servir."]
},
{
  id: "a04", name: "Caviar d'aubergine fumé au tahini (baba ganoush) et pita", category: "mediterraneen", course: "entree",
  diet: [T.SP, T.H, T.SL, T.VG, T.VN], equipments: ["four"], prepTime: 15, cookTime: 40, difficulty: 1,
  costPerPerson: 1.6, calories: 280, protein: 7,
  skills: ["Brûler la peau pour le goût fumé", "Égoutter une chair de légume", "Émulsion au tahini"],
  ingredients: [i("Aubergine", 250), i("Tahini", 15), i("Citron", 0.25, "pièce"), i("Ail", 0.5, "gousse"), i("Cumin moulu", 0.1, "càc"), i("Huile d'olive", 10, "ml"), i("Persil plat", 3), i("Pita", 0.5, "pièce")],
  instructions: [
    "Griller|Piquer l'aubergine entière, la poser sur une plaque et la passer sous le gril du four au maximum 30 à 40 minutes en la tournant toutes les 10 minutes. La peau doit être noire et la chair complètement effondrée : c'est ce qui donne le goût fumé.",
    "Égoutter|Ouvrir l'aubergine, récupérer la chair à la cuillère et la laisser égoutter 10 minutes dans une passoire : le jus amer et l'eau s'écoulent.",
    "Mélanger|Hacher la chair au couteau (pas au mixeur, qui la rend gluante), puis ajouter le tahini, le jus de citron, l'ail râpé, le cumin et du sel. Mélanger vivement : le tahini lie et rend la purée crémeuse.",
    "Servir|Étaler dans une assiette creuse, creuser un sillon, verser l'huile dedans et parsemer de persil. Servir avec la pita grillée en triangles."
  ],
  tips: ["Sur la flamme d'une gazinière, 10 minutes suffisent pour griller la peau : c'est la méthode la plus fumée.", "Sans tahini, avec seulement ail, citron et huile d'olive, vous obtenez le caviar d'aubergine provençal."]
},
{
  id: "a05", name: "Céleri rémoulade à la moutarde", category: "sain", course: "entree",
  diet: [T.SP, T.H, T.SL, T.SG, T.VG], equipments: [], prepTime: 15, cookTime: 0, difficulty: 1,
  costPerPerson: 0.8, calories: 220, protein: 2,
  skills: ["Tailler en julienne fine", "Sauce rémoulade"],
  ingredients: [i("Céleri-rave", 150), i("Citron", 0.25, "pièce"), i("Mayonnaise", 25), i("Moutarde", 1, "càc"), i("Persil plat", 3)],
  instructions: [
    "Éplucher|Retirer l'écorce épaisse du céleri-rave au couteau et couper la chair en quartiers.",
    "Râper|Râper avec une grille à julienne ou à gros trous, puis arroser immédiatement de jus de citron et mélanger : le céleri noircit très vite à l'air.",
    "Attendrir|Saler légèrement et laisser 10 minutes : le céleri perd sa raideur et un peu d'eau. Presser à la main.",
    "Rémoulade|Mélanger la mayonnaise avec la moutarde et du poivre. Elle doit piquer légèrement : c'est l'identité du plat.",
    "Servir|Mélanger le céleri et la sauce, ajouter le persil ciselé. Meilleur après 1 heure au frais."
  ],
  tips: ["Le céleri-rave cru est dur : râpé fin et salé quelques minutes, il devient tendre et absorbe la sauce.", "Pour une version plus légère, remplacez la moitié de la mayonnaise par du yaourt grec."]
},
{
  id: "a06", name: "Salade caprese : tomates, mozzarella, basilic et huile d'olive", category: "mediterraneen", course: "entree",
  diet: [T.SP, T.H, T.SG, T.VG], equipments: [], prepTime: 10, cookTime: 0, difficulty: 1,
  costPerPerson: 1.8, calories: 300, protein: 15,
  skills: ["Saler les tomates à l'avance", "Dresser une salade en alternance"],
  ingredients: [i("Tomate", 200), i("Mozzarella", 80), i("Basilic frais", 4), i("Huile d'olive", 15, "ml")],
  instructions: [
    "Tomates|Trancher les tomates à 1 cm, les saler légèrement et les laisser 10 minutes sur une assiette : le sel concentre leur goût et fait sortir un jus parfumé.",
    "Mozzarella|Égoutter la mozzarella, la trancher à la même épaisseur et la sortir du réfrigérateur 15 minutes avant : froide, elle n'a presque aucun goût.",
    "Dresser|Alterner tomates et mozzarella en les faisant se chevaucher, glisser les feuilles de basilic entre elles.",
    "Assaisonner|Arroser du jus des tomates et de l'huile d'olive, poivrer. Saler légèrement la mozzarella."
  ],
  tips: ["La caprese traditionnelle n'a pas de vinaigre balsamique : l'huile d'olive suffit avec de bonnes tomates.", "Hors saison, des tomates cerises coupées en deux sont plus goûteuses que de grosses tomates fades."]
},
{
  id: "a07", name: "Rouleaux de printemps aux crevettes, herbes et sauce nuoc-mâm", category: "sain", course: "entree",
  diet: [T.SP, T.SL, T.SG], equipments: ["base"], prepTime: 30, cookTime: 5, difficulty: 2,
  costPerPerson: 2.5, calories: 260, protein: 16,
  skills: ["Réhydrater une galette de riz", "Rouler serré", "Nuoc-mâm préparé (nuoc cham)"],
  ingredients: [i("Galettes de riz", 2, "pièce"), i("Crevettes décortiquées", 60), i("Nouilles de riz", 20), i("Salade verte", 15), i("Carotte", 30), i("Concombre", 30), i("Menthe fraîche", 3), i("Coriandre fraîche", 3), i("Sauce nuoc-mâm", 1, "càc"), i("Citron vert", 0.25, "pièce"), i("Sucre", 1, "càc"), i("Ail", 0.25, "gousse")],
  instructions: [
    "Garniture|Cuire les crevettes 2 minutes dans l'eau frémissante salée, les refroidir et les couper en deux dans l'épaisseur. Tremper les nouilles 5 minutes dans l'eau très chaude, rincer à l'eau froide. Tailler carotte et concombre en fins bâtonnets.",
    "Sauce|Dissoudre le sucre dans 2 cuillères à soupe d'eau tiède, ajouter le nuoc-mâm, le jus de citron vert et l'ail haché. Elle doit être à la fois salée, sucrée et acide.",
    "Réhydrater|Plonger une galette de riz 5 à 10 secondes dans l'eau tiède : elle doit être encore un peu ferme, elle finit de s'assouplir sur le plan de travail. Trop trempée, elle se déchire.",
    "Garnir|Poser sur le tiers inférieur une feuille de salade, un peu de nouilles, de carotte, de concombre et d'herbes. Disposer les demi-crevettes, face rose vers le bas, juste au-dessus.",
    "Rouler|Rabattre le bas sur la garniture, replier les côtés, puis rouler en serrant : les crevettes apparaissent par transparence.",
    "Servir|Aussitôt, ou sous un torchon humide jusqu'à 2 heures, avec la sauce."
  ],
  tips: ["Travaillez sur une planche légèrement humide plutôt que sèche : la galette ne colle pas.", "La galette de riz ne contient que du riz, de l'eau et du sel : vérifiez la liste d'ingrédients, certaines marques ajoutent du tapioca, jamais de blé."]
}
);

RECIPES.push(
{
  id: "a08", name: "Muhammara : crème de poivrons rôtis aux noix et à la mélasse de grenade, pita", category: "vegan", course: "entree",
  diet: [T.SP, T.H, T.SL, T.VG, T.VN], equipments: ["four", "mixeur"], prepTime: 15, cookTime: 25, difficulty: 1,
  costPerPerson: 2.06, calories: 330, protein: 7,
  skills: ["Rôtir et peler des poivrons", "Torréfier des fruits secs", "Tartinade mixée à texture"],
  ingredients: [i("Poivron rouge", 0.75, "pièce"), i("Noix", 25), i("Chapelure", 10), i("Mélasse de grenade", 1, "càc"), i("Cumin moulu", 0.25, "càc"), i("Piment d'Espelette", 0.25, "càc"), i("Ail", 0.5, "gousse"), i("Citron", 0.25, "pièce"), i("Huile d'olive", 15, "ml"), i("Pita", 1, "pièce")],
  instructions: [
    "Rôtir les poivrons|Préchauffer le four à 230 °C. Rôtir les poivrons entiers 25 minutes en les retournant à mi-cuisson, jusqu'à ce que la peau soit noircie et cloquée. Les enfermer 10 minutes dans un saladier couvert : la vapeur décolle la peau.",
    "Peler|Retirer la peau, les graines et le pédoncule, sans rincer les poivrons : on perdrait leur jus et leur goût fumé.",
    "Torréfier|Faire griller les noix 3 minutes dans une poêle sèche en remuant, jusqu'à ce qu'elles sentent bon.",
    "Mixer|Mixer les poivrons avec les noix (en garder quelques-unes pour le décor), la chapelure, la mélasse de grenade, le cumin, le piment, l'ail, le jus de citron, la moitié de l'huile et du sel. La texture doit rester légèrement granuleuse.",
    "Servir|Étaler dans une assiette creuse, tracer un sillon à la cuillère, arroser du reste d'huile et parsemer des noix réservées. Servir avec la pita grillée en triangles."
  ],
  tips: ["La mélasse de grenade apporte l'acidité sucrée qui fait la muhammara ; un trait de vinaigre balsamique et une pointe de sucre s'en approchent.", "Elle se garde 4 jours au frais et gagne en goût après une nuit."]
},
{
  id: "a09", name: "Rillettes de sardines au citron et à la ciboulette, tartines grillées", category: "economique", course: "entree",
  diet: [T.SP, T.H], equipments: ["base"], prepTime: 10, cookTime: 3, difficulty: 1,
  costPerPerson: 1.75, calories: 330, protein: 17,
  skills: ["Tartinade de poisson en conserve", "Équilibrer gras et acidité"],
  ingredients: [i("Sardines (boîte)", 60), i("Fromage blanc", 25), i("Citron", 0.25, "pièce"), i("Échalote", 0.25, "pièce"), i("Ciboulette", 3), i("Piment d'Espelette", 0.1, "càc"), i("Pain de campagne", 2, "tranche")],
  instructions: [
    "Égoutter|Égoutter les sardines et retirer l'arête centrale si elle est grosse : les petites arêtes se mangent et sont riches en calcium.",
    "Écraser|Écraser les sardines à la fourchette avec le fromage blanc, le zeste et le jus du citron, l'échalote très finement hachée, la ciboulette ciselée et le piment. Poivrer, goûter avant de saler.",
    "Reposer|Si possible, laisser 15 minutes au frais : les saveurs se mélangent.",
    "Servir|Griller les tranches de pain et les servir avec les rillettes, ou en tartines déjà garnies."
  ],
  tips: ["Des sardines à l'huile d'olive donnent des rillettes plus fondantes : gardez une cuillère de leur huile dans le mélange.", "Le même principe marche avec du maquereau ou du thon en conserve."]
},
{
  id: "a10", name: "Œufs cocotte aux champignons et à la crème, mouillettes", category: "economique", course: "entree",
  diet: [T.SP, T.H, T.VG], equipments: ["base", "four"], prepTime: 10, cookTime: 15, difficulty: 1,
  costPerPerson: 1.2, calories: 330, protein: 14,
  skills: ["Cuisson au bain-marie", "Champignons sautés à sec"],
  ingredients: [i("Œuf", 1, "pièce"), i("Crème fraîche épaisse", 25), i("Champignons de Paris", 50), i("Échalote", 0.25, "pièce"), i("Beurre", 5), i("Ciboulette", 2), i("Muscade", 0.1, "càc"), i("Pain de campagne", 1, "tranche")],
  instructions: [
    "Champignons|Préchauffer le four à 180 °C et faire chauffer de l'eau. Faire revenir l'échalote ciselée et les champignons en petits dés dans le beurre 5 minutes, jusqu'à ce que leur eau se soit évaporée. Saler.",
    "Garnir|Beurrer un ramequin par personne, y mettre les champignons et la moitié de la crème. Casser l'œuf par-dessus sans crever le jaune, ajouter le reste de crème autour du jaune, saler le blanc, poivrer et râper une pointe de muscade.",
    "Bain-marie|Poser les ramequins dans un plat, verser de l'eau chaude jusqu'à mi-hauteur et enfourner 10 à 12 minutes : le blanc doit être pris et le jaune encore tremblotant.",
    "Mouillettes|Pendant ce temps, griller le pain et le couper en bâtonnets.",
    "Servir|Parsemer de ciboulette et servir aussitôt avec les mouillettes."
  ],
  tips: ["Le bain-marie cuit l'œuf en douceur : sans lui, le blanc durcit sur les bords avant que le centre soit pris.", "Sortez les ramequins une minute avant la cuisson idéale : ils continuent de cuire hors du four."]
}
);

/* ---------- PETIT-DÉJEUNER ---------- */
RECIPES.push(
{
  id: "b01", name: "Pancakes moelleux, fruits rouges et sirop d'érable", category: "economique", course: "petit-dejeuner",
  diet: [T.SP, T.H, T.VG], equipments: ["base"], prepTime: 10, cookTime: 15, difficulty: 1,
  costPerPerson: 1.3, calories: 480, protein: 12,
  skills: ["Ne pas trop mélanger une pâte levée", "Cuisson à la poêle à sec"],
  ingredients: [i("Farine de blé", 60), i("Levure chimique", 0.6, "càc"), i("Sucre", 8), i("Œuf", 0.5, "pièce"), i("Lait", 75, "ml"), i("Beurre", 10), i("Fruits rouges surgelés", 50), i("Sirop d'érable", 2, "càc")],
  instructions: [
    "Sec et liquide|Mélanger la farine, la levure, le sucre et une pincée de sel dans un saladier. Dans un bol, battre l'œuf avec le lait et le beurre fondu tiédi.",
    "Mélanger juste assez|Verser le liquide sur les ingrédients secs et mélanger à la cuillère jusqu'à ce qu'il n'y ait plus de farine visible, pas plus. Il reste quelques grumeaux : c'est voulu. Trop travaillée, la pâte donne des pancakes plats et caoutchouteux.",
    "Repos|Laisser reposer 5 minutes : la levure commence à agir et la pâte gonfle légèrement.",
    "Cuire|Chauffer une poêle antiadhésive à feu moyen, sans matière grasse ou presque. Verser une petite louche de pâte (3 pancakes par personne). Retourner quand des bulles éclatent à la surface et que les bords paraissent secs, environ 2 minutes, puis 1 minute de l'autre côté.",
    "Servir|Empiler, ajouter les fruits rouges décongelés et le sirop d'érable."
  ],
  tips: ["Le premier pancake sert de test : si le dessous brunit avant que les bulles apparaissent, baissez le feu.", "La pâte se prépare la veille et se garde au réfrigérateur ; elle sera un peu moins aérée."]
},
{
  id: "b02", name: "Porridge crémeux aux flocons d'avoine, pomme poêlée et cannelle", category: "sain", course: "petit-dejeuner",
  diet: [T.SP, T.H, T.VG], equipments: ["base"], prepTime: 5, cookTime: 10, difficulty: 1,
  costPerPerson: 0.9, calories: 420, protein: 14,
  skills: ["Cuisson lente d'une céréale", "Poêler un fruit"],
  ingredients: [i("Flocons d'avoine", 50), i("Lait", 200, "ml"), i("Pomme", 0.5, "pièce"), i("Cannelle", 0.25, "càc"), i("Miel", 1, "càc"), i("Noix", 10)],
  instructions: [
    "Cuire|Verser les flocons et le lait dans une casserole avec une pincée de sel. Porter doucement à frémissement et cuire 5 à 6 minutes à feu doux en remuant souvent : l'amidon de l'avoine épaissit le lait et le rend crémeux.",
    "Pomme|Pendant ce temps, couper la pomme en petits dés et la poêler 3 minutes dans une poêle chaude avec la cannelle, jusqu'à ce qu'elle soit tendre et dorée.",
    "Ajuster|Le porridge épaissit en refroidissant : ajouter un trait de lait si besoin pour qu'il reste coulant.",
    "Servir|Dans un bol, avec la pomme, le miel et les noix concassées."
  ],
  tips: ["La pincée de sel ne se sent pas mais fait ressortir le goût de l'avoine et du lait.", "Les flocons trempés la veille dans le lait (overnight oats) se mangent froids sans cuisson."]
},
{
  id: "b03", name: "Granola maison aux amandes et sirop d'érable, yaourt et fruits rouges", category: "sain", course: "petit-dejeuner",
  diet: [T.SP, T.H, T.VG], equipments: ["four"], prepTime: 10, cookTime: 30, difficulty: 1,
  costPerPerson: 1.2, calories: 430, protein: 17,
  skills: ["Torréfier des céréales au four", "Former des grappes croustillantes"],
  ingredients: [i("Flocons d'avoine", 35), i("Amandes", 8), i("Graines de courge", 4), i("Sirop d'érable", 2, "càc"), i("Huile neutre", 5, "ml"), i("Cannelle", 0.1, "càc"), i("Yaourt grec", 125), i("Fruits rouges surgelés", 50)],
  instructions: [
    "Mélanger|Préchauffer le four à 150 °C. Mélanger les flocons, les amandes concassées, les graines, la cannelle et une pincée de sel. Ajouter le sirop d'érable et l'huile, mélanger jusqu'à ce que tout soit enrobé.",
    "Étaler|Étaler en couche fine et serrée sur une plaque couverte de papier cuisson, en tassant avec le dos d'une cuillère : c'est ce qui crée les grappes.",
    "Cuire|Cuire 25 à 30 minutes jusqu'à une couleur dorée, en retournant les bords vers le centre à mi-cuisson sans tout émietter. Une température basse dore sans brûler le sucre.",
    "Refroidir|Laisser refroidir complètement sur la plaque sans y toucher : le granola durcit et croustille en refroidissant. Casser en morceaux.",
    "Servir|Sur le yaourt, avec les fruits rouges. Le reste se garde 3 semaines dans un bocal fermé."
  ],
  tips: ["Préparez-en 5 ou 6 portions d'un coup : le temps de four est le même, et c'est l'idéal en batch cooking.", "Ajoutez fruits secs ou pépites de chocolat après la cuisson : au four, ils brûlent ou durcissent."]
},
{
  id: "b04", name: "Pain perdu doré à la cannelle", category: "economique", course: "petit-dejeuner",
  diet: [T.SP, T.H, T.VG], equipments: ["base"], prepTime: 5, cookTime: 8, difficulty: 1,
  costPerPerson: 0.9, calories: 430, protein: 14,
  skills: ["Imbiber sans détremper", "Dorer au beurre à feu moyen"],
  ingredients: [i("Pain de campagne", 2, "tranche"), i("Œuf", 1, "pièce"), i("Lait", 80, "ml"), i("Sucre", 10), i("Cannelle", 0.25, "càc"), i("Beurre", 10)],
  instructions: [
    "Appareil|Battre l'œuf avec le lait, la moitié du sucre, la cannelle et une pincée de sel dans une assiette creuse.",
    "Imbiber|Tremper les tranches de pain rassis 20 à 30 secondes par face : le cœur doit être imbibé sans que la tranche se déchire. Un pain frais boit trop vite et s'effondre.",
    "Dorer|Faire fondre le beurre à feu moyen. Quand il mousse, poser les tranches et cuire 3 minutes par face jusqu'à une croûte dorée. Saupoudrer le reste du sucre sur le dessus juste avant de retourner : il caramélise.",
    "Servir|Aussitôt, nature, avec des fruits ou un filet de miel."
  ],
  tips: ["Le pain perdu est né pour utiliser le pain rassis : un pain de deux jours donne le meilleur résultat.", "Feu trop fort, l'extérieur brûle avant que le cœur soit cuit : il doit rester crémeux, pas liquide."]
},
{
  id: "b05", name: "Banana bread aux bananes très mûres", category: "economique", course: "petit-dejeuner",
  diet: [T.SP, T.H, T.VG], equipments: ["four"], prepTime: 15, cookTime: 55, difficulty: 1,
  costPerPerson: 0.6, calories: 260, protein: 4,
  skills: ["Méthode du mélange en deux temps", "Tester la cuisson d'un cake"],
  ingredients: [i("Banane", 0.4, "pièce"), i("Beurre", 9), i("Sucre", 12), i("Œuf", 0.15, "pièce"), i("Farine de blé", 25), i("Levure chimique", 0.3, "càc"), i("Cannelle", 0.1, "càc")],
  instructions: [
    "Préparer|Préchauffer le four à 175 °C. Beurrer et fariner un moule à cake (un cake fait 8 tranches).",
    "Bananes|Écraser les bananes à la fourchette en purée grossière : plus elles sont tachetées de noir, plus elles sont sucrées et parfumées.",
    "Mélange humide|Ajouter le beurre fondu tiédi, le sucre et l'œuf battu, mélanger.",
    "Mélange sec|Incorporer la farine, la levure, la cannelle et une pincée de sel en mélangeant juste jusqu'à disparition de la farine : trop travaillée, la pâte devient élastique et le cake se creuse.",
    "Cuire|Verser dans le moule et cuire 50 à 60 minutes. Si le dessus colore trop vite, le couvrir de papier aluminium à mi-cuisson. Une lame plantée au centre doit ressortir sèche ou avec quelques miettes humides.",
    "Refroidir|Laisser 10 minutes dans le moule puis démouler sur une grille. Il se tranche mieux complètement refroidi."
  ],
  tips: ["Les bananes noires dont personne ne veut sont les meilleures pour cette recette ; elles se congèlent épluchées en attendant.", "Il se garde 4 jours emballé et se congèle en tranches, à griller directement le matin."]
}
);

RECIPES.push(
{
  id: "b06", name: "Dutch baby : pancake soufflé au four, citron et fruits rouges", category: "economique", course: "petit-dejeuner",
  diet: [T.SP, T.H, T.VG], equipments: ["four"], prepTime: 5, cookTime: 20, difficulty: 1,
  costPerPerson: 1.27, calories: 420, protein: 15,
  skills: ["Pâte soufflée au four", "Choc thermique plat brûlant"],
  ingredients: [i("Œuf", 1.5, "pièce"), i("Farine de blé", 35), i("Lait", 90, "ml"), i("Sucre", 2, "càc"), i("Beurre", 12), i("Citron", 0.25, "pièce"), i("Fruits rouges surgelés", 50)],
  instructions: [
    "Four|Préchauffer le four à 220 °C avec à l'intérieur une poêle allant au four ou un plat à gratin (environ 20 cm pour deux personnes) : il doit être brûlant.",
    "Pâte|Fouetter vivement ou mixer les œufs, la farine, le lait, la moitié du sucre et une pincée de sel jusqu'à une pâte lisse et mousseuse. Elle doit être à température ambiante.",
    "Cuire|Sortir le plat chaud, y faire fondre le beurre en le faisant tourner, verser aussitôt la pâte et enfourner 18 à 20 minutes sans ouvrir la porte : le pancake gonfle de façon spectaculaire et les bords montent en dorant.",
    "Servir|Il retombe en quelques minutes, c'est normal. Servir immédiatement avec le jus de citron, le reste du sucre et les fruits rouges décongelés."
  ],
  tips: ["C'est le choc entre le plat brûlant et une pâte riche en œufs qui crée la vapeur et fait gonfler le pancake : dans un plat froid, on obtient une crêpe épaisse.", "Version salée : sans sucre, avec du fromage râpé, du jambon de dinde et des herbes."]
}
);

/* ---------- DESSERTS ---------- */
RECIPES.push(
{
  id: "d01", name: "Crêpes fines au beurre, sucre et citron", category: "economique", course: "dessert",
  diet: [T.SP, T.H, T.VG], equipments: ["base"], prepTime: 10, cookTime: 25, difficulty: 1,
  costPerPerson: 0.8, calories: 390, protein: 12,
  skills: ["Pâte à crêpes sans grumeaux", "Étaler une crêpe fine"],
  ingredients: [i("Farine de blé", 60), i("Œuf", 1, "pièce"), i("Lait", 125, "ml"), i("Beurre", 12), i("Sucre", 10), i("Citron", 0.25, "pièce")],
  instructions: [
    "Pâte|Mettre la farine et une pincée de sel dans un saladier, creuser un puits, y casser les œufs et commencer à fouetter au centre. Verser le lait petit à petit en fouettant : la pâte reste épaisse et lisse au début, ce qui évite les grumeaux. Finir avec la moitié du beurre fondu.",
    "Repos|Laisser reposer au moins 30 minutes (idéalement 1 heure) : la farine s'hydrate et les crêpes seront plus souples et moins cassantes.",
    "Poêle|Chauffer une poêle antiadhésive à feu moyen-vif et la graisser au papier absorbant imbibé du reste de beurre fondu.",
    "Cuire|Verser une petite louche de pâte en tournant aussitôt la poêle pour couvrir le fond d'une couche très fine. Cuire 1 minute jusqu'à ce que les bords dorent, retourner et cuire 30 secondes.",
    "Servir|Saupoudrer de sucre, arroser de quelques gouttes de citron, plier en quatre."
  ],
  tips: ["Si la pâte est trop épaisse après le repos, ajoutez un peu de lait : elle doit avoir la consistance d'une crème liquide.", "Empilées sur une assiette posée sur une casserole d'eau frémissante et couvertes, les crêpes restent chaudes et souples."]
},
{
  id: "d02", name: "Mousse au chocolat noir", category: "economique", course: "dessert",
  diet: [T.SP, T.H, T.SG, T.VG], equipments: ["base"], prepTime: 20, cookTime: 5, difficulty: 2,
  costPerPerson: 0.8, calories: 310, protein: 9,
  skills: ["Fondre du chocolat au bain-marie", "Monter des blancs en neige", "Incorporer sans casser les blancs"],
  ingredients: [i("Chocolat noir pâtissier", 35), i("Œuf", 1, "pièce"), i("Sucre", 3)],
  instructions: [
    "Fondre|Faire fondre le chocolat en morceaux au bain-marie, dans un bol posé sur une casserole d'eau frémissante sans que le fond touche l'eau. Remuer doucement, retirer dès qu'il est lisse et le laisser tiédir 5 minutes.",
    "Séparer|Séparer les blancs des jaunes. La moindre trace de jaune dans les blancs les empêche de monter.",
    "Jaunes|Incorporer les jaunes un par un au chocolat tiède en mélangeant : le mélange épaissit et devient brillant.",
    "Blancs|Monter les blancs avec une pincée de sel. Quand ils sont mousseux, ajouter le sucre et fouetter jusqu'à des blancs fermes et brillants qui forment un bec au bout du fouet.",
    "Incorporer|Mélanger un tiers des blancs au chocolat énergiquement pour l'assouplir, puis ajouter le reste en soulevant délicatement à la spatule, du centre vers les bords, en tournant le bol. S'arrêter dès qu'il n'y a plus de traînées blanches.",
    "Prendre|Répartir en ramequins et réserver au moins 4 heures au réfrigérateur."
  ],
  tips: ["Un chocolat à 60-70 % de cacao donne une mousse équilibrée ; au-delà, elle devient amère et ferme.", "La mousse contient des œufs crus : à éviter pour les femmes enceintes, les jeunes enfants et les personnes fragiles. Utilisez des œufs très frais et consommez-la sous 24 heures."]
},
{
  id: "d03", name: "Tiramisu au café, mascarpone et cacao", category: "mediterraneen", course: "dessert",
  diet: [T.SP, T.H, T.VG], equipments: [], prepTime: 25, cookTime: 0, difficulty: 2,
  costPerPerson: 1.4, calories: 420, protein: 9,
  skills: ["Crème au mascarpone", "Imbiber des biscuits juste ce qu'il faut", "Montage en couches"],
  ingredients: [i("Mascarpone", 42), i("Œuf", 0.5, "pièce"), i("Sucre", 12), i("Biscuits cuillère", 4, "pièce"), i("Café soluble", 1, "càc"), i("Cacao en poudre", 0.5, "càc")],
  instructions: [
    "Café|Dissoudre le café dans {50 ml} d'eau chaude et le laisser refroidir complètement : chaud, il ferait fondre la crème.",
    "Crème|Séparer les œufs. Fouetter les jaunes avec le sucre 2 à 3 minutes jusqu'à ce que le mélange blanchisse et épaississe, puis incorporer le mascarpone au fouet jusqu'à une crème lisse.",
    "Blancs|Monter les blancs en neige ferme avec une pincée de sel et les incorporer délicatement à la crème à la spatule, en soulevant.",
    "Biscuits|Tremper chaque biscuit 1 seconde par face dans le café : il doit être imbibé en surface et rester ferme au centre. Trop trempé, il se transforme en bouillie au fond du plat.",
    "Monter|Dans un plat ou des verres : une couche de biscuits, une couche de crème, à nouveau biscuits et crème. Lisser le dessus.",
    "Repos|Couvrir et réserver au moins 6 heures, idéalement une nuit. Saupoudrer de cacao au tamis juste avant de servir, sinon il prend l'humidité et fonce."
  ],
  tips: ["Le repos n'est pas facultatif : c'est pendant ces heures que les biscuits s'attendrissent et que la crème se raffermit.", "Contient des œufs crus : à éviter pour les femmes enceintes, les jeunes enfants et les personnes fragiles. Utilisez des œufs très frais."]
},
{
  id: "d04", name: "Riz au lait à la vanille, cuisson lente", category: "economique", course: "dessert",
  diet: [T.SP, T.H, T.SG, T.VG], equipments: ["base"], prepTime: 5, cookTime: 40, difficulty: 1,
  costPerPerson: 0.7, calories: 310, protein: 9,
  skills: ["Cuisson lente dans le lait", "Infuser une gousse de vanille"],
  ingredients: [i("Riz rond", 25), i("Lait", 250, "ml"), i("Sucre", 20), i("Gousse de vanille", 0.15, "pièce")],
  instructions: [
    "Blanchir le riz|Verser le riz dans une casserole d'eau bouillante 2 minutes, puis l'égoutter : on retire l'amidon de surface qui ferait attacher et coller.",
    "Infuser|Porter le lait à frémissement avec la gousse de vanille fendue et grattée.",
    "Cuire|Ajouter le riz et une pincée de sel, baisser à feu très doux et cuire 35 à 40 minutes à petit frémissement, sans couvrir, en remuant régulièrement surtout à la fin : le lait ne doit jamais bouillir fort ni attacher au fond.",
    "Sucrer|Ajouter le sucre seulement à la fin, quand le riz est tendre : sucré trop tôt, le grain cuit mal. Le riz doit être fondant et le mélange encore coulant, car il épaissit beaucoup en refroidissant.",
    "Servir|Retirer la gousse. Tiède ou froid, nature ou avec un caramel ou une compote."
  ],
  tips: ["Le riz rond (dit à dessert) libère son amidon et donne le crémeux ; un riz long reste en grains séparés.", "La gousse rincée et séchée se glisse dans un bocal de sucre : il prend le parfum de la vanille."]
},
{
  id: "d05", name: "Tarte fine aux pommes sur pâte feuilletée", category: "economique", course: "dessert",
  diet: [T.SP, T.H, T.VG], equipments: ["four"], prepTime: 15, cookTime: 25, difficulty: 1,
  costPerPerson: 0.9, calories: 330, protein: 3,
  skills: ["Trancher finement et régulièrement", "Cuire une pâte feuilletée bien dorée dessous"],
  ingredients: [i("Pâte feuilletée", 0.25, "pièce"), i("Pomme", 1, "pièce"), i("Beurre", 8), i("Sucre", 8), i("Cannelle", 0.1, "càc")],
  instructions: [
    "Préparer|Préchauffer le four à 200 °C avec une plaque à l'intérieur. Dérouler la pâte sur du papier cuisson et la piquer à la fourchette, en laissant une bordure de 1 cm sans la piquer : elle gonflera autour des pommes.",
    "Trancher|Éplucher les pommes, retirer le cœur et les couper en lamelles de 2 à 3 mm, toutes de la même épaisseur pour qu'elles cuisent ensemble.",
    "Garnir|Disposer les lamelles en rosace ou en rangées qui se chevauchent largement. Badigeonner de beurre fondu, saupoudrer de sucre et de cannelle.",
    "Cuire|Glisser la tarte sur son papier sur la plaque chaude : le dessous cuit d'un coup et ne reste pas pâle. Cuire 25 minutes jusqu'à ce que les bords de pommes caramélisent.",
    "Servir|Tiède. Un peu de confiture d'abricot chauffée et étalée au pinceau la fait briller comme en pâtisserie."
  ],
  tips: ["Choisissez des pommes qui se tiennent à la cuisson : golden, reine des reinettes, pink lady.", "La plaque préchauffée est l'astuce qui évite le fond de tarte mou."]
},
{
  id: "d06", name: "Clafoutis aux cerises", category: "economique", course: "dessert",
  diet: [T.SP, T.H, T.VG], equipments: ["four"], prepTime: 15, cookTime: 40, difficulty: 1,
  costPerPerson: 1.2, calories: 290, protein: 7,
  skills: ["Appareil à flan", "Cuire une crème prise au four"],
  ingredients: [i("Cerises", 85), i("Œuf", 0.5, "pièce"), i("Sucre", 17), i("Farine de blé", 13), i("Lait", 50, "ml"), i("Beurre", 4)],
  instructions: [
    "Moule|Préchauffer le four à 180 °C. Beurrer généreusement un plat (un plat de 24 cm pour 6) et le saupoudrer d'un peu de sucre.",
    "Cerises|Laver et équeuter les cerises. La tradition limousine les garde avec leur noyau : il parfume le flan d'une note d'amande et les cerises rendent moins de jus. Les répartir en une couche dans le plat.",
    "Appareil|Fouetter les œufs avec le sucre, ajouter la farine et une pincée de sel, puis le lait progressivement jusqu'à une pâte lisse et fluide.",
    "Cuire|Verser sur les cerises et cuire 35 à 40 minutes. Le clafoutis gonfle, dore, et le centre est juste pris : une lame en ressort sans pâte liquide.",
    "Servir|Tiède ou froid, saupoudré de sucre. Il retombe en refroidissant, c'est normal."
  ],
  tips: ["Prévenez vos convives s'il y a des noyaux.", "Hors saison, des cerises surgelées (sans décongeler) ou des abricots, poires ou prunes conviennent ; ce n'est alors plus un clafoutis mais une flognarde."]
},
{
  id: "d07", name: "Fondant au chocolat", category: "economique", course: "dessert",
  diet: [T.SP, T.H, T.VG], equipments: ["base", "four"], prepTime: 15, cookTime: 22, difficulty: 1,
  costPerPerson: 0.8, calories: 380, protein: 5,
  skills: ["Fondre chocolat et beurre", "Sortir un gâteau encore fondant"],
  ingredients: [i("Chocolat noir pâtissier", 25), i("Beurre", 19), i("Sucre", 19), i("Œuf", 0.5, "pièce"), i("Farine de blé", 6)],
  instructions: [
    "Préparer|Préchauffer le four à 180 °C. Beurrer et fariner un moule de 22 cm (8 parts).",
    "Fondre|Faire fondre le chocolat et le beurre en morceaux au bain-marie, ou au micro-ondes par tranches de 30 secondes en remuant entre chaque. Laisser tiédir.",
    "Pâte|Fouetter les œufs avec le sucre 1 minute, ajouter le chocolat fondu, puis la farine et une pincée de sel. Mélanger juste jusqu'à ce que la pâte soit lisse.",
    "Cuire|Verser dans le moule et cuire 20 à 22 minutes. Les bords sont pris, le centre tremble encore légèrement : une lame plantée au centre ressort avec une trace de pâte humide.",
    "Refroidir|Laisser tiédir 15 minutes avant de démouler : chaud, il se casse. Il se raffermit en refroidissant et devient fondant."
  ],
  tips: ["Le temps de cuisson fait tout : deux minutes de trop et le fondant devient un gâteau sec.", "Il est encore meilleur le lendemain, à température ambiante."]
},
{
  id: "d08", name: "Panna cotta vanille à l'agar-agar, coulis de fruits rouges", category: "sain", course: "dessert",
  diet: [T.SP, T.H, T.SG, T.VG], equipments: ["base"], prepTime: 10, cookTime: 5, difficulty: 2,
  costPerPerson: 1.3, calories: 380, protein: 3,
  skills: ["Gélifier à l'agar-agar", "Coulis de fruits"],
  ingredients: [i("Crème liquide 30 %", 100, "ml"), i("Lait", 25, "ml"), i("Sucre", 18), i("Gousse de vanille", 0.15, "pièce"), i("Agar-agar", 0.5), i("Fruits rouges surgelés", 60), i("Citron", 0.1, "pièce")],
  instructions: [
    "Infuser|Porter la crème et le lait à frémissement avec les deux tiers du sucre et la gousse de vanille fendue et grattée. Couper le feu, couvrir et laisser infuser 10 minutes. Retirer la gousse.",
    "Gélifier|Délayer l'agar-agar dans la crème froide ou tiède en fouettant (environ 2 g pour 500 ml de liquide), puis porter à ébullition et laisser bouillir 1 minute en fouettant : l'agar-agar ne gélifie qu'après avoir bouilli.",
    "Mouler|Verser dans des verrines ou des ramequins et réserver 2 heures au réfrigérateur : la crème prend en refroidissant.",
    "Coulis|Chauffer les fruits rouges avec le reste du sucre 5 minutes, ajouter quelques gouttes de citron, mixer ou écraser et passer au tamis pour retirer les pépins. Laisser refroidir.",
    "Servir|Napper de coulis au moment de servir."
  ],
  tips: ["L'agar-agar, d'origine végétale, remplace la gélatine (souvent de porc) : la panna cotta devient végétarienne et halal.", "Il gélifie plus fermement que la gélatine : ne dépassez pas la dose, sinon la texture devient cassante au lieu de tremblante."]
},
{
  id: "d09", name: "Crumble aux pommes et à la cannelle", category: "economique", course: "dessert",
  diet: [T.SP, T.H, T.VG], equipments: ["four"], prepTime: 15, cookTime: 35, difficulty: 1,
  costPerPerson: 0.9, calories: 400, protein: 3,
  skills: ["Sabler une pâte à la main", "Fruits cuits sous une croûte"],
  ingredients: [i("Pomme", 1.5, "pièce"), i("Farine de blé", 25), i("Beurre", 25), i("Sucre", 25), i("Cannelle", 0.25, "càc"), i("Citron", 0.1, "pièce")],
  instructions: [
    "Pommes|Préchauffer le four à 180 °C. Éplucher les pommes et les couper en cubes de 2 cm, les mélanger avec la cannelle, quelques gouttes de citron et un tiers du sucre. Les étaler dans un plat.",
    "Sabler|Mélanger du bout des doigts la farine, le reste du sucre, une pincée de sel et le beurre froid en dés, en frottant comme pour émietter, jusqu'à obtenir un sable avec des grumeaux de la taille d'un petit pois. Ne pas pétrir : la pâte deviendrait une croûte compacte.",
    "Couvrir|Répartir la pâte sablée sur les pommes sans tasser.",
    "Cuire|Cuire 30 à 35 minutes : le dessus est doré et croustillant, le jus des pommes bouillonne sur les bords.",
    "Servir|Tiède, avec une cuillère de crème fraîche ou de yaourt."
  ],
  tips: ["Le beurre doit rester froid : fondu, il donne une pâte grasse qui ne croustille pas.", "Remplacez un tiers de la farine par des flocons d'avoine ou de la poudre d'amande pour un crumble plus croquant."]
}
);

RECIPES.push(
{
  id: "d10", name: "Galette des rois à la frangipane", category: "economique", course: "dessert",
  diet: [T.SP, T.H, T.VG], equipments: ["four"], prepTime: 25, cookTime: 35, difficulty: 2,
  costPerPerson: 0.9, calories: 480, protein: 8,
  skills: ["Crème d'amande", "Souder et chiqueter une pâte feuilletée", "Dorer et rayer"],
  ingredients: [i("Pâte feuilletée", 0.25, "pièce"), i("Poudre d'amande", 15), i("Beurre", 12), i("Sucre", 12), i("Œuf", 0.35, "pièce")],
  instructions: [
    "Crème d'amande|Travailler le beurre mou avec le sucre à la spatule jusqu'à une pommade, ajouter la poudre d'amande puis l'œuf battu, en gardant un peu d'œuf pour la dorure. Mélanger sans fouetter : trop d'air fait gonfler la crème, qui déborde à la cuisson.",
    "Monter|Les quantités donnent deux rouleaux de pâte pour 8 parts. Poser un rouleau sur une plaque couverte de papier cuisson, étaler la crème au centre en laissant 3 cm de bord libre et cacher la fève près du bord, jamais au centre où le couteau tomberait dessus.",
    "Souder|Mouiller le bord libre au pinceau, couvrir du second rouleau, chasser l'air et appuyer fermement pour souder. Rayer le dessus en rosace du dos d'un couteau et chiqueter le bord. Réserver 30 minutes au frais : une pâte froide gonfle mieux et ne se rétracte pas.",
    "Dorer et cuire|Préchauffer le four à 200 °C. Dorer le dessus avec l'œuf réservé, percer un petit trou au centre pour laisser sortir la vapeur et enfourner 30 à 35 minutes, jusqu'à ce que la galette soit bien dorée, dessous compris.",
    "Servir|Servir tiède. Le plus jeune se glisse sous la table et désigne à qui va chaque part."
  ],
  tips: ["Une galette cuit plus longtemps qu'on ne le croit : pâle, elle est encore pâteuse dessous. Soulevez-la pour vérifier.", "Un sirop de sucre (sucre et eau à parts égales, bouillis 1 minute) passé au pinceau à la sortie du four la fait briller comme en pâtisserie."]
},
{
  id: "d11", name: "Poires pochées aux épices (vanille, cannelle, badiane), sauce chocolat", category: "economique", course: "dessert",
  diet: [T.SP, T.H, T.SG, T.VG], equipments: ["base"], prepTime: 10, cookTime: 30, difficulty: 1,
  costPerPerson: 1.8, calories: 330, protein: 3,
  skills: ["Pocher un fruit dans un sirop", "Réduire un sirop", "Ganache minute"],
  ingredients: [i("Poire", 1, "pièce"), i("Sucre", 30), i("Gousse de vanille", 0.25, "pièce"), i("Cannelle", 0.25, "càc"), i("Badiane", 0.5, "pièce"), i("Citron", 0.25, "pièce"), i("Chocolat noir pâtissier", 25), i("Crème liquide 30 %", 25, "ml")],
  instructions: [
    "Sirop|Dans une casserole juste assez grande pour les poires, porter à ébullition {250 ml} d'eau avec le sucre, la gousse de vanille fendue et grattée, la cannelle, la badiane et le zeste du citron prélevé en ruban.",
    "Éplucher|Éplucher les poires en gardant la queue, couper une fine tranche à la base pour qu'elles tiennent debout et les frotter de citron pour qu'elles ne noircissent pas. Retirer le cœur par le dessous avec une cuillère parisienne ou un petit couteau.",
    "Pocher|Plonger les poires dans le sirop frémissant, les couvrir d'un disque de papier cuisson qui les garde immergées et cuire 20 à 25 minutes. Elles sont prêtes quand la pointe d'un couteau entre sans résistance.",
    "Réduire|Sortir les poires et faire réduire le sirop 5 minutes jusqu'à ce qu'il nappe la cuillère. Remettre les poires à tiédir dans le sirop.",
    "Sauce chocolat|Porter la crème à frémissement, la verser sur le chocolat haché, attendre 1 minute puis lisser au fouet.",
    "Servir|Servir les poires tièdes ou froides, arrosées d'un peu de sirop, avec la sauce chocolat chaude."
  ],
  tips: ["Choisissez des poires fermes (conférence, williams pas trop mûres) : trop mûres, elles s'effondrent au pochage.", "Le sirop épicé se réutilise une fois pour pocher d'autres fruits."]
},
{
  id: "d12", name: "Far breton aux pruneaux", category: "economique", course: "dessert",
  diet: [T.SP, T.H, T.VG], equipments: ["four"], prepTime: 10, cookTime: 50, difficulty: 1,
  costPerPerson: 0.71, calories: 330, protein: 8,
  skills: ["Pâte à flan cuite au four", "Cuisson en deux températures"],
  ingredients: [i("Lait", 85, "ml"), i("Œuf", 0.6, "pièce"), i("Farine de blé", 20), i("Sucre", 17), i("Beurre", 8), i("Pruneaux", 30)],
  instructions: [
    "Pâte|Fouetter les œufs avec le sucre et une pincée de sel, ajouter la farine, puis le lait petit à petit en fouettant pour éviter les grumeaux. La pâte est très liquide, comme une pâte à crêpes. La laisser reposer 1 heure au frais si possible : le far sera plus fondant.",
    "Four|Préchauffer le four à 210 °C. Beurrer généreusement un plat (environ 22 cm pour 6 parts) en laissant des noisettes de beurre au fond.",
    "Pruneaux|Répartir les pruneaux dénoyautés dans le plat, puis verser la pâte remuée.",
    "Cuire|Enfourner 10 minutes à 210 °C, puis baisser à 180 °C et cuire encore 35 à 40 minutes. Le far gonfle et se colore fortement sur le dessus : c'est normal et recherché.",
    "Refroidir|Laisser refroidir complètement avant de couper : chaud, il tremble ; froid, il se tient et devient dense et fondant."
  ],
  tips: ["Le far doit être bien coloré, presque brun sur les bords : c'est là que le beurre caramélise.", "Posez les pruneaux dans le plat avant la pâte : ajoutés après, ils tombent tous au même endroit."]
}
);

/* ---------- MÉTADONNÉES : repos, anticipation, restes ----------
   waitTime : minutes de marinade, trempage ou repos hors préparation active
   ahead    : ce qui gagne à être fait la veille (affiché en rappel dans le planning)
   leftover : false si le plat ne supporte pas d'être réchauffé le lendemain        */
const RECIPE_META = {
  p02: { waitTime: 15 }, p03: { waitTime: 15 }, p05: { waitTime: 10 },
  p07: { waitTime: 30, ahead: "Mariner le poulet la veille au soir : il sera plus tendre et plus parfumé." },
  p08: { ahead: "Le chili est meilleur préparé la veille et réchauffé." },
  p10: { waitTime: 20 }, p13: { waitTime: 20 },
  f02: { waitTime: 30, ahead: "Mettre le poulet à mariner dans le babeurre la veille." },
  f03: { waitTime: 20 }, f07: { waitTime: 30 }, f11: { waitTime: 10 }, f15: { waitTime: 15 },
  f16: { waitTime: 10, ahead: "Monter les lasagnes la veille, les cuire le jour même." },
  s16: { waitTime: 15 }, v01: { waitTime: 20 }, v03: { waitTime: 15 }, v10: { waitTime: 20 }, v11: { waitTime: 15 },
  e01: { waitTime: 15, ahead: "Cuire le riz la veille : un riz froid saute sans coller." },
  e04: { waitTime: 10 }, m03: { waitTime: 20 }, m05: { waitTime: 30 },
  g01: { waitTime: 30 }, g02: { waitTime: 45 }, g11: { waitTime: 30 }, g17: { waitTime: 10 }, g18: { waitTime: 45 },
  v17: { waitTime: 20 }, m09: { waitTime: 15 }, e11: { waitTime: 10 }, g10: { waitTime: 15 },
  g08: { ahead: "Braiser les joues la veille : meilleures réchauffées, et la graisse figée se retire facilement." },
  p17: { ahead: "Préparer le bourguignon la veille : réchauffé, il est meilleur et se dégraisse facilement." },
  p18: { waitTime: 30, ahead: "Mettre le poulet à mariner la veille au soir." },
  e22: { waitTime: 60, ahead: "Préparer la pâte à galettes la veille au soir." },
  f17: { waitTime: 15 }, m20: { waitTime: 20 }, s18: { waitTime: 15 }, f18: { waitTime: 10 }, m21: { waitTime: 10 },
  e25: { waitTime: 60, ahead: "Mettre le poulet et les oignons à mariner la veille au soir." },
  p21: { ahead: "Préparer la carbonade la veille : réchauffée, elle est meilleure et la sauce plus liée." },
  e26: { ahead: "La sauce bolognaise peut se préparer la veille : elle est meilleure réchauffée." },
  e27: { waitTime: 10 }, e28: { waitTime: 15 },
  s24: { waitTime: 30, ahead: "Mettre le poulet à mariner la veille au soir." },
  p23: { ahead: "Cuire le pot-au-feu la veille : le gras fige au froid et se retire facilement." },
  p24: { ahead: "Préparer le navarin la veille : il se dégraisse facilement et gagne en goût." },
  p25: { ahead: "Le mafé peut se préparer la veille : la sauce épaissit et se parfume." },
  p26: { ahead: "Mettre le poulet à mariner dans le vin la veille au soir (12 heures)." },
  f22: { waitTime: 10 }, s25: { waitTime: 15 }, f23: { waitTime: 10 },
  m22: { waitTime: 15, ahead: "Monter la parmigiana la veille, la cuire le jour même ou la réchauffer." },
  p27: { ahead: "Cuire le poulet et les légumes la veille dans leur bouillon : il ne reste que le riz et la sauce." },
  s26: { waitTime: 10 },
  x26: { ahead: "Cuire le riz la veille et le garder au réfrigérateur : froid, il saute sans coller." },
  e35: { waitTime: 30 },
  s29: { waitTime: 20 },
  f25: { waitTime: 20 },
  p31: { ahead: "Préparer le veau la veille : réchauffé doucement, il est plus fondant." },
  e41: { waitTime: 120, ahead: "Mettre le petit salé à dessaler la veille au soir au réfrigérateur, en changeant l'eau une fois." },
  e42: { waitTime: 120, ahead: "Mettre la viande à dessaler la veille au soir au réfrigérateur." },
  m24: { ahead: "Si la morue n'est pas déjà dessalée, la mettre à tremper au réfrigérateur 24 à 48 heures avant." },
  m28: { ahead: "Monter les lasagnes la veille et les cuire le jour même." },
  p36: { ahead: "Préparer le goulash la veille : il gagne en goût une fois réchauffé." },
  p37: { waitTime: 20 },
  e43: { ahead: "Cuire le riz la veille et le garder au réfrigérateur." },
  f28: { waitTime: 30, ahead: "Préparer la garniture la veille : elle doit être froide au moment de façonner." },
  g19: { waitTime: 60, ahead: "Saisir la viande, préparer la duxelles et rouler le tout la veille ; il ne reste que la pâte et la cuisson." },
  p40: { ahead: "Mettre les haricots blancs à tremper la veille au soir dans beaucoup d'eau froide." },
  p41: { waitTime: 120, ahead: "Mettre le petit salé à dessaler la veille au soir au réfrigérateur." },
  g20: { ahead: "La cuisson dure 7 heures : la lancer tôt le matin, ou la veille et réchauffer doucement." },
  g22: { ahead: "Saler les cuisses de canard la veille au soir (12 heures au réfrigérateur)." },
  g24: { waitTime: 60, ahead: "Préparer la pâte à quenelles la veille : bien froide, elle se moule mieux." },
  g25: { waitTime: 45, ahead: "Préparer la garniture la veille : elle doit être froide au montage." },
  g26: { ahead: "Le pâté en croûte se prépare deux jours avant : une nuit pour la farce, une nuit pour la gelée." },
  g27: { waitTime: 20, ahead: "Saisir la viande et préparer les champignons la veille." },
  g29: { waitTime: 30, ahead: "Préparer riz, épinards et champignons la veille : ils doivent être froids." },
  g32: { waitTime: 120, ahead: "Dégorger, blanchir et presser les ris de veau la veille." },
  g33: { waitTime: 45, ahead: "Braiser la viande et préparer la farce la veille." },
  g34: { ahead: "Assaisonner, rouler et laisser sécher la porchetta au réfrigérateur la veille." },
  m31: { ahead: "Préparer le poulet, les œufs et les amandes la veille ; monter et cuire le jour même." },
  s32: { waitTime: 60, ahead: "Mettre le poulet à mariner la veille au soir." },
  f30: { waitTime: 240, ahead: "Bouillon, porc et œufs se préparent la veille : le jour même, il ne reste que l'assemblage." },
  f31: { waitTime: 40, ahead: "Si le poisson n'est pas vendu pour être mangé cru, le congeler au moins 7 jours avant." },
  f32: { waitTime: 90, ahead: "Braiser le porc la veille : froid, il se tranche proprement." },
  e44: { waitTime: 30 },
  w01: { ahead: "Les roulades se préparent la veille : elles sont meilleures réchauffées." },
  w11: { ahead: "Monter le pastitsio la veille et le cuire le jour même." },
  w12: { ahead: "Encore meilleur préparé la veille, une fois dégraissé à froid." },
  w17: { ahead: "Préparer le bigos la veille, voire l'avant-veille." },
  w19: { ahead: "Les sarmale peuvent se rouler et se cuire la veille." },
  w20: { waitTime: 60, ahead: "Préparer la viande et l'ajvar la veille." },
  w24: { waitTime: 15 },
  w28: { ahead: "Préparer le bouillon la veille et le dégraisser à froid." },
  w34: { ahead: "Le fesenjan gagne à être préparé la veille." },
  w35: { waitTime: 60, ahead: "Mettre le poulet à mariner la veille au soir." },
  w43: { ahead: "Si le poisson n'est pas vendu pour être mangé cru, le congeler au moins 7 jours avant." },
  w44: { ahead: "Préparer la feijoada la veille : elle épaissit et se parfume." },
  w47: { waitTime: 120, ahead: "Mettre le poulet à mariner la veille au soir." },
  w48: { ahead: "Cuire le porc la veille et le réchauffer dans son jus." },
  w50: { ahead: "Si le saumon n'est pas vendu pour être mangé cru, le congeler au moins 7 jours avant." },
  d10: { waitTime: 30 }, d12: { waitTime: 60, ahead: "Préparer la pâte du far la veille au soir." },
  a01: { waitTime: 60 }, d01: { waitTime: 30 }, d02: { waitTime: 240 }, d08: { waitTime: 120 },
  d03: { waitTime: 360, ahead: "Monter le tiramisu la veille : il doit reposer au moins 6 heures." }
};
const NO_LEFTOVER = ["p09", "p16", "f01", "f02", "f03", "f04", "f05", "f06", "f08", "f10", "f11", "f12", "f13", "f14", "s09", "v08", "x01", "x02", "x06", "x07", "x13", "x15", "e06", "e07", "e14", "m07", "g03", "g04", "g05", "g09", "g10", "g13", "g14", "g15", "x18", "e21", "e22",
  "e23", "m19", "x19", "f18", "x20", "x21", "x22", "s21", "x23", "f22", "s25", "f23",
  "x24", "x26", "p30", "x27", "s27", "s28", "x28", "f24", "f25", "e39", "e40", "m26", "m27", "p37", "f26", "e43", "p39", "g19", "g23", "g24", "g25", "g27", "g28", "g29", "g30", "g31", "g32", "m31", "f31",
  "w02", "w03", "w04", "w05", "w06", "w08", "w15", "w16", "w21", "w23", "w24", "w25", "w37", "w41", "w42", "w43", "w45", "w49", "w50", "w52"];

/* ---------- VARIANTES ET SUBSTITUTIONS ----------
   Affichées sous les astuces dans la fiche recette. Une variante qui change un régime
   (porc, alcool, gluten, lactose) le dit explicitement : les tags diet de la recette
   ne décrivent que la version principale.                                            */
const VARIANTS = {
  p01: ["Plus rapide : blancs de poulet aplatis à 1,5 cm, 5 minutes par face ; ils seront moins juteux que la cuisse.", "Sans lactose : montez la sauce avec 1 cuillère d'huile d'olive au lieu du beurre."],
  p02: ["Végétarien : tofu ferme pressé à la place du bœuf, veloutage et cuisson identiques.", "Autres légumes : pois gourmands ou poivron, ajoutés en même temps que les brocolis."],
  p05: ["Sans gluten : quinoa à la place du boulgour (12 minutes dans 2 fois son volume d'eau).", "Agneau haché à la place du bœuf : c'est la version la plus courante au Maghreb et au Levant."],
  p08: ["Sans viande : voir le chili sin carne (v04), ou remplacez le bœuf par des lentilles corail et des champignons hachés.", "Plus relevé : un piment frais émincé ou une pointe de piment de Cayenne avec les épices."],
  p09: ["Sans lactose : cuisson à l'huile d'olive, comté remplacé par des herbes fraîches.", "Autre garniture : épinards tombés ou jambon en lanières."],
  p12: ["Sans lactose : remplacez la crème par 2 cuillères à soupe d'eau et un peu plus de moutarde."],
  p14: ["Sans gluten : farinez à la fécule de maïs et servez avec du riz.", "Veau, cabillaud ou colin à la place de la dinde ; le poisson cuit 2 minutes par face."],
  p16: ["Plus piquant et plus proche de l'original : 1 ou 2 petits piments oiseau frais écrasés avec l'ail à la place du piment d'Espelette."],
  f01: ["Végétarien : la galette de haricots noirs du burger f11 se glisse dans le même montage."],
  f04: ["Garnitures : champignons poêlés, jambon de dinde, olives ; ajoutées avant le passage sous le gril."],
  f05: ["Sans porc : jambon de dinde.", "Croque-madame : un œuf au plat posé sur le dessus."],
  f09: ["Plus de légumes : bouquets de brocoli cuits avec les pâtes les 3 dernières minutes."],
  f12: ["L'original se fait au guanciale (joue de porc séchée) ; la pancetta est le substitut le plus proche, les lardons fumés changent nettement le goût."],
  f16: ["Végétarien : la bolognaise de lentilles et champignons (v05) à la place de la viande.", "Sans gluten : feuilles sans gluten et béchamel à la fécule (10 g pour 180 ml de lait)."],
  s01: ["Plus rapide : pois chiches poêlés 7 minutes au lieu du four."],
  s04: ["Vegan : avocat à la place du chèvre, sirop d'érable à la place du miel."],
  s05: ["Végétarien : tofu ferme pressé à la place de la dinde."],
  s09: ["Sans lactose : sans feta ni yaourt, finir avec un filet d'huile d'olive et des graines torréfiées."],
  s10: ["Végétarien : pois chiches et patate douce en cubes à la place du poulet, 20 minutes de mijotage."],
  s14: ["Le galanga, cousin du gingembre plus citronné, est l'aromate d'origine ; on le trouve en épicerie asiatique.", "Végétarien : tofu et champignons, sauce soja à la place du nuoc-mâm."],
  v01: ["Plus rapide : sans pickles, avec un quartier de citron."],
  v02: ["Deux poignées d'épinards ajoutées dans le dal les 2 dernières minutes."],
  v05: ["Sans gluten : pâtes sans gluten, tamari au lieu de sauce soja, amandes concassées grillées au lieu de la chapelure."],
  v10: ["Avec des crevettes ou du poulet sautés à la place du tofu.", "Plus authentique : une cuillère de pâte de tamarin à la place du concentré de tomate."],
  v16: ["Végétarien non vegan : beurre noisette à la sauge (voir g11) ou beurre et parmesan."],
  m01: ["Citron confit en dés à la place du citron frais, pour un goût plus marocain."],
  m03: ["Végétarienne : lentilles vertes cuites à la place de l'agneau, même sauce."],
  m04: ["Avec du riz, des pâtes ou du pain grillé frotté d'ail à la place de la polenta."],
  m07: ["Plus doux : paprika doux à la place de la harissa.", "Avec des merguez poêlées ajoutées dans la sauce (la recette n'est alors plus végétarienne)."],
  m10: ["Sans crevettes (halal) : doublez le poulet et ajoutez des haricots verts plats, comme dans la paella valencienne."],
  m14: ["Avec de l'agneau haché, plus parfumé ; du pain pour saucer à la place de la semoule."],
  x02: ["Plus doux : moitié pecorino, moitié parmesan."],
  x05: ["Végétarien : tofu à la place du poulet.", "Sans gluten : nouilles de riz et tamari."],
  x06: ["Vegan : huile d'olive au lieu du beurre, levure maltée au lieu du parmesan."],
  x12: ["Sans lactose : 3 cuillères à soupe de crème d'avoine ou de coco à la place de la crème."],
  e01: ["Plus complet : dés de jambon de dinde, crevettes ou tofu ajoutés avec les petits pois.", "Sans gluten : tamari à la place de la sauce soja."],
  e03: ["Végétarien : la version lentilles et champignons (v18).", "Avec un reste de bœuf braisé ou de pot-au-feu émietté : c'est le hachis parmentier d'origine."],
  e08: ["Sans porc : jambon de dinde.", "Végétarien : champignons poêlés et petits pois à la place du jambon, bouillon de légumes."],
  e13: ["Sans porc : saucisses de volaille, posées sur les lentilles pour les 20 dernières minutes seulement."],
  e17: ["Végétarien : champignons poêlés et épinards à la place du thon."],
  g02: ["Version classique : flamber la sauce avec 2 cuillères à soupe de cognac avant le fond (elle n'est alors plus sans alcool)."],
  g08: ["Paleron à la place des joues : même cuisson, un peu moins fondant."],
  p17: ["Sans porc : sans lardons, champignons dorés à l'huile et une pincée de paprika fumé pour le côté fumé.", "Cocotte-minute : 50 minutes une fois la soupape en rotation, garniture ajoutée ensuite."],
  p18: ["Plus léger : yaourt grec à la place de la crème, ajouté hors du feu (il tranche s'il bout).", "Sans lactose : huile et crème de coco à la place du beurre et de la crème, marinade au citron et aux épices sans yaourt."],
  s17: ["Version basque traditionnelle : quelques tranches de jambon de Bayonne revenues avec les poivrons (la recette n'est alors plus sans porc ni halal).", "Mélangez poivrons rouges et verts, plus proche de la piperade d'origine."],
  m17: ["Vegan : pistou sans fromage, avec une poignée d'amandes pilées.", "Sans gluten : riz ou pas de pâtes du tout."],
  m18: ["Végétarien : sans poulet, avec plus de pois chiches, du potiron et un bouillon de légumes.", "Couscous royal : merguez grillées à part et agneau ajouté au bouillon."],
  x17: ["Sans gluten : tamari à la place de la sauce soja.", "Saumon teriyaki : pavé saisi 3 minutes côté peau et 2 minutes de l'autre côté, laqué 1 minute."],
  x18: ["Plus complet : crevettes saisies ou chapelure dorée à l'huile ajoutées à la fin."],
  e19: ["Sans porc : lardons de volaille ou saumon fumé.", "Végétarienne : poireaux fondus au beurre et comté (quiche aux poireaux).", "Sans pâte : l'appareil cuit seul dans un plat beurré 25 minutes devient un flan, sans gluten."],
  e20: ["Sans porc : jambon de dinde.", "Béchamel classique : roux de 15 g de beurre et 15 g de farine pour 200 ml de lait (elle n'est alors plus sans gluten)."],
  e21: ["À la normande : 2 cuillères à soupe de crème fraîche dans le jus réduit.", "Sans alcool : eau citronnée ou bouillon de poisson à la place du vin."],
  e22: ["Végétarienne : champignons poêlés et épinards à la place du jambon.", "Un œuf dans la pâte (1 pour 250 g de farine) rend les galettes plus souples et moins cassantes."],
  a01: ["Version traditionnelle : une tranche de pain rassis trempée et mixée avec les légumes (elle n'est alors plus sans gluten)."],
  a02: ["Plus copieux : thon émietté ou crevettes hachées dans la farce."],
  a03: ["Version marocaine : zeste et jus d'orange, raisins secs et une pointe de cannelle."],
  a04: ["Sans gluten : bâtonnets de concombre et de carotte à la place de la pita."],
  a05: ["Une pomme verte râpée avec le céleri, pour plus de fraîcheur.", "Plus léger : moitié mayonnaise, moitié yaourt grec."],
  a06: ["En été, des pêches ou nectarines tranchées avec les tomates ; de la burrata à la place de la mozzarella."],
  a07: ["Végétarien : tofu ferme grillé et avocat à la place des crevettes, sauce soja à la place du nuoc-mâm.", "Sauce cacahuète : beurre de cacahuète, sauce soja, citron vert et un peu d'eau chaude."],
  b01: ["Sans lactose : lait végétal et huile neutre.", "Plus aériens : lait additionné d'un trait de citron 5 minutes avant (babeurre maison)."],
  b02: ["Vegan : lait d'avoine ou de soja et sirop d'érable."],
  b03: ["Vegan : yaourt de soja ou de coco."],
  b04: ["Avec de la brioche rassise, trempée 10 secondes seulement.", "Salé : sans sucre ni cannelle, avec parmesan râpé et herbes."],
  b05: ["Avec 60 g de noix ou de pépites de chocolat par cake, ajoutées à la fin.", "Sans lactose : huile neutre à la place du beurre."],
  d01: ["Sans lactose : lait d'avoine et huile neutre.", "Version salée bretonne : voir les galettes de sarrasin (e22)."],
  d02: ["Sans œufs crus et vegan : le jus d'une boîte de pois chiches (aquafaba) monté en neige remplace les blancs, sans jaunes."],
  d03: ["Sans œufs crus : 100 ml de crème liquide montée en chantilly puis mélangée au mascarpone sucré.", "Aux fruits rouges : framboises écrasées et sirop de sucre à la place du café."],
  d04: ["Façon caramel : un fond de caramel dans les ramequins avant le riz.", "Vegan : moitié lait de coco, moitié lait d'amande."],
  d05: ["Avec des poires ou des abricots, même cuisson."],
  d06: ["Sans gluten : fécule de maïs ou poudre d'amande à la place de la farine."],
  d07: ["Sans gluten : fécule de maïs ou poudre d'amande à la place de la farine.", "Coulants individuels : ramequins beurrés, 9 à 11 minutes à 200 °C."],
  d08: ["Avec de la gélatine : 2 feuilles pour 250 ml, ramollies à l'eau froide et ajoutées hors du feu (elle n'est alors plus végétarienne ni halal, sauf gélatine bovine certifiée).", "Vegan : lait et crème de coco."],
  d09: ["Sans gluten : poudre d'amande et flocons de sarrasin à la place de la farine.", "Autres fruits : poires, prunes, rhubarbe ou fruits rouges surgelés."],
  e23: ["Version d'Osaka : fines tranches de poitrine de porc posées sur la galette avant de la retourner (la recette n'est alors plus sans porc).", "Végétarien : sans crevettes, avec des champignons émincés et du maïs."],
  e24: ["Version savoyarde d'origine : lardons fumés à la place de la dinde et un trait de vin blanc de Savoie sur les oignons (la recette n'est alors plus sans porc ni halal).", "Végétarienne : champignons poêlés à la place de la dinde."],
  f17: ["Agneau haché à la place du bœuf, plus proche des versions du sud-est de la Turquie.", "Plus rapide : tortillas de blé à la place de la pâte, 5 à 6 minutes de cuisson."],
  m19: ["Au four : bricks badigeonnées d'huile, 10 minutes à 200 °C sur une plaque préchauffée ; le jaune cuit davantage.", "Végétarien : sans thon, avec plus de pomme de terre, du fromage frais et des herbes."],
  x19: ["Plus complet : épinards tombés ou champignons poêlés glissés entre deux couches de ravioles."],
  e25: ["Au Sénégal, le poulet est souvent grillé au feu de bois avant d'être mijoté : un passage sous le gril du four donne ce goût fumé.", "Yassa au poisson : filets de colin ou de dorade posés sur les oignons pour les 8 dernières minutes."],
  s18: ["Avec des crevettes, moitié poisson moitié crevettes ajoutées 3 minutes avant la fin (la recette n'est alors plus halal).", "Cabillaud ou lieu noir à la place du colin."],
  s19: ["Avec des blancs de poulet : 12 à 15 minutes de pochage seulement, ils sèchent vite.", "Sans gluten : tamari à la place de la sauce soja."],
  p19: ["Végétarien : tofu ferme émietté et sauté à la place du bœuf.", "Plus doux : moitié gochujang, moitié ketchup dans la sauce."],
  p20: ["Végétarien : uniquement des champignons, de plusieurs variétés, avec un bouillon de légumes à la place du fond de veau.", "Version russe : crème aigre (smetana) à la place de la crème fraîche, ajoutée hors du feu."],
  p21: ["Avec des frites, comme dans les friteries du Nord et de Belgique.", "Sans bière : bouillon de bœuf additionné d'une cuillère de vinaigre de cidre et d'une de sucre roux ; le goût change mais le plat devient sans alcool et peut être halal avec une viande certifiée."],
  f18: ["Végétarien : tofu ferme émietté et champignons hachés à la place du poulet.", "Au porc haché, la version la plus courante au Japon (la recette n'est alors plus sans porc ni halal)."],
  s20: ["Vegan : tofu ferme pressé à la place du paneer, crème de coco à la place de la crème.", "Avec des épinards surgelés en branches, décongelés et pressés : même résultat, moins cher."],
  m20: ["Au bœuf haché épicé et à l'oignon, l'autre garniture classique.", "Plus rapide : la farce entre deux grandes tortillas de blé, 2 minutes par face."],
  m21: ["Sans gluten : farine de pois chiches à la place de la farine de blé, sans pita.", "Au four : galettes posées sur une plaque huilée, 20 minutes à 210 °C en les retournant à mi-cuisson."],
  x20: ["Plus copieux : épinards tombés à l'ail sous le yaourt.", "Sans lactose : yaourt de soja nature et huile d'olive pimentée à la place du beurre."],
  x21: ["Avec de la feta émiettée, proche du queso fresco mexicain (la recette n'est alors plus sans lactose).", "Plus relevé : un piment jalapeño frais émincé dans la sauce."],
  e26: ["Moitié bœuf, moitié porc haché, proche du ragù italien (la recette n'est alors plus sans porc ni halal).", "Avec un petit verre de vin rouge évaporé avant la tomate (elle n'est alors plus halal)."],
  x22: ["Sans tomates cerises : tomates concassées en boîte et une pincée de sucre.", "Plus copieux : épinards frais ou pois chiches ajoutés 2 minutes avant la fin."],
  p22: ["Avec de l'estragon à la place du persil, façon bistrot.", "Sans gluten : bouillon certifié sans gluten."],
  f19: ["Au four : boulettes sur une plaque, 15 minutes à 200 °C, puis dans la sauce.", "Végétarien : boulettes de lentilles et de flocons d'avoine."],
  e27: ["Courgettes ou poivrons farcis avec la même farce, 10 minutes de cuisson en plus.", "Végétarien : farce au riz, champignons et feta (la recette n'est alors plus sans lactose)."],
  s21: ["Sans œuf cru : yaourt grec, moutarde, citron, anchois et parmesan.", "En wrap, pour un déjeuner à emporter : sauce à part jusqu'au dernier moment."],
  e28: ["Au chèvre frais à la place de l'emmental.", "En hiver : oignons fondus et champignons à la place des tomates."],
  e29: ["Au saumon fumé à la place du chèvre (la quiche n'est alors plus végétarienne).", "Sans pâte : l'appareil cuit seul dans un plat beurré, 30 minutes."],
  e30: ["Avec des dés de jambon de dinde (le gratin n'est alors plus végétarien).", "Moitié chou-fleur, moitié brocoli."],
  f20: ["Au potimarron, sans l'éplucher.", "Avec du bleu à la place de la mozzarella, plus corsé."],
  v19: ["Avec des copeaux de parmesan au service (la soupe n'est alors plus vegan).", "Sans gluten : riz à la place des pâtes et bouillon certifié sans gluten."],
  s22: ["Vegan : crème de coco à la place de la crème liquide.", "Avec de la courge butternut, à éplucher."],
  p23: ["Avec du plat de côtes ou du jarret, moitié-moitié avec le paleron.", "Avec un os à moelle ajouté 20 minutes avant la fin, extrémités salées."],
  p24: ["Sans gluten : fécule de maïs délayée en fin de cuisson à la place de la farine.", "Au printemps : carottes fanes, navets nouveaux et petits pois frais."],
  f21: ["Sans porc : dés de dinde fumée, et bouillon de légumes à la place du vin.", "Végétarienne : champignons poêlés à la place des lardons."],
  s23: ["Sans alcool : un trait de citron dans le bouillon à la place du vin.", "Plus gourmand : gorgonzola et noix à la place d'une partie du parmesan."],
  s24: ["Au porc, version très courante aux Antilles (la recette n'est alors plus sans porc ni halal).", "Végétarien : pois chiches et aubergine à la place du poulet, 25 minutes de cuisson."],
  e31: ["Sans porc : saucisses de volaille, sans les pocher.", "Végétarien : tofu fumé et haricots rouges doublés."],
  p25: ["Au poulet : hauts de cuisse, 45 minutes de cuisson au total.", "Végétarien : sans viande, avec plus de légumes et des haricots rouges."],
  p26: ["Sans porc : champignons doublés, une pincée de paprika fumé à la place des lardons.", "Au vin blanc, façon riesling, avec un peu de crème en fin de cuisson."],
  x23: ["Au saumon fumé : en lanières, ajouté hors du feu sans le cuire.", "Sans lactose : crème de coco et citron vert à la place de la crème et du citron."],
  f22: ["Au poulet : blanc ouvert en portefeuille.", "Au four : badigeonné d'huile, 25 minutes à 200 °C en le retournant à mi-cuisson."],
  e32: ["Sans porc : saucisses de volaille, 12 minutes de cuisson.", "Purée moitié pommes de terre, moitié céleri-rave."],
  e33: ["Au saumon fumé : 40 g par personne, sans saler l'appareil.", "Végétarienne : feta à la place du saumon."],
  p27: ["Farcie, façon béarnaise : pain, foies de volaille et herbes dans une poule entière.", "Sans gluten : fécule de maïs à la place de la farine."],
  p28: ["Purée de patate douce ou de potimarron à la place des pommes de terre.", "Avec un reste de poulet rôti ou de pot-au-feu effiloché."],
  m22: ["Avec des courgettes grillées à la place d'une partie des aubergines.", "Plus rapide : aubergines grillées surgelées."],
  m23: ["Avec des pommes de terre ou du fenouil ajoutés à mi-cuisson.", "Sans gluten : riz ou quinoa à la place de la semoule."],
  s25: ["Aux crevettes ou au poulet, même marinade (avec des crevettes, la recette n'est plus halal).", "Végétarien : tofu ferme, et sauce soja à la place du nuoc-mâm (elle n'est alors plus sans gluten)."],
  f23: ["Au poulet : lanières de blanc, 5 minutes de cuisson.", "Végétarien : haricots noirs et champignons à la place du bœuf."],
  x24: ["Avec une poire en dés poêlée, l'accord classique du bleu et des noix.", "Au roquefort : réduisez la quantité d'un tiers, il est plus salé."],
  x25: ["Avec des câpres et un anchois, plus corsé.", "Sans gluten : pâtes de riz ou de maïs."],
  s26: ["Avec du thon ou du poulet grillé, plus protéiné (elle n'est alors plus végétarienne).", "En hiver : tomates séchées et artichauts en bocal."],
  x26: ["Au poulet ou au tofu à la place des crevettes.", "Sans gluten : tamari à la place de la sauce soja."],
  p29: ["Sans lactose : crème de coco, ou sans crème du tout.", "Au porc ou au veau, 45 minutes de cuisson couverte (avec du porc, le plat n'est plus sans porc ni halal)."],
  p30: ["Avec de l'onglet ou de la hampe, même cuisson.", "Au vin rouge à la place du vinaigre et de l'eau (le plat n'est alors plus halal)."],
  e34: ["Sans porc : escalope de dinde ou de poulet, 3 à 4 minutes par face.", "Charcutière : cornichons émincés et une cuillère de concentré de tomate dans la sauce."],
  x27: ["La version de référence se fait avec une sole entière.", "Grenobloise : avec des câpres et des petits croûtons."],
  s27: ["Au colin ou au poulet, en adaptant la cuisson.", "Avec des épinards ajoutés en même temps que les crevettes."],
  s28: ["Avec des sardines fraîches, 10 minutes de cuisson.", "Au vin blanc : un petit verre versé sur les pommes de terre (le plat n'est alors plus halal)."],
  e35: ["Sans porc : dés de dinde fumée ou de poulet.", "Végétarienne : sans jambon, avec un œuf de plus."],
  s29: ["Libanais : bien plus de persil que de céréales, et du boulgour fin.", "Végétarien : pois chiches et feta à la place du poulet."],
  x28: ["Avec de la poire ou des figues fraîches en saison.", "Avec un peu de jambon cru au service (elles ne sont alors plus végétariennes ni sans porc)."],
  f24: ["Quatre fromages, ou jambon-champignons (elle n'est alors plus végétarienne).", "À la poêle : 3 minutes à couvert, puis 2 minutes sous le gril."],
  f25: ["Gratinée : avec de l'emmental ou du munster.", "Sans porc : allumettes de dinde fumée, ou champignons."],
  e36: ["En hiver : poireaux fondus à la place des tomates.", "Aux sardines, en retirant les arêtes."],
  e37: ["Avec du chèvre frais et du basilic.", "Avec des dés de jambon de dinde (il n'est alors plus végétarien)."],
  e38: ["Végétarienne et vegan : sans lardons, avec une pincée de paprika fumé.", "Avec une saucisse fumée en rondelles, plus complète."],
  v20: ["Version classique : beurre à la place de l'huile au paprika (elle n'est alors plus vegan).", "Plus épaisse, elle fait une excellente purée d'accompagnement."],
  p31: ["À la dinde : 45 minutes de cuisson suffisent.", "Sans alcool : bouillon et un trait de citron à la place du vin."],
  p32: ["Paupiettes de dinde, plus économiques, même méthode.", "Sauce tomate et olives à la place de la crème."],
  s30: ["Avec un peu de jambon de Bayonne revenu avec les légumes (il n'est alors plus sans porc ni halal).", "Moitié poivrons rouges, moitié verts, plus proche de l'original."],
  p33: ["Avec des cuisses de poulet, même durée.", "Aux pruneaux : une poignée ajoutée à mi-cuisson, sans moutarde à l'ancienne."],
  p34: ["Sans alcool : bouillon et une cuillère de vinaigre de cidre.", "Avec du lapin ou du veau, en allongeant la cuisson."],
  p35: ["Traditionnellement, le poulet est flambé au calvados avant d'ajouter le cidre.", "Sans alcool : jus de pomme et une cuillère de vinaigre de cidre."],
  e39: ["Sans porc et végétarienne : sans lardons, cuite à l'huile avec plus d'ail.", "Avec du jambon cru servi à côté, comme en Auvergne."],
  e40: ["Sans porc : avec un steak ou des saucisses de volaille.", "Le reste d'aligot se façonne en galettes à dorer à la poêle."],
  e41: ["Avec une saucisse fumée à la place d'une partie de la viande.", "Sans porc : dés de dinde fumée, ajoutés 10 minutes avant la fin."],
  e42: ["Lorraine : avec des haricots blancs et une saucisse fumée.", "Sans porc : paleron de bœuf et saucisses de volaille."],
  m24: ["Nîmoise : sans pomme de terre, montée uniquement à l'huile et au lait.", "Avec du cabillaud frais salé 1 heure puis rincé."],
  s31: ["Avec quelques crevettes ou des moules décoquillées (il n'est alors plus halal avec des crevettes).", "Avec des épinards à la place des poireaux."],
  m25: ["Milanaise : sans tomate, servie avec un risotto au safran.", "Au jarret de dinde, plus économique, 1 heure de cuisson."],
  m26: ["Sans porc : bresaola à la place du jambon cru.", "À l'escalope de dinde ou de poulet, cuite 2 minutes par face."],
  m27: ["Végétarien : bouillon de légumes.", "Accompagne traditionnellement l'osso buco."],
  m28: ["Avec du saumon frais ou fumé entre les couches (elles ne sont alors plus végétariennes).", "Aux épinards surgelés, décongelés et bien essorés."],
  m29: ["Avec des abricots secs, ou moitié-moitié.", "Au bœuf (paleron), 1 heure de cuisson en plus."],
  m30: ["Végétarienne : sans viande, avec plus de lentilles.", "Avec des dattes à côté, comme pendant le ramadan."],
  p36: ["Avec une cuillère de crème fraîche au service (il n'est alors plus sans lactose).", "Avec des tagliatelles à la place des pommes de terre."],
  p37: ["Avec un œuf au plat sur le riz, comme au Cambodge.", "Sans gluten : tamari, et sauce d'huître certifiée sans gluten."],
  p38: ["Sans porc : hauts de cuisse de poulet désossés, 25 minutes de cuisson.", "Avec des œufs durs mijotés dans la sauce, version familiale vietnamienne."],
  f26: ["Au porc ou aux crevettes, même méthode (il n'est alors plus halal).", "Au tofu ferme pressé, version végétarienne."],
  e43: ["Aux crevettes, version très courante (il n'est alors plus halal).", "Végétarien : tofu, sans nuoc-mâm."],
  p39: ["Avec du bouillon dashi à la place de l'eau, la version d'origine (elle contient alors du poisson).", "Katsudon : avec une escalope panée à la place du poulet mijoté."],
  f27: ["Végétariennes : patate douce rôtie à la place du poulet.", "Vertes : sauce de tomatilles et piment vert, si vous en trouvez."],
  f28: ["Végétariennes : maïs, oignon et mozzarella.", "Au thon, à la tomate et au poivron, façon galicienne."],
  f29: ["Sans porc ni crustacés : merguez de bœuf et plus de poulet.", "Végétarien : haricots rouges, gombos et paprika fumé."],
  g19: ["Sans porc : crêpes fines ou feuilles d'épinards à la place du jambon.", "Version saumon : voir le koulibiac."],
  p40: ["Rapide : haricots blancs en boîte et 1 heure de four.", "Sans porc : saucisses de volaille et double de confit."],
  p41: ["De la mer : haddock, saumon et beurre blanc (elle n'est alors plus sans lactose).", "Sans alcool : bouillon et une cuillère de vinaigre de cidre."],
  g20: ["À l'épaule d'agneau : 5 heures suffisent.", "Sans alcool : bouillon et un trait de vinaigre."],
  g21: ["Au magret, rosé, avec la même sauce.", "Avec des oranges amères (bigarades) en janvier et février, la version historique."],
  g22: ["Rillettes : effilochez la chair et liez-la avec un peu de graisse.", "Avec des cèpes dans les pommes de terre, version périgourdine."],
  g23: ["Croûtes maison : deux disques de pâte feuilletée superposés, celui du dessus évidé, 20 minutes à 200 °C.", "Financière : avec des quenelles et des ris de veau."],
  g24: ["Quenelles nature du commerce : gardez la sauce maison, le plat est prêt en 45 minutes.", "Sauce béchamel et gruyère, plus simple."],
  g25: ["Au canard confit et aux figues (il n'est alors plus végétarien).", "Individuels : disques de 12 cm, 25 minutes de cuisson."],
  g26: ["Au canard et foie gras, pour les fêtes.", "Sans porc : volaille, veau et un peu de crème pour le moelleux."],
  g27: ["Au chèvre et au miel, ou au maroilles.", "Sans porc : filet de dinde, sans jambon, jusqu'à 74 °C à cœur."],
  g28: ["En ramequins : 14 à 16 minutes.", "Au roquefort et aux noix, ou aux épinards bien pressés."],
  g29: ["Pâte à brioche à la place du feuilletage, version russe plus ancienne.", "Au cabillaud et aux poireaux."],
  g30: ["Aux filets de limande ou de plie, bien moins chers.", "Farcies d'une mousse de saumon."],
  g31: ["À la lotte ou aux gambas, nettement plus abordable.", "Traditionnellement flambé au cognac avant le vin."],
  g32: ["Avec des champignons de Paris et des cèpes, plus économique.", "En garniture de vol-au-vent."],
  g33: ["Avec un reste de bourguignon ou de pot-au-feu.", "Farce ricotta-citron, sans braisage."],
  g34: ["Les restes, tranchés froids dans un pain croustillant : le sandwich romain.", "Avec le filet laissé attaché, plus maigre au centre."],
  m31: ["Au pigeon, la recette d'origine de Fès.", "Aux fruits de mer et vermicelles, sans sucre (elle n'est alors plus halal avec des crevettes)."],
  s32: ["À l'agneau : 1 heure 15 de cuisson de la viande avant le montage.", "Végétarien : chou-fleur, pommes de terre et pois chiches."],
  f30: ["En autocuiseur : 2 heures pour le bouillon.", "Au poulet (tori paitan) : ailes et carcasses, 4 heures, sans porc."],
  f31: ["Sans poisson cru : saumon cuit, thon en boîte ou omelette japonaise.", "Végétariens : avocat, concombre et patate douce rôtie."],
  f32: ["Au poulet croustillant, ou aux champignons laqués.", "Avec des baos surgelés d'épicerie asiatique : le plat devient facile."],
  e44: ["À la choucroute et aux champignons, la garniture de Noël en Pologne.", "À la viande hachée et à l'oignon (ils ne sont alors plus végétariens)."],
  w01: ["La recette allemande ajoute une tranche de lard fumé dans la roulade (elle n'est alors plus sans porc)."],
  w02: ["Avec des lardons ou du speck (ils ne sont alors plus végétariens ni sans porc)."],
  w03: ["À la dinde ou au poulet, plus économique, 3 minutes par face."],
  w04: ["Au filet de poulet ou de dinde, même méthode."],
  w05: ["Avec des lardons, version fréquente en Suisse (il n'est alors plus végétarien ni sans porc)."],
  w06: ["Avec des pommes paille du commerce : le plat se fait en 20 minutes."],
  w07: ["Vegan : sans chorizo, avec une pincée de paprika fumé dans l'huile."],
  w08: ["Aux seiches et aux moules, plus proche de la version de Gandia."],
  w09: ["Avec du thon ou du manchego en copeaux."],
  w10: ["En petits triangles à partager, 18 minutes de cuisson."],
  w11: ["À l'agneau haché, plus typé."],
  w12: ["À la bière brune et au bœuf : le beef and Guinness stew (il n'est alors plus halal ni sans gluten)."],
  w13: ["Au bœuf et à la bière brune : la steak and ale pie."],
  w14: ["Moitié bœuf, moitié porc, la version la plus courante en Suède (elles ne sont alors plus sans porc ni halal)."],
  w15: ["Au cabillaud ou au haddock fumé, proche du cullen skink écossais."],
  w16: ["Au hareng mariné et oignon rouge, le grand classique."],
  w17: ["Sans porc : bœuf et saucisses de volaille."],
  w18: ["Végétarien : sans viande, avec des haricots rouges et un bouillon de légumes."],
  w19: ["Moitié porc, moitié bœuf, la recette de fête (ils ne sont alors plus sans porc ni halal)."],
  w20: ["Avec de l'ajvar du commerce : le plat est prêt en 20 minutes, hors repos."],
  w21: ["Rond et fermé (imeretien), sans œuf dessus."],
  w22: ["Au poisson, la version d'origine : cabillaud, saumon et crevettes, 6 minutes de cuisson."],
  w23: ["Végétarien : champignons hachés à la place du bœuf."],
  w24: ["Aux crevettes, 2 minutes de cuisson (il n'est alors plus halal)."],
  w25: ["Végétariennes : tofu émietté et champignons."],
  w26: ["Végétarien : plus de champignons, sans viande."],
  w27: ["Au thon en boîte, version rapide très courante en Corée."],
  w28: ["Au poulet (phở gà), 1 heure de bouillon."],
  w29: ["Au curry rouge et au bœuf, ou au poisson blanc."],
  w30: ["Avec du poulet et un œuf dur."],
  w31: ["Moitié porc, moitié poulet, version familiale (il n'est alors plus sans porc ni halal)."],
  w32: ["Avec des petits pois ou des pois chiches, plus protéiné."],
  w33: ["Au bœuf, avec 30 minutes de mijotage en plus."],
  w34: ["Au canard, la version de fête."],
  w35: ["En sandwich roulé avec des cornichons et quelques frites."],
  w36: ["Sans gluten : plus de riz à la place des macaronis."],
  w37: ["Aux crevettes, à la place des merguez (elle n'est alors plus halal)."],
  w38: ["Servi en Éthiopie sur l'injera, une galette fermentée de teff, sans gluten."],
  w39: ["À l'agneau haché, ou aux lentilles pour une version végétarienne."],
  w40: ["Végétarien : sans poulet, avec du plantain frit et un bouillon de légumes."],
  w41: ["Avec du manioc et du gombo, plus proche de la recette de Saint-Louis."],
  w42: ["Au poulet (pollo saltado)."],
  w43: ["Aux crevettes déjà cuites : sans risque lié au poisson cru, mais il n'est alors plus halal."],
  w44: ["Sans porc : bœuf séché ou paleron, et saucisses de volaille fumées."],
  w45: ["Aux haricots noirs et au fromage (dominó), version végétarienne."],
  w46: ["Avec des bananes plantains frites à côté."],
  w47: ["Sur des travers de porc, 2 heures à 160 °C (il n'est alors plus sans porc ni halal)."],
  w48: ["Sans porc : hauts de cuisse de poulet, 1 heure 30 à 150 °C."],
  w49: ["Avec du poulet et des petits pois (la galvaude), ou du porc effiloché."],
  w50: ["Sans poisson cru : saumon rôti, tofu mariné ou crevettes cuites."],
  w51: ["À la pintade, 1 heure 30 de cuisson."],
  w52: ["Avec des plantains rôtis au four 25 minutes à 200 °C, plus léger."],
  w53: ["Avec l'injera, la galette de teff éthiopienne."],
  w54: ["Aux haricots rouges ou aux pois chiches, la première version, végétarienne."],
  w55: ["Aux crevettes, ou au thon frais."],
  w56: ["Avec du poulet ou un mélange de viandes, pour les fêtes."],
  a08: ["Sans gluten : flocons d'avoine certifiés sans gluten ou un peu plus de noix à la place de la chapelure, servie avec des bâtonnets de légumes.", "Plus rapide : poivrons grillés en bocal, bien égouttés."],
  a09: ["Plus riche : beurre mou ou fromage frais à la place du fromage blanc.", "Sans lactose : avocat écrasé à la place du fromage blanc."],
  a10: ["Au saumon fumé ou au jambon de dinde en dés à la place des champignons.", "Sans gluten : mouillettes de légumes (asperges, bâtonnets de carotte)."],
  b06: ["Aux pommes : une pomme en fines lamelles revenue dans le beurre du plat avant de verser la pâte.", "Sans lactose : lait d'avoine et huile neutre."],
  d10: ["Frangipane de pâtissier : deux tiers de crème d'amande, un tiers de crème pâtissière, plus fondante.", "Poire-amande : demi-poires pochées posées sur la crème avant de refermer."],
  d11: ["Poires Belle-Hélène : avec une boule de glace vanille et des amandes effilées grillées.", "Au vin rouge épicé, la version de bistrot (elle n'est alors plus sans alcool ni halal)."],
  d12: ["Traditionnel : pruneaux trempés dans un peu de rhum (le far n'est alors plus sans alcool ni halal) ou dans du thé chaud.", "Nature, sans fruits, comme on le sert souvent en Bretagne."]
};

/* ---------- BATCH COOKING ----------
   Plats qui se préparent en grande quantité et se gardent 3 jours au réfrigérateur
   ou se congèlent sans perdre en qualité.                                          */
const BATCH = ["p08", "p15", "f16", "v01", "v02", "v04", "v05", "v07", "v13", "v18", "s07", "m03", "e03", "e13", "g08", "g12",
  "p17", "p18", "s17", "m17", "m18", "a04", "b03", "b05", "d09",
  "e25", "p21", "s20", "a08", "d12", "e26", "f19", "v19", "s22", "p23", "p24", "s24", "e31", "p25", "p26", "p27", "p28", "m22", "m23",
  "p29", "e38", "v20", "p31", "s30", "p34", "e41", "e42", "s31", "m25", "m28", "m29", "m30", "p36", "p38", "p40", "p41", "g20", "s32",
  "w01", "w09", "w11", "w12", "w14", "w17", "w18", "w19", "w27", "w31", "w32", "w33", "w34", "w36", "w38", "w39", "w40", "w44", "w46", "w48", "w51", "w53", "w54", "w55", "w56"];

/* course : plat (par défaut), entree, dessert, petit-dejeuner.
   Seuls les plats entrent dans la génération du planning (déjeuner, dîner). */
RECIPES.forEach(r => {
  Object.assign(r, { waitTime: 0, ahead: null }, RECIPE_META[r.id] || {});
  r.leftover = !NO_LEFTOVER.includes(r.id);
  r.course = r.course || "plat";
  r.variants = r.variants || VARIANTS[r.id] || [];
  r.batch = BATCH.includes(r.id);
});
