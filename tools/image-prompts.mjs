/* Mijote : description visuelle de chaque recette pour la génération d'images.
 *
 * Pourquoi un fichier à part : le nom français d'une recette ("Mousse au chocolat", "Pizza margherita
 * croustillante, cuisson poêle puis gril") est un mauvais prompt. Les modèles d'images comprennent mal le
 * français, se laissent distraire par les mots de technique ("poêle", "gril", "la vraie") et ne savent pas
 * à quoi le plat doit ressembler. Ici, chaque recette est décrite en anglais, telle qu'on la voit dans
 * l'assiette : contenant, éléments visibles, couleurs, textures.
 *
 * Format : id: [description, angle]
 *   description : ce qu'on voit, en anglais, sujet d'abord, sans négation (FLUX ne gère pas "no ..." :
 *                 écrire "no tomato" fait souvent apparaître une tomate).
 *   angle       : "top" (vue du dessus, défaut : bols, assiettes plates, pizzas, salades)
 *                 ou "side" (trois quarts, pour ce qui a de la hauteur : burgers, gâteaux, verrines, tacos).
 *
 * Ajouter une recette : ajouter sa ligne ici. tests/data.test.js vérifie qu'aucune recette n'en manque.
 */
export const VISUALS = {
  /* ---------- Protéiné ---------- */
  p01: ["a boneless chicken thigh with deeply golden crispy skin, sliced, next to a mound of fluffy white pilaf rice and charred broccoli florets, a little lemon butter sauce and chopped parsley, on a wide matte plate"],
  p02: ["thin slices of beef stir-fried with broccoli florets in a glossy brown ginger garlic sauce, beside a mound of jasmine rice, in a shallow bowl"],
  p03: ["a glazed salmon fillet with a shiny dark amber soy-honey glaze and sesame seeds, a mound of white rice and thin slices of pickled cucumber, on a plate"],
  p04: ["a golden breaded turkey escalope, a smooth orange sweet potato purée and a small crisp green salad, on a wide plate"],
  p05: ["three grilled oblong beef kofta skewers on a bed of bulgur wheat speckled with green herbs, a drizzle of white yogurt tahini sauce, on a plate"],
  p06: ["a white cod fillet with a golden crust of chopped almonds and herbs, on a bed of small green lentils dressed with mustard, on a plate"],
  p07: ["red-orange tandoori roasted chicken pieces with charred edges, bright yellow turmeric rice and a small bowl of white cucumber mint raita"],
  p08: ["a bowl of dark red chili con carne with ground beef and kidney beans, white rice on the side, a spoonful of sour cream and a lime wedge"],
  p09: ["a soft folded yellow omelette with melted comté cheese, sautéed sliced brown mushrooms and a small green salad, on a plate"],
  p10: ["golden yogurt-marinated chicken strips, halved roasted baby potatoes and a bright green herb sauce, on a plate"],
  p11: ["a steamed pink salmon fillet topped with fine ginger strips, white rice, wilted spinach and a dark soy sesame sauce, in a shallow bowl"],
  p12: ["a thick seared beef patty with a glossy brown shallot sauce, golden sautéed baby potatoes, on a bistro plate"],
  p13: ["grilled chicken satay skewers with a thick peanut sauce, jasmine rice, sliced cucumber and crushed peanuts, on a plate"],
  p14: ["thin golden turkey escalopes in a lemon butter sauce with capers, ribbon tagliatelle pasta tossed with parsley, on a plate"],
  p15: ["turkey meatballs in a rich red tomato sauce over small rice-shaped orzo pasta, with basil leaves, in a shallow bowl"],
  p16: ["stir-fried minced chicken with holy basil and red chili, a crispy-edged fried egg on top, white rice, in a bowl"],
  p17: ["a deep bowl of beef bourguignon: dark red wine stew with large beef chunks, small bacon lardons, button mushrooms and pearl onions, parsley"],
  p18: ["a bowl of butter chicken: chicken pieces in a creamy orange tomato sauce, a swirl of cream, white basmati rice on the side, coriander leaves"],

  /* ---------- Fast-food maison ---------- */
  f01: ["a smash burger in a toasted brioche bun with two thin crispy-edged beef patties, melted cheese, caramelised onions and burger sauce, oven fries beside it, on a board", "side"],
  f02: ["a crispy fried chicken burger in a toasted bun with craggy golden breading, creamy coleslaw spilling out, on a plate", "side"],
  f03: ["three soft corn tortilla tacos filled with citrus chicken, fresh pico de gallo, bright pink pickled red onions and coriander, a lime wedge, on a plate", "side"],
  f04: ["a whole round margherita pizza with a puffy charred crust, red tomato sauce, melted white mozzarella patches and fresh basil leaves, on a round board"],
  f05: ["a golden toasted croque-monsieur sandwich with bubbling browned béchamel and cheese on top, cut in half showing ham inside, a small green salad, on a plate", "side"],
  f06: ["golden crispy panko-crusted fish fillets, thick oven chips, a ramekin of white tartare sauce and a lemon wedge, on a plate"],
  f07: ["an open warm pita filled with sliced roasted chicken shawarma, lettuce, tomato, red onion and white garlic sauce, on a plate", "side"],
  f08: ["crispy golden panko chicken nuggets, orange sweet potato fries and a small bowl of honey mustard sauce, on a plate"],
  f09: ["a baking dish of macaroni and cheese with a golden crunchy breadcrumb crust, one spoonful scooped out showing creamy orange cheese sauce"],
  f10: ["golden toasted quesadilla wedges filled with chicken, black beans and melted cheese, a bowl of green guacamole and a bowl of sour cream"],
  f11: ["a black bean veggie burger in a toasted bun with a dark patty, melted cheddar and grilled onions, on a plate", "side"],
  f12: ["a bowl of spaghetti carbonara: every strand of spaghetti evenly coated in a silky creamy pale yellow cheese sauce, small crispy browned bacon bits, pale pink and golden brown, mixed in, grated pecorino and lots of cracked black pepper on top, an all yellow and cream coloured dish"],
  f13: ["a hot dog in a soft long bun with a grilled sausage, golden caramelised onions and sliced cucumber pickles, mustard zigzag, on a plate", "side"],
  f14: ["Japanese chicken katsu curry: sliced golden panko-fried chicken cutlet leaning on white rice, thick brown curry sauce poured beside it, on a plate"],
  f15: ["a wrap cut in half showing crispy green-centred falafels, shredded purple cabbage and white tahini sauce, on a plate", "side"],
  f16: ["a square portion of lasagne on a plate showing distinct layers of pasta, meat bolognese and white béchamel, golden bubbly top", "side"],

  /* ---------- Sain & équilibré ---------- */
  s01: ["a buddha bowl with sections of quinoa, roasted orange sweet potato cubes, crispy chickpeas, greens and a drizzle of tahini sauce"],
  s02: ["roast chicken pieces with golden skin and herbs, roasted carrots, parsnips and potatoes, a little pan jus, on a plate"],
  s03: ["an opened parchment paper parcel containing a white fish fillet with orange slices and thin fennel, brown rice with herbs beside it"],
  s04: ["a warm salad of green lentils, roasted deep red beetroot cubes, crumbled white goat cheese and walnuts, in a shallow bowl"],
  s05: ["a stir-fry of turkey strips with colourful crunchy vegetables, red pepper, carrot, snow peas, over rice noodles, in a bowl"],
  s06: ["a roasted trout fillet with crispy skin, herby quinoa, grilled courgette slices and a white yogurt dill sauce, on a plate"],
  s07: ["a bowl of smooth bright orange butternut squash soup topped with toasted seeds and a swirl of oil, two slices of toast with goat cheese on the side"],
  s08: ["a steamed white cod fillet, brown rice, steamed green beans and broccoli, a light ginger lime sauce, on a plate"],
  s09: ["a pan of green shakshuka: eggs baked in sautéed spinach and courgette, crumbled white feta, slices of toasted bread on the side"],
  s10: ["a bowl of light yellow coconut chicken curry with wilted spinach, basmati rice on the side, coriander leaves"],
  s11: ["a thick roasted cauliflower steak with golden edges on a smooth white bean purée, sprinkled with green gremolata, on a plate"],
  s12: ["a composed salade niçoise: green beans, halved soft-boiled eggs with jammy yolks, tuna chunks, small potatoes, black olives, anchovy fillets, tomatoes, on a plate"],
  s13: ["a salmon fillet with vegetables in an opened parchment parcel, lemon quinoa beside it, on a plate"],
  s14: ["a bowl of creamy pale tom kha soup with chicken, mushrooms, lemongrass, coconut milk, rice noodles, red chili and coriander"],
  s15: ["a thick golden vegetable frittata wedge with roasted peppers and herbs, a small salad of rocket leaves and parmesan shavings, on a plate"],
  s16: ["two grilled turkey skewers with lemon and oregano, a Greek quinoa salad with cucumber, tomato, red onion, olives and feta, on a plate"],
  s17: ["chicken basquaise: chicken pieces stewed with red and green peppers and tomato, white rice on the side, on a plate"],

  /* ---------- Végétalien ---------- */
  v01: ["a bowl of chana masala: chickpeas in a thick spiced red-brown tomato sauce, basmati rice, pink pickled onions and coriander"],
  v02: ["a bowl of golden-yellow red lentil dal topped with a sizzling tadka of garlic and cumin seeds, white rice and shredded purple cabbage"],
  v03: ["crispy golden tofu cubes coated in a glossy sticky red-brown sweet and savoury sauce, broccoli and white rice, sesame seeds, in a bowl"],
  v04: ["a bowl of vegan chili with beans and orange sweet potato cubes in red sauce, a scoop of green guacamole and white rice"],
  v05: ["spaghetti topped with a thick brown lentil and mushroom bolognese, golden garlic breadcrumbs sprinkled on top, in a shallow bowl"],
  v06: ["a bowl of ramen in an opaque beige miso sesame broth with noodles, grilled tofu slices, sautéed mushrooms, yellow corn and spring onions"],
  v07: ["a vegetable tagine with carrots, courgette, chickpeas and dried apricots in a golden spiced sauce, couscous with toasted almonds beside it"],
  v08: ["a creamy mushroom and green pea risotto in a shallow bowl, drizzled with bright green parsley oil"],
  v09: ["three soft tortilla tacos filled with roasted orange sweet potato cubes, black beans and a mango lime salsa, coriander, a lime wedge", "side"],
  v10: ["a plate of pad thai: stir-fried flat rice noodles with tofu, bean sprouts, crushed peanuts, spring onions and a lime wedge"],
  v11: ["marinated steamed tofu slices with a ginger spring onion sauce, fragrant rice and steamed green vegetables, in a bowl"],
  v12: ["spiced roasted cauliflower florets with charred edges, a swirl of smooth houmous, warm pita bread, on a plate"],
  v13: ["a bowl of smooth bright orange carrot ginger coconut soup with a swirl of coconut milk, spiced golden croutons on top"],
  v14: ["penne pasta coated in a green rocket and walnut pesto, blistered roasted cherry tomatoes on top, in a bowl"],
  v15: ["halved aubergines roasted with a glossy dark tamari ginger glaze, scored flesh, rice and sesame cucumber salad, on a plate"],
  v16: ["homemade potato gnocchi in a bright red tomato sauce with fresh basil leaves, in a shallow bowl"],
  v17: ["a thin golden crispy chickpea flour pancake (socca) cut in wedges, grilled vegetables and a tahini lemon sauce, on a plate"],
  v18: ["a portion of lentil and mushroom shepherd's pie with an orange sweet potato mash top, golden ridges, in a baking dish"],

  /* ---------- Méditerranéen ---------- */
  m01: ["a roasting tray of golden chicken thighs with lemon halves, green olives and roasted potato wedges"],
  m02: ["linguine with pink prawns, garlic, lemon zest and chopped parsley, golden breadcrumbs on top, in a shallow bowl"],
  m03: ["a square portion of moussaka showing layers of aubergine, minced lamb in tomato sauce and a thick golden béchamel top", "side"],
  m04: ["a colourful ratatouille of diced aubergine, courgette, red pepper and tomato beside a creamy yellow polenta with parmesan, in a shallow bowl"],
  m05: ["chicken souvlaki skewers, a bowl of white tzatziki, warm pita bread and oven fries sprinkled with oregano, on a plate"],
  m06: ["a whole roasted sea bream with crispy skin on sliced fennel, cherry tomatoes and black olives, a fresh sauce vierge, on an oval plate"],
  m07: ["a pan of red shakshuka: eggs poached in a red pepper and tomato sauce, crumbled feta and herbs, toasted bread beside it"],
  m08: ["creamy orzo cooked like risotto with tomatoes, wilted spinach and crumbled feta, in a shallow bowl"],
  m09: ["pasta alla norma: rigatoni in tomato sauce with golden fried aubergine cubes and a spoonful of white ricotta, basil, in a bowl"],
  m10: ["a shallow paella pan with saffron yellow rice, chicken pieces, pink prawns, green peas and lemon wedges"],
  m11: ["a fattoush salad with crispy pita croutons, lettuce, tomato, cucumber, radish, sliced sumac grilled chicken, drizzle of dark pomegranate molasses"],
  m12: ["a white cod fillet topped with a provençal sauce of tomato, olives and capers, crushed potatoes with olive oil, on a plate"],
  m13: ["a bowl of pasta e ceci: short pasta and chickpeas in a thick golden broth with rosemary, drizzled with red chili oil"],
  m14: ["a tagine dish with kefta meatballs in tomato sauce and eggs baked on top, couscous beside it"],
  m15: ["halved aubergines stuffed with minced lamb, pine nuts and mint, drizzled with white yogurt sauce, on a plate"],
  m16: ["a sheet pan with a salmon fillet on orzo pasta, cherry tomatoes, black olives, crumbled feta and lemon slices"],
  m17: ["a bowl of soupe au pistou: vegetable soup with white beans, green beans, courgette and pasta, a spoonful of green basil pistou on top"],
  m18: ["chicken couscous: a mound of fluffy semolina, chicken pieces, carrots, courgettes, turnips and chickpeas, a bowl of golden spiced broth beside it"],

  /* ---------- Express ---------- */
  x01: ["creamy soft French scrambled eggs, sliced avocado and a slice of toasted country bread, on a plate"],
  x02: ["a twirl of spaghetti cacio e pepe: pasta coated in a creamy white pecorino sauce with lots of coarse black pepper, in a shallow bowl"],
  x03: ["pink prawns sautéed with garlic, lemon and parsley on a bed of herbed couscous, on a plate"],
  x04: ["a salmon fillet with crispy skin, warm green lentils and a white yogurt dill sauce, on a plate"],
  x05: ["stir-fried egg noodles with chicken, shredded cabbage and carrot in a glossy soy honey sauce, in a bowl"],
  x06: ["golden pan-fried gnocchi with green peas, lemon zest and grated parmesan, in a shallow bowl"],
  x07: ["two slices of grilled bread topped with tomato, grilled sardine fillets, thin red onion and lemon, on a board"],
  x08: ["Cantonese fried rice with scrambled egg pieces, diced pink turkey ham and green peas, in a bowl"],
  x09: ["a wrap cut in half filled with tuna, avocado, sweetcorn, crunchy cabbage and a lime yogurt sauce, on a plate", "side"],
  x10: ["spaghetti in a creamy lemon ricotta sauce with wilted spinach and chopped green pistachios, in a shallow bowl"],
  x11: ["sautéed bulgogi-style minced beef with sesame and spring onions over white rice, vinegared cucumber slices on the side, in a bowl"],
  x12: ["strips of chicken in a creamy mustard tarragon sauce over tagliatelle, on a plate"],
  x13: ["three soft flour tortilla tacos filled with peeled pink paprika prawns, lime slaw and a creamy sauce, lime wedge", "side"],
  x14: ["a split baked sweet potato stuffed with black beans, crumbled feta and a lime sauce, on a plate"],
  x15: ["pan-fried chickpeas with wilted spinach, garlic and cumin, topped with a soft-boiled egg cut open, in a shallow bowl"],
  x16: ["stir-fried tofu with rice noodles and a peanut lime sauce, crushed peanuts and herbs, in a bowl"],
  x17: ["glossy teriyaki-glazed chicken slices with sesame seeds, white rice and steamed broccoli, in a bowl"],
  x18: ["spaghetti aglio olio e peperoncino: pasta glistening with olive oil, golden garlic slices, red chili flakes and chopped parsley, in a shallow bowl"],

  /* ---------- Économique ---------- */
  e01: ["restaurant-style egg fried rice with scrambled egg, green peas and sliced spring onions, in a bowl"],
  e02: ["a white ceramic soup bowl of French onion soup with a thick crust of melted, browned gratinéed cheese over bread", "side"],
  e03: ["a portion of hachis parmentier in a baking dish: a golden-ridged mashed potato top over minced beef"],
  e04: ["a whole round thick Spanish potato omelette on a plate, smooth golden-brown top, one triangular slice cut out and set beside it showing a pale yellow interior of thin potato slices, a small bowl of sliced tomato salad next to the plate"],
  e05: ["penne all'arrabbiata in a bright red spicy tomato sauce with chopped parsley, in a bowl"],
  e06: ["a bowl of pale green leek and potato velouté soup with a poached egg on top and golden garlic croutons"],
  e07: ["two golden crispy potato rösti with a fried egg and a mustard-dressed green salad, on a plate"],
  e08: ["a bowl of creamy small elbow macaroni pasta with diced pink ham and melted comté cheese"],
  e09: ["sticky honey-mustard glazed chicken drumsticks with roasted potato wedges and thyme, on a plate"],
  e10: ["mujaddara: rice and brown lentils topped with a heap of crispy fried onions, a bowl of garlic yogurt with cucumber"],
  e11: ["golden tuna and potato fish cakes, a small bowl of light tartare sauce and a lemon wedge, on a plate"],
  e12: ["short pasta with golden roasted cauliflower florets, garlic, capers and crunchy breadcrumbs, in a bowl"],
  e13: ["two browned Toulouse sausages on a bed of stewed green lentils with carrot slices, in a shallow bowl"],
  e14: ["a smooth buttery mashed potato, two fried eggs and garlic sautéed spinach, on a plate"],
  e15: ["two baked potatoes in their skins split open, filled with herbed fromage blanc and flaked tuna, on a plate"],
  e16: ["steamed potatoes, leeks and halved boiled eggs with a mustard caper vinaigrette, on a plate"],
  e17: ["a baking dish of tuna pasta gratin with white béchamel and a golden breadcrumb crust"],
  e18: ["spaghetti alla puttanesca in red tomato sauce with black olives, capers and anchovies, parsley, in a shallow bowl"],
  e19: ["a slice of quiche lorraine showing a yellow custard filling with bacon lardons and a golden crust, green salad beside it", "side"],
  e20: ["a baking dish of Belgian endives wrapped in ham, covered with golden bubbling comté béchamel"],
  e21: ["a large pot of steamed black mussels opened in a white wine, shallot and parsley broth, slices of grilled bread"],
  e22: ["a square folded brown buckwheat crêpe galette complète with ham, melted cheese and a sunny egg yolk in the centre, on a plate"],

  /* ---------- Gastronomique ---------- */
  g01: ["fanned slices of pink duck breast with crispy skin, a glossy honey cider sauce, a smooth celeriac purée and glazed parsnips, on a fine plate"],
  g02: ["a thick beef fillet steak with a creamy peppercorn sauce, a square of layered golden gratin dauphinois, on a fine plate"],
  g03: ["three thick round sea scallops, cylindrical ivory-white flesh with a seared golden-brown top, sitting on a swoosh of smooth white cauliflower purée, drizzled with nutty brown butter, on a fine white plate", "side"],
  g04: ["a porcini and wild mushroom risotto with sliced cèpes on top and parmesan shavings, in a shallow bowl"],
  g05: ["a sea bass fillet with crisp skin on a bed of soft leek fondue, a pale beurre blanc sauce and steamed small potatoes, on a fine plate"],
  g06: ["a roasted chicken supreme with golden skin, a dark glossy jus, a smooth orange carrot mousseline and green asparagus, on a fine plate"],
  g07: ["three lamb chops with long clean white rib bones, pink centres and a bright green herb crust, leaning against each other, a small round tian of overlapping courgette, tomato and aubergine slices, a dark glossy jus, on a fine plate", "side"],
  g08: ["braised beef cheeks in a dark glossy red wine sauce, a smooth buttery purée and glazed carrots, on a fine plate"],
  g09: ["a breaded golden soft-boiled egg cut open with a runny yolk, on a bright green pea and mint cream, roasted asparagus, on a fine plate"],
  g10: ["a neat round of raw red hand-chopped beef tartare topped with an egg yolk, small condiments of capers and shallots, a cone of golden fries beside it"],
  g11: ["homemade ricotta spinach ravioli in a sage brown butter with toasted hazelnuts, on a plate"],
  g12: ["a creamy white veal blanquette with tender veal pieces, glazed button mushrooms and pearl onions, pilaf rice beside it, in a shallow bowl"],
  g13: ["linguine with whole red gambas prawns in an orange-red bisque sauce, parsley, in a shallow bowl"],
  g14: ["a thin rectangular puff pastry tart with sautéed mushrooms and melted comté, a soft egg in the centre, an herb salad, on a board"],
  g15: ["slices of seared tuna with a sesame crust and a raw deep red centre, crunchy wok vegetables and a ginger sauce, on a fine plate"],
  g16: ["a wide bowl of bouillabaisse: pieces of white fish in a saffron orange broth, toasted croutons topped with orange-red rouille"],
  g17: ["a whole roasted golden cauliflower drizzled with white tahini sauce, ruby pomegranate seeds, dukkah and fresh herbs, on a platter"],
  g18: ["a seared ribeye steak sliced, topped with a melting disc of herb butter, a golden layered round of pommes Anna, on a fine plate"],

  /* ---------- Entrées ---------- */
  a01: ["a glass bowl of smooth chilled red gazpacho soup garnished with finely diced cucumber, pepper and a drizzle of olive oil"],
  a02: ["halved hard-boiled eggs filled with a yellow mimosa yolk mixture, sprinkled with chopped chives, on a plate with lettuce leaves"],
  a03: ["a bowl of finely grated bright orange carrot salad with lemon, olive oil and chopped parsley"],
  a04: ["a bowl of smoky creamy beige baba ganoush aubergine dip with a drizzle of olive oil and parsley, wedges of pita bread"],
  a05: ["a small bowl of celeriac remoulade salad: a heap of very short thin matchsticks of raw ivory celery root, coated in a thick creamy pale yellow mustard mayonnaise, chopped parsley on top, coarse and salad-like"],
  a06: ["a caprese salad: alternating slices of red tomato and white mozzarella with fresh basil leaves and olive oil, on a plate"],
  a07: ["translucent rice paper spring rolls showing pink prawns, herbs and vermicelli inside, a small bowl of nuoc mam dipping sauce", "side"],

  /* ---------- Petit-déjeuner ---------- */
  b01: ["a stack of thick fluffy golden pancakes topped with red berries and maple syrup dripping down the sides", "side"],
  b02: ["a bowl of creamy oat porridge topped with caramelised pan-fried apple slices and a dusting of cinnamon"],
  b03: ["a bowl of plain white yogurt topped with crunchy golden homemade granola clusters with almonds and red berries"],
  b04: ["two slices of golden French toast pain perdu dusted with cinnamon sugar, on a plate"],
  b05: ["a loaf of dark golden banana bread with a cracked top, two thick slices cut and showing a moist crumb, on a wooden board", "side"],

  /* ---------- Desserts ---------- */
  d01: ["thin lacy French crêpes folded into triangles, sprinkled with sugar, a lemon wedge, on a plate"],
  d02: ["a small glass ramekin of airy dark brown chocolate mousse, smooth bubbly surface, a few chocolate shavings on top", "side"],
  d03: ["a square portion of tiramisu showing layers of coffee-soaked ladyfingers and white mascarpone cream, dusted with cocoa powder", "side"],
  d04: ["a bowl of creamy white rice pudding with a vanilla pod, a light golden skin on top"],
  d05: ["a thin round apple tart with neat overlapping fanned apple slices, golden caramelised edges, on a round board"],
  d06: ["a baking dish of clafoutis: golden puffed baked custard studded with dark red cherries, dusted with icing sugar"],
  d07: ["a small dark chocolate fondant cake cut open with a molten liquid chocolate centre flowing onto the plate", "side"],
  d08: ["a white vanilla panna cotta unmoulded on a plate, topped with a bright red berry coulis running down", "side"],
  d09: ["a baking dish of apple crumble with a golden crunchy crumble top, a spoonful scooped out showing soft cinnamon apples"],
  /* ---------- Lot 2 : plats du monde et classiques ---------- */
  e23: ["a thick round Japanese okonomiyaki cabbage pancake with pink shrimp pieces, brushed with glossy dark brown sauce, white mayonnaise zigzag lines, sesame seeds and sliced green onion, one wedge cut, on a plate"],
  e24: ["a baking dish of croziflette: small square buckwheat pasta in cream with golden onions and smoked turkey cubes, topped with melted bubbling reblochon cheese with its orange rind, a small green salad beside it"],
  f17: ["two thin round Turkish lahmacun flatbreads covered with a fine layer of red spiced minced beef, golden crisp edges, topped with a heap of sliced red onion, sumac and parsley, lemon wedges"],
  m19: ["two golden crispy half-moon Tunisian brik pastries, one cut open showing tuna, potato, parsley and a runny egg yolk, a green salad and lemon wedges, on a plate"],
  x19: ["a baking dish of small square ravioles du Dauphiné baked in cream with a golden bubbling grated cheese top, sprinkled with chopped chives"],
  e25: ["Senegalese chicken yassa: browned chicken thighs on a thick bed of soft golden caramelised onions in a lemony mustard sauce with green olives, white rice beside it, on a plate"],
  s18: ["a shallow pan of Brazilian moqueca: chunks of white fish in an orange coconut milk sauce with red pepper strips and tomato, fresh coriander leaves, lime wedges, a bowl of white rice"],
  s19: ["Thai khao man gai: slices of pale poached chicken with silky skin on a mound of glossy rice, cucumber slices, coriander, a small bowl of dark ginger soy sauce and a small bowl of clear broth"],
  p19: ["a Korean bibimbap bowl: rice topped with neat sections of sautéed spinach, carrot sticks, zucchini, bean sprouts and browned minced beef, a sunny-side-up egg in the centre, sesame seeds, a small dish of red gochujang sauce"],
  p20: ["beef stroganoff: strips of beef and sliced mushrooms in a creamy pale paprika sauce, served over buttered ribbon tagliatelle, chopped parsley, on a plate"],
  p21: ["a cast iron pot of Flemish carbonnade: dark glossy beer and gingerbread stew with large tender beef chunks and caramelised onions, a few steamed potatoes and chopped parsley beside it"],
  f18: ["a row of pan-fried Japanese gyoza dumplings with pleated tops and crispy golden bottoms turned upward, a small dish of soy vinegar dipping sauce, thin cucumber slices with sesame, on a plate"],
  s20: ["a bowl of palak paneer: smooth vivid green spiced spinach sauce with golden seared paneer cubes, a swirl of cream, white basmati rice beside it"],
  m20: ["a Turkish gözleme: a thin golden flatbread folded into a rectangle with brown spots, cut into pieces showing a spinach and white feta filling, a small bowl of yogurt with mint"],
  m21: ["a stack of golden Turkish zucchini fritters flecked with green dill and white feta, a bowl of garlic yogurt sauce, warm pita bread, on a plate"],
  x20: ["Turkish çılbır: two poached eggs with runny yolks on a bed of thick white garlic yogurt, drizzled with bright red-orange paprika butter, fresh dill, slices of toasted country bread, in a shallow bowl"],
  x21: ["huevos rancheros: two corn tortillas topped with mashed black beans, fried eggs with runny yolks, red ranchera tomato sauce, sliced avocado, coriander and lime wedges, on a plate"],

  /* ---------- Lot 2 : entrées, petit-déjeuner, desserts ---------- */
  a08: ["a shallow bowl of muhammara: a coarse deep red roasted pepper and walnut dip with a swirl of olive oil, chopped walnuts on top, triangles of toasted pita around it"],
  a09: ["a small jar and a bowl of sardine rillettes speckled with chives and lemon zest, slices of grilled country bread spread with it, a lemon wedge, on a wooden board"],
  a10: ["two white ramekins of baked eggs en cocotte with cream and sautéed mushrooms, glossy runny yolks, chopped chives, toast soldiers beside them"],
  b06: ["a puffed golden Dutch baby pancake in a cast iron skillet with tall crisp ragged edges, dusted with sugar, red berries and a lemon wedge"],
  d10: ["a French galette des rois: a round golden puff pastry cake with a glossy scored rosette pattern on top, one slice cut showing the almond frangipane filling, a gold paper crown beside it"],
  d11: ["two whole peeled poached pears standing upright on a plate in amber spiced syrup with a star anise and a vanilla pod, glossy dark chocolate sauce poured over"],
  d12: ["a baking dish of Breton far: a dense golden custard cake with a deeply browned top, cut into squares showing dark prunes inside", "side"],
  e26: ["a bowl of spaghetti bolognese: spaghetti coated in a thick dark red beef and tomato ragu, topped with finely grated parmesan"],
  x22: ["a wide pan of one pot linguine with halved cherry tomatoes, fresh basil leaves and a glossy light sauce, sprinkled with parmesan"],
  p22: ["a plate with a golden chicken escalope covered in a creamy mushroom sauce with chopped parsley, white basmati rice beside it"],
  f19: ["a shallow bowl of penne in tomato sauce topped with browned beef meatballs and grated parmesan"],
  e27: ["a baking dish of whole stuffed tomatoes with their caps on, filled with browned beef stuffing, sitting on orange tomato rice"],
  s21: ["a large bowl of Caesar salad: green romaine leaves coated in creamy dressing, sliced grilled chicken, golden croutons and parmesan shavings"],
  e28: ["a round puff pastry tart covered with overlapping roasted tomato slices and thyme on melted cheese, golden crisp edges"],
  e29: ["a round quiche with a golden top showing soft green leeks and slices of goat cheese, one slice cut out"],
  e30: ["a baking dish of cauliflower gratin: white cauliflower florets in creamy sauce under a golden brown melted cheese crust"],
  f20: ["a baking dish of gnocchi gratin with orange butternut squash cubes, melted browned mozzarella, sage leaves and chopped hazelnuts"],
  v19: ["a deep bowl of minestrone soup: diced carrots, potatoes, celery, leek and cabbage with white beans and small tube pasta in a light tomato broth"],
  s22: ["a bowl of smooth deep orange pumpkin soup topped with crumbled chestnuts and toasted green pumpkin seeds, a slice of toasted country bread beside it"],
  p23: ["a large platter of pot-au-feu: tender chunks of boiled beef with whole carrots, turnips, leeks and potatoes, a small bowl of clear broth, grain mustard and gherkins beside it"],
  p24: ["a cast iron pot of lamb stew with browned lamb chunks, carrots, turnips, small potatoes and bright green peas in a glossy brown sauce"],
  f21: ["a baking dish of tartiflette: sliced potatoes with bacon lardons and onions under melted reblochon cheese with its golden orange rind"],
  s23: ["a plate of creamy orange pumpkin risotto topped with diced roasted pumpkin, crispy fried sage leaves and parmesan shavings"],
  s24: ["a bowl of chicken colombo curry: chicken thighs in a yellow spiced sauce with chunks of sweet potato and carrot, white rice and a lime wedge beside it"],
  e31: ["a plate of sausage rougail: thick slices of browned sausage in a chunky tomato and onion sauce, with white rice and red kidney beans"],
  p25: ["a bowl of beef mafe: tender beef chunks, sweet potato and carrot in a thick orange-brown peanut sauce, served with white rice"],
  p26: ["a cast iron pot of coq au vin: chicken legs in a dark glossy red wine sauce with button mushrooms, pearl onions and bacon lardons, steamed potatoes beside it"],
  x23: ["a shallow bowl of tagliatelle in a light cream sauce with pink salmon cubes, chopped fresh dill and lemon zest"],
  f22: ["a plate with a golden breaded cordon bleu cut open showing melted cheese and ham inside, green beans and a lemon wedge beside it"],
  e32: ["a plate of browned Toulouse sausage on smooth mashed potatoes with a well of glossy brown onion gravy"],
  e33: ["a round quiche with a golden top showing pink salmon pieces and dark green spinach, one slice cut out"],
  p27: ["a shallow plate of poached chicken leg with whole carrots, leeks and turnips, white rice and a pale creamy sauce poured over"],
  p28: ["a baking dish of duck shepherd's pie: shredded duck under a ridged golden mashed potato crust, one portion scooped out"],
  m22: ["a baking dish of eggplant parmigiana: layers of roasted eggplant, red tomato sauce and melted browned mozzarella with basil leaves"],
  m23: ["a clay dish of chicken tagine: golden chicken thighs with green olives and strips of yellow preserved lemon in a turmeric onion sauce, couscous beside it"],
  s25: ["a bowl of bo bun: white rice vermicelli with seared sliced beef, grated carrot, cucumber sticks, lettuce, bean sprouts, mint and crushed peanuts"],
  f23: ["two wheat tortillas filled with grilled beef strips, charred red pepper and red onion strips, a small bowl of green guacamole beside them"],
};

/* Prompt complet : sujet d'abord (le modèle donne plus de poids au début), cadrage serré ensuite,
   style en dernier. Aucune négation pour FLUX ; OpenAI suit les consignes négatives, on les ajoute pour lui. */
const ANGLE = {
  top: "Overhead flat-lay food photograph shot from directly above",
  side: "Close-up food photograph from a low three-quarter angle"
};
const FRAMING = "The dish is centred and fills most of the frame, tightly cropped, with only a little of the light oak table visible around it.";
const STYLE = "Soft natural daylight from the side, gentle shadows, realistic textures, appetising, natural colours, editorial cookbook photography.";
const OPENAI_EXTRA = " No text, letters or logos, no hands, no people, no kitchen in the background.";

export function visualPrompt(id, provider = "cloudflare") {
  const v = VISUALS[id];
  if (!v) return null;
  const [desc, angle = "top"] = v;
  return `${ANGLE[angle] || ANGLE.top} of ${desc}. ${FRAMING} ${STYLE}${provider === "openai" ? OPENAI_EXTRA : ""}`;
}
