/* ============================================================
   MIJOTE : origine des plats
   Un plat absent de la liste est rattaché à la France et à la cuisine du quotidien.
   L'origine est celle de la recette dont le plat s'inspire, pas un label : beaucoup de plats
   sont partagés entre plusieurs pays. Sert au style « Cuisine du monde » et au filtre du catalogue.
   ============================================================ */
const HOME_REGION = { id: "france", label: "France et quotidien" };
const REGIONS = [
  { id: "italie", label: "Italie", countries: {
    "Italie": "p14 p15 f04 f12 f16 f20 s15 s26 v05 v08 v14 v16 v19 m02 m08 m09 m13 m22 m25 m26 m27 m28 x02 x06 x10 x18 x22 x24 x25 e05 e12 e18 e26 s23 g04 g11 g13 g33 g34"
  } },
  { id: "europe", label: "Autres pays d'Europe", countries: {
    "Allemagne": "w01 w02",
    "Autriche": "w03",
    "Belgique": "p21 w22",
    "Bosnie et Balkans": "w20",
    "Danemark": "w16",
    "Espagne": "m10 e04 w08 w09",
    "Finlande": "w15",
    "Géorgie": "w21",
    "Grèce": "m03 m05 m16 s16 w10 w11",
    "Hongrie": "p36",
    "Irlande": "w12",
    "Pologne": "e44 w17",
    "Portugal": "w06 w07",
    "Roumanie": "w19",
    "Royaume-Uni": "f06 g19 w13",
    "Russie": "p20 g29",
    "Suède": "w14",
    "Suisse": "e07 w04 w05",
    "Ukraine": "w18"
  } },
  { id: "orient", label: "Maghreb et Orient", countries: {
    "Égypte": "w36",
    "Iran": "w34",
    "Liban": "m11 e10 s29 w35",
    "Maroc": "v07 m14 m18 m23 m29 m30 m31",
    "Moyen-Orient": "p05 f15 g17 v12",
    "Tunisie": "m07 m19 s09 w37",
    "Turquie": "f17 m20 m21 x20 v20 f07 m15"
  } },
  { id: "asie", label: "Asie", countries: {
    "Asie": "p11 s08 x16",
    "Cambodge": "p37",
    "Chine": "p02 s05 v03 v11 x05 x08 e01 f26 f32 w23 w24 w25",
    "Corée du Sud": "x11 p19 w26 w27",
    "Inde": "p07 p18 v01 v02 s10 s20 s27 s32 w32",
    "Indonésie": "p13 e43",
    "Japon": "p03 f14 f18 f30 f31 v06 v15 x17 e23 p39",
    "Malaisie": "w30",
    "Ouzbékistan": "w33",
    "Philippines": "w31",
    "Thaïlande": "p16 s14 s19 v10 x26 w29",
    "Vietnam": "s25 p38 w28"
  } },
  { id: "afrique", label: "Afrique et océan Indien", countries: {
    "Afrique du Sud": "w39 w54",
    "Cameroun": "w52",
    "Côte d'Ivoire": "w51",
    "Éthiopie": "w38 w53",
    "La Réunion": "e31 w55",
    "Madagascar": "w56",
    "Mali et Sénégal": "p25",
    "Nigeria et Ghana": "w40",
    "Sénégal": "e25 w41"
  } },
  { id: "ameriques", label: "Amériques et Caraïbes", countries: {
    "Antilles": "s24",
    "Argentine": "f28",
    "Brésil": "s18 w44",
    "Canada": "w49",
    "Cuba": "w46",
    "États-Unis": "f01 f02 f08 f09 f11 f13 f29 s01 s21 w48",
    "Hawaï": "w50",
    "Jamaïque": "w47",
    "Mexique": "f03 f10 f23 f27 v04 v09 p08 x13 x14 x21",
    "Pérou": "w42 w43",
    "Venezuela": "w45"
  } }
];
