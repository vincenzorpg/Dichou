// Banques enrichies CE1 -> CE2 : Grammaire, Orthographe, Découverte du Monde & Énigmes de Logique

const GRAMMAR_BANK_EXTRA = [
  // Nature des mots (CE1 -> CE2)
  { tag: "Nom propre / commun", q: "Lequel de ces mots est un NOM PROPRE (qui prend toujours une majuscule) ?", a: "Paris", c: ["ville", "Paris", "fusée", "planète"], h: "Un nom propre désigne une personne, une ville ou un pays précis : Paris !" },
  { tag: "Nom propre / commun", q: "Lequel de ces mots est un NOM PROPRE ?", a: "Adrien", c: ["héros", "armure", "Adrien", "épée"], h: "Les prénoms sont toujours des noms propres avec une majuscule !" },
  { tag: "Déterminant", q: "Quel est le DÉTERMINANT dans : « Mes bottes spatiales brillent. » ?", a: "Mes", c: ["Mes", "bottes", "spatiales", "brillent"], h: "Le déterminant est le petit mot placé devant le nom : « Mes »." },
  { tag: "Pronom personnel", q: "Par quel pronom peut-on remplacer « Adrien et son ami » ?", a: "Ils", c: ["Il", "Elle", "Ils", "Elles"], h: "Deux garçons (masculin pluriel) → on remplace par « Ils » !" },
  { tag: "Pronom personnel", q: "Par quel pronom peut-on remplacer « La fusée et la planète » ?", a: "Elles", c: ["Il", "Elle", "Ils", "Elles"], h: "Deux noms féminins (féminin pluriel) → on remplace par « Elles » !" },
  { tag: "Pronom personnel", q: "Par quel pronom peut-on remplacer « Ma sœur et moi » ?", a: "Nous", c: ["Vous", "Nous", "Ils", "Je"], h: "Dès qu'il y a « et moi », on remplace par « Nous » !" },
  { tag: "Pronom personnel", q: "Par quel pronom peut-on remplacer « Ton frère et toi » ?", a: "Vous", c: ["Nous", "Vous", "Ils", "Tu"], h: "Dès qu'il y a « et toi », on remplace par « Vous » !" },
  { tag: "Infinitif", q: "Quel est l'INFINITIF du verbe dans : « Les Grots sautent partout. » ?", a: "sauter", c: ["saute", "sauter", "saut", "sautant"], h: "L'infinitif, c'est le nom du verbe quand on dit « il faut... sauter » !" },
  { tag: "Infinitif", q: "Quel est l'INFINITIF du verbe dans : « Adrien prend son bouclier. » ?", a: "prendre", c: ["prend", "prendre", "pris", "prends"], h: "On dit « il faut prendre » → l'infinitif est « prendre » !" },
  { tag: "Infinitif", q: "Quel est l'INFINITIF du verbe dans : « Nous allons sur Mars. » ?", a: "aller", c: ["allons", "aller", "vais", "allé"], h: "« Nous allons » vient du verbe « aller » !" },
  { tag: "Infinitif", q: "Quel est l'INFINITIF du verbe dans : « Tu finis ton exercice. » ?", a: "finir", c: ["finis", "finir", "fin", "fini"], h: "« Tu finis » vient du verbe « finir » (2e groupe) !" },
  { tag: "Phrase négative", q: "Quelle phrase est à la forme NÉGATIVE ?", a: "L'Ork ne sait pas compter.", c: ["L'Ork sait compter.", "L'Ork ne sait pas compter.", "L'Ork compte vite !", "L'Ork aime les maths."], h: "Une phrase négative utilise des lunettes de négation : « ne ... pas » (ou ne ... jamais)." },
  { tag: "Phrase négative", q: "Transforme à la forme négative : « Adrien a peur des Grots. »", a: "Adrien n'a pas peur des Grots.", c: ["Adrien a pas peur des Grots.", "Adrien n'a pas peur des Grots.", "Adrien ne a pas peur.", "Adrien peur pas des Grots."], h: "Devant une voyelle, « ne » devient « n' » : Adrien n'a pas peur !" },

  // Vocabulaire CE1 -> CE2 (Synonymes, Contraires, Familles, Ordre alphabétique)
  { tag: "Synonyme (CE2)", q: "Quel mot est un SYNONYME (même sens) de « gigantesque » ?", a: "énorme", c: ["minuscule", "énorme", "rapide", "triste"], h: "Gigantesque et énorme veulent dire très grand !" },
  { tag: "Synonyme (CE2)", q: "Quel mot est un SYNONYME de « rapide » ?", a: "véloce", c: ["lent", "véloce", "lourd", "calme"], h: "Véloce veut dire très rapide !" },
  { tag: "Synonyme (CE2)", q: "Quel mot est un SYNONYME de « joyeux » ?", a: "content", c: ["fâché", "content", "fatigué", "peur"], h: "Joyeux et content ont le même sens !" },
  { tag: "Contraire", q: "Quel est le CONTRAIRE (antonyme) de « courageux » ?", a: "peureux", c: ["fort", "peureux", "grand", "malin"], h: "Le contraire de courageux, c'est peureux !" },
  { tag: "Contraire", q: "Quel est le CONTRAIRE de « construire » ?", a: "détruire", c: ["fabriquer", "détruire", "réparer", "monter"], h: "Construire ↔ détruire !" },
  { tag: "Contraire", q: "Quel est le CONTRAIRE de « toujours » ?", a: "jamais", c: ["souvent", "parfois", "jamais", "demain"], h: "Toujours ↔ jamais !" },
  { tag: "Famille de mots", q: "Quel mot NE fait PAS partie de la famille de « dent » ?", a: "danser", c: ["dentiste", "dentifrice", "danser", "dentier"], h: "Dentiste, dentifrice et dentier parlent des dents. « Danser » n'a rien à voir !" },
  { tag: "Famille de mots", q: "Quel mot fait partie de la famille de « terre » ?", a: "atterrir", c: ["atterrir", "terrible", "terminer", "tarte"], h: "Atterrir = se poser sur la terre !" },
  { tag: "Ordre alphabétique", q: "Quelle liste est bien rangée dans l'ORDRE ALPHABÉTIQUE ?", a: "armure — bolter — casque", c: ["casque — bolter — armure", "armure — bolter — casque", "bolter — armure — casque", "armure — casque — bolter"], h: "A → B → C : armure, bolter, casque !" },
  { tag: "Ordre alphabétique", q: "Dans le dictionnaire, quel mot vient EN PREMIER ?", a: "cabane", c: ["camion", "cabane", "canard", "carotte"], h: "Tous commencent par CA, donc on regarde la 3e lettre : B vient avant M, N et R → cabane !" },

  // Pluriels & Féminins CE1 -> CE2
  { tag: "Pluriel (CE2)", q: "Quel est le pluriel de « un journal » ?", a: "des journaux", c: ["des journals", "des journaux", "des journales", "des journeaux"], h: "Les noms en -al font -aux au pluriel : des journaux !" },
  { tag: "Pluriel (CE2)", q: "Quel est le pluriel de « un hibou » ?", a: "des hiboux", c: ["des hibous", "des hiboux", "des hibou", "des hiboues"], h: "Hibou fait partie des 7 noms en -ou qui prennent un X (bijou, caillou, chou, genou, hibou, joujou, pou) !" },
  { tag: "Pluriel (CE2)", q: "Quel est le pluriel de « un jeu » ?", a: "des jeux", c: ["des jeus", "des jeux", "des jeu", "des jeues"], h: "Les noms en -eu prennent un X au pluriel : des jeux !" },
  { tag: "Féminin (CE2)", q: "Quel est le féminin de « un directeur » ?", a: "une directrice", c: ["une directeure", "une directrice", "une directeuse", "une directresse"], h: "Directeur → directrice !" },
  { tag: "Féminin (CE2)", q: "Quel est le féminin de « un lion » ?", a: "une lionne", c: ["une lione", "une lionne", "une lionnesse", "une lion"], h: "On double le N : une lionne !" },

  // Conjugaison Présent / Futur / Imparfait / Passé composé (CE1 -> CE2)
  { tag: "Conjugaison (Présent)", q: "Complète au présent : « Je ___ mon armure Terminator. » (finir)", a: "finis", c: ["fini", "finis", "finit", "finissons"], h: "Verbe finir au présent : je finis (avec un S) !" },
  { tag: "Conjugaison (Présent)", q: "Complète au présent : « Nous ___ ensemble contre le Boss. » (finir)", a: "finissons", c: ["finons", "finissons", "finissez", "finissent"], h: "Verbe finir : nous finissons !" },
  { tag: "Conjugaison (Présent)", q: "Complète au présent : « Tu ___ venir dans mon vaisseau ! » (pouvoir)", a: "peux", c: ["peut", "peux", "peus", "pouvez"], h: "Verbe pouvoir avec Tu : tu peux (avec un X) !" },
  { tag: "Conjugaison (Présent)", q: "Complète au présent : « Ils ___ une grande victoire ! » (faire)", a: "font", c: ["fais", "fait", "faites", "font"], h: "Verbe faire avec ils : ils font !" },
  { tag: "Conjugaison (Présent)", q: "Complète au présent : « Vous ___ la vérité. » (dire)", a: "dites", c: ["disez", "dites", "disons", "disent"], h: "Attention au piège ! On dit : vous dites !" },
  { tag: "Conjugaison (Futur)", q: "Complète au futur : « Demain, nous ___ sur une nouvelle planète. » (aller)", a: "irons", c: ["allons", "irons", "irez", "iront"], h: "Verbe aller au futur : nous irons !" },
  { tag: "Conjugaison (Futur)", q: "Complète au futur : « Bientôt, tu ___ Primarque Légendaire ! » (être)", a: "seras", c: ["es", "seras", "sera", "serez"], h: "Verbe être au futur avec Tu : tu seras !" },
  { tag: "Conjugaison (Futur)", q: "Complète au futur : « Les Grots ___ très loin ! » (courir)", a: "courront", c: ["courent", "courront", "courons", "courait"], h: "Au futur avec ils : ils courront (deux R) !" },
  { tag: "Conjugaison (Imparfait)", q: "Complète à l'imparfait : « Avant, nous ___ des petits Scouts. » (être)", a: "étions", c: ["sommes", "étions", "étiez", "étaient"], h: "Verbe être à l'imparfait : nous étions !" },
  { tag: "Conjugaison (Imparfait)", q: "Complète à l'imparfait : « Autrefois, les dinosaures ___ sur Terre. » (vivre)", a: "vivaient", c: ["vivent", "vivait", "vivaient", "vivront"], h: "Avec ils (les dinosaures) à l'imparfait : -aient → vivaient !" },
  { tag: "Passé composé (CE2)", q: "Complète au passé composé : « Hier, Adrien ___ un gros Ork ! » (battre)", a: "a battu", c: ["bat", "battra", "a battu", "battait"], h: "Hier = passé ! Au passé composé : il a battu." },
  { tag: "Passé composé (CE2)", q: "Complète au passé composé : « Hier, nous ___ dans l'espace. » (voyager)", a: "avons voyagé", c: ["voyageons", "avons voyagé", "voyagerons", "voyagions"], h: "Hier + nous → nous avons voyagé !" }
];

const ORTHO_BANK_EXTRA = [
  // Lettres muettes grâce à la famille
  { tag: "Lettre muette", q: "Quelle est la lettre muette à la fin de « un gran_ vaisseau » ? (Indice : grande)", a: "d (grand)", c: ["t (grant)", "d (grand)", "s (grans)", "p (granp)"], h: "On dit « grande », donc « grand » se termine par un D !" },
  { tag: "Lettre muette", q: "Comment s'écrit le mot ? (Indice : petite)", a: "petit", c: ["peti", "petit", "petid", "petis"], h: "Au féminin on dit « petite », donc il y a un T muet : petit !" },
  { tag: "Lettre muette", q: "Comment s'écrit ce liquide blanc ? (Indice : laitier)", a: "du lait", c: ["du lai", "du lait", "du laid", "du lais"], h: "Dans « laitier » on entend le T → du lait !" },
  { tag: "Lettre muette", q: "Comment s'écrit l'animal ? (Indice : renardeau)", a: "un renard", c: ["un renar", "un renard", "un renart", "un renars"], h: "Dans « renardeau » on entend le D → un renard !" },
  { tag: "Lettre muette", q: "Comment s'écrit le mot ? (Indice : blanche)", a: "blanc", c: ["blan", "blanc", "blang", "blant"], h: "On dit « blanche » → « blanc » prend un C muet !" },

  // Sons complexes CE1 -> CE2
  { tag: "Son [f] : f ou ph", q: "Quelle est la bonne orthographe ?", a: "un éléphant", c: ["un éléfant", "un éléphant", "un éléphent", "un ailléphant"], h: "Éléphant s'écrit avec « ph » !" },
  { tag: "Son [f] : f ou ph", q: "Quelle est la bonne orthographe ?", a: "une photo", c: ["une foto", "une photo", "une phauto", "une fauto"], h: "Photo s'écrit avec « ph » !" },
  { tag: "Son [j] : g ou ge", q: "Quelle est la bonne orthographe ?", a: "nous mangeons", c: ["nous mangons", "nous mangeons", "nous manjons", "nous manggeons"], h: "Devant « o », il faut « ge » pour faire [j] : nous mangeons !" },
  { tag: "Son [g] : g ou gu", q: "Quelle est la bonne orthographe ?", a: "une guêpe", c: ["une gêpe", "une guêpe", "une gaipe", "une guèppe"], h: "Devant « ê », il faut « gu » pour entendre [g] : une guêpe !" },
  { tag: "Son [k] : c, qu, k", q: "Quelle est la bonne orthographe ?", a: "un casque", c: ["un caske", "un casque", "un casce", "un kasque"], h: "Casque s'écrit avec « qu » à la fin !" },
  { tag: "Son [s] : c ou ç", q: "Quelle est la bonne orthographe ?", a: "il avançait", c: ["il avancait", "il avançait", "il avansait", "il avanssait"], h: "Devant « a », il faut une cédille (ç) pour faire le son [s] : avançait !" },
  { tag: "Son [s] : tion", q: "Quelle est la bonne orthographe ?", a: "une addition", c: ["une addission", "une addition", "une adition", "une addicion"], h: "Le son [sion] s'écrit souvent « -tion » et addition a deux D !" },
  { tag: "Règle m, b, p", q: "Quelle est la bonne orthographe ?", a: "impossible", c: ["inpossible", "impossible", "imposible", "inposible"], h: "Devant P, le N devient M, et entre deux voyelles on met SS : impossible !" },
  { tag: "Règle m, b, p", q: "Quelle est la bonne orthographe ?", a: "un tambour", c: ["un tanbour", "un tambour", "un tembour", "un tamboure"], h: "Devant B, on écrit M : un tambour !" },
  { tag: "Son [o] : eau / au", q: "Quelle est la bonne orthographe ?", a: "un château", c: ["un châto", "un château", "un châtau", "un chateau"], h: "Château s'écrit avec un accent circonflexe â et « eau » !" },
  { tag: "Son [eil / euil]", q: "Quelle est la bonne orthographe ?", a: "un écureuil", c: ["un écurueil", "un écureuil", "un écurail", "un écureille"], h: "Écureuil se termine par -euil !" },
  { tag: "Son [eil / euil]", q: "Quelle est la bonne orthographe ?", a: "le soleil", c: ["le soleille", "le soleil", "le soleill", "le solail"], h: "Nom masculin → -eil (sans le) : le soleil !" },
  { tag: "Son [eil / euil]", q: "Quelle est la bonne orthographe ?", a: "une abeille", c: ["une abeil", "une abeille", "une abaille", "une abelle"], h: "Nom féminin → -eille : une abeille !" },

  // Homophones CE1 -> CE2
  { tag: "Homophones : ou / où", q: "Complète : « ___ se cache le Big Boss Gorgutz ? »", a: "Où", c: ["Ou", "Où", "Ous", "Oux"], h: "Quand on parle d'un lieu, on met un accent : « Où » !" },
  { tag: "Homophones : ou / où", q: "Complète : « Tu préfères l'épée ___ le marteau tonnerre ? »", a: "ou", c: ["ou", "où", "et", "est"], h: "On peut dire « ou bien » → on écrit « ou » sans accent !" },
  { tag: "Homophones : son / sont", q: "Complète : « Adrien a nettoyé ___ casque bleu. »", a: "son", c: ["son", "sont", "ont", "on"], h: "On peut dire « mon casque » (c'est le sien) → « son » !" },
  { tag: "Homophones : on / ont", q: "Complète : « ___ part en mission sur Mars ! »", a: "On", c: ["On", "Ont", "Sont", "Son"], h: "On peut dire « Il part en mission » → pronom « On » !" },
  { tag: "Homophones : ses / ces", q: "Complète : « Adrien range ___ armures dans son vaisseau. »", a: "ses", c: ["ses", "ces", "c'est", "s'est"], h: "Ce sont les siennes (les armures d'Adrien) → « ses » !" },
  { tag: "Homophones : a / à", q: "Complète : « Le Nécron ___ oublié de huiler ses genoux. »", a: "a", c: ["a", "à", "as", "ont"], h: "On peut dire « avait oublié » → verbe avoir « a » !" },
  { tag: "Homophones : et / est", q: "Complète : « Cette planète ___ pleine d'étoiles ! »", a: "est", c: ["et", "est", "es", "ai"], h: "On peut dire « était pleine » → verbe être « est » !" },

  // Accords CE1 -> CE2
  { tag: "Accord Sujet-Verbe", q: "Complète : « Les petits robots ___ dans le couloir. »", a: "marchent", c: ["marche", "marches", "marchent", "marchons"], h: "Sujet au pluriel (Les petits robots = ils) → le verbe prend -ent : marchent !" },
  { tag: "Accord Sujet-Verbe", q: "Complète : « Le capitaine et son robot ___ un plan. »", a: "préparent", c: ["prépare", "prépares", "préparent", "préparez"], h: "Ils sont deux (le capitaine + son robot = ils) → -ent : préparent !" },
  { tag: "Accord GN", q: "Complète : « Des armures ___ »", a: "dorées", c: ["doré", "dorée", "dorés", "dorées"], h: "« Une armure » est féminin, et « des » est pluriel → féminin pluriel : dorées !" },
  { tag: "Accord GN", q: "Complète : « Des dragons ___ »", a: "verts", c: ["vert", "verte", "verts", "vertes"], h: "« Un dragon » est masculin, « des » est pluriel → verts !" },

  // Mots invariables CE1 -> CE2
  { tag: "Mot invariable", q: "Quelle est la bonne orthographe ?", a: "beaucoup", c: ["baucoup", "beaucoup", "beaucoups", "bocoup"], h: "« Beaucoup » s'écrit toujours avec eau et un P muet à la fin !" },
  { tag: "Mot invariable", q: "Quelle est la bonne orthographe ?", a: "toujours", c: ["toujour", "toujours", "toujoure", "tojours"], h: "« Toujours » prend TOUJOURS un S à la fin !" },
  { tag: "Mot invariable", q: "Quelle est la bonne orthographe ?", a: "aujourd'hui", c: ["aujourdui", "aujourd'hui", "aujord'hui", "aujoud'hui"], h: "Aujourd'hui s'écrit avec une apostrophe et un H : aujourd'hui !" },
  { tag: "Mot invariable", q: "Quelle est la bonne orthographe ?", a: "pendant", c: ["pandant", "pendant", "pendan", "pandent"], h: "Pendant s'écrit p-e-n-d-a-n-t !" }
];

const MONDE_BANK_EXTRA = [
  // Système Solaire & Espace (CE1 -> CE2)
  { tag: "Système Solaire", q: "Quelle est la planète surnommée la « planète rouge » ?", a: "Mars", c: ["Vénus", "Mars", "Neptune", "Saturne"], h: "Mars est rouge à cause de la poussière de fer sur son sol !" },
  { tag: "Système Solaire", q: "Quelle planète est célèbre pour ses magnifiques ANNEAUX ?", a: "Saturne", c: ["Mercure", "Mars", "Saturne", "Terre"], h: "Saturne possède d'immenses anneaux de glace et de roches !" },
  { tag: "Système Solaire", q: "Quelle est la plus GROSSE planète de notre Système Solaire ?", a: "Jupiter", c: ["La Terre", "Mars", "Jupiter", "Mercure"], h: "Jupiter est une géante gazeuse immense !" },
  { tag: "Système Solaire", q: "Comment s'appelle le satellite naturel qui tourne autour de la Terre ?", a: "La Lune", c: ["Le Soleil", "La Lune", "Mars", "Orion"], h: "La Lune tourne autour de la Terre en environ 28 jours !" },
  { tag: "Le Temps", q: "Combien y a-t-il de jours dans une année normale ?", a: "365 jours", c: ["100 jours", "240 jours", "365 jours", "500 jours"], h: "La Terre met 365 jours (1 an) pour faire un tour autour du Soleil !" },
  { tag: "Le Temps", q: "Combien y a-t-il de jours dans une semaine ?", a: "7 jours", c: ["5 jours", "7 jours", "10 jours", "12 jours"], h: "Lundi, mardi, mercredi, jeudi, vendredi, samedi, dimanche = 7 jours !" },
  { tag: "Le Temps", q: "Quel est le mois le plus court de l'année (28 ou 29 jours) ?", a: "Février", c: ["Janvier", "Février", "Avril", "Août"], h: "Février compte 28 jours (et 29 jours les années bissextiles) !" },
  { tag: "Le Temps", q: "En quelle saison les fleurs poussent-elles après l'hiver ?", a: "Le printemps", c: ["L'été", "L'automne", "Le printemps", "L'hiver"], h: "Après l'hiver vient le printemps !" },

  // Histoire (Passerelle CE2 !)
  { tag: "Histoire (CE2)", q: "À quelle époque vivaient les hommes des cavernes et les mammouths ?", a: "La Préhistoire", c: ["La Préhistoire", "Le Moyen Âge", "L'Antiquité", "Aujourd'hui"], h: "Les mammouths et les peintures dans les grottes, c'est la Préhistoire !" },
  { tag: "Histoire (CE2)", q: "À quelle époque construisait-on des châteaux forts avec des chevaliers ?", a: "Le Moyen Âge", c: ["La Préhistoire", "L'Antiquité", "Le Moyen Âge", "Le futur"], h: "Les chevaliers et châteaux forts, c'est le Moyen Âge !" },
  { tag: "Histoire (CE2)", q: "Qui a construit les grandes pyramides d'Égypte pendant l'Antiquité ?", a: "Les Égyptiens", c: ["Les Vikings", "Les Égyptiens", "Les Gaulois", "Les Space Marines"], h: "Les pharaons et les Égyptiens de l'Antiquité !" },
  { tag: "Histoire (CE2)", q: "Combien d'années y a-t-il dans un SIÈCLE ?", a: "100 ans", c: ["10 ans", "50 ans", "100 ans", "1 000 ans"], h: "1 siècle = 100 ans ! (Et 10 ans = une décennie)." },

  // Géographie (CE1 -> CE2)
  { tag: "Géographie", q: "Quelle est la capitale de la France ?", a: "Paris", c: ["Lyon", "Marseille", "Paris", "Bordeaux"], h: "Paris est la capitale de la France !" },
  { tag: "Géographie", q: "Quels sont les 4 points cardinaux sur une boussole ?", a: "Nord, Sud, Est, Ouest", c: ["Haut, Bas, Gauche, Droite", "Nord, Sud, Est, Ouest", "Soleil, Lune, Mer, Terre", "Un, Deux, Trois, Quatre"], h: "Nord, Sud, Est et Ouest !" },
  { tag: "Géographie", q: "Comment appelle-t-on une immense étendue d'eau salée entre les continents ?", a: "Un océan", c: ["Une rivière", "Un lac", "Un océan", "Une flaque"], h: "Comme l'océan Atlantique ou l'océan Pacifique !" },
  { tag: "Géographie", q: "Où se lève le Soleil chaque matin ?", a: "À l'Est", c: ["Au Nord", "Au Sud", "À l'Est", "À l'Ouest"], h: "Le Soleil se lève à l'Est et se couche à l'Ouest !" },

  // Sciences & Corps humain (CE1 -> CE2)
  { tag: "Corps humain", q: "À quoi sert le SQUELETTE dans notre corps ?", a: "À tenir debout et protéger nos organes", c: ["À digérer les pizzas", "À tenir debout et protéger nos organes", "À respirer", "À entendre"], h: "Les os du squelette soutiennent le corps et protègent le cerveau et le cœur !" },
  { tag: "Corps humain", q: "Quel organe bat dans notre poitrine pour faire circuler le sang ?", a: "Le cœur", c: ["L'estomac", "Les poumons", "Le cœur", "Le cerveau"], h: "Le cœur fonctionne comme une pompe pour le sang !" },
  { tag: "Corps humain", q: "Quels organes nous permettent de RESPIRER l'air ?", a: "Les poumons", c: ["Les poumons", "Les oreilles", "Les muscles", "Les dents"], h: "Nos deux poumons se gonflent d'air quand on inspire !" },
  { tag: "Les Animaux", q: "Combien de pattes possède un INSECTE (comme une fourmi ou une coccinelle) ?", a: "6 pattes", c: ["4 pattes", "6 pattes", "8 pattes", "10 pattes"], h: "Tous les insectes ont 6 pattes ! (Les araignées en ont 8, ce ne sont pas des insectes)." },
  { tag: "Les Animaux", q: "Comment appelle-t-on un animal qui pond des œufs (comme la poule ou la tortue) ?", a: "Un ovipare", c: ["Un ovipare", "Un mammifère", "Un carnivore", "Un robot"], h: "Ovipare = qui pond des œufs !" },
  { tag: "La Matière", q: "Que se passe-t-il si on approche un AIMANT d'un trombone en fer ?", a: "L'aimant attire le trombone", c: ["Rien du tout", "L'aimant attire le trombone", "Le trombone fond", "Le trombone devient bleu"], h: "Les aimants attirent le fer et l'acier !" },
  { tag: "La Matière", q: "À quelle température l'eau bout-elle pour devenir de la vapeur ?", a: "100 °C", c: ["0 °C", "37 °C", "50 °C", "100 °C"], h: "L'eau gèle à 0 °C et bout à 100 °C !" },
  { tag: "La Matière", q: "Lequel de ces objets FLOTTE généralement sur l'eau ?", a: "Un bouchon en liège", c: ["Une grosse pierre", "Un bouchon en liège", "Une clé en fer", "Une bille en verre"], h: "Le liège et le bois léger flottent sur l'eau !" }
];

// ==========================================
// BANQUE D'ÉNIGMES DE LOGIQUE (VERS LE CE2 !)
// ==========================================
const LOGIC_RIDDLES_BANK = [
  { tag: "Déduction (CE2)", q: "Le Grot est plus grand que le Nurgling. L'Ork est plus grand que le Grot. Qui est le PLUS GRAND ?", a: "L'Ork", c: ["Le Grot", "Le Nurgling", "L'Ork", "Ils font la même taille"], h: "Du plus petit au plus grand : Nurgling < Grot < Ork → L'Ork est le plus grand !" },
  { tag: "Déduction (CE2)", q: "La fusée bleue est plus rapide que la rouge. La jaune est plus lente que la rouge. Laquelle est la PLUS LENTE ?", a: "La jaune", c: ["La bleue", "La rouge", "La jaune", "Impossible à savoir"], h: "Ordre de vitesse : Jaune < Rouge < Bleue → La jaune est la plus lente !" },
  { tag: "Logique de file", q: "Adrien est le 3e dans la file. Il y a encore 2 Space Marines derrière lui. Combien sont-ils en tout ?", a: "5 Space Marines", c: ["4 Space Marines", "5 Space Marines", "6 Space Marines", "3 Space Marines"], h: "Adrien est 3e (donc 3 jusqu'à lui) + 2 derrière lui = 5 en tout !" },
  { tag: "Logique de file", q: "5 robots sont en rang. Le robot vert est pile au MILIEU. À quelle place est-il ?", a: "3e", c: ["2e", "3e", "4e", "5e"], h: "Dans 1 - 2 - [3] - 4 - 5, il y a 2 robots devant et 2 derrière : c'est le 3e !" },
  { tag: "Comptage malin", q: "Dans une ferme spatiale, il y a 2 chiens et 1 poule. Combien y a-t-il de PATTES en tout ?", a: "10 pattes", c: ["6 pattes", "8 pattes", "10 pattes", "12 pattes"], h: "2 chiens = 4 + 4 = 8 pattes, plus 1 poule = 2 pattes → 8 + 2 = 10 pattes !" },
  { tag: "Comptage malin", q: "Dans un garage spatial, il y a 3 vélos (2 roues chacun). Combien y a-t-il de roues en tout ?", a: "6 roues", c: ["4 roues", "5 roues", "6 roues", "8 roues"], h: "2 + 2 + 2 = 6 roues !" },
  { tag: "Comptage malin", q: "Un monstre a 3 têtes et 2 yeux par tête. Combien a-t-il d'yeux en tout ?", a: "6 yeux", c: ["5 yeux", "6 yeux", "8 yeux", "4 yeux"], h: "2 + 2 + 2 = 6 yeux !" },
  { tag: "Intrus logique", q: "Trouve l'INTRUS parmi ces nombres : 10 — 14 — 22 — 17", a: "17", c: ["10", "14", "22", "17"], h: "10, 14 et 22 sont des nombres PAIRS. 17 est le seul nombre IMPAIR !" },
  { tag: "Intrus logique", q: "Trouve l'INTRUS : Mars — Jupiter — Saturne — Lune", a: "Lune", c: ["Mars", "Jupiter", "Saturne", "Lune"], h: "Mars, Jupiter et Saturne sont des planètes. La Lune est un satellite de la Terre !" },
  { tag: "Intrus logique", q: "Trouve l'INTRUS : Carré — Triangle — Cercle — Banane", a: "Banane", c: ["Carré", "Triangle", "Cercle", "Banane"], h: "Carré, triangle et cercle sont des figures géométriques !" },
  { tag: "Intrus logique", q: "Trouve l'INTRUS : 5 — 10 — 15 — 22 — 25", a: "22", c: ["5", "10", "22", "25"], h: "Tous les autres sont dans la table de 5 (ils finissent par 0 ou 5) sauf 22 !" },
  { tag: "Géométrie logique", q: "Combien de CÔTÉS a un rectangle ?", a: "4 côtés", c: ["3 côtés", "4 côtés", "5 côtés", "6 côtés"], h: "Un rectangle a 4 côtés et 4 angles droits !" },
  { tag: "Géométrie logique", q: "Combien de FACES carrées possède un dé à jouer (un cube) ?", a: "6 faces", c: ["4 faces", "6 faces", "8 faces", "12 faces"], h: "Un cube (comme un dé numéroté de 1 à 6) a exactement 6 faces !" },
  { tag: "Géométrie logique", q: "Je suis une figure à 3 côtés et 3 sommets. Qui suis-je ?", a: "Un triangle", c: ["Un carré", "Un triangle", "Un cercle", "Un rectangle"], h: "Tri = trois → un triangle !" },
  { tag: "Logique du temps", q: "Un dessin animé commence à 17 h 00 et dure 30 minutes. À quelle heure finit-il ?", a: "17 h 30", c: ["17 h 15", "17 h 30", "18 h 00", "16 h 30"], h: "17 h 00 + 30 minutes = 17 h 30 !" },
  { tag: "Logique du temps", q: "Il est 9 h 00. Dans 2 heures, quelle heure sera-t-il ?", a: "11 h 00", c: ["10 h 00", "11 h 00", "12 h 00", "7 h 00"], h: "9 + 2 = 11 → il sera 11 h 00 !" },
  { tag: "Casse-tête", q: "J'ai 2 billes dans la main gauche et 3 fois plus dans la main droite. Combien dans la main droite ?", a: "6 billes", c: ["5 billes", "6 billes", "8 billes", "4 billes"], h: "3 fois 2 billes = 2 + 2 + 2 = 6 billes !" },
  { tag: "Casse-tête", q: "Si 1 grand coffre contient 2 petits coffres, et chaque petit coffre contient 5 pièces, combien de pièces en tout ?", a: "10 pièces", c: ["7 pièces", "8 pièces", "10 pièces", "12 pièces"], h: "2 petits coffres × 5 pièces = 5 + 5 = 10 pièces !" },
  { tag: "Vrai ou Faux malin", q: "Tous les chats ont 4 pattes. Moustache est un chat. Donc Moustache a...", a: "4 pattes", c: ["2 pattes", "4 pattes", "6 pattes", "Des ailes"], h: "Déduction logique : si tous les chats ont 4 pattes et Moustache est un chat, il a 4 pattes !" },
  { tag: "Partage (Vers CE2)", q: "Adrien partage équitablement 12 bonbons entre 3 amis. Combien chacun en aura-t-il ?", a: "4 bonbons", c: ["3 bonbons", "4 bonbons", "5 bonbons", "6 bonbons"], h: "4 + 4 + 4 = 12 → chacun reçoit 4 bonbons !" },
  { tag: "Partage (Vers CE2)", q: "On partage 10 étoiles entre 2 Space Marines à parts égales. Combien chacun en reçoit ?", a: "5 étoiles", c: ["4 étoiles", "5 étoiles", "6 étoiles", "8 étoiles"], h: "La moitié de 10, c'est 5 (5 + 5 = 10) !" }
];
