import { start, next } from "./stories";
export const routeArt = (k, b) =>
  k.w < 2
    ? (b < 2 ? "scenes" : "extras") + (k.w * 2 + (b % 2))
    : "covers" + k.w;
// Parent narration, reader's line, narration, second line, cliffhanger, choices, clue.
const tales = [
  [
    [
      "Trois coups sous la tour",
      "Toc. Toc. Toc. Depuis que la couronne de la reine Dupuis a disparu, personne ne dort au château. Sauf Moustache. Ton chat ronfle sur une dalle qui… ronronne aussi.",
      "Tom, écoute !",
      "Tom soulève le tapis. Une trappe ! Une voix minuscule chuchote : « Ne faites surtout pas de bruit. La reine est en haut. » Et une autre, encore plus petite, ajoute : « Non, elle est ici ! »",
      "Deux reines ?",
      "Des traces de farine filent vers la cuisine. Au carreau, un petit dragon frappe trois coups avec son nez.",
      "Descendre par la trappe",
      "Prévenir la reine",
      "Suivre la farine",
      "Voler avec le dragon",
      "Qui ronfle sur la dalle ? Lis à l’envers : TAHC",
    ],
    [
      "La reine de poche",
      "Tu descends par la trappe. Tom compte les barreaux. À neuf, il éternue. À dix, quelqu’un dit « À tes souhaits ! » dans ta poche. Tu en sors une souris coiffée de la couronne disparue.",
      "C’est toi ?",
      "« La reine Dupuis, en personne. Et si tu pouvais empêcher ton chat de me lécher les cheveux… » Moustache recule. La souris tape trois fois de la patte. Le plafond s’ouvre sur la salle du trône.",
      "Là, en haut !",
      "Sur le trône, une deuxième reine bâille. Dans sa bouche, à la place des dents, brillent dix petites clés.",
      "Montrer la souris à Tom",
      "Compter les clés",
      "Combien de clés vois-tu dans ce sourire ?",
    ],
    [
      "Le miroir menteur",
      "Tu préviens la reine Dupuis. Elle te prête son miroir. Dans la glace, la couronne est bien sur sa tête. Dans la salle, ses cheveux sont aussi nus qu’un œuf. Tom essaie de ne pas rire.",
      "Tom, regarde !",
      "Le reflet te fait un clin d’œil. La reine, elle, ne bouge pas. Moustache pose sa patte sur la vitre. Plouf ! Il tombe de l’autre côté comme dans une flaque.",
      "Reviens !",
      "Une patte ressort. Elle est grande comme une assiette. Ton chat a maintenant une crinière de lion.",
      "Traverser le miroir",
      "Faire miauler le lion",
      "Quel animal se cache ici ? Lis à l’envers : NOIL",
    ],
    [
      "La recette du roi",
      "Tu suis la farine jusqu’au fournil. Chaque empreinte a quatre coussinets et… une minuscule couronne. Moustache lève ses pattes une par une. Pas une miette.",
      "Pas toi !",
      "Derrière les sacs de blé, une porte de la taille d’une tartine s’ouvre. Un boulanger haut comme ton pouce tend un pain chaud à Tom. « Livraison pour la reine ! »",
      "Ça bouge !",
      "Le pain craque. Deux moustaches en sortent. Puis la voix de la reine ordonne : « Vite, du beurre ! »",
      "Ouvrir le petit pain",
      "Passer la porte",
      "Combien de pattes ont deux chats ?",
    ],
    [
      "Le dragon qui avait le hoquet",
      "Tu grimpes sur le dos du dragon. Hop ! Vous survolez la tour. Hic ! Le château devient petit comme une boîte. Hic ! Vous voilà tout près de la lune.",
      "Stop !",
      "Le dragon serre ses lèvres. Une fumée dorée lui sort des oreilles. « J’ai avalé quelque chose qui pique », souffle-t-il. Tom te lance un mouchoir depuis la tour.",
      "Fais aaaah !",
      "Au fond de sa gorge, la couronne est coincée. Et sur une de ses pointes, une toute petite reine agite son chapeau.",
      "Chatouiller son nez",
      "Tendre le mouchoir",
      "Compte les « Hic » dans la lettre.",
    ],
  ],
  [
    [
      "Le signal de Papi Jo",
      "Avec Lina, tu entres dans le vieux vaisseau de Papi Jo. Sa tasse flotte encore et son chocolat est chaud. Sur la vitre, un doigt a écrit dans la buée : « Ne suis pas mes… »",
      "Mes quoi ?",
      "Le dernier mot a fondu. Un robot cligne des yeux. Dehors, des traces roses traversent le sable. À chaque pas de Lina, les pierres jouent une note de musique.",
      "Tu entends ?",
      "Une comète passe à hauteur de tes bottes. Accrochée à sa queue, la chaussette préférée de Papi Jo !",
      "Suivre les traces",
      "Interroger le robot",
      "Jouer sur les cristaux",
      "Surfer sur la comète",
      "Remets les lettres dans l’ordre : O J",
    ],
    [
      "Les pas de lumière",
      "Tu suis les traces de Papi Jo. Elles deviennent de plus en plus petites. Au bout de la piste, une boule de poils violette éternue. Une pluie d’étoiles tombe sur tes bottes.",
      "À tes souhaits !",
      "« Merci, capitaine », répond la bête avec la voix de Papi Jo. Lina s’accroupit. La boule ouvre la bouche. Cette fois, c’est ta propre voix qui en sort.",
      "Elle me copie !",
      "« Pas du tout. Je garde les voix perdues. » Elle en recrache une troisième, qui appelle depuis demain.",
      "Écouter la voix",
      "Chercher Papi Jo",
      "Épelle ton prénom à l’envers.",
    ],
    [
      "Le ronflement de la Lune",
      "Tu demandes au robot où est Papi Jo. À la place d’une réponse, il tourne son antenne. La radio capte un bruit de tonnerre suivi d’un tout petit sifflement.",
      "Papi ronfle !",
      "Lina reconnaît le bruit. Le robot déplie une carte. Un point rouge clignote. Tu fais un pas. Le point aussi. Tu sautes. Le point saute.",
      "Il est sur moi !",
      "Tu retires ton casque. Dans le creux d’une oreillette, Papi Jo dort dans un hamac en fil d’argent.",
      "Réveiller Papi Jo",
      "Inspecter le casque",
      "Quel mot se cache ici ? ENUL",
    ],
    [
      "Le piano des planètes",
      "Tu poses un doigt sur le premier cristal. Do ! La petite lune jaune s’allume. Ré ! Une lune bleue s’éteint. Lina découvre une partition gravée dans le sable.",
      "Do, ré, mi !",
      "Les trois lunes s’alignent. Dans le ciel apparaît un escalier de lumière. Tout en haut, Papi Jo joue du piano avec ses pieds.",
      "Encore !",
      "La dernière marche est une touche noire. Un écriteau dit : « Défense de jouer cette note avant hier. »",
      "Jouer la note",
      "Monter à reculons",
      "Continue la série : do, ré, mi, …",
    ],
    [
      "La comète en chaussettes",
      "Tu poses le pied sur la comète. Elle file si vite que tes lacets flottent derrière toi. Le robot attrape la chaussette de Papi Jo avec sa pince.",
      "Il y a un mot !",
      "« Si tu lis ceci, j’ai raté mon arrêt. » Une flèche pointe vers une minuscule gare au bord de Saturne. Tu tires le frein. La comète fait demi-tour.",
      "À la gare !",
      "Sous la grande horloge attendent douze Papi Jo. Ils ont chacun une seule chaussette.",
      "Compter les Papis",
      "Regarder l’horloge",
      "Combien de paires font douze chaussettes ?",
    ],
  ],
];
function pack(t) {
  return {
    story: [t[0], t[1], t[2], t[3], ...t.slice(6, -1)],
    line: t[4],
    end: t[5],
    riddle: t.at(-1),
  };
}
export function content(k) {
  return k.story ? k : k.w < 2 ? pack(tales[k.w][0]) : { story: start[k.w] };
}
const reveals = [
  [
    "Tom présente sa paume. La souris y dessine avec sa queue un plan du château. Il y a une pièce que vous ne connaissez pas.",
    "La dixième clé remue. Elle saute dans la poche de Tom et se met à tourner comme si sa veste était une porte.",
  ],
  [
    "Tu passes la tête dans la glace. De ce côté, tout va à l’envers. Même les miettes retournent dans les biscuits.",
    "Le lion ouvre la gueule. Un minuscule « miaou » en sort, suivi d’un énorme courant d’air qui retourne le tapis.",
  ],
  [
    "Tu casses la croûte. La reine sort de la mie avec deux tartines en guise de skis.",
    "En passant la porte tu rapetisses. Un seul grain de farine est maintenant aussi gros qu’un coussin.",
  ],
  [
    "Le dragon éternue. La couronne atterrit sur la girouette et la reine glisse le long du toit.",
    "La reine attrape le mouchoir et s’en sert comme parachute. Elle atterrit dans le chapeau de Tom.",
  ],
  [
    "La voix de demain te donne une heure précise. Ta montre indique déjà cette heure, mais à l’envers.",
    "La petite bête te conduit à un manteau vide. De sa poche dépasse la main de Papi Jo.",
  ],
  [
    "Papi Jo ouvre un œil. « Encore cinq minutes. » Le temps s’arrête aussitôt.",
    "Un couloir part de ton oreillette. Il mène à une gare où les trains sont des notes de musique.",
  ],
  [
    "La touche noire s’enfonce. Toutes les étoiles rebondissent comme des balles.",
    "À reculons, tu arrives avant ton départ. Lina est encore en train de poser le pied sur le sable.",
  ],
  [
    "Le douzième Papi est un robot déguisé. Sous sa moustache tu trouves un bouton.",
    "L’aiguille des minutes pointe droit vers la chaussette. Un minuscule train en sort.",
  ],
];
export function writeChapter(k, b, r, idea) {
  const w = k.w,
    choice = content(k).story[4 + b];
  let result = !k.story
    ? w < 2
      ? pack(tales[w][b + 1])
      : { story: [...next[2 * w + b]] }
    : null;
  if (!result) {
    let clue = reveals[w * 4 + k.path]?.[b];
    let scene = [
      "la bibliothèque du château",
      "la cabine de Lina",
      "la grotte aux œufs",
      "le grenier du dojo",
    ][w];
    let who = ["Tom", "Lina", "Malo", "Biscuit"][w];
    let motifs = [
      [
        "Le voleur de mots",
        "Une plume vole ton prénom, lettre après lettre. Elle écrit un nouveau nom sur le mur.",
        "Rends-le !",
        "La première lettre s’enfuit sur deux petites jambes.",
        "Suivre la lettre",
        "Piéger la plume",
      ],
      [
        "Le courrier de demain",
        "Une lettre arrive. C’est ton écriture, mais le timbre porte la date de demain.",
        "Pour moi ?",
        "Il n’y a qu’une phrase : « À midi, ne laisse pas ton ombre sortir. »",
        "Guetter midi",
        "Cacher son ombre",
      ],
      [
        "Le jour à l’envers",
        "Les horloges reculent. Une goutte remonte vers un nuage.",
        "Ça alors !",
        "Ton ombre, elle, court vers demain. Elle a emporté ton goûter.",
        "Poursuivre son ombre",
        "Avancer la pendule",
      ],
      [
        "Le coffre qui rit",
        "Un petit coffre se tortille chaque fois que tu prononces ton prénom.",
        "Tu ris ?",
        "Il éclate de rire et crache un billet pour un voyage sans retour.",
        "Lire le billet",
        "Monter à bord",
      ],
      [
        "Le train sans rails",
        "Un train arrive sur un fil de soie. Son conducteur a tes yeux et tes cheveux.",
        "C’est moi !",
        "Il te tend un ticket et te demande de prendre sa place.",
        "Prendre le ticket",
        "Tirer la sonnette",
      ],
      [
        "Le dernier arrêt",
        "Une cloche sonne. Tout le monde descend sauf une valise à roulettes qui proteste.",
        "Elle parle !",
        "Il y a un jardin sous son couvercle. Un arbre y fait pousser des clés.",
        "Cueillir une clé",
        "Planter une graine",
      ],
      [
        "Le jardin des serrures",
        "Une feuille tombe sur ton nez. Une porte verte apparaît sous tes pieds.",
        "Ouvre-toi !",
        "Une main passe une invitation sous la porte. La fête commence dans une minute.",
        "Frapper trois coups",
        "Entrer en chantant",
      ],
      [
        "Le bal des secrets",
        "Les invités portent des masques qui chuchotent. Le tien te reconnaît.",
        "Dis-moi tout !",
        "Ton masque te confie le mot qui peut enfin ramener tout le monde à la maison.",
        "Dire le mot",
        "Le chanter",
      ],
    ];
    let m = motifs[(k.chap - 1) % motifs.length];
    let intro =
      clue ||
      "Tu décides de " +
        choice.toLowerCase() +
        ". " +
        (b
          ? "Un passage s’ouvre derrière toi."
          : "Une lumière danse au sol et te montre le chemin.");
    result = {
      story: [
        m[0],
        intro + " Avec " + who + ", tu te retrouves dans " + scene + ".",
        m[2],
        m[1],
        m[4],
        m[5],
      ],
      end: m[3],
    };
  }
  let s = result.story;
  if (k.chap === 11)
    result = {
      story: (s = [
        "Le dernier pli",
        "Tu décides de " +
          choice.toLowerCase() +
          ". Un souffle soulève les pages de tes onze lettres. Elles se plient en un immense oiseau de papier.",
        "En route !",
        [
          "La reine retrouve sa couronne. Tom et Moustache",
          "Papi Jo retrouve sa taille. Lina et lui",
          "Les œufs ont éclos. Malo et les bébés",
          "Le rouleau est revenu au dojo. Biscuit et Zoé",
        ][w] +
          " grimpent à bord avec toi. Au matin, il reste une plume sur ton oreiller.",
      ]),
      line: "Merci, Plume !",
      end: "Au bout de la plume, une goutte d’encre attend que tu écrives ta propre aventure.",
    };
  if (idea.trim()) s[1] += " Sur un billet : « " + idea.trim() + " »";
  if (r === 0 && result.line && k.chap < 11) {
    s[2] = [
      ["C’est toi ?", "Tom, là !", "Pas toi !", "Stop !"],
      ["Atchoum !", "Papi !", "Do, ré, mi !", "Un mot !"],
    ][w][b];
    result.line = [
      ["En haut !", "Reviens !", "Ça bouge !", "Dis aaaah !"],
      ["Ma voix !", "Sur moi !", "Encore !", "La gare !"],
    ][w][b];
  }
  if (r === 2 && k.chap < 11) {
    s[2] +=
      " " +
      (!k.story && w < 2
        ? [
            [
              "Comment as-tu fait pour entrer dans ma poche ?",
              "La couronne est dans la glace !",
              "Qui a laissé ces petites traces ?",
              "On va finir par cogner la lune !",
            ],
            [
              "Tu as la même voix que mon grand-père !",
              "Je reconnaîtrais ce sifflement entre mille.",
              "Essaie de jouer les trois notes avec moi.",
              "Regarde, il est signé de Papi Jo !",
            ],
          ][w][b]
        : [
            "Tom, tu vois ce que je vois ?",
            "Lina, tu as entendu ?",
            "Malo, viens voir ça !",
            "Biscuit, reste près de moi !",
          ][w]);
  }
  return {
    ...result,
    choice,
    path: k.story ? null : b,
    img: routeArt(k, k.story && w < 2 ? (b + k.chap) % 4 : b),
  };
}
