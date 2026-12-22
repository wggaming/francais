/* Français en jeu : les ateliers du CP (apprendre à lire, consignes lues), du CE1 et du CE2 (sons, genre, nombre, présent, imparfait, futur, accords), du CM1 et du CM2 (conjugaison, grammaire, vocabulaire).
   audio: true = la consigne est lue à voix haute. */
(function () {
  'use strict';
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var img = function (e) { return '<span style="font-size:clamp(64px,18vw,96px);line-height:1">' + e + '</span>'; };
  var lettre = function (x) { return { t: esc(x), v: x }; };

  /* ---------- CP ---------- */
  var NOMS_LETTRES = { b: 'bé', d: 'dé', p: 'pé', q: 'ku', m: 'èm', n: 'èn', u: 'u', v: 'vé', f: 'èf', t: 'té', l: 'èl', i: 'i', j: 'ji', g: 'gé', c: 'cé', e: 'e', a: 'a', o: 'o', r: 'èr', s: 'èss', h: 'ache', k: 'ka', x: 'iks', z: 'zèd', y: 'i grec', w: 'double vé' };
  var LETTRES_PIEGES = [['b', 'd', 'p', 'q'], ['m', 'n', 'u', 'v'], ['f', 't', 'l', 'i'], ['a', 'o', 'e', 'c'], ['j', 'g', 'y', 'q'], ['r', 'n', 'm', 's'], ['v', 'w', 'u', 'y'], ['s', 'z', 'c', 'x']];
  /* le premier son : [emoji, mot, son du début] */
  var PREMIER = [['🐱', 'chat', 'ch'], ['🌙', 'lune', 'l'], ['🐭', 'souris', 's'], ['🍎', 'pomme', 'p'], ['🚗', 'voiture', 'v'], ['🏠', 'maison', 'm'], ['🌹', 'rose', 'r'], ['🍅', 'tomate', 't'], ['🔥', 'feu', 'f'], ['🍌', 'banane', 'b'], ['🐍', 'serpent', 's'], ['🦁', 'lion', 'l'], ['🐮', 'vache', 'v'], ['🍓', 'fraise', 'f'], ['🐢', 'tortue', 't'], ['🎁', 'cadeau', 'c'], ['🥕', 'carotte', 'c'], ['🐑', 'mouton', 'm'], ['🌞', 'soleil', 's'], ['🦋', 'papillon', 'p'], ['🐴', 'cheval', 'ch'], ['🦊', 'renard', 'r'], ['🐸', 'grenouille', 'g'], ['🍰', 'gâteau', 'g'], ['🌳', 'arbre', 'a'], ['✈️', 'avion', 'a'], ['🦉', 'hibou', 'i'], ['🐝', 'abeille', 'a'], ['🎹', 'piano', 'p'], ['📚', 'livre', 'l'], ['🦷', 'dent', 'd'], ['🐬', 'dauphin', 'd'], ['🧀', 'fromage', 'f'], ['🌽', 'maïs', 'm'], ['👟', 'chaussure', 'ch'], ['🐊', 'crocodile', 'c'], ['🎈', 'ballon', 'b'], ['🥖', 'baguette', 'b'], ['👑', 'roi', 'r'], ['🐧', 'pingouin', 'p'], ['🔑', 'clé', 'c'], ['🍐', 'poire', 'p'], ['👃', 'nez', 'n'], ['🪺', 'nid', 'n'], ['🐻', 'ours', 'ou'], ['🥚', 'œuf', 'eu'], ['🐘', 'éléphant', 'é'], ['🍊', 'orange', 'o'], ['🌂', 'parapluie', 'p'], ['🦎', 'lézard', 'l'], ['🦬', 'bison', 'b'], ['🐯', 'tigre', 't'], ['🥛', 'lait', 'l']];
  var SONS_CONS = ['ch', 'l', 's', 'p', 'v', 'm', 'r', 't', 'f', 'b', 'c', 'g', 'd', 'n', 'j', 'a', 'o', 'i', 'é', 'ou'];
  /* les sons : [emoji, mot, son entendu] (un seul son de la liste dans le mot) */
  var SONS = [['🐺', 'loup', 'ou'], ['🐔', 'poule', 'ou'], ['👄', 'bouche', 'ou'], ['🐻', 'ours', 'ou'], ['🐭', 'souris', 'ou'], ['🥬', 'chou', 'ou'], ['🦁', 'lion', 'on'], ['🍋', 'citron', 'on'], ['🐷', 'cochon', 'on'], ['✈️', 'avion', 'on'], ['🍬', 'bonbon', 'on'], ['🦸', 'héros', 'o'], ['🍊', 'orange', 'an'], ['🐘', 'éléphant', 'an'], ['👩', 'maman', 'an'], ['🐍', 'serpent', 'an'], ['🦷', 'dent', 'an'], ['🧤', 'gant', 'an'], ['👑', 'roi', 'oi'], ['🍐', 'poire', 'oi'], ['⭐', 'étoile', 'oi'], ['🚗', 'voiture', 'oi'], ['🐰', 'lapin', 'in'], ['🎄', 'sapin', 'in'], ['🍞', 'pain', 'in'], ['✋', 'main', 'in'], ['🍇', 'raisin', 'in'], ['🦊', 'renard', 'ar'], ['🧀', 'fromage', 'o'], ['🌹', 'rose', 'o'], ['🐮', 'vache', 'a'], ['🐱', 'chat', 'a'], ['🔥', 'feu', 'eu'], ['🥚', 'œuf', 'eu'], ['💙', 'bleu', 'eu'], ['🐟', 'poisson', 'oi'], ['🌲', 'pin', 'in'], ['🎺', 'trompette', 'on'], ['🐄', 'vache', 'a'], ['🦒', 'girafe', 'a'], ['🌵', 'cactus', 'a'], ['🚲', 'vélo', 'o'], ['🐊', 'crocodile', 'o'], ['🎲', 'jeu', 'eu'], ['2️⃣', 'deux', 'eu']];
  var SONS_LISTE = ['ou', 'on', 'an', 'oi', 'in', 'eu', 'o', 'a'];
  /* À l'oral, ces leurres se prononcent comme la bonne réponse : on les remplace dans « J'écoute, je lis ». */
  var ECOUTE_REMPL = { sourit: 'sourd', paume: 'pompe', pin: 'pont', lou: 'loupe', dans: 'dune', tortues: 'tordu', pluies: 'plage' };
  /* Lecture à voix haute d'un son ou d'une lettre (la synthèse lit mal « eu », « ch », « c », « g »…). */
  var SON_LU = { ch: 'le son che', eu: 'le son euh', oi: 'le son oua', ou: 'le son ou', on: 'le son on', an: 'le son an', in: 'le son in', o: 'le son o', a: 'le son a', i: 'le son i', 'é': 'le son é' };
  var sonLu = function (x, mot) { return (SON_LU[x] || 'la lettre ' + x) + ', comme dans ' + mot; };
  var AFF_SON = { ou: 'ou', on: 'on', an: 'an / en', oi: 'oi', in: 'in / ain', eu: 'eu', o: 'o', a: 'a', ar: 'ar' };
  /* lire des mots : [emoji, mot, leurres qui se ressemblent] */
  var MOTS = [['🐱', 'chat', ['chut', 'rat', 'char']], ['🐭', 'souris', ['sourit', 'sourire', 'sous']], ['🍎', 'pomme', ['paume', 'poule', 'gomme']], ['🐟', 'poisson', ['poison', 'poussin', 'boisson']], ['🌙', 'lune', ['lame', 'lime', 'plume']], ['🚗', 'voiture', ['voile', 'toiture', 'vitre']], ['🐔', 'poule', ['pelle', 'boule', 'roule']], ['🏠', 'maison', ['saison', 'moisson', 'raison']], ['🌹', 'rose', ['robe', 'ruse', 'rase']], ['🐮', 'vache', ['vase', 'tache', 'hache']], ['🍞', 'pain', ['pin', 'main', 'bain']], ['🦁', 'lion', ['lien', 'avion', 'pion']], ['👑', 'roi', ['loi', 'rat', 'toi']], ['🐰', 'lapin', ['sapin', 'lutin', 'lapine']], ['⭐', 'étoile', ['toile', 'étole', 'voile']], ['🍐', 'poire', ['poivre', 'foire', 'pierre']], ['🎈', 'ballon', ['balai', 'salon', 'talon']], ['🐺', 'loup', ['lou', 'clou', 'pou']], ['🦷', 'dent', ['dans', 'vent', 'dame']], ['🐸', 'grenouille', ['grenier', 'nouille', 'citrouille']], ['🍰', 'gâteau', ['bateau', 'râteau', 'château']], ['🚢', 'bateau', ['gâteau', 'bâton', 'beau']], ['🏰', 'château', ['chapeau', 'chameau', 'gâteau']], ['🎩', 'chapeau', ['château', 'chameau', 'chapelle']], ['🐫', 'chameau', ['chapeau', 'cheveu', 'rameau']], ['🔑', 'clé', ['blé', 'clou', 'col']], ['🐝', 'abeille', ['oreille', 'bouteille', 'abri']], ['👂', 'oreille', ['abeille', 'orteil', 'bouteille']], ['🍓', 'fraise', ['chaise', 'braise', 'frise']], ['🪑', 'chaise', ['fraise', 'chasse', 'caisse']], ['🐴', 'cheval', ['cheveu', 'chenal', 'cerceau']], ['🦉', 'hibou', ['bijou', 'hiver', 'caillou']], ['🐢', 'tortue', ['tortille', 'torte', 'tortues']], ['🌳', 'arbre', ['arme', 'barbe', 'ardoise']], ['📚', 'livre', ['lièvre', 'givre', 'libre']], ['🐇', 'lièvre', ['livre', 'chèvre', 'lèvre']], ['🐐', 'chèvre', ['lièvre', 'chèque', 'cheveu']], ['🧦', 'chaussette', ['chaussure', 'sucette', 'cachette']], ['🍭', 'sucette', ['chaussette', 'sucre', 'assiette']], ['🌧️', 'pluie', ['plume', 'pluies', 'pli']]];
  /* lire une phrase : [phrase, bonne image, leurres] */
  var PHRASES = [['Le chat boit du lait.', '🐱🥛', ['🐶🥛', '🐱🐟', '🐭🧀']], ['Le chien joue au ballon.', '🐶⚽', ['🐱⚽', '🐶🦴', '🐴⚽']], ['La fille mange une pomme.', '👧🍎', ['👦🍎', '👧🍌', '👧🍐']], ['Le garçon lit un livre.', '👦📖', ['👧📖', '👦⚽', '👦🎨']], ['Il pleut sur la maison.', '🌧️🏠', ['☀️🏠', '🌧️🚗', '❄️🏠']], ['La souris mange du fromage.', '🐭🧀', ['🐱🧀', '🐭🍎', '🐰🥕']], ['Le lapin mange une carotte.', '🐰🥕', ['🐭🥕', '🐰🧀', '🐻🍯']], ['Papa conduit la voiture.', '👨🚗', ['👩🚗', '👨🚲', '👴🚗']], ['Maman fait du vélo.', '👩🚲', ['👨🚲', '👩🚗', '👩🛴']], ['Le bébé dort.', '👶💤', ['👶🍼', '👵💤', '🐶💤']], ['Le poisson nage dans l\'eau.', '🐟💧', ['🐦💧', '🐟🔥', '🐸🌳']], ['L\'oiseau est dans l\'arbre.', '🐦🌳', ['🐱🌳', '🐦🏠', '🐿️🌳']], ['Il neige sur le sapin.', '❄️🎄', ['🌧️🎄', '❄️🌳', '☀️🎄']], ['Le roi a une couronne.', '🤴👑', ['👸👑', '🤴🎩', '👮🧢']], ['La vache est dans le pré.', '🐄🌱', ['🐖🌱', '🐄🏠', '🐑🌱']], ['Le soleil brille sur la mer.', '☀️🌊', ['🌙🌊', '☀️⛰️', '🌧️🌊']], ['L\'ours mange du miel.', '🐻🍯', ['🐻🐟', '🐝🍯', '🐼🎋']], ['Le singe mange une banane.', '🐒🍌', ['🐒🍎', '🐘🍌', '🦍🥥']]];
  var SYL_C = ['m', 'l', 'r', 'p', 't', 's', 'f', 'v', 'n', 'd', 'b', 'ch'], SYL_V = ['a', 'i', 'o', 'u', 'é', 'ou', 'on'];
  var SYL_DIT = function (c, v) { var map = { 'ch': 'ch', 'é': 'é' }; return c + v; };

  /* ---------- CM1 : conjugaison ---------- */
  var PERS = ['je', 'tu', 'il', 'nous', 'vous', 'ils'];
  var IRR = {
    'être': { pr: 'suis es est sommes êtes sont', imp: 'ét', fut: 'ser', pp: 'été', aux: 'avoir' },
    'avoir': { pr: 'ai as a avons avez ont', imp: 'av', fut: 'aur', pp: 'eu', aux: 'avoir' },
    'aller': { pr: 'vais vas va allons allez vont', imp: 'all', fut: 'ir', pp: 'allé', aux: 'être' },
    'faire': { pr: 'fais fais fait faisons faites font', imp: 'fais', fut: 'fer', pp: 'fait', aux: 'avoir' },
    'dire': { pr: 'dis dis dit disons dites disent', imp: 'dis', fut: 'dir', pp: 'dit', aux: 'avoir' },
    'venir': { pr: 'viens viens vient venons venez viennent', imp: 'ven', fut: 'viendr', pp: 'venu', aux: 'être' },
    'pouvoir': { pr: 'peux peux peut pouvons pouvez peuvent', imp: 'pouv', fut: 'pourr', pp: 'pu', aux: 'avoir' },
    'voir': { pr: 'vois vois voit voyons voyez voient', imp: 'voy', fut: 'verr', pp: 'vu', aux: 'avoir' },
    'vouloir': { pr: 'veux veux veut voulons voulez veulent', imp: 'voul', fut: 'voudr', pp: 'voulu', aux: 'avoir' },
    'prendre': { pr: 'prends prends prend prenons prenez prennent', imp: 'pren', fut: 'prendr', pp: 'pris', aux: 'avoir' }
  };
  var ER = ['chanter', 'jouer', 'parler', 'marcher', 'danser', 'regarder', 'aimer', 'donner', 'sauter', 'écouter', 'arriver', 'travailler', 'dessiner', 'crier', 'tomber', 'rentrer'];
  var IR = ['finir', 'choisir', 'grandir', 'réussir', 'remplir', 'obéir', 'rougir', 'bâtir'];
  var AUX_ETRE_ER = { arriver: 1, tomber: 1, rentrer: 1 };
  var TEMPS = { pr: 'présent', imp: 'imparfait', fut: 'futur', pc: 'passé composé' };
  function conj(v, t, p) {
    var ir = IR.indexOf(v) >= 0, irr = IRR[v], rad = v.slice(0, -2);
    if (t === 'pr') {
      if (irr) return irr.pr.split(' ')[p];
      if (ir) return (rad + ['is', 'is', 'it', 'issons', 'issez', 'issent'][p]);
      return rad + ['e', 'es', 'e', 'ons', 'ez', 'ent'][p];
    }
    if (t === 'imp') { var r = irr ? irr.imp : ir ? rad + 'iss' : rad; return r + ['ais', 'ais', 'ait', 'ions', 'iez', 'aient'][p]; }
    if (t === 'fut') { var f = irr ? irr.fut : ir ? v : v; return f + ['ai', 'as', 'a', 'ons', 'ez', 'ont'][p]; }
    var etre = irr ? irr.aux === 'être' : !!AUX_ETRE_ER[v], pp = irr ? irr.pp : ir ? rad + 'i' : rad + 'é';
    if (etre && p >= 3) pp += 's';
    return conj(etre ? 'être' : 'avoir', 'pr', p) + ' ' + pp;
  }
  function avecSujet(p, forme) { var s = PERS[p]; if (p === 0 && /^[aeéèêiouyh]/.test(forme) && !/^h[ae]/.test(forme)) return 'j\'' + forme; return s + ' ' + forme; }
  /* Réglage des jeux de conjugaison (08/12, « réviser juste sa leçon ») : les familles de verbes à cocher. */
  function famille(v) { return v === 'être' || v === 'avoir' ? 'ea' : IR.indexOf(v) >= 0 ? 'ir' : IRR[v] ? 'irr' : 'er'; }
  function genConj(t, pool) {
    var tous = pool || ['être', 'avoir'].concat(ER, IR, Object.keys(IRR).filter(function (v) { return v !== 'être' && v !== 'avoir'; }));
    var fams = ['ea', 'er', 'ir', 'irr'].filter(function (f) { return tous.some(function (v) { return famille(v) === f; }); });
    var irr = tous.filter(function (v) { return famille(v) === 'irr'; });
    var LIB = { ea: 'être et avoir', er: 'les verbes en -er', ir: 'les verbes en -ir (finir)', irr: irr.length > 2 ? irr.slice(0, 3).join(', ') + '…' : irr.join(' et ') };
    var f = function (R) {
      var fs = R.opt('verbes', fams), fam = R.un(fams.filter(function (x) { return fs.indexOf(x) >= 0; }).concat(fs.some(function (x) { return fams.indexOf(x) >= 0; }) ? [] : fams));
      var v = R.un(tous.filter(function (x) { return famille(x) === fam; })), p = R.ent(0, 5), bonne = conj(v, t, p);
      var leurres = R.mel([0, 1, 2, 3, 4, 5].filter(function (x) { return x !== p; })).map(function (x) { return conj(v, t, x); })
        .concat(Object.keys(TEMPS).filter(function (x) { return x !== t; }).map(function (x) { return conj(v, x, p); }));
      leurres = R.mel(leurres);
      var fautes = [];
      if (t === 'fut' && IR.indexOf(v) < 0 && !IRR[v]) fautes.push(v.slice(0, -2) + ['rai', 'ras', 'ra', 'rons', 'rez', 'ront'][p]);
      if (t === 'pr' && !IRR[v] && IR.indexOf(v) < 0 && p === 2) fautes.push(conj(v, 'pr', 1));
      var l = R.qcm(bonne, fautes.concat(leurres), 4);
      var etre = (IRR[v] && IRR[v].aux === 'être') || AUX_ETRE_ER[v], masc = t === 'pc' && etre; /* avec être, le participe s'accorde : sujets masculins seulement */
      var sujet = PERS[p] === 'il' ? R.un(masc ? ['il', 'Léo'] : ['il', 'elle', 'on', 'Léo']) : PERS[p] === 'ils' ? R.un(masc ? ['ils', 'les garçons'] : ['ils', 'elles', 'les enfants']) : PERS[p];
      return { cle: t + v + p, vis: '<span class="ph">' + esc(sujet.charAt(0).toUpperCase() + sujet.slice(1)) + ' … <span class="petit">(' + v + ')</span></span>', q: 'Conjugue ' + (t === 'imp' ? 'à l\'' : 'au ') + '<b>' + TEMPS[t] + '</b>.', rep: bonne,
        choix: l.map(function (x) { return { t: esc(x), v: x }; }),
        expl: (masc ? avecSujet(p, bonne) + ' (avec l\'auxiliaire être : le participe s\'accorde avec le sujet ; au féminin : « ' + bonne.replace(/(s?)$/, 'e$1') + ' »).' : avecSujet(p, bonne).replace(/^il /, 'il / elle / on ').replace(/^ils /, 'ils / elles ') + (t === 'pc' ? (etre ? ' (avec l\'auxiliaire être : le participe s\'accorde avec le sujet).' : ' (avec l\'auxiliaire avoir).') : '')) + anConj(v, t, p, bonne) };
    };
    f.options = [{ id: 'verbes', titre: 'Quels verbes ?', choix: fams.map(function (x) { return [x, LIB[x]]; }) }];
    return f;
  }

  /* ---------- CE1 et CE2 (06/12 soir), programme de français 2024 (BO n° 41 du 31 octobre 2024) ---------- */
  var CE_ALPHA = ['ami', 'arbre', 'avion', 'ballon', 'banane', 'bateau', 'biscuit', 'cadeau', 'carotte', 'chat', 'citron', 'dauphin', 'dent', 'domino', 'école', 'éléphant', 'étoile', 'feuille', 'fleur', 'fraise', 'gâteau', 'girafe', 'gomme', 'hibou', 'herbe', 'île', 'igloo', 'jardin', 'jouet', 'judo', 'kiwi', 'lapin', 'lune', 'loup', 'maison', 'mouton', 'moto', 'nuage', 'nid', 'orange', 'ours', 'olive', 'pomme', 'poule', 'pirate', 'quille', 'renard', 'robot', 'radis', 'sapin', 'soleil', 'souris', 'tortue', 'train', 'tomate', 'usine', 'vache', 'vélo', 'violon', 'wagon', 'yaourt', 'zèbre'];
  var CE_SANSACC = function (s) { return s.normalize('NFD').replace(/[̀-ͯ]/g, ''); };
  var CE_CONTRAIRES = [['grand ↔ …', 'petit', ['immense', 'long']], ['chaud ↔ …', 'froid', ['brûlant', 'tiède']], ['ouvrir ↔ …', 'fermer', ['entrer', 'pousser']], ['monter ↔ …', 'descendre', ['grimper', 'sauter']], ['le jour ↔ …', 'la nuit', ['le matin', 'le soleil']], ['rapide ↔ …', 'lent', ['vite', 'pressé']], ['plein ↔ …', 'vide', ['rempli', 'lourd']], ['gentil ↔ …', 'méchant', ['aimable', 'poli']], ['propre ↔ …', 'sale', ['lavé', 'neuf']], ['lourd ↔ …', 'léger', ['gros', 'pesant']], ['entrer ↔ …', 'sortir', ['rentrer', 'venir']], ['gagner ↔ …', 'perdre', ['jouer', 'réussir']], ['allumer ↔ …', 'éteindre', ['éclairer', 'brancher']], ['toujours ↔ …', 'jamais', ['souvent', 'encore']], ['devant ↔ …', 'derrière', ['dessus', 'avant']], ['sec ↔ …', 'mouillé', ['sale', 'froid']], ['facile ↔ …', 'difficile', ['simple', 'rapide']], ['jeune ↔ …', 'vieux', ['petit', 'nouveau']], ['commencer ↔ …', 'finir', ['débuter', 'continuer']], ['triste ↔ …', 'joyeux', ['malheureux', 'fâché']], ['dur ↔ …', 'mou', ['solide', 'lisse']], ['haut ↔ …', 'bas', ['grand', 'loin']], ['près ↔ …', 'loin', ['à côté', 'devant']], ['beaucoup ↔ …', 'peu', ['trop', 'plein']]];
  var CE_SYNONYMES = [['un vélo = …', 'une bicyclette', ['une moto', 'une trottinette']], ['une voiture = …', 'une automobile', ['un camion', 'un vélo']], ['content = …', 'joyeux', ['triste', 'fatigué']], ['joli = …', 'beau', ['laid', 'grand']], ['un docteur = …', 'un médecin', ['un malade', 'un pompier']], ['finir = …', 'terminer', ['commencer', 'courir']], ['commencer = …', 'débuter', ['finir', 'gagner']], ['construire = …', 'bâtir', ['casser', 'chercher']], ['un copain = …', 'un ami', ['un voisin', 'un ennemi']], ['crier = …', 'hurler', ['chuchoter', 'chanter']], ['regarder = …', 'observer', ['écouter', 'oublier']], ['calme = …', 'tranquille', ['bruyant', 'pressé']], ['triste = …', 'malheureux', ['joyeux', 'malade']], ['gentil = …', 'aimable', ['méchant', 'drôle']], ['un bateau = …', 'un navire', ['un avion', 'un port']], ['la peur = …', 'la crainte', ['le courage', 'la joie']], ['malin = …', 'rusé', ['naïf', 'grand']], ['une maison = …', 'une habitation', ['un jardin', 'une rue']]];
  var CE_SUJETS = [['Le chat attrape une souris.', 'Le chat', ['une souris', 'attrape']], ['Les enfants jouent dans la cour.', 'Les enfants', ['dans la cour', 'jouent']], ['Ma petite sœur dessine un arbre.', 'Ma petite sœur', ['un arbre', 'dessine']], ['Le boulanger prépare le pain.', 'Le boulanger', ['le pain', 'prépare']], ['Nous chantons une chanson.', 'Nous', ['une chanson', 'chantons']], ['Le vent souffle très fort.', 'Le vent', ['très fort', 'souffle']], ['Tom et Léa lisent un livre.', 'Tom et Léa', ['un livre', 'lisent']], ['La maîtresse écrit au tableau.', 'La maîtresse', ['au tableau', 'écrit']], ['Mon chien aboie la nuit.', 'Mon chien', ['la nuit', 'aboie']], ['Les oiseaux construisent un nid.', 'Les oiseaux', ['un nid', 'construisent']], ['Tu manges une pomme.', 'Tu', ['une pomme', 'manges']], ['Le facteur apporte une lettre.', 'Le facteur', ['une lettre', 'apporte']], ['Dans le pré, les vaches broutent.', 'les vaches', ['Dans le pré', 'broutent']], ['Ce matin, papa prépare le petit déjeuner.', 'papa', ['Ce matin', 'le petit déjeuner']]];
  var CE_TEMPS_L = ['dans le passé', 'au présent', 'dans le futur'];
  var CE_TEMPS = [['Hier, nous sommes allés au parc.', 0, 'Hier : c\'est déjà passé.'], ['Demain, je jouerai au football.', 2, 'Demain : ce n\'est pas encore arrivé.'], ['Aujourd\'hui, il pleut très fort.', 1, 'Aujourd\'hui, maintenant : c\'est le présent.'], ['L\'été dernier, j\'ai vu la mer.', 0, 'L\'été dernier : c\'est passé.'], ['La semaine prochaine, nous partirons en classe verte.', 2, 'La semaine prochaine : c\'est le futur.'], ['En ce moment, le bébé dort.', 1, 'En ce moment : c\'est le présent.'], ['Autrefois, les enfants écrivaient avec une plume.', 0, 'Autrefois : il y a très longtemps.'], ['Plus tard, je serai pompier.', 2, 'Plus tard : c\'est le futur.'], ['Maintenant, je range ma chambre.', 1, 'Maintenant : c\'est le présent.'], ['Il y a deux jours, Léa est tombée.', 0, 'Il y a deux jours : c\'est passé.'], ['Ce soir, nous mangerons des crêpes.', 2, 'Ce soir, plus tard dans la journée : le verbe est au futur.'], ['Tous les matins, je prends le bus.', 1, 'Une habitude d\'aujourd\'hui : le présent.'], ['Hier soir, papa a lu une histoire.', 0, 'Hier soir : c\'est passé.'], ['Dans un an, tu iras au CE2.', 2, 'Dans un an : c\'est le futur.'], ['Regarde, le chat grimpe à l\'arbre !', 1, 'Ça se passe sous nos yeux : le présent.']];
  var CE_PLURIEL = [['un chat → des …', 'chats', ['chat', 'chatx'], 'On ajoute un s : des chats.'], ['un bateau → des …', 'bateaux', ['bateaus', 'bateau'], 'Les noms en -eau prennent un x : des bateaux.'], ['un gâteau → des …', 'gâteaux', ['gâteaus', 'gâteau'], '-eau : on ajoute un x.'], ['un jeu → des …', 'jeux', ['jeus', 'jeu'], 'Les noms en -eu prennent un x : des jeux.'], ['un cheveu → des …', 'cheveux', ['cheveus', 'cheveu'], '-eu : on ajoute un x.'], ['une souris → des …', 'souris', ['souriss', 'sourix'], 'Le mot « souris » finit déjà par s : il ne change pas.'], ['un nez → des …', 'nez', ['nezs', 'nes'], 'Le mot « nez » finit par z : il ne change pas.'], ['un oiseau → des …', 'oiseaux', ['oiseaus', 'oiseau'], '-eau : on ajoute un x.'], ['une fleur → des …', 'fleurs', ['fleur', 'fleurx'], 'On ajoute un s : des fleurs.'], ['une noix → des …', 'noix', ['noixs', 'noi'], 'Le mot « noix » finit par x : il ne change pas.'], ['un ami → des …', 'amis', ['ami', 'amix'], 'On ajoute un s : des amis.'], ['un château → des …', 'châteaux', ['châteaus', 'château'], '-eau : on ajoute un x.'], ['une table → des …', 'tables', ['table', 'tablex'], 'On ajoute un s : des tables.'], ['un tapis → des …', 'tapis', ['tapiss', 'tapix'], 'Le mot « tapis » finit déjà par s : il ne change pas.'], ['un feu → des …', 'feux', ['feus', 'feu'], '-eu : on ajoute un x.'], ['un enfant → des …', 'enfants', ['enfant', 'enfantx'], 'On ajoute un s : des enfants.'], ['un manteau → des …', 'manteaux', ['manteaus', 'manteau'], '-eau : on ajoute un x.']];
  var CE_LIRE1 = [
    ['Léo a perdu son bonnet rouge. Il le cherche partout. Enfin, il le trouve sous son lit.', 'Où est le bonnet de Léo ?', 'sous son lit', ['dans son cartable', 'sur sa tête']],
    ['Il neige depuis ce matin. Jade met ses bottes et ses gants. Elle va faire un bonhomme de neige.', 'Que va faire Jade ?', 'un bonhomme de neige', ['un château de sable', 'un gâteau']],
    ['Le chat de Malo s\'appelle Caramel. Il est roux et il adore dormir au soleil.', 'Comment s\'appelle le chat ?', 'Caramel', ['Malo', 'Soleil']],
    ['Ce matin, Inès a raté le bus. Elle est arrivée en retard à l\'école.', 'Pourquoi Inès est-elle arrivée en retard ?', 'Elle a raté le bus.', ['Elle était malade.', 'Il neigeait.']],
    ['Papa prépare une tarte aux pommes. Il épluche les fruits, puis il met la tarte au four.', 'Quelle tarte papa prépare-t-il ?', 'une tarte aux pommes', ['une tarte aux fraises', 'une tarte au citron']],
    ['Tom a trois poissons dans son aquarium : un jaune et deux orange. Il leur donne à manger tous les matins.', 'Combien de poissons Tom a-t-il ?', 'trois', ['deux', 'un']],
    ['À la piscine, Zoé saute du grand plongeoir. Elle n\'a pas peur : elle nage très bien.', 'Comment nage Zoé ?', 'très bien', ['mal', 'avec une bouée']],
    ['Le loup frappe à la porte. Les trois petits cochons ne lui ouvrent pas : ils se cachent dans la maison de briques.', 'Où se cachent les petits cochons ?', 'dans la maison de briques', ['dans la forêt', 'dans la maison de paille']],
    ['Mamie arrose ses tomates le soir, quand il fait moins chaud.', 'Quand Mamie arrose-t-elle ses tomates ?', 'le soir', ['le matin', 'à midi']],
    ['Hugo a mal aux dents. Sa maman l\'emmène chez le dentiste.', 'Chez qui va Hugo ?', 'chez le dentiste', ['chez le boulanger', 'chez le coiffeur']],
    ['Le ciel devient tout noir. Le tonnerre gronde. Lina rentre vite à la maison.', 'Quel temps fait-il ?', 'Un orage arrive.', ['Il fait très beau.', 'Il neige.']],
    ['Noé range ses jouets dans un grand coffre bleu, à côté de son lit.', 'De quelle couleur est le coffre ?', 'bleu', ['rouge', 'vert']],
    ['Pour son anniversaire, Léa a reçu un vélo. Elle est si contente qu\'elle fait le tour du jardin dix fois.', 'Comment se sent Léa ?', 'très contente', ['triste', 'fâchée']],
    ['L\'écureuil cache des noisettes dans un trou de l\'arbre. Il les mangera pendant l\'hiver.', 'Pourquoi l\'écureuil cache-t-il des noisettes ?', 'pour les manger en hiver', ['pour jouer', 'pour les donner aux oiseaux']],
    ['La classe va au musée en car. Les élèves doivent rester deux par deux.', 'Comment la classe va-t-elle au musée ?', 'en car', ['à pied', 'en train']],
    ['Sacha a oublié son goûter. Malo partage son pain au chocolat avec lui.', 'Qui a oublié son goûter ?', 'Sacha', ['Malo', 'la maîtresse']]];
  var CE_PC = ['avoir', 'être', 'aller', 'faire', 'chanter', 'jouer', 'parler', 'danser', 'regarder', 'donner', 'finir', 'grandir'];
  var CE_GN = [['fleur', 'fleurs', 'f', ['joli', 'jolie', 'jolis', 'jolies']], ['robe', 'robes', 'f', ['bleu', 'bleue', 'bleus', 'bleues']], ['chat', 'chats', 'm', ['noir', 'noire', 'noirs', 'noires']], ['maison', 'maisons', 'f', ['grand', 'grande', 'grands', 'grandes']], ['ballon', 'ballons', 'm', ['rouge', 'rouge', 'rouges', 'rouges']], ['chemise', 'chemises', 'f', ['blanc', 'blanche', 'blancs', 'blanches']], ['chien', 'chiens', 'm', ['gentil', 'gentille', 'gentils', 'gentilles']], ['voiture', 'voitures', 'f', ['rapide', 'rapide', 'rapides', 'rapides']], ['fille', 'filles', 'f', ['souriant', 'souriante', 'souriants', 'souriantes']], ['garçon', 'garçons', 'm', ['content', 'contente', 'contents', 'contentes']], ['pomme', 'pommes', 'f', ['vert', 'verte', 'verts', 'vertes']], ['livre', 'livres', 'm', ['épais', 'épaisse', 'épais', 'épaisses']], ['jupe', 'jupes', 'f', ['court', 'courte', 'courts', 'courtes']], ['crayon', 'crayons', 'm', ['pointu', 'pointue', 'pointus', 'pointues']], ['tortue', 'tortues', 'f', ['lent', 'lente', 'lents', 'lentes']], ['nuage', 'nuages', 'm', ['gris', 'grise', 'gris', 'grises']]];
  var CE_HOMO2 = [['Les enfants … fini leurs devoirs.', 'ont', ['on'], 'On peut dire « avaient » : c\'est le verbe avoir, ont.'], ['… va au cinéma ce soir ?', 'On', ['Ont'], 'On peut dire « il va » : c\'est le pronom on.'], ['Mes cousins … un chien.', 'ont', ['on'], '« Mes cousins avaient un chien » : ont.'], ['Le samedi, … joue au parc.', 'on', ['ont'], '« Le samedi, il joue au parc » : on.'], ['Elles … gagné le match.', 'ont', ['on'], '« Elles avaient gagné » : ont.'], ['Quand … est content, … sourit.', 'on', ['ont'], 'On peut remplacer par « il » : on.'], ['Veux-tu du jus … de l\'eau ?', 'ou', ['où'], 'On peut dire « ou bien » : ou, sans accent.'], ['… as-tu caché mon livre ?', 'Où', ['Ou'], 'Où pose une question sur le lieu : avec un accent.'], ['Je ne sais pas … est mon stylo.', 'où', ['ou'], 'Il s\'agit d\'un lieu : où.'], ['Tu préfères le rouge … le bleu ?', 'ou', ['où'], '« Ou bien le bleu » : ou.'], ['La ville … j\'habite est grande.', 'où', ['ou'], 'On parle d\'un lieu : où.'], ['Lundi … mardi, je viendrai.', 'ou', ['où'], '« Lundi ou bien mardi » : ou.'], ['Les poules … pondu des œufs.', 'ont', ['on'], '« Les poules avaient pondu » : ont.'], ['Ce soir, … mange des crêpes !', 'on', ['ont'], '« Ce soir, il mange des crêpes » : on.']];
  var CE_PRONOMS = [['<mark>Léa et Tom</mark> jouent au ballon.', 'Ils', ['Elles', 'Nous'], 'Léa et Tom : une fille et un garçon, on dit « ils ».'], ['<mark>Les filles</mark> chantent.', 'Elles', ['Ils', 'Elle'], 'Les filles : plusieurs, au féminin.'], ['<mark>Ma sœur et moi</mark> allons à la piscine.', 'Nous', ['Ils', 'Vous'], 'Ma sœur et moi : je suis dedans, on dit « nous ».'], ['<mark>Ton frère et toi</mark> êtes en retard.', 'Vous', ['Ils', 'Nous'], 'Ton frère et toi : on dit « vous ».'], ['<mark>Le chien</mark> aboie.', 'Il', ['Elle', 'Ils'], 'Le chien : un seul, au masculin.'], ['<mark>La maîtresse</mark> corrige les cahiers.', 'Elle', ['Il', 'Elles'], 'La maîtresse : une seule, au féminin.'], ['<mark>Les oiseaux</mark> s\'envolent.', 'Ils', ['Il', 'Elles'], 'Les oiseaux : plusieurs, au masculin.'], ['<mark>Mamie</mark> fait un gâteau.', 'Elle', ['Il', 'Elles'], 'Mamie : une seule, au féminin.'], ['<mark>Mes parents</mark> travaillent.', 'Ils', ['Elles', 'Il'], 'Mes parents : plusieurs personnes, au masculin.'], ['<mark>Papa et moi</mark> jardinons.', 'Nous', ['Ils', 'Vous'], 'Papa et moi : on dit « nous ».'], ['<mark>La voiture</mark> démarre.', 'Elle', ['Il', 'Ils'], 'La voiture : un seul nom, au féminin.'], ['<mark>Les vaches</mark> mangent de l\'herbe.', 'Elles', ['Ils', 'Elle'], 'Les vaches : plusieurs, au féminin.']];
  var CE_AFFIXES = [['Le contraire de « possible » :', 'impossible', ['dépossible', 'repossible'], 'Le préfixe im- (ou in-) veut dire « pas » : impossible.'], ['Le contraire de « content » :', 'mécontent', ['incontent', 'recontent'], 'Le préfixe mé- veut dire « pas » : mécontent.'], ['Faire à nouveau :', 'refaire', ['défaire', 'parfaire'], 'Le préfixe re- veut dire « encore une fois ».'], ['Le contraire de « monter » (une tente) :', 'démonter', ['remonter', 'immonter'], 'Le préfixe dé- défait l\'action : démonter.'], ['Le contraire de « faire » (un nœud) :', 'défaire', ['refaire', 'infaire'], 'Dé- défait l\'action : défaire.'], ['Lire encore une fois :', 'relire', ['inlire', 'mélire'], 'Re- : encore une fois.'], ['Le contraire de « poli » :', 'impoli', ['inpoli', 'mépoli'], 'Im- veut dire « pas » : impoli.'], ['Le petit du chat :', 'le chaton', ['le chatier', 'le chatage'], 'Le suffixe -on peut désigner un petit : chaton, ourson.'], ['Le petit de l\'ours :', 'l\'ourson', ['l\'oursier', 'l\'oursage'], 'Le suffixe -on : ourson.'], ['Une petite fille :', 'une fillette', ['une fillage', 'une fillerie'], 'Le suffixe -ette veut dire « petit » : fillette, maisonnette.'], ['Celui qui vend des fleurs :', 'le fleuriste', ['le fleurage', 'le fleurette'], 'Le suffixe -iste désigne un métier : fleuriste.'], ['Celui qui fait le pain :', 'le boulanger', ['le boulangette', 'le boulangiste'], 'Le suffixe -er désigne un métier : boulanger, boucher.'], ['Le contraire de « coller » :', 'décoller', ['recoller', 'incoller'], 'Dé- défait l\'action : décoller.'], ['Le contraire de « visible » :', 'invisible', ['dévisible', 'revisible'], 'In- veut dire « pas » : invisible.']];
  var CE_GENERIQUES = [['pomme, poire, banane, cerise', 'des fruits', ['des légumes', 'des fleurs']], ['carotte, poireau, chou, haricot', 'des légumes', ['des fruits', 'des arbres']], ['rose, tulipe, marguerite, coquelicot', 'des fleurs', ['des fruits', 'des oiseaux']], ['marteau, scie, tournevis, pince', 'des outils', ['des jouets', 'des meubles']], ['table, chaise, armoire, lit', 'des meubles', ['des outils', 'des vêtements']], ['pull, pantalon, robe, chemise', 'des vêtements', ['des meubles', 'des chaussures']], ['moineau, pigeon, merle, mésange', 'des oiseaux', ['des poissons', 'des insectes']], ['fourmi, abeille, mouche, coccinelle', 'des insectes', ['des oiseaux', 'des poissons']], ['voiture, bus, train, avion', 'des moyens de transport', ['des outils', 'des métiers']], ['boulanger, pompier, médecin, facteur', 'des métiers', ['des sports', 'des outils']], ['football, judo, natation, tennis', 'des sports', ['des métiers', 'des jeux de société']], ['chêne, sapin, bouleau, platane', 'des arbres', ['des fleurs', 'des légumes']], ['piano, guitare, violon, flûte', 'des instruments de musique', ['des outils', 'des jouets']], ['lundi, mardi, mercredi, jeudi', 'des jours', ['des mois', 'des saisons']], ['printemps, été, automne, hiver', 'des saisons', ['des jours', 'des mois']], ['rouge, bleu, jaune, vert', 'des couleurs', ['des formes', 'des fruits']]];
  var CE_LIRE2 = [
    ['Quand Malo est rentré de l\'école, la porte de la cage était ouverte et la cage était vide. Sur le canapé, le chat se léchait les babines.', 'Qu\'est-il sans doute arrivé à l\'oiseau ?', 'Le chat l\'a mangé.', ['Il est parti à l\'école.', 'Malo l\'a vendu.']],
    ['Jade a mis son maillot, sa serviette et sa crème solaire dans son sac. Elle a hâte de sentir le sable chaud.', 'Où va Jade ?', 'à la plage', ['à la montagne', 'à l\'école']],
    ['Le réveil a sonné à sept heures, mais Hugo s\'est rendormi. Quand il a ouvert les yeux, il était huit heures et demie.', 'Que va-t-il arriver à Hugo ?', 'Il va être en retard.', ['Il va arriver en avance.', 'Il va prendre son petit déjeuner au lit.']],
    ['Les feuilles des arbres deviennent jaunes et rouges, puis elles tombent. Les écureuils font des réserves.', 'En quelle saison se passe l\'histoire ?', 'en automne', ['au printemps', 'en été']],
    ['Lina a les joues rouges et elle tousse. Le docteur lui dit de rester au lit trois jours.', 'Pourquoi Lina reste-t-elle au lit ?', 'Elle est malade.', ['Elle est fatiguée de jouer.', 'Ce sont les vacances.']],
    ['Noé a cassé le vase de sa grand-mère. Il baisse la tête et il n\'ose pas la regarder.', 'Comment se sent Noé ?', 'Il a honte.', ['Il est fier.', 'Il est très joyeux.']],
    ['Le fermier se lève avant le soleil. Il donne du foin aux vaches, puis il ramasse les œufs du poulailler.', 'Quels animaux pondent les œufs ?', 'les poules', ['les vaches', 'les chevaux']],
    ['Zoé souffle les huit bougies de son gâteau. Tous ses amis applaudissent.', 'Quel âge a Zoé ?', '8 ans', ['6 ans', '10 ans']],
    ['Il faisait noir dans le grenier. Tom a appuyé sur l\'interrupteur, mais rien ne s\'est allumé.', 'De quoi Tom a-t-il besoin ?', 'd\'une lampe de poche', ['d\'un parapluie', 'd\'une pelle']],
    ['Léa et sa sœur construisent une cabane dans le jardin avec des branches et une vieille couverture.', 'Avec quoi construisent-elles la cabane ?', 'des branches et une couverture', ['des briques et du ciment', 'des cartons et de la colle']],
    ['Le petit renard avait faim. Il s\'est approché du poulailler sans faire de bruit, mais le chien s\'est mis à aboyer.', 'Pourquoi le renard s\'approche-t-il du poulailler ?', 'pour manger une poule', ['pour jouer avec le chien', 'pour dormir']],
    ['Au marché, Mamie achète un kilo de pommes et deux salades. Elle paie avec un billet de dix euros.', 'Qu\'achète Mamie ?', 'des pommes et des salades', ['des poires et des tomates', 'du pain et du fromage']],
    ['Malo regarde par la fenêtre : les toits sont tout blancs et des enfants font une bataille de boules de neige.', 'Quel temps fait-il ?', 'Il a neigé.', ['Il fait très chaud.', 'Il y a du vent.']],
    ['Sacha cherche ses lunettes partout. Sa maman rit : elles sont sur sa tête !', 'Où sont les lunettes de Sacha ?', 'sur sa tête', ['dans sa poche', 'sous le lit']],
    ['Les hirondelles partent en Afrique à la fin de l\'été, car il fait trop froid ici en hiver et elles ne trouvent plus d\'insectes.', 'Pourquoi les hirondelles partent-elles ?', 'pour trouver de la chaleur et de la nourriture', ['pour visiter l\'Afrique', 'parce qu\'elles sont malades']],
    ['Inès a gagné la course. Elle lève les bras et elle sourit jusqu\'aux oreilles.', 'Comment se sent Inès ?', 'Elle est fière et heureuse.', ['Elle est déçue.', 'Elle a peur.']]];
  /* ---------- CM1 : grammaire et vocabulaire ---------- */
  var HOMO = [
    ['Léo … un vélo rouge.', 'a', ['à'], 'On peut dire « avait » : c\'est le verbe avoir, sans accent.'], ['Nous allons … la piscine.', 'à', ['a'], 'On ne peut pas dire « avait » : à avec un accent.'], ['Elle … faim.', 'a', ['à'], 'Elle avait faim : verbe avoir.'], ['Je pense … toi.', 'à', ['a'], 'On ne peut pas dire « avait ».'], ['Le chat … sauté sur le mur.', 'a', ['à'], 'Le chat avait sauté.'], ['Il habite … Paris.', 'à', ['a'], '« à » indique le lieu.'],
    ['Le ciel … bleu.', 'est', ['et'], 'On peut dire « était » : verbe être.'], ['Tom … Lina jouent.', 'et', ['est'], 'On peut dire « et puis » : c\'est le mot qui relie.'], ['Ma sœur … malade.', 'est', ['et'], 'Ma sœur était malade.'], ['J\'ai un chat … un chien.', 'et', ['est'], '« et puis un chien ».'], ['Ce gâteau … délicieux.', 'est', ['et'], 'Ce gâteau était délicieux.'],
    ['Les enfants … dans la cour.', 'sont', ['son'], 'On peut dire « étaient » : verbe être.'], ['Il range … cartable.', 'son', ['sont'], 'On peut dire « mon cartable » : c\'est un déterminant.'], ['Mes amis … gentils.', 'sont', ['son'], 'Mes amis étaient gentils.'], ['Elle appelle … chien.', 'son', ['sont'], 'Elle appelle mon chien.'],
    ['… va au cinéma ce soir.', 'On', ['Ont'], 'On peut dire « il va » : c\'est un pronom.'], ['Les oiseaux … faim.', 'ont', ['on'], 'On peut dire « avaient » : verbe avoir.'], ['Mes parents … une voiture.', 'ont', ['on'], 'Mes parents avaient une voiture.'], ['Quand … est en vacances, … joue.', 'on', ['ont'], 'Quand il est en vacances…'],
    ['Veux-tu du lait … du jus ?', 'ou', ['où'], 'On peut dire « ou bien » : sans accent.'], ['… habites-tu ?', 'Où', ['Ou'], 'Où indique le lieu : avec un accent.'], ['Je ne sais pas … est mon stylo.', 'où', ['ou'], 'Le lieu : où.'], ['Rouge … vert ?', 'ou', ['où'], 'Rouge ou bien vert.'],
    ['Paul range … jouets dans sa chambre.', 'ses', ['ces', 'c\'est'], 'Les jouets de Paul : ses (les siens).'], ['Regarde … nuages là-bas !', 'ces', ['ses', 'c\'est'], 'On les montre : ces (ceux-là).'], ['… mon meilleur ami.', 'C\'est', ['Ces', 'Ses'], 'On peut dire « cela est ».'], ['Elle met … gants.', 'ses', ['ces', 'c\'est'], 'Les gants à elle : ses.'],
    ['Il … lave les mains.', 'se', ['ce'], 'Devant un verbe : se (il se lave).'], ['… livre est à moi.', 'Ce', ['Se'], 'Devant un nom : ce (ce livre-là).'], ['Ils … sont perdus.', 'se', ['ce'], 'Devant un verbe : se.'],
    ['Il est grand … pas très fort.', 'mais', ['mes', 'met'], 'Mais marque une opposition.'], ['Je range … affaires.', 'mes', ['mais', 'met'], 'Mes affaires : les miennes.'], ['Il … la table.', 'met', ['mais', 'mes'], 'Verbe mettre : il met.'],
    ['Il y a … de monde !', 'peu', ['peut'], 'Peu = pas beaucoup.'], ['Elle … venir demain.', 'peut', ['peu'], 'Verbe pouvoir : elle pouvait.']
  ];
  var NATURE = [['Le <mark>chien</mark> aboie.', 'nom'], ['Le chien <mark>aboie</mark>.', 'verbe'], ['<mark>Le</mark> chien aboie.', 'déterminant'], ['Une <mark>petite</mark> fille chante.', 'adjectif'], ['<mark>Elle</mark> chante bien.', 'pronom'], ['Nous <mark>mangeons</mark> une pomme.', 'verbe'], ['Ma sœur a un <mark>vélo</mark> bleu.', 'nom'], ['Ma sœur a un vélo <mark>bleu</mark>.', 'adjectif'], ['<mark>Ma</mark> sœur a un vélo bleu.', 'déterminant'], ['<mark>Ils</mark> jouent au ballon.', 'pronom'], ['Les élèves <mark>écoutent</mark> la maîtresse.', 'verbe'], ['Les <mark>élèves</mark> écoutent la maîtresse.', 'nom'], ['<mark>Ces</mark> fleurs sentent bon.', 'déterminant'], ['Le <mark>gros</mark> chat dort.', 'adjectif'], ['<mark>Nous</mark> partons demain.', 'pronom'], ['Le soleil <mark>brille</mark>.', 'verbe'], ['Le <mark>soleil</mark> brille.', 'nom'], ['J\'ai lu un livre <mark>passionnant</mark>.', 'adjectif'], ['<mark>Mon</mark> frère court vite.', 'déterminant'], ['<mark>Tu</mark> viens avec moi ?', 'pronom'], ['La <mark>maison</mark> est grande.', 'nom'], ['La maison est <mark>grande</mark>.', 'adjectif'], ['Les oiseaux <mark>chantent</mark> le matin.', 'verbe'], ['<mark>Trois</mark> enfants jouent.', 'déterminant'], ['<mark>Vous</mark> êtes en retard.', 'pronom'], ['Il a une <mark>jolie</mark> voix.', 'adjectif'], ['Le <mark>boulanger</mark> fait du pain.', 'nom'], ['Le boulanger <mark>fait</mark> du pain.', 'verbe']];
  var NATURES = ['nom', 'verbe', 'déterminant', 'adjectif', 'pronom'];
  var SUJETS = [['Le chat dort sur le canapé.', 'dort', 'Le chat', ['le canapé', 'dort', 'sur le canapé']], ['Les enfants jouent dans la cour.', 'jouent', 'Les enfants', ['la cour', 'dans la cour', 'jouent']], ['Dans la forêt, les oiseaux chantent.', 'chantent', 'les oiseaux', ['la forêt', 'Dans la forêt', 'chantent']], ['Ma grand-mère prépare une tarte.', 'prépare', 'Ma grand-mère', ['une tarte', 'tarte', 'prépare']], ['Chaque matin, Léa prend le bus.', 'prend', 'Léa', ['le bus', 'Chaque matin', 'matin']], ['Nous regardons un film.', 'regardons', 'Nous', ['un film', 'film', 'regardons']], ['Le vent souffle très fort.', 'souffle', 'Le vent', ['très fort', 'fort', 'souffle']], ['Sur la branche se pose un oiseau.', 'se pose', 'un oiseau', ['la branche', 'Sur la branche', 'branche']], ['Le maître et les élèves visitent le musée.', 'visitent', 'Le maître et les élèves', ['le musée', 'Le maître', 'les élèves']], ['Mon petit frère mange des cerises.', 'mange', 'Mon petit frère', ['des cerises', 'petit', 'Mon petit']], ['Tous les soirs, papa lit une histoire.', 'lit', 'papa', ['une histoire', 'Tous les soirs', 'histoire']], ['Elles traversent la rue prudemment.', 'traversent', 'Elles', ['la rue', 'prudemment', 'rue']], ['Le chien de mon voisin aboie.', 'aboie', 'Le chien de mon voisin', ['mon voisin', 'voisin', 'Le chien de mon']], ['Au printemps, les fleurs poussent.', 'poussent', 'les fleurs', ['Au printemps', 'printemps', 'fleurs poussent']], ["Le facteur apporte le courrier.", "apporte", "Le facteur", ["le courrier", "apporte", "courrier"]], ["Chaque soir, ma mère lit une histoire.", "lit", "ma mère", ["Chaque soir", "une histoire", "lit"]], ["Les vaches mangent l'herbe du pré.", "mangent", "Les vaches", ["l'herbe", "du pré", "mangent"]], ["Dans le ciel brillent les étoiles.", "brillent", "les étoiles", ["le ciel", "Dans le ciel", "brillent"]], ["Nous préparons un spectacle.", "préparons", "Nous", ["un spectacle", "préparons", "spectacle"]], ["Le vent souffle sur la plage.", "souffle", "Le vent", ["la plage", "sur la plage", "souffle"]], ["Mon petit frère et moi jouons aux cartes.", "jouons", "Mon petit frère et moi", ["aux cartes", "moi", "jouons"]], ["Sous le pont coule une rivière.", "coule", "une rivière", ["le pont", "Sous le pont", "coule"]]];
  /* accords : [nom, genre, nombre] et adjectifs [m, f, mp, fp] */
  var NOMS_GN = [['fille', 'f'], ['garçon', 'm'], ['maison', 'f'], ['chat', 'm'], ['voiture', 'f'], ['livre', 'm'], ['fleur', 'f'], ['vélo', 'm'], ['chemise', 'f'], ['ballon', 'm'], ['robe', 'f'], ['chien', 'm']];
  var ADJ = [['petit', 'petite', 'petits', 'petites'], ['grand', 'grande', 'grands', 'grandes'], ['vert', 'verte', 'verts', 'vertes'], ['noir', 'noire', 'noirs', 'noires'], ['joli', 'jolie', 'jolis', 'jolies'], ['gros', 'grosse', 'gros', 'grosses'], ['blanc', 'blanche', 'blancs', 'blanches'], ['nouveau', 'nouvelle', 'nouveaux', 'nouvelles'], ['gentil', 'gentille', 'gentils', 'gentilles'], ['bleu', 'bleue', 'bleus', 'bleues']];
  var AVANT = { petit: 1, grand: 1, joli: 1, gros: 1, nouveau: 1, gentil: 1 };
  var PLURIEL = [['cheval', 'chevaux', ['chevals', 'chevauxs', 'chevaus']], ['journal', 'journaux', ['journals', 'journeaux', 'journauxs']], ['animal', 'animaux', ['animals', 'animeaux', 'animaus']], ['bijou', 'bijoux', ['bijous', 'bijoues', 'bijou']], ['caillou', 'cailloux', ['caillous', 'caillouxs', 'cailloues']], ['genou', 'genoux', ['genous', 'genouxs', 'genoues']], ['hibou', 'hiboux', ['hibous', 'hibouxs', 'hiboues']], ['chou', 'choux', ['chous', 'choues', 'chouxs']], ['clou', 'clous', ['cloux', 'cloues', 'clouxs']], ['trou', 'trous', ['troux', 'troues', 'trouxs']], ['jeu', 'jeux', ['jeus', 'jeuxs', 'jeues']], ['cheveu', 'cheveux', ['cheveus', 'chevaux', 'cheveuxs']], ['pneu', 'pneus', ['pneux', 'pneuxs', 'pneues']], ['bateau', 'bateaux', ['bateaus', 'bateauxs', 'bateals']], ['oiseau', 'oiseaux', ['oiseaus', 'oiseals', 'oiseauxs']], ['gâteau', 'gâteaux', ['gâteaus', 'gâteals', 'gâteauxs']], ['travail', 'travaux', ['travails', 'travaille', 'travailx']], ['bal', 'bals', ['baux', 'bales', 'balx']], ['festival', 'festivals', ['festivaux', 'festivales', 'festivalx']], ['nez', 'nez', ['nezs', 'nezes', 'nés']], ['souris', 'souris', ['souriss', 'sourix', 'sourises']], ['prix', 'prix', ['prixs', 'prixes', 'pris']], ['tuyau', 'tuyaux', ['tuyaus', 'tuyals', 'tuyauxs']], ['œil', 'yeux', ['œils', 'œux', 'yeuxs']], ['canal', 'canaux', ['canals', 'caneaux', 'canaus']]];
  var SYN = [['content', 'heureux', 'syn', ['triste', 'fâché', 'fatigué']], ['vite', 'rapidement', 'syn', ['lentement', 'calmement', 'doucement']], ['commencer', 'débuter', 'syn', ['finir', 'arrêter', 'oublier']], ['joli', 'beau', 'syn', ['laid', 'petit', 'vieux']], ['maison', 'habitation', 'syn', ['jardin', 'rue', 'école']], ['peur', 'frayeur', 'syn', ['courage', 'joie', 'colère']], ['grand', 'petit', 'con', ['immense', 'haut', 'gros']], ['chaud', 'froid', 'con', ['tiède', 'brûlant', 'doux']], ['monter', 'descendre', 'con', ['grimper', 'sauter', 'courir']], ['gagner', 'perdre', 'con', ['réussir', 'jouer', 'vaincre']], ['ouvrir', 'fermer', 'con', ['entrer', 'pousser', 'tirer']], ['propre', 'sale', 'con', ['net', 'lavé', 'clair']], ['facile', 'difficile', 'con', ['simple', 'aisé', 'rapide']], ['jour', 'nuit', 'con', ['matin', 'soleil', 'semaine']], ['allumer', 'éteindre', 'con', ['brûler', 'briller', 'chauffer']], ['crier', 'hurler', 'syn', ['chuchoter', 'parler', 'chanter']], ['regarder', 'observer', 'syn', ['écouter', 'toucher', 'fermer']], ['gentil', 'aimable', 'syn', ['méchant', 'drôle', 'timide']], ['vide', 'plein', 'con', ['creux', 'léger', 'vidé']], ['lourd', 'léger', 'con', ['pesant', 'gros', 'dur']]];
  var ALPHA_L = [['abricot', 'avion', 'arbre', 'ami'], ['banane', 'balle', 'bateau', 'bulle'], ['cerise', 'chat', 'canard', 'cube'], ['dent', 'dame', 'dinde', 'domino'], ['école', 'éléphant', 'étoile', 'été'], ['fraise', 'feu', 'fille', 'forêt'], ['girafe', 'gâteau', 'gomme', 'glace'], ['lune', 'lapin', 'livre', 'loup'], ['maison', 'mouton', 'miel', 'mur'], ['pomme', 'papa', 'pirate', 'pluie'], ['robe', 'rat', 'renard', 'rire'], ['soleil', 'salade', 'sirop', 'sucre'], ['table', 'tigre', 'tomate', 'train'], ['vache', 'vélo', 'vent', 'ville'], ['chapeau', 'chaise', 'cheval', 'chocolat'], ['marron', 'marcher', 'mardi', 'marin']];
  var comparer = function (a, b) { return a.localeCompare(b, 'fr'); };


  /* question à choix tirée d'une liste : [phrase, bonne, [leurres], explication] */
  /* Homophones : groupes à cocher (a/à, et/est…), les groupes de moins de 3 phrases vont dans « les autres ». */
  var LIB_H = { 'est/et': 'et / est', "c'est/ces/ses": "ces / ses / c'est", "c'est/ces/s'est/ses": "ces / ses / c'est / s'est", "l'a/la/là": "la / là / l'a", "qu'elle/quel/quelle": "quel / quelle / qu'elle", 'mais/mes/met': 'mes / mais / met', 'autres': 'les autres' };
  function groupesH(L) {
    var k = function (x) { return [x[1]].concat(x[2]).map(function (m) { return String(m).toLowerCase(); }).sort().join('/'); }, n = {}, ordre = [];
    L.forEach(function (x) { var c = k(x); if (!n[c]) { n[c] = 0; ordre.push(c); } n[c]++; });
    var cle = function (x) { var c = k(x); return n[c] >= 3 ? c : 'autres'; };
    var gs = ordre.filter(function (c) { return n[c] >= 3; }); if (gs.length < ordre.length) gs.push('autres');
    return { cle: cle, options: gs.length > 1 ? [{ id: 'mots', titre: 'Quels mots ?', choix: gs.map(function (c) { return [c, LIB_H[c] || c.replace(/\//g, ' / ')]; }) }] : null };
  }
  function liste(L, q, cols, homo) {
    var G = homo && groupesH(L);
    var f = function (R) { var x = R.un(G ? R.coches('mots', L, G.cle) : L); return { cle: q + x[0], vis: '<span class="ph">' + x[0] + '</span>', q: q, rep: x[1], choix: R.mel([x[1]].concat(x[2])).map(lettre), cols: cols || (x[2].length === 2 ? 3 : 2), expl: x[3] }; };
    if (G && G.options) f.options = G.options;
    return f;
  }

  /* ---------- CE1 ---------- */
  var SONS_CE1 = [
    ['un gar…on', 'ç', ['c', 's'], 'Devant a, o, u, le c fait [k] : il faut une cédille pour faire [s] : garçon.'], ['une le…on', 'ç', ['c', 's'], 'Leçon : ç devant o.'], ['un re…u', 'ç', ['c', 'ss'], 'Reçu : ç devant u.'], ['une …erise', 'c', ['ç', 'k'], 'Devant e et i, le c fait déjà [s] : pas de cédille.'], ['un ma…on', 'ç', ['c', 'ss'], 'Maçon : ç devant o.'],
    ['une …irafe', 'g', ['gu', 'j'], 'Devant e, i, y, le g fait [j] : girafe.'], ['une ba…e', 'gu', ['g', 'gh'], 'Devant e, il faut gu pour faire [g] : bague.'], ['un pi…on', 'ge', ['g', 'j'], 'Devant o, il faut ge pour faire [j] : pigeon.'], ['une …itare', 'gu', ['g', 'j'], 'Guitare : gu devant i pour faire [g].'], ['un …âteau', 'g', ['gu', 'j'], 'Devant a, le g fait [g] : gâteau.'],
    ['un poi…on (qui nage)', 'ss', ['s', 'c'], 'Entre deux voyelles, s fait [z] : il faut ss pour faire [s] (poisson).'], ['une ro…e (fleur)', 's', ['ss', 'z'], 'Entre deux voyelles, un seul s fait [z] : rose.'], ['une cai…e', 'ss', ['s', 'c'], 'Caisse : ss entre deux voyelles.'], ['un ca…ier', 'h', ['aucune lettre', 'i'], 'Cahier : un h muet sépare les deux voyelles.'],
    ['une ja…be', 'm', ['n'], 'Devant m, b, p, on écrit m : jambe.'], ['un po…pier', 'm', ['n'], 'Pompier : m devant p.'], ['un e…fant', 'n', ['m'], 'Devant f, on écrit n : enfant.'], ['le te…ps', 'm', ['n'], 'Temps : m devant p.']
  , ["un gla…on", "ç", ["c", "g"], "Glaçon : ç devant o."], ["une …igale", "c", ["ç", "k"], "Devant i, le c fait déjà [s] : cigale."], ["un poi…on", "ss", ["s", "c"], "Entre deux voyelles, il faut ss pour faire [s] : poisson."], ["une ro…e", "s", ["ss", "z"], "Entre deux voyelles, un seul s fait [z] : rose."]];
  var GENRE = [['…lune', 'la', ['le'], 'féminin'], ['…soleil', 'le', ['la'], 'masculin'], ['…arbre', 'l\'', ['le', 'la'], 'masculin, mais devant une voyelle on écrit l\''], ['…table', 'la', ['le'], 'féminin'], ['…crayon', 'le', ['la'], 'masculin'], ['…école', 'l\'', ['le', 'la'], 'féminin, avec l\' devant une voyelle'], ['…fleur', 'la', ['le'], 'féminin'], ['…stylo', 'le', ['la'], 'masculin'], ['…main', 'la', ['le'], 'féminin'], ['…pied', 'le', ['la'], 'masculin'], ['…chaise', 'la', ['le'], 'féminin'], ['…bureau', 'le', ['la'], 'masculin'], ['…horloge', 'l\'', ['le', 'la'], 'féminin (h muet : l\')'], ['…gomme', 'la', ['le'], 'féminin'], ['…cartable', 'le', ['la'], 'masculin'], ["…maison", "la", ["le"], "féminin"], ["…chapeau", "le", ["la"], "masculin"], ["…oiseau", "l'", ["le", "la"], "masculin, mais devant une voyelle on écrit l'"], ["…étoile", "l'", ["le", "la"], "féminin, avec l' devant une voyelle"], ["…bateau", "le", ["la"], "masculin"], ["…voiture", "la", ["le"], "féminin"], ["…image", "l'", ["le", "la"], "féminin, avec l' devant une voyelle"], ["…cheval", "le", ["la"], "masculin"], ["…montagne", "la", ["le"], "féminin"], ["…ordinateur", "l'", ["le", "la"], "masculin, mais devant une voyelle on écrit l'"], ["…jardin", "le", ["la"], "masculin"]].map(function (x) { return [x[0], x[1], x[2], 'C\'est un nom ' + x[3] + '.']; });
  var NOMBRE = [['les chats', 'pluriel', ['singulier'], 'Les : plusieurs chats, et le s du pluriel.'], ['un oiseau', 'singulier', ['pluriel'], 'Un : un seul.'], ['des fleurs', 'pluriel', ['singulier'], 'Des : plusieurs.'], ['ma sœur', 'singulier', ['pluriel'], 'Ma : une seule.'], ['mes amis', 'pluriel', ['singulier'], 'Mes : plusieurs.'], ['ces bateaux', 'pluriel', ['singulier'], 'Ces, et le x de bateaux.'], ['la souris', 'singulier', ['pluriel'], 'La : une seule (souris finit par s même au singulier !).'], ['les souris', 'pluriel', ['singulier'], 'Les : plusieurs. Ici, c\'est le déterminant qui le dit.'], ['un nez', 'singulier', ['pluriel'], 'Un : un seul.'], ['trois livres', 'pluriel', ['singulier'], 'Trois : plusieurs.'], ['le gâteau', 'singulier', ['pluriel'], 'Le : un seul.'], ['des jeux', 'pluriel', ['singulier'], 'Des, et le x de jeux.'], ["les étoiles", "pluriel", ["singulier"], "Les : plusieurs étoiles."], ["une voiture", "singulier", ["pluriel"], "Une : une seule."], ["ces livres", "pluriel", ["singulier"], "Ces : plusieurs."], ["ton vélo", "singulier", ["pluriel"], "Ton : un seul."], ["des chevaux", "pluriel", ["singulier"], "Des : plusieurs, et -aux au pluriel."], ["nos cahiers", "pluriel", ["singulier"], "Nos : plusieurs."], ["cette maison", "singulier", ["pluriel"], "Cette : une seule."], ["trois gâteaux", "pluriel", ["singulier"], "Trois : plusieurs, et -x au pluriel."]];
  var PONCT = [['Quel âge as-tu', '?', ['.', '!'], 'On pose une question : point d\'interrogation.'], ['Il fait beau aujourd\'hui', '.', ['?', '!'], 'Une phrase qui raconte : un point.'], ['Attention, tu vas tomber', '!', ['.', '?'], 'Un cri, une émotion forte : point d\'exclamation.'], ['Où habites-tu', '?', ['.', '!'], 'Une question : ?'], ['Le chat dort sur le lit', '.', ['?', '!'], 'Une phrase qui raconte : un point.'], ['Quelle belle surprise', '!', ['.', '?'], 'De la joie : !'], ['Est-ce que tu viens', '?', ['.', '!'], 'Une question : ?'], ['Nous partons en vacances demain', '.', ['?', '!'], 'Une phrase qui raconte : un point.'], ['Bravo', '!', ['.', '?'], 'Une exclamation : !'], ['Comment t\'appelles-tu', '?', ['.', '!'], 'Une question : ?'], ["Bravo, tu as gagné", "!", [".", "?"], "De la joie : point d'exclamation."], ["Est-ce que tu viens jouer", "?", [".", "!"], "Est-ce que : une question."], ["Nous allons à la piscine le mercredi", ".", ["?", "!"], "On donne une information : un point."], ["Aïe, je me suis fait mal", "!", [".", "?"], "Un cri : point d'exclamation."], ["Pourquoi pleures-tu", "?", [".", "!"], "Pourquoi : une question."], ["Ma grand-mère habite à la campagne", ".", ["?", "!"], "Une phrase qui raconte : un point."], ["Quelle surprise", "!", [".", "?"], "Une émotion forte : point d'exclamation."], ["Combien de bonbons as-tu", "?", [".", "!"], "Combien : une question."]];
  var FAMILLES = [['dent', 'dentiste, dentier, dentifrice', 'danse', ['dentiste', 'dentifrice']], ['terre', 'terrier, terrain, enterrer', 'tirer', ['terrain', 'enterrer']], ['jardin', 'jardinier, jardiner, jardinage', 'jaune', ['jardinier', 'jardinage']], ['lait', 'laitier, laitage, allaiter', 'laid', ['laitier', 'laitage']], ['fleur', 'fleuriste, fleurir, fleuri', 'flûte', ['fleuriste', 'fleurir']], ['long', 'longueur, allonger', 'loup', ['longueur', 'allonger']], ['chant', 'chanter, chanteur, chanson', 'champ', ['chanteur', 'chanson']], ['mer', 'marin, maritime, amerrir', 'mère', ['marin', 'amerrir']], ['froid', 'froideur, refroidir', 'fromage', ['froideur', 'refroidir']], ['nuit', 'nocturne, minuit', 'nuire', ['nocturne', 'minuit']], ["bois", "boisé, déboiser, boiserie", "boire", ["boisé", "déboiser"]], ["neige", "neiger, enneigé, neigeux", "nager", ["neiger", "enneigé"]], ["plume", "plumage, plumer, plumeau", "pluie", ["plumage", "plumeau"]], ["vent", "venteux, éventail, venter", "vendre", ["venteux", "éventail"]], ["pied", "piéton, trépied, piétiner", "pierre", ["piéton", "piétiner"]], ["bras", "brassard, embrasser, avant-bras", "brosse", ["brassard", "embrasser"]], ["sel", "salé, saler, salière", "selle", ["salière", "saler"]], ["tour", "tourner, détour, entourer", "tourte", ["détour", "entourer"]], ["lune", "lunaire, alunir", "lutin", ["lunaire", "alunir"]], ["coiffer", "coiffure, coiffeur, décoiffer", "coffre", ["coiffure", "décoiffer"]], ["poisson", "poissonnier, poissonnerie", "poison", ["poissonnier", "poissonnerie"]]];
  var NAT_CE1 = [['Le <mark>lapin</mark> mange.', 'nom'], ['Le lapin <mark>mange</mark>.', 'verbe'], ['Un <mark>gros</mark> lapin.', 'adjectif'], ['La <mark>maîtresse</mark> écrit.', 'nom'], ['La maîtresse <mark>écrit</mark>.', 'verbe'], ['Une robe <mark>rouge</mark>.', 'adjectif'], ['Les enfants <mark>courent</mark>.', 'verbe'], ['Les <mark>enfants</mark> courent.', 'nom'], ['Un <mark>joli</mark> dessin.', 'adjectif'], ['Mon <mark>vélo</mark> roule vite.', 'nom'], ['Mon vélo <mark>roule</mark> vite.', 'verbe'], ['Une soupe <mark>chaude</mark>.', 'adjectif'], ["Le <mark>vélo</mark> roule vite.", "nom"], ["Le vélo <mark>roule</mark> vite.", "verbe"], ["Un vélo <mark>neuf</mark>.", "adjectif"], ["Mon <mark>frère</mark> dort.", "nom"], ["Mon frère <mark>dort</mark>.", "verbe"], ["Une <mark>jolie</mark> fleur.", "adjectif"], ["Le <mark>boulanger</mark> fait du pain.", "nom"], ["Les oiseaux <mark>chantent</mark>.", "verbe"], ["Un chat <mark>noir</mark>.", "adjectif"], ["Une <mark>petite</mark> souris.", "adjectif"], ["La <mark>pluie</mark> tombe.", "nom"], ["Nous <mark>jouons</mark> au ballon.", "verbe"]];

  /* ---------- CM2 ---------- */
  var PS = { chanter: ['chanta', 'chantèrent'], jouer: ['joua', 'jouèrent'], marcher: ['marcha', 'marchèrent'], regarder: ['regarda', 'regardèrent'], arriver: ['arriva', 'arrivèrent'], finir: ['finit', 'finirent'], choisir: ['choisit', 'choisirent'], grandir: ['grandit', 'grandirent'],
    'être': ['fut', 'furent'], avoir: ['eut', 'eurent'], faire: ['fit', 'firent'], prendre: ['prit', 'prirent'], venir: ['vint', 'vinrent'], aller: ['alla', 'allèrent'], dire: ['dit', 'dirent'], voir: ['vit', 'virent'], pouvoir: ['put', 'purent'], vouloir: ['voulut', 'voulurent'] };
  var TEMPS_CM2 = [['Hier, il <mark>pleuvait</mark> sur la ville.', 'imparfait'], ['Demain, nous <mark>irons</mark> au musée.', 'futur'], ['Le roi <mark>entra</mark> dans la salle.', 'passé simple'], ['J\'<mark>ai fini</mark> mes devoirs.', 'passé composé'], ['Elle <mark>lit</mark> un roman.', 'présent'], ['Ils <mark>furent</mark> très surpris.', 'passé simple'], ['Tu <mark>seras</mark> content.', 'futur'], ['Nous <mark>chantions</mark> souvent.', 'imparfait'], ['Vous <mark>êtes partis</mark> tôt.', 'passé composé'], ['Je <mark>prends</mark> le bus.', 'présent'], ['Le chevalier <mark>prit</mark> son épée.', 'passé simple'], ['Elles <mark>avaient</mark> faim.', 'imparfait'], ['On <mark>verra</mark> bien.', 'futur'], ['Tu <mark>as vu</mark> ce film ?', 'passé composé']];
  var HOMO_CM2 = [
    ['Elle … perdue dans la forêt.', 's\'est', ['c\'est', 'ses', 'ces'], 'Devant un participe, avec « elle » : s\'est (elle s\'était perdue).'], ['… une belle journée.', 'C\'est', ['S\'est', 'Ses', 'Ces'], 'Cela est une belle journée : c\'est.'], ['Il range … livres.', 'ses', ['ces', 'c\'est', 's\'est'], 'Les siens : ses.'],
    ['Le chat est …, sous la table.', 'là', ['la', 'l\'a'], 'Le lieu : là, avec un accent.'], ['Ma sœur … appelé.', 'l\'a', ['la', 'là'], 'On peut dire « l\'avait » : l\'a.'], ['Elle mange … pomme.', 'la', ['là', 'l\'a'], 'Devant un nom : la (déterminant).'],
    ['Je … donne leurs cadeaux.', 'leur', ['leurs'], 'Devant un verbe, leur ne prend jamais de s (= à eux).'], ['Ils prennent … vélos.', 'leurs', ['leur'], 'Devant un nom pluriel : leurs vélos.'],
    ['… beau dessin !', 'Quel', ['Qu\'elle', 'Quelle'], 'Devant un nom masculin : quel.'], ['Je crois … viendra.', 'qu\'elle', ['quelle', 'quel'], 'On peut dire « qu\'il » : qu\'elle.'], ['… heure est-il ?', 'Quelle', ['Qu\'elle', 'Quel'], '« Heure » est un nom féminin : quelle.'],
    ['… il pleut, je prends mon parapluie.', 'Quand', ['Quant', 'Qu\'en'], 'Quand = lorsque.'], ['… à moi, je reste ici.', 'Quant', ['Quand', 'Qu\'en'], 'Quant à = pour ce qui est de.'],
    ['Il … plu toute la nuit.', 'a', ['à', 'as'], 'Il avait plu : verbe avoir.'], ['Les enfants … rentrés.', 'sont', ['son', 'ont'], 'Ils étaient rentrés : sont.']
  , ["… bonbons sont à moi.", "Ces", ["Ses", "C'est", "S'est"], "On montre les bonbons : ces (ceux-là)."], ["Il … lavé les mains.", "s'est", ["c'est", "ses", "ces"], "Il s'était lavé : s'est."], ["… mon meilleur ami.", "C'est", ["S'est", "Ses", "Ces"], "Cela est mon meilleur ami : c'est."], ["Elle a perdu … gants.", "ses", ["ces", "c'est", "s'est"], "Les siens : ses."], ["Tu veux du thé … du café ?", "ou", ["où"], "Ou bien : ou, sans accent."], ["… habites-tu ?", "Où", ["Ou"], "Le lieu : où, avec un accent."], ["Je … ai écrit une lettre (à mes amis).", "leur", ["leurs"], "Devant un verbe, leur ne prend jamais de s."], ["Pose ton sac …, près de la porte.", "là", ["la", "l'a"], "Le lieu : là, avec un accent."], ["Mon père … réparée hier (la lampe).", "l'a", ["la", "là"], "On peut dire « l'avait réparée » : l'a."], ["… robe préfères-tu ?", "Quelle", ["Qu'elle", "Quel"], "« Robe » est un nom féminin : quelle."], ["Il pense … est partie.", "qu'elle", ["quelle", "quel"], "On peut dire « qu'il est parti » : qu'elle."]];
  var PP = [['Les filles sont (venir) …', 'venues', ['venu', 'venus', 'venue'], 'Avec être, le participe s\'accorde avec le sujet (les filles : féminin pluriel).'], ['Elles ont (manger) …', 'mangé', ['mangées', 'mangés', 'manger'], 'Avec avoir, le participe ne s\'accorde pas avec le sujet.'], ['Ma tante est (partir) …', 'partie', ['parti', 'partis', 'parties'], 'Avec être : accord avec « ma tante » (féminin singulier).'], ['Nous avons (finir) …', 'fini', ['finis', 'finies', 'finir'], 'Avec avoir : pas d\'accord avec le sujet.'], ['Les garçons sont (tomber) …', 'tombés', ['tombé', 'tombées', 'tomber'], 'Avec être : masculin pluriel.'], ['Léa a (prendre) … le train.', 'pris', ['prise', 'prit', 'prendre'], 'Avec avoir : pas d\'accord. Pense au féminin « prise » pour entendre le s.'], ['La lettre est (écrire) …', 'écrite', ['écrit', 'écrits', 'écrites'], 'Avec être : féminin singulier.'], ['Ils ont (jouer) … dehors.', 'joué', ['joués', 'jouer', 'jouait'], 'Avec avoir, sans accord.'], ['Mes amies sont (arriver) …', 'arrivées', ['arrivé', 'arrivés', 'arriver'], 'Avec être : féminin pluriel.'], ['Vous avez (dire) … la vérité.', 'dit', ['dits', 'dite', 'dis'], 'Avec avoir : pas d\'accord.']];
  var FONCTIONS = [['<mark>Le chien</mark> ronge un os.', 'sujet'], ['Le chien ronge <mark>un os</mark>.', 'COD'], ['Le chien ronge un os <mark>dans le jardin</mark>.', 'complément circonstanciel'], ['<mark>Ce matin</mark>, Léo a raté le bus.', 'complément circonstanciel'], ['Léo a raté <mark>le bus</mark>.', 'COD'], ['Elle parle <mark>à sa grand-mère</mark>.', 'COI'], ['Je pense <mark>à mes vacances</mark>.', 'COI'], ['<mark>Les élèves</mark> écoutent la maîtresse.', 'sujet'], ['Les élèves écoutent <mark>la maîtresse</mark>.', 'COD'], ['Nous mangeons <mark>à la cantine</mark>.', 'complément circonstanciel'], ['Il a besoin <mark>de son stylo</mark>.', 'COI'], ['Tom lit <mark>un livre</mark> le soir.', 'COD'], ['Tom lit un livre <mark>le soir</mark>.', 'complément circonstanciel'], ["Tom téléphone <mark>à sa grand-mère</mark>.", "COI"], ["<mark>Chaque matin</mark>, Tom téléphone à sa grand-mère.", "complément circonstanciel"], ["Le chat attrape <mark>une souris</mark>.", "COD"], ["Le chat attrape une souris <mark>dans la grange</mark>.", "complément circonstanciel"], ["<mark>Mon oncle</mark> répare la voiture.", "sujet"], ["Elle pense <mark>à ses vacances</mark>.", "COI"], ["Nous parlons <mark>de notre sortie</mark>.", "COI"], ["Les enfants jouent <mark>avec joie</mark>.", "complément circonstanciel"], ["Le pompier éteint <mark>le feu</mark>.", "COD"], ["<mark>La neige</mark> recouvre les toits.", "sujet"]];
  var FONCTIONS_L = ['sujet', 'COD', 'COI', 'complément circonstanciel'];
  var DERIVES = [['rapide → …', 'rapidement', ['rapidemment', 'rapidment'], 'Adjectif au féminin + -ment : rapide → rapidement.'], ['doux → …', 'doucement', ['douxment', 'doussement'], 'On part du féminin « douce » : doucement.'], ['gentil → …', 'gentiment', ['gentilement', 'gentillement'], 'Exception : gentiment.'], ['prudent → …', 'prudemment', ['prudentment', 'prudament'], 'Adjectifs en -ent : -emment.'], ['vaillant → …', 'vaillamment', ['vaillantment', 'vaillemment'], 'Adjectifs en -ant : -amment.'], ['heureux → …', 'heureusement', ['heureuxment', 'heureusment'], 'Féminin « heureuse » + -ment.'],
    ['re- dans « refaire » veut dire…', 'de nouveau', ['le contraire', 'avant'], 'Re- : faire de nouveau.'], ['in- dans « invisible » veut dire…', 'le contraire', ['de nouveau', 'très'], 'In-, im-, il-, ir- : le contraire (impossible, illisible).'], ['pré- dans « préhistoire » veut dire…', 'avant', ['après', 'contre'], 'Pré- : avant.'], ['-able dans « lavable » veut dire…', 'qu\'on peut', ['qui fait', 'petit'], '-able : qu\'on peut laver.'], ['-ette dans « fillette » veut dire…', 'petit', ['grand', 'métier'], '-ette, -et : un diminutif (maisonnette).'], ['-ier dans « pommier » veut dire…', 'l\'arbre', ['le fruit', 'petit'], '-ier : l\'arbre (pommier) ou le métier (pâtissier).'], ["lent → …", "lentement", ["lentment", "lentemment"], "Féminin « lente » + -ment."], ["joyeux → …", "joyeusement", ["joyeuxment", "joyeusment"], "Féminin « joyeuse » + -ment."], ["facile → …", "facilement", ["facilment", "facilemment"], "Facile + -ment."], ["courageux → …", "courageusement", ["courageuxment", "courageument"], "Féminin « courageuse » + -ment."], ["patient → …", "patiemment", ["patientment", "patiament"], "Adjectifs en -ent : -emment."], ["dé- dans « défaire » veut dire…", "le contraire", ["de nouveau", "avant"], "Dé- : le contraire (faire → défaire, coller → décoller)."], ["-eur dans « nageur » veut dire…", "celui qui fait l'action", ["petit", "l'arbre"], "Nager → nageur : celui qui nage."], ["mal- dans « malheureux » veut dire…", "le contraire", ["très", "après"], "Mal- : le contraire (heureux → malheureux)."], ["sur- dans « surligner » veut dire…", "au-dessus", ["en dessous", "avant"], "Sur- : au-dessus (surligner, survoler)."], ["-age dans « nettoyage » veut dire…", "l'action de", ["qu'on peut", "petit"], "Nettoyer → le nettoyage : l'action de nettoyer."]];

  /* ---------- CE2 ---------- */
  var POOL_CE2 = ['être', 'avoir', 'aller', 'faire', 'chanter', 'jouer', 'parler', 'danser', 'regarder', 'aimer', 'donner', 'marcher', 'finir', 'grandir'];
  var HOMO_CE2 = [['Tom … un chien.', 'a', ['à'], 'Tom avait un chien : a (verbe avoir).'], ['Je vais … l\'école.', 'à', ['a'], 'On ne peut pas dire « avait » : à.'], ['Le chat … gris.', 'est', ['et'], 'Le chat était gris : est.'], ['Une pomme … une poire.', 'et', ['est'], 'Une pomme et puis une poire : et.'], ['Les enfants … contents.', 'sont', ['son'], 'Ils étaient contents : sont.'], ['Il prend … sac.', 'son', ['sont'], 'Il prend mon sac : son.'], ['Elle … faim.', 'a', ['à'], 'Elle avait faim : a.'], ['Lisa … malade.', 'est', ['et'], 'Lisa était malade : est.'], ['Mes amis … là.', 'sont', ['son'], 'Mes amis étaient là : sont.'], ['Il pense … sa maman.', 'à', ['a'], 'On ne peut pas dire « avait » : à.'], ["Léa … une jolie robe.", "a", ["à"], "Léa avait une jolie robe : a (verbe avoir)."], ["Nous partons … la mer.", "à", ["a"], "On ne peut pas dire « avait » : à."], ["Il … huit ans.", "a", ["à"], "Il avait huit ans : a."], ["Le ciel … tout bleu.", "est", ["et"], "Le ciel était tout bleu : est."], ["Je mange du pain … du fromage.", "et", ["est"], "Du pain et puis du fromage : et."], ["Ma sœur … malade.", "est", ["et"], "Ma sœur était malade : est."], ["Tom range … cartable.", "son", ["sont"], "Le sien : son."], ["Les fleurs … fanées.", "sont", ["son"], "Elles étaient fanées : sont."], ["Le chien remue … nez.", "son", ["sont"], "Le sien : son."], ["Mes amis … en vacances.", "sont", ["son"], "Ils étaient en vacances : sont."]];
  var ACC_VERBE = [['Les oiseaux … dans le ciel.', 'volent', ['vole', 'voles'], 'Les oiseaux = ils : -ent.'], ['Le chien … fort.', 'aboie', ['aboient', 'aboies'], 'Le chien = il : -e.'], ['Tu … très vite.', 'cours', ['court', 'courent'], 'Avec tu, le verbe finit par -s.'], ['Nous … une chanson.', 'chantons', ['chantez', 'chantent'], 'Avec nous : -ons.'], ['Vous … bien.', 'dansez', ['dansons', 'danse'], 'Avec vous : -ez.'], ['Mes sœurs … au parc.', 'jouent', ['joue', 'jouons'], 'Mes sœurs = elles : -ent.'], ['Léo et Sam … le bus.', 'prennent', ['prend', 'prends'], 'Léo et Sam = ils : pluriel.'], ['La fleur … au soleil.', 'pousse', ['poussent', 'pousses'], 'La fleur = elle : -e.'], ['Je … mon goûter.', 'mange', ['manges', 'mangent'], 'Avec je, un verbe en -er finit par -e.'], ['Les élèves … la leçon.', 'écoutent', ['écoute', 'écoutes'], 'Les élèves = ils : -ent.']];
  var FEMININ = [['un boulanger → une …', 'boulangère', ['boulangeuse', 'boulangerre'], '-er devient -ère.'], ['un chanteur → une …', 'chanteuse', ['chantrice', 'chanteure'], '-eur devient souvent -euse.'], ['un acteur → une …', 'actrice', ['acteuse', 'acteure'], '-teur devient souvent -trice.'], ['un chat → une …', 'chatte', ['chate', 'chatesse'], 'On double le t : chatte.'], ['un lion → une …', 'lionne', ['lione', 'lionnesse'], 'On double le n : lionne.'], ['un roi → une …', 'reine', ['roie', 'roiesse'], 'Mot différent : reine.'], ['un ami → une …', 'amie', ['amiesse', 'amitte'], 'On ajoute un e.'], ['un cousin → une …', 'cousine', ['cousinne', 'cousinesse'], 'On ajoute un e.'], ['un coq → une …', 'poule', ['coque', 'coquette'], 'Mot différent : poule.'], ['un prince → une …', 'princesse', ['princette', 'princeuse'], '-esse : princesse, maîtresse.'], ['un sportif → une …', 'sportive', ['sportife', 'sportiffe'], '-f devient -ve.'], ['un musicien → une …', 'musicienne', ['musiciene', 'musicienesse'], '-ien devient -ienne.'], ["un vendeur → une …", "vendeuse", ["vendrice", "vendeure"], "-eur devient souvent -euse."], ["un directeur → une …", "directrice", ["directeuse", "directeure"], "-teur devient souvent -trice."], ["un boucher → une …", "bouchère", ["boucheuse", "bouchiere"], "-er devient -ère."], ["un loup → une …", "louve", ["loupe", "loupette"], "Loup → louve."], ["un berger → une …", "bergère", ["bergeuse", "bergerre"], "-er devient -ère."], ["un danseur → une …", "danseuse", ["dansrice", "danseure"], "-eur devient souvent -euse."], ["un instituteur → une …", "institutrice", ["instituteuse", "institutrise"], "-teur devient souvent -trice."], ["un voisin → une …", "voisine", ["voisinne", "voisinette"], "On ajoute un e."], ["un champion → une …", "championne", ["champione", "championnette"], "-on devient -onne."], ["un pharmacien → une …", "pharmacienne", ["pharmaciene", "pharmacienette"], "-ien devient -ienne."]];
  var TYPES = [['Range ta chambre.', 'injonctive (un ordre)', ['déclarative', 'interrogative', 'exclamative']], ['Le soleil se couche.', 'déclarative', ['interrogative', 'exclamative', 'injonctive (un ordre)']], ['As-tu fini tes devoirs ?', 'interrogative', ['déclarative', 'exclamative', 'injonctive (un ordre)']], ['Quelle belle journée !', 'exclamative', ['déclarative', 'interrogative', 'injonctive (un ordre)']], ['Ferme la porte, s\'il te plaît.', 'injonctive (un ordre)', ['déclarative', 'interrogative', 'exclamative']], ['Mon frère a huit ans.', 'déclarative', ['interrogative', 'exclamative', 'injonctive (un ordre)']], ['Où vas-tu ?', 'interrogative', ['déclarative', 'exclamative', 'injonctive (un ordre)']], ['Comme tu as grandi !', 'exclamative', ['déclarative', 'interrogative', 'injonctive (un ordre)']], ['Lave-toi les mains.', 'injonctive (un ordre)', ['déclarative', 'interrogative', 'exclamative']], ['Est-ce qu\'il pleut ?', 'interrogative', ['déclarative', 'exclamative', 'injonctive (un ordre)']], ["Ouvre la fenêtre.", "injonctive (un ordre)", ["déclarative", "interrogative", "exclamative"]], ["Les feuilles tombent en automne.", "déclarative", ["interrogative", "exclamative", "injonctive (un ordre)"]], ["Qui a mangé le gâteau ?", "interrogative", ["déclarative", "exclamative", "injonctive (un ordre)"]], ["Que tu es grand !", "exclamative", ["déclarative", "interrogative", "injonctive (un ordre)"]], ["Mets ton manteau.", "injonctive (un ordre)", ["déclarative", "interrogative", "exclamative"]], ["Le train part à huit heures.", "déclarative", ["interrogative", "exclamative", "injonctive (un ordre)"]], ["Pourquoi le ciel est-il bleu ?", "interrogative", ["déclarative", "exclamative", "injonctive (un ordre)"]], ["Quel beau château !", "exclamative", ["déclarative", "interrogative", "injonctive (un ordre)"]], ["Écoutez bien la consigne.", "injonctive (un ordre)", ["déclarative", "interrogative", "exclamative"]], ["Est-ce que tu aimes les épinards ?", "interrogative", ["déclarative", "exclamative", "injonctive (un ordre)"]]].map(function (x) { return [x[0], x[1], x[2], { 'déclarative': 'Elle raconte ou donne une information, et finit par un point.', interrogative: 'Elle pose une question et finit par « ? ».', exclamative: 'Elle exprime une émotion et finit par « ! ».', 'injonctive (un ordre)': 'Elle donne un ordre ou un conseil ; le verbe est souvent au début.' }[x[1]]]; });

  /* ---------- nouveaux jeux CP et CM1 (programmes de français : cycle 2, BO n° 41 du 31 octobre 2024 ; cycle 3, BO n° 16 du 17 avril 2025) ---------- */
  /* CP : la phrase qui pose une question [phrase sans le point final, question ?] */
  var QUESTIONS_CP = [['Où est mon chat', 1], ['Est-ce que tu viens jouer', 1], ['Qui a mangé la tarte', 1], ['Comment t\'appelles-tu', 1], ['Quel âge as-tu', 1], ['As-tu faim', 1], ['Pourquoi pleures-tu', 1], ['Veux-tu une pomme', 1], ['Est-ce que la maîtresse est là', 1], ['Quand part le train', 1], ['Mon chat dort sur le lit', 0], ['Je mange une pomme', 0], ['Le train part à midi', 0], ['Tom joue au ballon', 0], ['Il fait beau aujourd\'hui', 0], ['La maîtresse lit une histoire', 0], ['Nous allons à la piscine', 0], ['Le chien court vite', 0]];
  /* CP : un, une ou des */
  var UNUNE = [['🐱', 'chat', 'un'], ['🐱🐱🐱', 'chats', 'des'], ['🍎', 'pomme', 'une'], ['🍎🍎🍎', 'pommes', 'des'], ['🚗', 'voiture', 'une'], ['⚽', 'ballon', 'un'], ['🌸', 'fleur', 'une'], ['🐟🐟🐟', 'poissons', 'des'], ['🏠', 'maison', 'une'], ['🐶', 'chien', 'un'], ['📖', 'livre', 'un'], ['⭐⭐⭐', 'étoiles', 'des'], ['🐰', 'lapin', 'un'], ['🦋', 'papillon', 'un'], ['🌙', 'lune', 'une'], ['🍌🍌🍌', 'bananes', 'des'], ['🐸', 'grenouille', 'une'], ['🧸🧸🧸', 'nounours', 'des'], ['🐭', 'souris', 'une'], ['🚲', 'vélo', 'un']];
  /* CM1 : la phrase interrogative [phrase déclarative, consigne, bonne question, leurres] */
  var INTERRO = [['Tu viens demain.', 'Viens-tu demain ?', ['Viens tu demain ?', 'Tu viens-tu demain ?', 'Viens-tu demain.']], ['Il a faim.', 'A-t-il faim ?', ['A-il faim ?', 'At-il faim ?', 'Il a-t-il faim ?']], ['Vous aimez le chocolat.', 'Aimez-vous le chocolat ?', ['Aimez vous le chocolat ?', 'Vous aimez-vous le chocolat ?', 'Aimez-vous le chocolat.']], ['Elle joue au tennis.', 'Joue-t-elle au tennis ?', ['Joue-elle au tennis ?', 'Joue t elle au tennis ?', 'Elle joue-t-elle au tennis ?']], ['Nous partons ce soir.', 'Partons-nous ce soir ?', ['Partons nous ce soir ?', 'Nous partons-nous ce soir ?', 'Partons-nous ce soir.']], ['Il va à la piscine.', 'Va-t-il à la piscine ?', ['Va-il à la piscine ?', 'Va il à la piscine ?', 'Il va-t-il à la piscine ?']], ['Tu as fini tes devoirs.', 'As-tu fini tes devoirs ?', ['As tu fini tes devoirs ?', 'Tu as-tu fini tes devoirs ?', 'As-tu fini tes devoirs.']], ['Elles chantent bien.', 'Chantent-elles bien ?', ['Chante-t-elles bien ?', 'Chantent elles bien ?', 'Elles chantent-elles bien ?']], ['On mange à midi.', 'Mange-t-on à midi ?', ['Mange-on à midi ?', 'Mange t on à midi ?', 'On mange-t-on à midi ?']]];
  var ESTCEQUE = [['Tu aimes les pâtes.', 'Est-ce que tu aimes les pâtes ?', ['Est ce que tu aimes les pâtes ?', 'Est-ce que tu aimes les pâtes.', 'Est-ce tu aimes les pâtes ?']], ['Il pleut.', 'Est-ce qu\'il pleut ?', ['Est-ce que il pleut ?', 'Est-ce qu\'il pleut.', 'Est ce qu\'il pleut ?']], ['Vous partez en vacances.', 'Est-ce que vous partez en vacances ?', ['Est-ce que vous partez en vacances.', 'Est ce que vous partez en vacances ?', 'Est-ce vous partez en vacances ?']], ['Elle a un chien.', 'Est-ce qu\'elle a un chien ?', ['Est-ce que elle a un chien ?', 'Est ce qu\'elle a un chien ?', 'Est-ce qu\'elle a un chien.']]];
  var MOTS_INTERRO = [['… habites-tu ? — À Lyon.', 'Où', ['Quand', 'Qui', 'Comment']], ['… arrives-tu ? — Demain matin.', 'Quand', ['Où', 'Qui', 'Combien']], ['… a cassé le vase ? — Mon frère.', 'Qui', ['Où', 'Quand', 'Comment']], ['… vas-tu à l\'école ? — À vélo.', 'Comment', ['Qui', 'Quand', 'Combien']], ['… pleures-tu ? — Parce que je suis tombé.', 'Pourquoi', ['Où', 'Qui', 'Combien']], ['… de frères as-tu ? — Deux.', 'Combien', ['Comment', 'Qui', 'Où']], ['… heure est-il ? — Midi.', 'Quelle', ['Quel', 'Qui', 'Où']], ['… est ton sport préféré ? — Le judo.', 'Quel', ['Quelle', 'Qui', 'Où']], ['… lis-tu ? — Une bande dessinée.', 'Que', ['Qui', 'Où', 'Quand']]];
  /* CM1 : types et formes de phrases [phrase, type, négative, exclamative] */
  var TYPES_CM1 = [['Le chat dort sur le canapé.', 'déclarative', 0, 0], ['Le chat ne dort pas sur le canapé.', 'déclarative', 1, 0], ['Ferme la porte, s\'il te plaît.', 'impérative', 0, 0], ['Ne cours pas dans le couloir.', 'impérative', 1, 0], ['As-tu rangé ta chambre ?', 'interrogative', 0, 0], ['Pourquoi ne viens-tu pas ?', 'interrogative', 1, 0], ['Nous partons en vacances demain.', 'déclarative', 0, 0], ['Prends ton manteau.', 'impérative', 0, 0], ['Est-ce que tu as faim ?', 'interrogative', 0, 0], ['Je n\'aime pas les épinards.', 'déclarative', 1, 0], ['Il ne pleut jamais ici.', 'déclarative', 1, 0], ['Ne touche plus à ce bouton.', 'impérative', 1, 0], ['Où as-tu mis mes clés ?', 'interrogative', 0, 0], ['Lavez-vous les mains.', 'impérative', 0, 0], ['Que ce gâteau est bon !', '', 0, 1], ['Il neige enfin !', '', 0, 1], ['Quelle belle journée !', '', 0, 1], ['Bravo, tu as gagné !', '', 0, 1]];
  /* CM1 : complément d'objet ou complément circonstanciel */
  var COMPL = [['Léa mange <mark>une pomme</mark>.', 'COD'], ['Léa mange <mark>à la cantine</mark>.', 'CC'], ['<mark>Le matin</mark>, je bois du lait.', 'CC'], ['Je bois <mark>du lait</mark> le matin.', 'COD'], ['Tom lit <mark>une bande dessinée</mark> dans son lit.', 'COD'], ['Tom lit une bande dessinée <mark>dans son lit</mark>.', 'CC'], ['Les enfants regardent <mark>le spectacle</mark>.', 'COD'], ['Les enfants jouent <mark>dans la cour</mark>.', 'CC'], ['Papa prépare <mark>le dîner</mark>.', 'COD'], ['Nous partirons <mark>demain</mark>.', 'CC'], ['Le chat attrape <mark>la souris</mark>.', 'COD'], ['<mark>Avec son pinceau</mark>, Inès peint un arbre.', 'CC'], ['Inès peint <mark>un arbre</mark> avec son pinceau.', 'COD'], ['Le boulanger cuit <mark>le pain</mark> la nuit.', 'COD'], ['Le boulanger cuit le pain <mark>la nuit</mark>.', 'CC'], ['<mark>Pendant les vacances</mark>, Hugo construit une cabane.', 'CC'], ['Hugo construit <mark>une cabane</mark> pendant les vacances.', 'COD'], ["Le chien ronge <mark>un os</mark>.", "COD"], ["Le chien ronge un os <mark>sous la table</mark>.", "CC"], ["<mark>En été</mark>, nous allons à la mer.", "CC"], ["Maman prépare <mark>une soupe</mark>.", "COD"], ["Maman prépare une soupe <mark>dans la cuisine</mark>.", "CC"], ["Les élèves écrivent <mark>une poésie</mark>.", "COD"], ["Les élèves écrivent une poésie <mark>avec soin</mark>.", "CC"], ["Paul regarde <mark>les étoiles</mark> le soir.", "COD"], ["Paul regarde les étoiles <mark>le soir</mark>.", "CC"], ["<mark>Demain</mark>, je rangerai ma chambre.", "CC"]];

  /* ---------- générateurs (06/12, « varier les questions ») : sujet × verbe × complément, conjugués par conj() ---------- */
  var SUJ_ACC = [['Je', 0, 'je'], ['Tu', 1, 'tu'], ['Léo', 2, 'il'], ['Ma sœur', 2, 'elle'], ['On', 2, 'on'], ['Mon père', 2, 'il'], ['Nous', 3, 'nous'], ['Vous', 4, 'vous'], ['Les enfants', 5, 'ils'], ['Mes cousines', 5, 'elles'], ['Léa et Tom', 5, 'ils'], ['Elles', 5, 'elles']];
  var VERB_ACC = [['chanter', 'une chanson'], ['jouer', 'dans la cour'], ['regarder', 'les étoiles'], ['dessiner', 'un château'], ['écouter', 'la musique'], ['donner', 'des graines aux oiseaux'], ['finir', 'le puzzle'], ['choisir', 'un livre'], ['remplir', 'le seau'], ['faire', 'un gâteau'], ['prendre', 'le bus'], ['voir', 'la mer'], ['aller', 'à la piscine'], ['dire', 'merci'], ['marcher', 'dans la forêt']];
  function genAccVerbe(R) {
    var v = R.un(VERB_ACC), s = R.un(SUJ_ACC), f = conj(v[0], 'pr', s[1]);
    if (s[1] === 0 && /^[aeéèêiouy]/.test(f)) s = SUJ_ACC[2];
    f = conj(v[0], 'pr', s[1]);
    var leurres = [0, 1, 2, 3, 4, 5].map(function (p) { return conj(v[0], 'pr', p); }).filter(function (x, i, l) { return x !== f && l.indexOf(x) === i; });
    var ph = s[0] + ' … ' + v[1] + '.';
    return { cle: 'av' + s[0] + v[0], vis: '<span class="ph">' + esc(ph) + ' <span class="petit">(' + v[0] + ')</span></span>', q: 'Choisis le verbe bien accordé.', rep: f, choix: R.qcm(f, R.mel(leurres), 3).map(lettre), cols: 3,
      expl: '« ' + esc(s[0]) + ' »' + (s[0].toLowerCase() === s[2] ? '' : ' = ' + s[2]) + ' : <b>' + esc(s[0] + ' ' + f + ' ' + v[1]) + '.</b>' };
  }
  var SUJ_PP = [['Les filles', 'fp', 'féminin pluriel'], ['Ma tante', 'f', 'féminin singulier'], ['Mon oncle', 'm', 'masculin singulier'], ['Les garçons', 'mp', 'masculin pluriel'], ['Léa', 'f', 'féminin singulier'], ['Tom', 'm', 'masculin singulier'], ['Mes cousines', 'fp', 'féminin pluriel'], ['Nos amis', 'mp', 'masculin pluriel'], ['Ma voisine', 'f', 'féminin singulier'], ['Le maître', 'm', 'masculin singulier'], ['Mes grands-parents', 'mp', 'masculin pluriel'], ['Nos voisines', 'fp', 'féminin pluriel']];
  var PP_ETRE = [['partir', 'parti'], ['arriver', 'arrivé'], ['venir', 'venu'], ['tomber', 'tombé'], ['rester', 'resté'], ['aller', 'allé'], ['entrer', 'entré'], ['sortir', 'sorti'], ['monter', 'monté'], ['descendre', 'descendu'], ['rentrer', 'rentré'], ['revenir', 'revenu'], ['passer', 'passé']];
  var PP_AVOIR = [['manger', 'mangé'], ['finir', 'fini'], ['chanter', 'chanté'], ['jouer', 'joué'], ['dormir', 'dormi'], ['courir', 'couru'], ['lire', 'lu'], ['réussir', 'réussi']];
  function genPP(R) {
    var s = R.un(SUJ_PP), etre = R.ent(0, 1), v = R.un(etre ? PP_ETRE : PP_AVOIR), pl = s[1].length > 1, fem = s[1][0] === 'f';
    var b = etre ? v[1] + (fem ? 'e' : '') + (pl ? 's' : '') : v[1], aux = etre ? (pl ? 'sont' : 'est') : (pl ? 'ont' : 'a');
    var formes = [v[1], v[1] + 'e', v[1] + 's', v[1] + 'es', v[0]].filter(function (x) { return x !== b; });
    return { cle: 'pp' + s[0] + v[0], vis: '<span class="ph">' + esc(s[0] + ' ' + aux + ' (' + v[0] + ') …') + '</span>', q: 'Choisis le participe passé bien écrit.', rep: b, choix: R.qcm(b, R.mel(formes), 4).map(lettre), cols: 2,
      expl: '<b>' + esc(s[0] + ' ' + aux + ' ' + b) + '.</b> ' + (etre ? 'Avec être, le participe s\'accorde avec le sujet (' + s[2] + ').' : 'Avec avoir, le participe ne s\'accorde pas avec le sujet.') };
  }
  /* Avec avoir (CM1) : [infinitif, participe, complément placé après] ; compléments au singulier, sans possessif, justes quel que soit le sujet */
  var PP_AVOIR_CM1 = [['manger', 'mangé', 'à la cantine'], ['finir', 'fini', 'le puzzle'], ['chanter', 'chanté', 'une chanson'], ['jouer', 'joué', 'au ballon'], ['dormir', 'dormi', 'dans le train'], ['courir', 'couru', 'très vite'], ['lire', 'lu', 'un conte'], ['réussir', 'réussi', 'le test'], ['dessiner', 'dessiné', 'un chat'], ['écrire', 'écrit', 'une lettre'], ['choisir', 'choisi', 'un livre'], ['cueillir', 'cueilli', 'des fleurs'], ['regarder', 'regardé', 'la mer'], ['ranger', 'rangé', 'la classe']];
  function genPPAvoir(R) {
    var s = R.un(SUJ_PP), v = R.un(PP_AVOIR_CM1), pl = s[1].length > 1, aux = pl ? 'ont' : 'a', b = v[1];
    var formes = [v[1] + 'e', v[1] + 's', v[1] + 'es', v[0]];
    var faux = s[1] === 'm' ? v[1] + 'e' : v[1] + { f: 'e', mp: 's', fp: 'es' }[s[1]];
    return { cle: 'pa' + s[0] + v[0], vis: '<span class="ph">' + esc(s[0] + ' ' + aux + ' (' + v[0] + ') … ' + v[2] + '.') + '</span>', q: 'Choisis le participe passé bien écrit.', rep: b, choix: R.qcm(b, R.mel(formes), 4).map(lettre), cols: 2,
      expl: '<b>' + esc(s[0] + ' ' + aux + ' ' + b + ' ' + v[2]) + '.</b> Avec avoir, le participe passé ne s\'accorde pas avec le sujet' + (s[1] === 'm' ? '' : ' : on n\'écrit pas « ' + esc(faux) + ' »') + '.' };
  }
  var VERB_TPS = { chanter: 'une chanson', jouer: 'dehors', parler: 'fort', marcher: 'vite', danser: 'sur la musique', regarder: 'le ciel', aimer: 'le chocolat', donner: 'un livre', 'écouter': 'la radio', arriver: 'en retard', travailler: 'beaucoup', dessiner: 'un chat', tomber: 'dans la neige', 'être': 'à la maison', avoir: 'faim', aller: 'au marché', faire: 'un gâteau', venir: 'à pied', pouvoir: 'venir', voir: 'la mer', vouloir: 'un chien', prendre: 'le train' };
  function genTemps(R) {
    var t = R.un(['pr', 'imp', 'fut', 'pc']), v = R.un(Object.keys(VERB_TPS)), p = R.ent(0, 5), f = conj(v, t, p), ph = avecSujet(p, f);
    ph = ph.charAt(0).toUpperCase() + ph.slice(1); var i = ph.lastIndexOf(f); ph = ph.slice(0, i) + '<mark>' + f + '</mark>' + ph.slice(i + f.length) + ' ' + VERB_TPS[v] + '.';
    var nom = TEMPS[t];
    return { cle: 'tg' + v + t + p, vis: '<span class="ph">' + ph + ' <span class="petit">(' + v + ')</span></span>', q: 'À quel temps est le verbe surligné ?', rep: nom, choix: R.qcm(nom, R.mel(['présent', 'imparfait', 'futur', 'passé composé', 'passé simple']), 4).map(lettre), cols: 2,
      expl: { 'présent': 'Le présent : maintenant.', imparfait: 'Imparfait : terminaisons -ais, -ait, -ions, -iez, -aient.', futur: 'Futur : on entend l\'infinitif (ou son radical) + -ai, -as, -a, -ons, -ez, -ont.', 'passé composé': 'Passé composé : auxiliaire avoir ou être + participe passé.' }[nom] };
  }

  /* ---------- CM1 (06/12, « étoffe les jeux, surtout ceux du CM1 ») : programme de français du cycle 3 (2025) ---------- */
  var PRONOMS = [
    ['<mark>Les enfants</mark> jouent au ballon.', 'Ils jouent au ballon.', ['Elles jouent au ballon.', 'Il joue au ballon.', 'Nous jouons au ballon.'], '« Les enfants » : plusieurs, au masculin → ils.'],
    ['<mark>Ma grand-mère</mark> prépare une tarte.', 'Elle prépare une tarte.', ['Il prépare une tarte.', 'Elles préparent une tarte.', 'On prépare une tarte.'], '« Ma grand-mère » : une seule personne, au féminin → elle.'],
    ['<mark>Léa et moi</mark> partons en vacances.', 'Nous partons en vacances.', ['Ils partent en vacances.', 'Elles partent en vacances.', 'Vous partez en vacances.'], '« Léa et moi » : moi + une autre personne → nous.'],
    ['<mark>Tom et Lucas</mark> font du vélo.', 'Ils font du vélo.', ['Il fait du vélo.', 'Elles font du vélo.', 'Nous faisons du vélo.'], '« Tom et Lucas » : deux garçons → ils.'],
    ['<mark>Mes cousines</mark> arrivent ce soir.', 'Elles arrivent ce soir.', ['Ils arrivent ce soir.', 'Elle arrive ce soir.', 'Vous arrivez ce soir.'], '« Mes cousines » : plusieurs, au féminin → elles.'],
    ['<mark>Le facteur</mark> apporte le courrier.', 'Il apporte le courrier.', ['Elle apporte le courrier.', 'Ils apportent le courrier.', 'On apporte le courrier.'], '« Le facteur » : un seul, au masculin → il.'],
    ['<mark>Toi et ta sœur</mark> chantez bien.', 'Vous chantez bien.', ['Elles chantent bien.', 'Nous chantons bien.', 'Ils chantent bien.'], '« Toi et ta sœur » : toi + une autre personne → vous.'],
    ['<mark>Mon père et ma mère</mark> travaillent.', 'Ils travaillent.', ['Elles travaillent.', 'Il travaille.', 'Nous travaillons.'], 'Un nom masculin et un nom féminin ensemble → ils.'],
    ['<mark>Les filles</mark> dansent dans la cour.', 'Elles dansent dans la cour.', ['Ils dansent dans la cour.', 'Elle danse dans la cour.', 'Vous dansez dans la cour.'], '« Les filles » : plusieurs, au féminin → elles.'],
    ['<mark>Le vent</mark> souffle fort.', 'Il souffle fort.', ['Elle souffle fort.', 'Ils soufflent fort.', 'On souffle fort.'], '« Le vent » : masculin singulier → il.'],
    ['<mark>La neige</mark> tombe sur la ville.', 'Elle tombe sur la ville.', ['Il tombe sur la ville.', 'Elles tombent sur la ville.', 'Ils tombent sur la ville.'], '« La neige » : féminin singulier → elle.'],
    ['Je regarde <mark>le film</mark>.', 'Je le regarde.', ['Je la regarde.', 'Je les regarde.', 'Je lui parle.'], '« Le film » est le COD (masculin singulier) : on le remplace par « le », placé devant le verbe.'],
    ['Paul mange <mark>les cerises</mark>.', 'Paul les mange.', ['Paul la mange.', 'Paul le mange.', 'Paul leur parle.'], '« Les cerises » : COD au pluriel → « les », devant le verbe.'],
    ['Le chat chasse <mark>la souris</mark>.', 'Le chat la chasse.', ['Le chat le chasse.', 'Le chat les chasse.', 'Le chat lui parle.'], '« La souris » : COD féminin singulier → « la », devant le verbe.'],
    ['Tu ranges <mark>tes jouets</mark>.', 'Tu les ranges.', ['Tu le ranges.', 'Tu la ranges.', 'Tu leur parles.'], '« Tes jouets » : COD au pluriel → « les ».'],
    ['Nous attendons <mark>la maîtresse</mark>.', 'Nous l\'attendons.', ['Nous les attendons.', 'Elle nous attend.', 'Nous lui parlons.'], '« La maîtresse » : COD → « la », qui devient « l\' » devant une voyelle : nous l\'attendons.'],
    ['Maman appelle <mark>mon frère</mark>.', 'Maman l\'appelle.', ['Maman les appelle.', 'Mon frère l\'appelle.', 'Maman lui parle.'], '« Mon frère » : COD → « le », qui devient « l\' » devant une voyelle.'],
    ['Nous lavons <mark>la voiture</mark>.', 'Nous la lavons.', ['Nous le lavons.', 'Nous les lavons.', 'Nous lui parlons.'], '« La voiture » : COD féminin singulier → « la ».'],
    ['Tu prends <mark>tes crayons</mark>.', 'Tu les prends.', ['Tu le prends.', 'Tu la prends.', 'Tu leur parles.'], '« Tes crayons » : COD au pluriel → « les ».'],
    ['Je donne un os <mark>au chien</mark>.', 'Je lui donne un os.', ['Je leur donne un os.', 'Je le donne.', 'Il me donne un os.'], '« Au chien » : on donne à quelqu\'un (un seul) → « lui ».'],
    ['Léo parle <mark>à ses parents</mark>.', 'Léo leur parle.', ['Léo lui parle.', 'Ses parents lui parlent.', 'Léo les regarde.'], '« À ses parents » : on parle à plusieurs personnes → « leur ».'],
    ['Il écrit <mark>à sa grand-mère</mark>.', 'Il lui écrit.', ['Il leur écrit.', 'Il l\'écrit.', 'Elle lui écrit.'], '« À sa grand-mère » : on écrit à quelqu\'un (une seule personne) → « lui ».'],
    ['Je téléphone <mark>à mes amis</mark>.', 'Je leur téléphone.', ['Je lui téléphone.', 'Ils me téléphonent.', 'Je les regarde.'], '« À mes amis » : à plusieurs personnes → « leur ».'],
    ['Tu écoutes <mark>la radio</mark>.', 'Tu l\'écoutes.', ['Tu les écoutes.', 'Elle t\'écoute.', 'Tu lui parles.'], '« La radio » : COD → « la », qui devient « l\' » devant une voyelle.']];
  /* Groupe nominal : déterminant (+ adjectif avant) + nom noyau (+ adjectif après) */
  var DET_NOMS = [['cartable', 'cartables', 'm'], ['trousse', 'trousses', 'f'], ['livre', 'livres', 'm'], ['gomme', 'gommes', 'f'], ['vélo', 'vélos', 'm'], ['maison', 'maisons', 'f'], ['jardin', 'jardins', 'm'], ['robe', 'robes', 'f'], ['chien', 'chiens', 'm'], ['fenêtre', 'fenêtres', 'f'], ['chat', 'chats', 'm'], ['voiture', 'voitures', 'f'], ['ballon', 'ballons', 'm'], ['fleur', 'fleurs', 'f'], ['manteau', 'manteaux', 'm'], ['chemise', 'chemises', 'f'], ['bateau', 'bateaux', 'm'], ['poupée', 'poupées', 'f']];
  var DETS = { 'article défini': [['le', 'la', 'les']], 'article indéfini': [['un', 'une', 'des']], 'déterminant possessif': [['mon', 'ma', 'mes'], ['ton', 'ta', 'tes'], ['son', 'sa', 'ses'], ['notre', 'notre', 'nos'], ['votre', 'votre', 'vos'], ['leur', 'leur', 'leurs']], 'déterminant démonstratif': [['ce', 'cette', 'ces']] };
  var DET_EXPL = { 'article défini': 'le, la, l\', les : on parle d\'une chose précise, connue.', 'article indéfini': 'un, une, des : on parle d\'une chose quelconque, pas encore connue.', 'déterminant possessif': 'mon, ton, son, notre, leur… : il dit à qui est la chose.', 'déterminant démonstratif': 'ce, cet, cette, ces : il montre la chose.' };
  var CE_CET = [['… arbre', 'cet', ['ce', 'cette']], ['… oiseau', 'cet', ['ce', 'cette']], ['… éléphant', 'cet', ['ce', 'cette']], ['… ami', 'cet', ['ce', 'cette']], ['… amie', 'cette', ['cet', 'ce']], ['… avion', 'cet', ['ce', 'cette']], ['… école', 'cette', ['cet', 'ce']], ['… enfant', 'cet', ['ce', 'cette']], ['… garçon', 'ce', ['cet', 'cette']], ['… histoire', 'cette', ['cet', 'ce']], ['… hiver', 'cet', ['ce', 'cette']], ['… image', 'cette', ['cet', 'ce']], ['… stylo', 'ce', ['cet', 'cette']], ['… orange', 'cette', ['cet', 'ce']], ['… été', 'cet', ['ce', 'cette']], ['… homme', 'cet', ['ce', 'cette']]];
  function gnAleatoire(R) {
    var n = R.un(DET_NOMS), a1 = R.un(ADJ.filter(function (x) { return AVANT[x[0]]; })), a2 = R.un(ADJ.filter(function (x) { return !AVANT[x[0]]; })), pl = R.ent(0, 1), f = n[2] === 'f', i = (f ? 1 : 0) + (pl ? 2 : 0);
    var det = pl ? R.un(['les', 'des', 'mes', 'ces', 'nos']) : f ? R.un(['la', 'une', 'ma', 'cette', 'sa']) : R.un(['le', 'un', 'mon', 'ce', 'son']), t = R.ent(0, 2);
    if (pl && det === 'des' && t !== 1) det = 'les'; /* « des » devient « de » devant un adjectif : on l'évite */
    var mots = [det].concat(t !== 1 ? [a1[i]] : [], [pl ? n[1] : n[0]], t !== 0 ? [a2[i]] : []);
    return { mots: mots, nom: pl ? n[1] : n[0], adj: [t !== 1 ? a1[i] : null, t !== 0 ? a2[i] : null].filter(Boolean), det: det };
  }
  /* Radical des verbes du 1er groupe : -cer, -ger, -eler, -eter, é/è, -yer */
  var RADICAL = [
    ['Nous (manger) … à la cantine.', 'mangeons', ['mangons', 'manjons'], 'Avec -ger, on garde le e devant o pour garder le son [j] : nous mangeons.'],
    ['Nous (commencer) … la leçon.', 'commençons', ['commencons', 'commenssons'], 'Avec -cer, on met une cédille devant o pour garder le son [s] : nous commençons.'],
    ['Nous (nager) … dans le lac.', 'nageons', ['nagons', 'najons'], 'Avec -ger, on garde le e devant o : nous nageons.'],
    ['Nous (avancer) … doucement.', 'avançons', ['avancons', 'avanssons'], 'Avec -cer, ç devant o : nous avançons.'],
    ['Nous (ranger) … nos affaires.', 'rangeons', ['rangons', 'ranjons'], 'Avec -ger, on garde le e devant o : nous rangeons.'],
    ['Nous (lancer) … la balle.', 'lançons', ['lancons', 'lanssons'], 'Avec -cer, ç devant o : nous lançons.'],
    ['Autrefois, je (nager) … dans la rivière.', 'nageais', ['nagais', 'najais'], 'À l\'imparfait, -ger garde le e devant a : je nageais.'],
    ['Avant, tu (lancer) … mal la balle.', 'lançais', ['lancais', 'lanssais'], 'À l\'imparfait, -cer prend une cédille devant a : tu lançais.'],
    ['Quand il était petit, il (bouger) … tout le temps.', 'bougeait', ['bougait', 'boujait'], 'Avec -ger, on garde le e devant a : il bougeait.'],
    ['Autrefois, elle (placer) … les chaises en rond.', 'plaçait', ['placait', 'plassait'], 'Avec -cer, ç devant a : elle plaçait.'],
    ['Il (appeler) … son chien.', 'appelle', ['appele', 'apelle'], 'Appeler double le l devant un e muet : il appelle.'],
    ['Nous (appeler) … le médecin.', 'appelons', ['appellons', 'apelons'], 'Devant -ons, il n\'y a pas de e muet : un seul l, nous appelons.'],
    ['Elle (jeter) … le papier à la poubelle.', 'jette', ['jete', 'jète'], 'Jeter double le t devant un e muet : elle jette.'],
    ['Vous (jeter) … les épluchures.', 'jetez', ['jettez', 'jètez'], 'Devant -ez, un seul t : vous jetez.'],
    ['Il (acheter) … du pain.', 'achète', ['achette', 'achete'], 'Acheter ne double pas le t : il prend un accent grave, il achète.'],
    ['Tu (geler) … dehors !', 'gèles', ['gelles', 'geles'], 'Geler prend un accent grave devant un e muet : tu gèles.'],
    ['Elle (lever) … la main.', 'lève', ['leve', 'lèvent'], 'Lever : le e devient è devant une syllabe muette, elle lève.'],
    ['Je (peser) … les pommes.', 'pèse', ['pese', 'pèses'], 'Peser : le e devient è devant une syllabe muette, je pèse.'],
    ['Il (répéter) … la question.', 'répète', ['répéte', 'répètte'], 'Répéter : le é devient è devant une syllabe muette, il répète.'],
    ['Nous (répéter) … la chanson.', 'répétons', ['répètons', 'répettons'], 'Devant -ons, on garde le é : nous répétons.'],
    ['Elle (espérer) … gagner.', 'espère', ['espére', 'espérre'], 'Espérer : le é devient è devant une syllabe muette, elle espère.'],
    ['Il (nettoyer) … sa chambre.', 'nettoie', ['nettoye', 'nettoit'], 'Les verbes en -oyer changent le y en i devant un e muet : il nettoie.'],
    ['Nous (nettoyer) … la classe.', 'nettoyons', ['nettoions', 'netoyons'], 'Devant -ons, on garde le y : nous nettoyons.'],
    ['Elle (envoyer) … une lettre.', 'envoie', ['envoye', 'envoit'], 'Les verbes en -oyer changent le y en i devant un e muet : elle envoie.'],
    ['Tu (essuyer) … la table.', 'essuies', ['essuyes', 'essuis'], 'Les verbes en -uyer changent le y en i devant un e muet : tu essuies.'],
    ['Ils (employer) … des ciseaux.', 'emploient', ['employent', 'emploit'], 'Les verbes en -oyer changent le y en i devant un e muet : ils emploient.'],
    ['Demain, il (appeler) … sa grand-mère.', 'appellera', ['appelera', 'apellera'], 'Au futur aussi, appeler double le l : il appellera.'],
    ['Demain, nous (nettoyer) … le jardin.', 'nettoierons', ['nettoyerons', 'nettoyrons'], 'Au futur, le y devient i : nous nettoierons.'],
    ['Demain, tu (acheter) … des fruits.', 'achèteras', ['acheteras', 'achetteras'], 'Au futur, acheter prend un accent grave : tu achèteras.'],
    ['Demain, elle (jeter) … les vieux journaux.', 'jettera', ['jetera', 'jètera'], 'Au futur aussi, jeter double le t : elle jettera.']];
  var COORD = [
    ['Il pleut, … je prends mon parapluie.', 'donc', ['mais', 'car'], '« Donc » annonce une conséquence.'],
    ['Je prends mon parapluie … il pleut.', 'car', ['donc', 'ou'], '« Car » annonce une cause : la raison.'],
    ['Veux-tu du lait … du jus d\'orange ?', 'ou', ['et', 'car'], '« Ou » propose un choix.'],
    ['Il voulait sortir, … il pleuvait trop fort.', 'mais', ['donc', 'et'], '« Mais » marque une opposition.'],
    ['Je n\'aime ni les épinards … les choux.', 'ni', ['et', 'ou'], '« Ni… ni… » : on refuse les deux.'],
    ['Le chat a faim, … il miaule.', 'donc', ['mais', 'ni'], '« Donc » annonce une conséquence.'],
    ['Il est fatigué … il a couru longtemps.', 'car', ['donc', 'ni'], '« Car » annonce une cause.'],
    ['La maîtresse est sévère … juste.', 'mais', ['car', 'ni'], '« Mais » oppose deux idées.'],
    ['Prends ton manteau, … il fait froid dehors.', 'car', ['donc', 'ou'], '« Car » donne la raison.'],
    ['Elle a bien révisé, … elle a réussi son contrôle.', 'donc', ['car', 'ni'], '« Donc » annonce une conséquence.'],
    ['Tu peux venir à pied … à vélo.', 'ou', ['ni', 'car'], '« Ou » propose un choix.'],
    ['Le lion … le tigre sont des félins.', 'et', ['ou', 'donc'], '« Et » ajoute.'],
    ['J\'ai cherché partout, … je n\'ai rien trouvé.', 'mais', ['car', 'donc'], '« Mais » marque une opposition.'],
    ['Il a mis son pull … son écharpe.', 'et', ['car', 'ni'], '« Et » ajoute.']];
  var ADVERBES = ['souvent', 'toujours', 'jamais', 'très', 'beaucoup', 'vite', 'bien', 'hier', 'demain', 'ici', 'aujourd\'hui', 'ensuite', 'trop', 'assez', 'déjà', 'longtemps', 'parfois', 'mal'];
  var VARIABLES = ['petit', 'chats', 'jolie', 'courent', 'table', 'vert', 'chantons', 'maison', 'grandes', 'mange', 'oiseaux', 'belle', 'finissent', 'nouveaux', 'lune', 'mes'];
  /* Forme négative au passé composé : [sujet, auxiliaire, participe, complément] */
  var NEG_PC = [['Je', 'ai', 'mangé', 'la soupe'], ['Tu', 'as', 'fini', 'tes devoirs'], ['Il', 'a', 'vu', 'ce film'], ['Elle', 'a', 'lu', 'ce livre'], ['Nous', 'avons', 'joué', 'au football'], ['Vous', 'avez', 'bu', 'votre lait'], ['Ils', 'ont', 'rangé', 'leur chambre'], ['Elles', 'ont', 'pris', 'le bus'], ['Tom', 'a', 'oublié', 'son cartable'], ['Mes parents', 'ont', 'regardé', 'le match'], ['Léa', 'est', 'partie', 'à l\'heure'], ['Les garçons', 'sont', 'arrivés', 'en retard'], ['Mon frère', 'est', 'tombé', 'du vélo'], ['Nous', 'sommes', 'allés', 'à la piscine'], ['Elles', 'sont', 'venues', 'à la fête'], ['Je', 'suis', 'monté', 'sur le toit'], ['Tu', 'as', 'répondu', 'à la question']];
  var POLY = [
    ['En automne, les <mark>feuilles</mark> tombent des arbres.', 'les parties plates qui poussent sur les branches', ['des morceaux de papier', 'des journaux']],
    ['Écris ton nom en haut de la <mark>feuille</mark>.', 'un morceau de papier', ['une partie d\'un arbre', 'une couverture de cahier']],
    ['Il a perdu un <mark>bouton</mark> de sa chemise.', 'une petite pièce pour fermer un vêtement', ['une petite rougeur sur la peau', 'une touche d\'un appareil']],
    ['Appuie sur le <mark>bouton</mark> pour allumer la radio.', 'une touche sur laquelle on appuie', ['une petite rougeur sur la peau', 'une fleur pas encore ouverte']],
    ['J\'ai une <mark>pièce</mark> de deux euros.', 'un morceau de monnaie en métal', ['une salle d\'une maison', 'un spectacle de théâtre']],
    ['Notre appartement a quatre <mark>pièces</mark>.', 'des salles', ['de la monnaie', 'des morceaux de puzzle']],
    ['Les acteurs jouent une <mark>pièce</mark> de théâtre.', 'un spectacle', ['une salle', 'de la monnaie']],
    ['Regarde la <mark>carte</mark> pour trouver la route.', 'un dessin d\'un pays ou d\'une région', ['un papier pour jouer', 'la liste des plats d\'un restaurant']],
    ['Au restaurant, je lis la <mark>carte</mark>.', 'la liste des plats', ['un plan de la ville', 'un papier pour jouer']],
    ['En été, je mange une <mark>glace</mark> à la fraise.', 'un dessert froid', ['un miroir', 'de l\'eau gelée sur un lac']],
    ['Elle se regarde dans la <mark>glace</mark>.', 'un miroir', ['un dessert froid', 'de l\'eau gelée']],
    ['Il trace un trait avec sa <mark>règle</mark>.', 'un outil pour tracer des traits droits', ['une loi à respecter', 'un cahier']],
    ['Avant de jouer, lis bien la <mark>règle</mark> du jeu.', 'ce qu\'il faut respecter pour jouer', ['un outil pour tracer', 'une boîte']],
    ['Le facteur apporte une <mark>lettre</mark>.', 'un message écrit envoyé par la poste', ['un signe de l\'alphabet', 'un colis']],
    ['Le mot « chat » a quatre <mark>lettres</mark>.', 'des signes de l\'alphabet', ['des messages envoyés par la poste', 'des syllabes']],
    ['Mets une <mark>pile</mark> neuve dans la télécommande.', 'une petite batterie', ['un tas d\'objets', 'un côté d\'une pièce de monnaie']],
    ['Range cette <mark>pile</mark> de livres.', 'un tas d\'objets posés les uns sur les autres', ['une petite batterie', 'une étagère']],
    ['J\'ai eu une bonne <mark>note</mark> en dictée.', 'un résultat qui évalue le travail', ['un son de musique', 'un instrument']],
    ['Le do est une <mark>note</mark> de musique.', 'un son', ['un résultat qui évalue le travail', 'un instrument']],
    ['Le chien remue la <mark>queue</mark>.', 'la partie à l\'arrière de son corps', ['une file de personnes qui attendent', 'une oreille']],
    ['Il y a une longue <mark>queue</mark> devant le cinéma.', 'une file de personnes qui attendent', ['l\'arrière du corps d\'un animal', 'une affiche']],
    ['L\'avion décolle : le <mark>vol</mark> dure deux heures.', 'le voyage en avion', ['le fait de prendre ce qui n\'est pas à soi', 'une aile']],
    ['La police enquête sur un <mark>vol</mark> de bijoux.', 'le fait de prendre ce qui n\'est pas à soi', ['un voyage en avion', 'une vente']],
    ['Le chirurgien fait une <mark>opération</mark> à l\'hôpital.', 'une intervention pour soigner', ['un calcul', 'une visite']],
    ['Résous cette <mark>opération</mark> : 25 + 17.', 'un calcul', ['une intervention pour soigner', 'une phrase']],
    ['Je ferme la porte à <mark>clé</mark>.', 'un objet pour ouvrir une serrure', ['un signe de musique', 'une poignée']]];
  /* ---------- CM2 (06/12, « et après du CM2 ») : programme de français du cycle 3 (2025) ---------- */
  /* plus-que-parfait : [phrase, plus-que-parfait, [passé composé, imparfait, futur]] */
  var PQP = [
    ['Léa (finir) … ses devoirs avant le dîner.', 'avait fini', ['a fini', 'finissait', 'finira']],
    ['Nous (manger) … avant de partir.', 'avions mangé', ['avons mangé', 'mangions', 'mangerons']],
    ['Les enfants (jouer) … toute la journée.', 'avaient joué', ['ont joué', 'jouaient', 'joueront']],
    ['Tu (oublier) … ton cartable.', 'avais oublié', ['as oublié', 'oubliais', 'oublieras']],
    ['Vous (choisir) … le gâteau au chocolat.', 'aviez choisi', ['avez choisi', 'choisissiez', 'choisirez']],
    ['Mes cousines (partir) … tôt.', 'étaient parties', ['sont parties', 'partaient', 'partiront']],
    ['Le train (arriver) … en avance.', 'était arrivé', ['est arrivé', 'arrivait', 'arrivera']],
    ['Ma sœur (tomber) … dans la cour.', 'était tombée', ['est tombée', 'tombait', 'tombera']],
    ['Mes oncles (venir) … nous voir.', 'étaient venus', ['sont venus', 'venaient', 'viendront']],
    ['Paul (prendre) … son parapluie.', 'avait pris', ['a pris', 'prenait', 'prendra']],
    ['Nous (faire) … un grand voyage.', 'avions fait', ['avons fait', 'faisions', 'ferons']],
    ['Mon frère (voir) … ce film.', 'avait vu', ['a vu', 'voyait', 'verra']],
    ['Les oiseaux (construire) … leur nid.', 'avaient construit', ['ont construit', 'construisaient', 'construiront']],
    ['Tu (dire) … la vérité.', 'avais dit', ['as dit', 'disais', 'diras']],
    ['Mes parents (aller) … au marché.', 'étaient allés', ['sont allés', 'allaient', 'iront']],
    ['Tom (lire) … ce livre deux fois.', 'avait lu', ['a lu', 'lisait', 'lira']],
    ['Nous (écrire) … une lettre à Mamie.', 'avions écrit', ['avons écrit', 'écrivions', 'écrirons']],
    ['Ma cousine (naître) … en hiver.', 'était née', ['est née', 'naissait', 'naîtra']],
    ['Il (pleuvoir) … toute la nuit.', 'avait plu', ['a plu', 'pleuvait', 'pleuvra']],
    ['Les élèves (rentrer) … en classe.', 'étaient rentrés', ['sont rentrés', 'rentraient', 'rentreront']]];
  /* attribut du sujet, épithète ou COD : [phrase, fonction] */
  var ATTRIBUT = [
    ['Le ciel est <mark>bleu</mark>.', 'attribut du sujet'], ['Ma sœur semble <mark>fatiguée</mark>.', 'attribut du sujet'],
    ['Ce chiot devient <mark>énorme</mark>.', 'attribut du sujet'], ['Ces fleurs paraissent <mark>fanées</mark>.', 'attribut du sujet'],
    ['Mon oncle est <mark>boulanger</mark>.', 'attribut du sujet'], ['Les élèves restent <mark>calmes</mark>.', 'attribut du sujet'],
    ['La soupe est <mark>trop chaude</mark>.', 'attribut du sujet'], ['Paul est <mark>mon meilleur ami</mark>.', 'attribut du sujet'],
    ['Ma tante deviendra <mark>médecin</mark>.', 'attribut du sujet'], ['Ces exercices semblent <mark>faciles</mark>.', 'attribut du sujet'],
    ['Léa a un <mark>gros</mark> chat.', 'épithète'], ['J\'aime les pommes <mark>rouges</mark>.', 'épithète'],
    ['Une <mark>petite</mark> souris passe.', 'épithète'], ['Il porte un pull <mark>bleu</mark>.', 'épithète'],
    ['Nous avons vu un film <mark>drôle</mark>.', 'épithète'], ['La <mark>vieille</mark> maison est vide.', 'épithète'],
    ['Le chat attrape <mark>la souris</mark>.', 'COD'], ['Léa regarde <mark>le ciel</mark>.', 'COD'],
    ['Mon oncle vend <mark>du pain</mark>.', 'COD'], ['Les élèves lisent <mark>un conte</mark>.', 'COD'],
    ['Ma sœur porte <mark>une robe verte</mark>.', 'COD'], ['Le boulanger prépare <mark>les croissants</mark>.', 'COD']];
  var ATTRIBUT_L = ['attribut du sujet', 'épithète', 'COD'];
  var ATTRIBUT_X = { 'attribut du sujet': 'Il est relié au sujet par un verbe d\'état (être, sembler, devenir, paraître, rester) et le décrit : c\'est un attribut du sujet.', 'épithète': 'L\'adjectif est placé juste à côté du nom, sans verbe entre les deux : il est épithète.', COD: 'Le groupe répond à la question « quoi ? » posée après un verbe d\'action : c\'est un COD.' };
  /* complément du nom : [phrase, complément, [leurres], nom complété] */
  var CDN = [
    ['Le vélo de mon frère est rouge.', 'de mon frère', ['Le vélo', 'est rouge'], 'vélo'],
    ['Paul boit dans une tasse à café.', 'à café', ['une tasse', 'Paul boit'], 'tasse'],
    ['La porte du garage est ouverte.', 'du garage', ['La porte', 'est ouverte'], 'porte'],
    ['Il mange une glace à la fraise.', 'à la fraise', ['une glace', 'Il mange'], 'glace'],
    ['Elle porte une robe en soie.', 'en soie', ['une robe', 'Elle porte'], 'robe'],
    ['Nous visitons le château du roi.', 'du roi', ['le château', 'Nous visitons'], 'château'],
    ['Le chat de la voisine dort.', 'de la voisine', ['Le chat', 'dort'], 'chat'],
    ['Je cherche ma brosse à dents.', 'à dents', ['ma brosse', 'Je cherche'], 'brosse'],
    ['Le livre de contes est sur la table.', 'de contes', ['Le livre', 'sur la table'], 'livre'],
    ['On a mangé une tarte aux pommes.', 'aux pommes', ['une tarte', 'On a mangé'], 'tarte'],
    ['La cabane en bois est solide.', 'en bois', ['La cabane', 'est solide'], 'cabane'],
    ['Le professeur de musique arrive.', 'de musique', ['Le professeur', 'arrive'], 'professeur'],
    ['Il prend le bus de huit heures.', 'de huit heures', ['le bus', 'Il prend'], 'bus'],
    ['Les feuilles des arbres tombent.', 'des arbres', ['Les feuilles', 'tombent'], 'feuilles'],
    ['Ma grand-mère a une machine à coudre.', 'à coudre', ['une machine', 'Ma grand-mère'], 'machine'],
    ['Le gardien du musée ferme les portes.', 'du musée', ['Le gardien', 'les portes'], 'gardien']];
  /* phrase simple ou complexe : [phrase, 's' ou 'c', verbes conjugués] */
  var PH_CX = [
    ['Le chat dort sur le canapé.', 's', 'dort'], ['Je veux jouer dehors.', 's', 'veux (« jouer » est à l\'infinitif)'],
    ['Les enfants aiment chanter.', 's', 'aiment (« chanter » est à l\'infinitif)'], ['Demain, nous partirons en vacances.', 's', 'partirons'],
    ['Ma sœur a mangé une pomme.', 's', 'a mangé (un seul verbe au passé composé)'], ['Il faut ranger ta chambre.', 's', 'faut (« ranger » est à l\'infinitif)'],
    ['Le vent souffle très fort.', 's', 'souffle'], ['Nous sommes allés au parc.', 's', 'sommes allés (un seul verbe au passé composé)'],
    ['Le chat dort et le chien joue.', 'c', 'dort, joue'], ['Je mange quand j\'ai faim.', 'c', 'mange, ai'],
    ['Il pleut, nous restons à la maison.', 'c', 'pleut, restons'], ['Léa lit pendant que Tom dessine.', 'c', 'lit, dessine'],
    ['Je pense que tu as raison.', 'c', 'pense, as'], ['Le garçon qui court est mon frère.', 'c', 'court, est'],
    ['Nous sortirons si le soleil revient.', 'c', 'sortirons, revient'], ['Elle chante, il danse, tout le monde rit.', 'c', 'chante, danse, rit']];
  var PH_CX_L = { s: 'simple (un seul verbe conjugué)', c: 'complexe (plusieurs verbes conjugués)' };
  /* complément circonstanciel : [phrase, sens] */
  var CC_SENS = [
    ['<mark>Ce matin</mark>, j\'ai vu un écureuil.', 't'], ['Nous jouons <mark>dans la cour</mark>.', 'l'],
    ['Il est resté au lit <mark>à cause de la fièvre</mark>.', 'c'], ['Elle marche <mark>lentement</mark>.', 'm'],
    ['<mark>Pendant les vacances</mark>, nous irons à la mer.', 't'], ['Les poissons nagent <mark>sous l\'eau</mark>.', 'l'],
    ['Le match est annulé <mark>à cause de la pluie</mark>.', 'c'], ['Tom parle <mark>avec douceur</mark>.', 'm'],
    ['<mark>En 1789</mark>, la Révolution française commence.', 't'], ['J\'ai rangé mes livres <mark>sur l\'étagère</mark>.', 'l'],
    ['<mark>Grâce à son travail</mark>, Léa a réussi.', 'c'], ['Les enfants traversent <mark>prudemment</mark>.', 'm'],
    ['Il pleure <mark>parce qu\'il est tombé</mark>.', 'c'], ['Nous partirons <mark>dès l\'aube</mark>.', 't'],
    ['Le chat dort <mark>près du radiateur</mark>.', 'l'], ['Elle répond <mark>sans hésiter</mark>.', 'm'],
    ['<mark>Par peur du noir</mark>, il garde la lumière allumée.', 'c'], ['<mark>À midi</mark>, la cantine ouvre.', 't'],
    ['Les oiseaux volent <mark>au-dessus des toits</mark>.', 'l'], ['Mon frère travaille <mark>en silence</mark>.', 'm']];
  var CC_SENS_L = { t: 'de temps (quand ?)', l: 'de lieu (où ?)', c: 'de cause (pourquoi ?)', m: 'de manière (comment ?)' };
  /* sujet inversé : [phrase, sujet, [leurres]] */
  var SUJ_INV = [
    ['Dans la forêt <mark>vivait</mark> un vieux loup.', 'un vieux loup', ['la forêt', 'vieux']],
    ['« Bonjour ! » <mark>dit</mark> la maîtresse.', 'la maîtresse', ['Bonjour', 'on']],
    ['Sur la branche <mark>chantent</mark> deux oiseaux.', 'deux oiseaux', ['la branche', 'Sur la branche']],
    ['Où <mark>vas</mark>-tu ?', 'tu', ['Où', 'on']],
    ['Que <mark>mangent</mark> les lapins ?', 'les lapins', ['Que', 'on']],
    ['Au loin <mark>apparaît</mark> le château.', 'le château', ['Au loin', 'loin']],
    ['Dans le ciel <mark>brillent</mark> les étoiles.', 'les étoiles', ['le ciel', 'Dans le ciel']],
    ['« Viens ici ! » <mark>cria</mark> le berger.', 'le berger', ['Viens', 'ici']],
    ['Quand <mark>arrive</mark> le train ?', 'le train', ['Quand', 'on']],
    ['Derrière la colline <mark>coule</mark> une rivière.', 'une rivière', ['la colline', 'Derrière la colline']],
    ['<mark>Viendrez</mark>-vous demain ?', 'vous', ['demain', 'on']],
    ['Sous le pont <mark>passent</mark> des bateaux.', 'des bateaux', ['le pont', 'Sous le pont']],
    ['Comment <mark>s\'appelle</mark> ton chien ?', 'ton chien', ['Comment', 'on']],
    ['Ici <mark>reposent</mark> les rois de France.', 'les rois de France', ['Ici', 'France']],
    ['« J\'ai gagné ! » <mark>s\'écria</mark> Lucas.', 'Lucas', ['je', 'gagné']],
    ['Au fond du jardin <mark>pousse</mark> un grand chêne.', 'un grand chêne', ['le jardin', 'Au fond du jardin']]];
  /* pronoms en et y : [phrase, pronom, phrase réécrite] */
  var EN_Y = [
    ['Je mange <mark>de la soupe</mark>.', 'en', 'J\'en mange.'], ['Nous allons <mark>à la piscine</mark>.', 'y', 'Nous y allons.'],
    ['Il revient <mark>de l\'école</mark>.', 'en', 'Il en revient.'], ['Tu penses <mark>à ton anniversaire</mark>.', 'y', 'Tu y penses.'],
    ['Elle a <mark>trois chats</mark>.', 'en', 'Elle en a trois.'], ['Je vais <mark>au marché</mark>.', 'y', 'J\'y vais.'],
    ['Les enfants parlent <mark>de leurs vacances</mark>.', 'en', 'Les enfants en parlent.'], ['Mon chat dort <mark>dans le panier</mark>.', 'y', 'Mon chat y dort.'],
    ['Nous buvons <mark>du jus d\'orange</mark>.', 'en', 'Nous en buvons.'], ['Paul joue <mark>aux échecs</mark>.', 'y', 'Paul y joue.'],
    ['Tu as besoin <mark>d\'un crayon</mark>.', 'en', 'Tu en as besoin.'], ['Elle habite <mark>à Lyon</mark>.', 'y', 'Elle y habite.'],
    ['Je sors <mark>du magasin</mark>.', 'en', 'J\'en sors.'], ['Il réfléchit <mark>à la question</mark>.', 'y', 'Il y réfléchit.'],
    ['Vous voulez <mark>des bonbons</mark> ?', 'en', 'Vous en voulez ?'], ['On monte <mark>sur la tour</mark>.', 'y', 'On y monte.']];
  var EN_Y_X = { en: '« en » remplace un groupe introduit par de, du, de la, des, ou une quantité', y: '« y » remplace un lieu, ou une chose introduite par à, au, aux' };
  /* dictionnaire : mots qui commencent pareil, abréviations */
  var DICO_ORDRE = [['chanter', 'chameau', 'chapeau', 'chaton'], ['montagne', 'monstre', 'monde', 'montre'], ['parapluie', 'parachute', 'paradis', 'parasol'],
    ['tracteur', 'train', 'trace', 'trampoline'], ['bouteille', 'boulanger', 'bouton', 'boue'], ['pomme', 'pompier', 'pommade', 'pomper'],
    ['grenouille', 'grenier', 'grenade', 'grenat'], ['étoile', 'étage', 'étang', 'été'], ['cercle', 'cerise', 'cerveau', 'cerf'],
    ['marteau', 'marche', 'mardi', 'marmotte'], ['carotte', 'carton', 'caramel', 'carré'], ['poisson', 'poire', 'poignée', 'poivre']];
  var DICO_ABR = [['n. m.', 'nom masculin'], ['n. f.', 'nom féminin'], ['adj.', 'adjectif'], ['v.', 'verbe'], ['adv.', 'adverbe'], ['syn.', 'synonyme'], ['contr.', 'contraire'], ['plur.', 'pluriel']];

  /* ---------- CP (06/12, « tu peux faire des jeux CP aussi ») : programme de français du cycle 2 (BO n° 41 du 31/10/2024) ---------- */
  var MAJ_CP = { b: ['D', 'P'], d: ['B', 'Q'], p: ['Q', 'B'], q: ['P', 'G'], m: ['N', 'W'], n: ['M', 'U'], u: ['V', 'N'], v: ['U', 'W'], f: ['T', 'E'], t: ['F', 'L'], l: ['I', 'T'], i: ['L', 'J'], a: ['O', 'E'], o: ['Q', 'C'], e: ['F', 'A'], c: ['G', 'O'], g: ['C', 'Q'], j: ['I', 'G'], r: ['P', 'B'], s: ['Z', 'C'], h: ['N', 'K'], k: ['X', 'H'], x: ['K', 'Y'], y: ['V', 'X'], z: ['S', 'N'], w: ['V', 'M'] };
  var MOTS_OUTILS = [['le', ['la', 'les', 'de']], ['la', ['le', 'les', 'sa']], ['les', ['le', 'la', 'des']], ['un', ['une', 'nu', 'on']], ['une', ['un', 'lune', 'unie']],
    ['il', ['le', 'elle', 'lit']], ['elle', ['il', 'belle', 'celle']], ['dans', ['des', 'sans', 'bas']], ['avec', ['avoir', 'vers', 'bec']], ['sur', ['sous', 'pour', 'sac']],
    ['sous', ['sur', 'pou', 'vous']], ['mais', ['main', 'ma', 'amis']], ['pour', ['pou', 'sur', 'tour']], ['qui', ['que', 'quoi', 'lui']], ['bien', ['rien', 'chien', 'bon']],
    ['très', ['trois', 'tes', 'rat']], ['avec', ['après', 'vite', 'sec']], ['puis', ['pour', 'pas', 'nuit']]];
  var PH_ECRITE = ['Le chat dort.', 'Papa lit un livre.', 'Le bébé joue.', 'Mila mange une pomme.', 'Le chien court vite.', 'Tom va à l\'école.', 'La poule pond un œuf.', 'Il fait beau.',
    'Maman range la cuisine.', 'Le train arrive.', 'Sam a un vélo rouge.', 'La lune brille.', 'Nous allons au parc.', 'Le lapin saute.'];
  var INTRUS = { 'un fruit': [['🍎', 'la pomme'], ['🍌', 'la banane'], ['🍓', 'la fraise'], ['🍐', 'la poire'], ['🍒', 'la cerise'], ['🍇', 'le raisin']],
    'un animal': [['🐶', 'le chien'], ['🐱', 'le chat'], ['🐰', 'le lapin'], ['🐮', 'la vache'], ['🐷', 'le cochon'], ['🐴', 'le cheval']],
    'un vêtement': [['👖', 'le pantalon'], ['🧥', 'le manteau'], ['🧢', 'la casquette'], ['👗', 'la robe'], ['🧣', 'l\'écharpe'], ['🎩', 'le chapeau']],
    'un moyen de transport': [['🚗', 'la voiture'], ['🚌', 'le bus'], ['🚲', 'le vélo'], ['✈️', 'l\'avion'], ['🚂', 'le train'], ['⛵', 'le bateau']] };
  var CONTRAIRES_CP = [['grand', 'petit', ['gros', 'haut']], ['chaud', 'froid', ['doux', 'sec']], ['ouvert', 'fermé', ['cassé', 'rangé']], ['jour', 'nuit', ['matin', 'soleil']],
    ['haut', 'bas', ['grand', 'loin']], ['plein', 'vide', ['lourd', 'rond']], ['rapide', 'lent', ['fort', 'long']], ['propre', 'sale', ['neuf', 'beau']],
    ['monter', 'descendre', ['grimper', 'sauter']], ['entrer', 'sortir', ['rester', 'venir']], ['devant', 'derrière', ['dessus', 'à côté']], ['beaucoup', 'peu', ['très', 'trop']],
    ['content', 'triste', ['gentil', 'calme']], ['allumer', 'éteindre', ['brûler', 'ouvrir']], ['gagner', 'perdre', ['jouer', 'courir']], ['mouillé', 'sec', ['propre', 'froid']]];
  var RIMES = [[['🐱', 'chat'], ['🐀', 'rat'], [['🌙', 'lune'], ['🐔', 'poule']]], [['🐭', 'souris'], ['🛏️', 'lit'], [['🐻', 'ours'], ['🍎', 'pomme']]],
    [['⛵', 'bateau'], ['🎂', 'gâteau'], [['🐰', 'lapin'], ['🌸', 'fleur']]], [['🐰', 'lapin'], ['🎄', 'sapin'], [['🐮', 'vache'], ['☀️', 'soleil']]],
    [['🐑', 'mouton'], ['🔘', 'bouton'], [['🐢', 'tortue'], ['⭐', 'étoile']]], [['🐔', 'poule'], ['🔮', 'boule'], [['🐱', 'chat'], ['🛏️', 'lit']]],
    [['🌸', 'fleur'], ['❤️', 'cœur'], [['🌙', 'lune'], ['🚲', 'vélo']]], [['🚲', 'vélo'], ['🏍️', 'moto'], [['🐶', 'chien'], ['🎈', 'ballon']]],
    [['🐶', 'chien'], ['✋', 'main'], [['🍎', 'pomme'], ['🐱', 'chat']]], [['🔪', 'couteau'], ['🎩', 'chapeau'], [['🍌', 'banane'], ['🚂', 'train']]],
    [['✏️', 'crayon'], ['🚚', 'camion'], [['👜', 'sac'], ['🐴', 'cheval']]], [['🐟', 'poisson'], ['🏠', 'maison'], [['🐸', 'grenouille'], ['🦊', 'renard']]]];
  var COMPRENDRE = [
    ['Léo a un chien. Il s\'appelle Max.', 'Comment s\'appelle le chien ?', 'Max', ['Léo', 'Tom']],
    ['Lili mange une pomme rouge.', 'Que mange Lili ?', 'une pomme', ['une poire', 'une banane']],
    ['Le chat dort sous la table.', 'Où dort le chat ?', 'sous la table', ['sur la table', 'dans le lit']],
    ['Papa va au travail à vélo.', 'Comment Papa va-t-il au travail ?', 'à vélo', ['en bus', 'à pied']],
    ['Il pleut. Sam prend son parapluie.', 'Quel temps fait-il ?', 'il pleut', ['il neige', 'il fait beau']],
    ['Nina a six ans. Son frère a huit ans.', 'Quel âge a Nina ?', 'six ans', ['huit ans', 'sept ans']],
    ['La poule a pondu trois œufs.', 'Combien d\'œufs a pondu la poule ?', 'trois', ['deux', 'quatre']],
    ['Le soir, Tom lit un livre avec Maman.', 'Avec qui Tom lit-il ?', 'avec Maman', ['avec Papa', 'tout seul']],
    ['Zoé a perdu son ballon bleu au parc.', 'Qu\'a perdu Zoé ?', 'son ballon', ['son vélo', 'son chat']],
    ['Le petit oiseau chante sur la branche.', 'Qui chante ?', 'le petit oiseau', ['la branche', 'le chat']],
    ['Hugo met son manteau, car il fait froid.', 'Pourquoi Hugo met-il son manteau ?', 'car il fait froid', ['car il pleut', 'car il est en retard']],
    ['Mila va à l\'école à pied avec sa sœur.', 'Avec qui Mila va-t-elle à l\'école ?', 'avec sa sœur', ['avec son frère', 'avec sa mamie']],
    ['Le lapin mange une carotte dans le jardin.', 'Où est le lapin ?', 'dans le jardin', ['dans la maison', 'dans la forêt']],
    ['Lucas a deux poissons rouges.', 'Combien de poissons a Lucas ?', 'deux', ['trois', 'un']]];

  var A = [
    /* ===================== CP ===================== */
    { id: 'lettres', niv: 'CP', emoji: '🔤', titre: 'Les lettres', desc: 'b, d, p, q : ne pas confondre', audio: true,
      options: [{ id: 'lettres', titre: 'Quelles lettres ?', choix: LETTRES_PIEGES.map(function (g) { return [g.join(''), g.join(', ')]; }) }],
      gen: function (R) { var g = R.un(R.coches('lettres', LETTRES_PIEGES, function (g) { return g.join(''); })), x = R.un(g); return { cle: 'l' + x + g.join(''), vis: '<span aria-hidden="true">🔊</span>', q: 'Touche la lettre « ' + x + ' ».', dit: 'Touche la lettre ' + NOMS_LETTRES[x] + '.', rep: x, choix: R.mel(g).map(lettre), expl: 'Écoute bien : ' + x + ' se dit « ' + NOMS_LETTRES[x] + ' ».' }; } },
    { id: 'premier-son', niv: 'CP', emoji: '👂', titre: 'Le premier son', desc: 'Quel son entends-tu au début ?', audio: true,
      gen: function (R) { var m = R.un(PREMIER); return { cle: 'ps' + m[1], vis: img(m[0]), q: 'Quel son entends-tu au début de « ' + m[1] + ' » ?', dit: 'Quel est le premier son de : ' + m[1] + ' ?', rep: m[2], choix: R.qcm(m[2], R.mel(SONS_CONS), 4).map(function (x) { return { t: esc(x), v: x, dit: x === m[2] ? sonLu(x, m[1]) : (SON_LU[x] || 'la lettre ' + x) }; }), expl: '« ' + m[1] + ' » commence par « ' + m[2] + ' ».' }; } },
    { id: 'sons', niv: 'CP', emoji: '🎵', titre: 'Les sons', desc: 'ou, on, an, oi, in…', audio: true,
      options: [{ id: 'sons', titre: 'Quels sons ?', choix: SONS_LISTE.map(function (x) { return [x, AFF_SON[x]]; }) }],
      gen: function (R) { var m = R.un(R.coches('sons', SONS.filter(function (x) { return AFF_SON[x[2]] && x[2] !== 'ar'; }), function (x) { return x[2]; })); return { cle: 'so' + m[1], vis: img(m[0]), q: 'Quel son entends-tu dans « ' + m[1] + ' » ?', dit: 'Quel est le son que tu entends dans : ' + m[1] + ' ?', rep: m[2], choix: R.qcm(m[2], R.mel(SONS_LISTE.filter(function (s) { return m[1].indexOf(s) < 0 || s === m[2]; })), 4).map(function (s) { return { t: esc(AFF_SON[s]), v: s, dit: s === m[2] ? sonLu(s, m[1]) : (SON_LU[s] || s) }; }), expl: 'Dans « ' + m[1] + ' », on entend le son « ' + AFF_SON[m[2]] + ' ».' }; } },
    { id: 'syllabes', niv: 'CP', emoji: '🧩', titre: 'Les syllabes', desc: 'J\'entends, je lis : ma, li, ro…', audio: true,
      gen: function (R) { var c = R.un(SYL_C), v = R.un(SYL_V), s = c + v; var autreC = R.un(SYL_C.filter(function (x) { return x !== c; })), autreV = R.un(SYL_V.filter(function (x) { return x !== v; }));
        return { cle: 'sy' + s, vis: '<span aria-hidden="true">🔊</span>', q: 'Touche la syllabe que tu entends.', dit: s === 'pu' ? 'pu, comme dans punaise' : s, rep: s, choix: R.qcm(s, [v + c, autreC + v, c + autreV, autreC + autreV], 4).map(lettre), expl: '« ' + c + ' » et « ' + v + ' » font « ' + s + ' ».' + anColle(c, v, s) }; } },
    { id: 'mots', niv: 'CP', emoji: '📖', titre: 'Lire des mots', desc: 'Quel mot va avec l\'image ?', audio: true,
      gen: function (R) { var m = R.un(MOTS); return { cle: 'mo' + m[1], vis: img(m[0]), q: 'Lis les mots. Lequel va avec l\'image ?', rep: m[1], choix: R.qcm(m[1], m[2], 4).map(lettre), cols: 2, expl: 'C\'est « ' + m[1] + ' ».' }; } },
    { id: 'ecouter-lire', niv: 'CP', emoji: '🔊', titre: 'J\'écoute, je lis', desc: 'Trouve le mot que tu entends', audio: true,
      gen: function (R) { var m = R.un(MOTS); return { cle: 'el' + m[1], vis: '<span aria-hidden="true">🔊</span>', q: 'Touche le mot que tu entends.', dit: m[1], rep: m[1], choix: R.qcm(m[1], m[2].map(function (x) { return ECOUTE_REMPL[x] || x; }), 4).map(lettre), expl: 'Le mot était « ' + m[1] + ' » ' + m[0] + '.' }; } },
    { id: 'phrases', niv: 'CP', emoji: '💬', titre: 'Lire une phrase', desc: 'Quelle image va avec la phrase ?',
      gen: function (R) { var m = R.un(PHRASES); return { cle: 'ph' + m[0], vis: '<span class="ph">' + esc(m[0]) + '</span>', q: 'Lis la phrase et touche la bonne image.', dit: 'Lis la phrase, puis touche la bonne image.', rep: m[1], choix: R.qcm(m[1], m[2], 4).map(function (x) { return { t: '<span style="font-size:34px">' + x + '</span>', v: x, dit: m[0] }; }), expl: 'La phrase dit : « ' + esc(m[0]) + ' »' }; } },

    { id: 'interrogative-cp', niv: 'CP', emoji: '❓', titre: 'La phrase qui pose une question', desc: 'Le point d\'interrogation', audio: true,
      gen: function (R) { var p = R.un(QUESTIONS_CP), fin = p[1] ? ' ?' : '.';
        if (R.ent(0, 1)) return { cle: 'qa' + p[0], vis: '<span class="ph">' + esc(p[0] + fin) + '</span>', q: 'Cette phrase pose-t-elle une question ?', dit: 'Lis la phrase. Pose-t-elle une question ?', rep: p[1] ? 'oui' : 'non', choix: [{ t: '❓ Oui, c\'est une question', v: 'oui', dit: 'Oui, c\'est une question.' }, { t: 'Non', v: 'non', dit: 'Non, ce n\'est pas une question.' }], cols: 1, expl: p[1] ? 'Elle pose une question : elle finit par un point d\'interrogation (<b>?</b>).' : 'Elle ne pose pas de question : elle finit par un point (<b>.</b>).' };
        return { cle: 'qb' + p[0], vis: '<span class="ph">' + esc(p[0]) + ' <b style="color:#ef476f">…</b></span>', q: 'Quel signe faut-il mettre à la fin de la phrase ?', dit: 'Lis la phrase. Quel signe faut-il mettre à la fin ?', rep: p[1] ? '?' : '.', choix: [{ t: '<b style="font-size:34px">?</b><br>point d\'interrogation', v: '?', dit: 'le point d\'interrogation' }, { t: '<b style="font-size:34px">.</b><br>point', v: '.', dit: 'le point' }], expl: '« ' + esc(p[0] + fin) + ' » ' + (p[1] ? 'pose une question : on met un point d\'interrogation.' : 'ne pose pas de question : on met un point.') }; } },
    { id: 'un-une', niv: 'CP', emoji: '🔤', titre: 'Un, une ou des ?', desc: 'Masculin, féminin, pluriel', audio: true,
      gen: function (R) { var m = R.un(UNUNE); return { cle: 'uu' + m[1], vis: '<span style="font-size:52px">' + m[0] + '</span><div class="ph">… ' + esc(m[1]) + '</div>', q: 'Quel petit mot va devant ?', dit: 'Quel petit mot va devant : ' + m[1] + ' ?', rep: m[2], choix: ['un', 'une', 'des'].map(function (x) { return { t: '<b style="font-size:26px">' + x + '</b>', v: x }; }), cols: 3, expl: { un: 'On dit <b>un ' + esc(m[1]) + '</b> : c\'est un mot masculin.', une: 'On dit <b>une ' + esc(m[1]) + '</b> : c\'est un mot féminin.', des: 'Il y en a plusieurs : <b>des ' + esc(m[1]) + '</b> (pluriel).' }[m[2]] }; } },

    /* ===================== CE1 ===================== */
    { id: 'sons-ce1', niv: 'CE1', emoji: '🔠', titre: 'c, ç, g, gu, s, ss', desc: 'Les lettres qui changent de son',
      gen: liste(SONS_CE1, 'Quelle lettre manque ?') },
    { id: 'genre', niv: 'CE1', emoji: '♀️', titre: 'Masculin ou féminin', desc: 'Le, la ou l\' ?', gen: liste(GENRE, 'Quel déterminant va devant ce nom ?') },
    { id: 'singulier', niv: 'CE1', emoji: '👥', titre: 'Singulier ou pluriel', desc: 'Un seul ou plusieurs ?', gen: liste(NOMBRE, 'Singulier (un seul) ou pluriel (plusieurs) ?', 2) },
    { id: 'present-ce1', niv: 'CE1', emoji: '⏺️', titre: 'Le présent', desc: 'Être, avoir, aller et les verbes en -er', gen: genConj('pr', ['être', 'avoir', 'aller', 'faire', 'chanter', 'jouer', 'parler', 'danser', 'regarder', 'aimer', 'donner']) },
    { id: 'ponctuation', niv: 'CE1', emoji: '❓', titre: 'Point, ? ou ! ?', desc: 'Finir sa phrase', gen: liste(PONCT, 'Quel signe termine la phrase ?') },
    { id: 'familles', niv: 'CE1', emoji: '🌳', titre: 'Les familles de mots', desc: 'Trouve l\'intrus',
      gen: function (R) { var f = R.un(FAMILLES), l = f[3].concat([f[0], f[2]]);
        return { cle: 'fm' + f[0] + f[2], q: 'Quel mot n\'est <b>pas</b> de la famille des autres ?', rep: f[2], choix: R.mel(l).map(lettre), cols: 2, expl: '« ' + f[2] + ' » ressemble, mais n\'a pas le même sens. La famille de « ' + f[0] + ' » : ' + f[3].join(', ') + '.' }; } },
    { id: 'nature-ce1', niv: 'CE1', emoji: '🏷️', titre: 'Nom, verbe ou adjectif', desc: 'Quelle sorte de mot ?',
      gen: function (R) { var n = R.un(NAT_CE1); return { cle: 'nc' + n[0], vis: '<span class="ph">' + n[0] + '</span>', q: 'Le mot surligné est…', rep: n[1], choix: ['nom', 'verbe', 'adjectif'].map(lettre), cols: 3, expl: { nom: 'On peut mettre « le » ou « un » devant : c\'est un nom.', verbe: 'Il change avec hier ou demain : c\'est un verbe.', adjectif: 'Il dit comment est le nom : c\'est un adjectif.' }[n[1]] }; } },

    /* ===================== CE2 ===================== */
    { id: 'imparfait-ce2', niv: 'CE2', emoji: '⏪', titre: 'L\'imparfait', desc: 'Je jouais, nous étions…', gen: genConj('imp', POOL_CE2) },
    { id: 'futur-ce2', niv: 'CE2', emoji: '⏩', titre: 'Le futur', desc: 'Je jouerai, tu seras…', gen: genConj('fut', POOL_CE2) },
    { id: 'homophones-ce2', niv: 'CE2', emoji: '👯', titre: 'a/à, et/est, son/sont', desc: 'Les mots qui se prononcent pareil', gen: liste(HOMO_CE2, 'Quel mot complète la phrase ?', 0, true) },
    { id: 'accord-verbe', niv: 'CE2', emoji: '🎯', titre: 'Accorder le verbe', desc: 'Avec son sujet', gen: function (R) { return R.ent(0, 2) ? genAccVerbe(R) : liste(ACC_VERBE, 'Choisis le verbe bien accordé.', 3)(R); } },
    { id: 'feminin', niv: 'CE2', emoji: '👑', titre: 'Le féminin des noms', desc: 'Boulanger, boulangère…', gen: liste(FEMININ, 'Quel est le féminin ?', 3) },
    { id: 'types-phrases', niv: 'CE2', emoji: '💬', titre: 'Les types de phrases', desc: 'Raconter, questionner, s\'exclamer, ordonner', gen: liste(TYPES, 'Quel est le type de cette phrase ?', 1) },

    /* ===================== CM1 ===================== */
    { id: 'present', niv: 'CM1', emoji: '⏺️', titre: 'Le présent', desc: 'Verbes en -er, -ir et irréguliers', gen: genConj('pr') },
    { id: 'homophones', niv: 'CM1', emoji: '👯', titre: 'Les homophones', desc: 'a/à, et/est, son/sont, on/ont…',
      options: groupesH(HOMO).options,
      gen: function (R) { var h = R.un(R.coches('mots', HOMO, groupesH(HOMO).cle)); return { cle: 'ho' + h[0], vis: '<span class="ph">' + esc(h[0]) + '</span>', q: 'Quel mot complète la phrase ?', rep: h[1], choix: R.mel([h[1]].concat(h[2])).map(lettre), cols: h[2].length === 2 ? 3 : 2, expl: esc(h[3]) }; } },
    { id: 'imparfait', niv: 'CM1', emoji: '⏪', titre: 'L\'imparfait', desc: 'Je chantais, nous finissions…', gen: genConj('imp') },
    { id: 'futur', niv: 'CM1', emoji: '⏩', titre: 'Le futur', desc: 'Je chanterai, ils iront…', gen: genConj('fut') },
    { id: 'passe-compose', niv: 'CM1', emoji: '✅', titre: 'Le passé composé', desc: 'Avec avoir ou être', gen: genConj('pc') },
    { id: 'nature', niv: 'CM1', emoji: '🏷️', titre: 'La nature des mots', desc: 'Nom, verbe, adjectif…',
      gen: function (R) { var n = R.un(NATURE); return { cle: 'na' + n[0], vis: '<span class="ph">' + n[0] + '</span>', q: 'Quelle est la nature du mot surligné ?', rep: n[1], choix: R.qcm(n[1], R.mel(NATURES), 4).map(lettre), expl: { nom: 'Un nom désigne une personne, un animal, une chose ; on peut mettre « le » ou « un » devant.', verbe: 'Le verbe se conjugue : on peut changer le temps (hier, demain).', 'déterminant': 'Le déterminant est devant le nom : le, la, un, des, mon, ces, trois…', adjectif: 'L\'adjectif dit comment est le nom ; il s\'accorde avec lui.', pronom: 'Le pronom remplace un nom : je, tu, il, elle, nous, vous, ils, elles.' }[n[1]] }; } },
    { id: 'sujet', niv: 'CM1', emoji: '🎯', titre: 'Le sujet du verbe', desc: 'Qui fait l\'action ?',
      gen: function (R) { var s = R.un(SUJETS); return { cle: 'su' + s[0], vis: '<span class="ph">' + esc(s[0]) + '</span>', q: 'Quel est le sujet du verbe « ' + esc(s[1]) + ' » ?', rep: s[2], choix: R.qcm(s[2], s[3], 4).map(lettre), cols: 1, expl: 'Pose la question « Qui est-ce qui… ? » devant le verbe « ' + esc(s[1]) + ' » : la réponse, « ' + esc(s[2]) + ' », est le sujet.' }; } },
    { id: 'accords', niv: 'CM1', emoji: '🔗', titre: 'Les accords', desc: 'Dans le groupe nominal',
      gen: function (R) { var n = R.un(NOMS_GN), a = R.un(ADJ), pl = R.ent(0, 1), i = (n[1] === 'f' ? 1 : 0) + (pl ? 2 : 0), det = pl ? R.un(['les', 'des', 'mes', 'ces']) : n[1] === 'f' ? R.un(['la', 'une', 'ma', 'cette']) : R.un(['le', 'un', 'mon', 'ce']);
        var nom = pl ? n[0] + (n[0] === 'chou' ? 'x' : 's') : n[0], avant = AVANT[a[0]]; if (avant && det === 'des') det = 'les'; var gn = avant ? det + ' … ' + nom : det + ' ' + nom + ' …';
        return { cle: 'ac' + det + n[0] + a[0] + pl, vis: '<span class="ph">' + esc(gn) + ' <span class="petit">(' + a[0] + ')</span></span>', q: 'Choisis l\'adjectif bien accordé.', rep: a[i], choix: R.qcm(a[i], R.mel(a), 4).map(lettre),
          expl: '« ' + n[0] + ' » est ' + (n[1] === 'f' ? 'féminin' : 'masculin') + ' ' + (pl ? 'pluriel' : 'singulier') + ' : l\'adjectif s\'accorde, « ' + a[i] + ' ».' }; } },
    { id: 'pluriel', niv: 'CM1', emoji: '➕', titre: 'Le pluriel des noms', desc: 'Chevaux, bijoux, pneus…',
      gen: function (R) { var p = R.un(PLURIEL); return { cle: 'pl' + p[0], vis: '<span class="ph">un ' + esc(p[0]) + ' → des …</span>', q: 'Quel est le pluriel ?', rep: p[1], choix: R.qcm(p[1], p[2], 4).map(lettre), expl: { chevaux: 'Les noms en -al font -aux (sauf bal, festival, carnaval…).', bijoux: '7 noms en -ou prennent un x : bijou, caillou, chou, genou, hibou, joujou, pou.' }[p[1]] || 'Le pluriel de « ' + p[0] + ' » est « ' + p[1] + ' ».' }; } },
    { id: 'synonymes', niv: 'CM1', emoji: '🔄', titre: 'Synonymes et contraires', desc: 'Des mots de même sens ou de sens opposé',
      gen: function (R) { var s = R.un(SYN); return { cle: 'sn' + s[0], vis: '<span class="ph">' + esc(s[0]) + '</span>', q: s[2] === 'syn' ? 'Quel mot veut dire presque la même chose (synonyme) ?' : 'Quel est le contraire ?', rep: s[1], choix: R.qcm(s[1], s[3], 4).map(lettre), expl: '« ' + s[0] + ' » → « ' + s[1] + ' » (' + (s[2] === 'syn' ? 'synonyme' : 'contraire') + ').' }; } },
    { id: 'alphabet', niv: 'CM1', emoji: '📚', titre: 'L\'ordre alphabétique', desc: 'Comme dans le dictionnaire',
      gen: function (R) { var l = R.un(ALPHA_L), prem = R.ent(0, 1), tri = l.slice().sort(comparer), bonne = prem ? tri[0] : tri[3]; return { cle: 'al' + l.join() + prem, q: 'Quel mot vient en <b>' + (prem ? 'premier' : 'dernier') + '</b> dans le dictionnaire ?', rep: bonne, choix: R.mel(l).map(lettre), expl: 'Dans l\'ordre : ' + tri.join(', ') + '. Si la 1re lettre est la même, on regarde la 2e, puis la 3e.' }; } },

    { id: 'interrogative', niv: 'CM1', emoji: '❓', titre: 'La phrase interrogative', desc: 'Inversion du sujet, est-ce que, mots interrogatifs',
      gen: function (R) { var t = R.ent(0, 2);
        if (t === 2) { var m = R.un(MOTS_INTERRO); return { cle: 'mi' + m[0], vis: '<span class="ph">' + esc(m[0]) + '</span>', q: 'Quel mot interrogatif complète la question ?', rep: m[1], choix: R.mel([m[1]].concat(m[2])).map(lettre), expl: '<b>' + esc(m[0].replace('…', m[1])) + '</b> Où : le lieu ; quand : le moment ; qui : la personne ; comment : la manière ; pourquoi : la cause ; combien : la quantité ; quel, quelle : s\'accorde avec le nom.' }; }
        var x = t ? R.un(ESTCEQUE) : R.un(INTERRO);
        return { cle: 'in' + x[0], vis: '<span class="ph">' + esc(x[0]) + '</span>', q: t ? 'Transforme en question avec « est-ce que ». Quelle phrase est bien écrite ?' : 'Transforme en question en inversant le sujet. Quelle phrase est bien écrite ?', rep: x[1], choix: R.mel([x[1]].concat(x[2])).map(lettre), cols: 1, expl: '<b>' + esc(x[1]) + '</b> ' + (t ? '« Est-ce que » prend un trait d\'union et devient « est-ce qu\' » devant une voyelle ; la phrase finit par un point d\'interrogation.' : 'Le sujet passe après le verbe, relié par un trait d\'union. Quand le verbe finit par une voyelle devant il, elle ou on, on ajoute -t- (a-t-il, va-t-elle). La phrase finit par un point d\'interrogation.') }; } },
    { id: 'formes-phrases', niv: 'CM1', emoji: '🗂️', titre: 'Types et formes de phrases', desc: 'Déclarative, interrogative, impérative ; négative, exclamative',
      gen: function (R) { var t = R.ent(0, 2), l, p;
        if (t === 0) { p = R.un(TYPES_CM1.filter(function (x) { return x[1]; })); return { cle: 'ty' + p[0], vis: '<span class="ph">' + esc(p[0]) + '</span>', q: 'Quel est le type de cette phrase ?', rep: p[1], choix: ['déclarative', 'interrogative', 'impérative'].map(lettre), cols: 1, expl: { 'déclarative': 'Phrase déclarative : elle donne une information ; elle finit souvent par un point.', interrogative: 'Phrase interrogative : elle pose une question ; elle finit par un point d\'interrogation.', 'impérative': 'Phrase impérative : elle donne un ordre ou un conseil ; le verbe est à l\'impératif, sans sujet exprimé.' }[p[1]] }; }
        if (t === 1) { p = R.un(TYPES_CM1.filter(function (x) { return x[1]; })); return { cle: 'ng' + p[0], vis: '<span class="ph">' + esc(p[0]) + '</span>', q: 'Cette phrase est-elle à la forme négative ?', rep: p[2] ? 'oui' : 'non', choix: [{ t: 'Oui, négative', v: 'oui' }, { t: 'Non, affirmative', v: 'non' }], cols: 1, expl: p[2] ? 'Elle est négative : on repère les deux mots de la négation (ne… pas, ne… jamais, ne… plus, n\'… pas).' : 'Elle est affirmative : il n\'y a pas de négation (ne… pas, ne… jamais, ne… plus).' }; }
        l = R.un(TYPES_CM1); return { cle: 'ex' + l[0], vis: '<span class="ph">' + esc(l[0]) + '</span>', q: 'Cette phrase est-elle à la forme exclamative ?', rep: l[3] ? 'oui' : 'non', choix: [{ t: 'Oui, exclamative', v: 'oui' }, { t: 'Non', v: 'non' }], cols: 1, expl: l[3] ? 'Elle exprime une émotion (joie, surprise, admiration) et finit par un point d\'exclamation <b>!</b>' : 'Elle n\'exprime pas d\'émotion forte et ne finit pas par un point d\'exclamation.' }; } },
    { id: 'complements', niv: 'CM1', emoji: '🧩', titre: 'Complément d\'objet ou circonstanciel ?', desc: 'Peut-on le déplacer, le supprimer ?',
      gen: function (R) { var c = R.un(COMPL); return { cle: 'cp' + c[0], vis: '<span class="ph">' + c[0] + '</span>', q: 'Le groupe surligné est-il un complément d\'objet ou un complément circonstanciel ?', rep: c[1], choix: [{ t: 'Complément d\'objet (COD)', v: 'COD' }, { t: 'Complément circonstanciel', v: 'CC' }], cols: 1, expl: c[1] === 'COD' ? 'C\'est un complément d\'objet : il complète le verbe (il répond à « quoi ? » ou « qui ? »), on ne peut ni le déplacer ni le supprimer.' : 'C\'est un complément circonstanciel : il dit où, quand ou comment ; on peut le déplacer ou le supprimer.' }; } },

    /* ===================== CM2 ===================== */
    { id: 'passe-simple', niv: 'CM2', emoji: '📜', titre: 'Le passé simple', desc: 'Il chanta, ils firent…',
      gen: function (R) { var v = R.un(Object.keys(PS)), pl = R.ent(0, 1), b = PS[v][pl], autre = R.un(Object.keys(PS).filter(function (x) { return x !== v; }));
        var faux = [PS[v][1 - pl], conj(v, 'imp', pl ? 5 : 2), conj(v, 'pc', pl ? 5 : 2), /er$/.test(v) && v !== 'aller' ? v.slice(0, -2) + (pl ? 'arent' : 'it') : PS[autre][pl]];
        return { cle: 'ps' + v + pl, vis: '<span class="ph">' + (pl ? 'Ils' : 'Il') + ' … <span class="petit">(' + v + ')</span></span>', q: 'Conjugue au <b>passé simple</b>.', rep: b, choix: R.qcm(b, faux, 4).map(lettre), expl: (pl ? 'Ils ' : 'Il ') + b + '. ' + (v === 'aller' ? 'Aller, verbe du 3e groupe, prend lui aussi -a, -èrent.' : /er$/.test(v) ? 'Verbes en -er : -a, -èrent.' : 'Les autres verbes : -it/-irent, -ut/-urent ou -int/-inrent.') }; } },
    { id: 'temps', niv: 'CM2', emoji: '🕰️', titre: 'Reconnaître les temps', desc: 'Présent, imparfait, futur, passé…',
      gen: function (R) { if (R.ent(0, 1)) return genTemps(R); var t = R.un(TEMPS_CM2); return { cle: 'tp' + t[0], vis: '<span class="ph">' + t[0] + '</span>', q: 'À quel temps est le verbe surligné ?', rep: t[1], choix: R.qcm(t[1], R.mel(['présent', 'imparfait', 'futur', 'passé composé', 'passé simple']), 4).map(lettre), cols: 2,
        expl: { 'présent': 'Le présent : maintenant.', imparfait: 'Imparfait : terminaisons -ais, -ait, -ions, -iez, -aient.', futur: 'Futur : l\'infinitif + -ai, -as, -a…', 'passé composé': 'Passé composé : auxiliaire avoir ou être + participe passé.', 'passé simple': 'Passé simple : le temps des récits (il fut, il entra).' }[t[1]] }; } },
    { id: 'homophones-cm2', niv: 'CM2', emoji: '👯', titre: 'Homophones (suite)', desc: 'ces/ses/c\'est/s\'est, la/l\'a/là, leur…', gen: liste(HOMO_CM2, 'Quel mot complète la phrase ?', 0, true) },
    { id: 'participe', niv: 'CM2', emoji: '🔗', titre: 'Accorder le participe passé', desc: 'Avec être ou avec avoir', gen: function (R) { return R.ent(0, 2) ? genPP(R) : liste(PP, 'Choisis le participe passé bien écrit.', 2)(R); } },
    { id: 'fonctions', niv: 'CM2', emoji: '🧭', titre: 'Sujet, COD, COI, CC', desc: 'La fonction des groupes',
      gen: function (R) { var f = R.un(FONCTIONS); return { cle: 'fo' + f[0], vis: '<span class="ph">' + f[0] + '</span>', q: 'Quelle est la fonction du groupe surligné ?', rep: f[1], choix: FONCTIONS_L.map(lettre), cols: 2,
        expl: { sujet: 'Il répond à « qui est-ce qui ? » devant le verbe : c\'est le sujet.', COD: 'Il répond à « quoi ? » ou « qui ? » juste après le verbe, sans préposition : COD.', COI: 'Il répond à « à quoi ? », « de quoi ? » : il est relié au verbe par à ou de, c\'est un COI.', 'complément circonstanciel': 'Il dit où, quand ou comment, et on peut le déplacer ou le supprimer : complément circonstanciel.' }[f[1]] }; } },
    { id: 'derives', niv: 'CM2', emoji: '🧩', titre: 'Préfixes, suffixes, -ment', desc: 'Fabriquer des mots', gen: liste(DERIVES, 'Choisis la bonne réponse.', 1) },
    /* ===================== CM1 (06/12, « étoffe les jeux, surtout ceux du CM1 ») : ajoutés en fin de liste ===================== */
    { id: 'pronoms', niv: 'CM1', emoji: '👤', titre: 'Les pronoms personnels', desc: 'Remplacer un groupe par il, elle, le, lui…',
      gen: function (R) { var p = R.un(PRONOMS); return { cle: 'pn' + p[0], vis: '<span class="ph">' + p[0] + '</span>', q: 'Remplace le groupe surligné par un pronom : quelle phrase est juste ?', rep: p[1], choix: R.mel([p[1]].concat(p[2])).map(lettre), cols: 1, expl: '<b>' + esc(p[1]) + '</b> ' + esc(p[3]) }; } },
    { id: 'groupe-nominal', niv: 'CM1', emoji: '🧱', titre: 'Le groupe nominal', desc: 'Nom noyau, déterminant, adjectif',
      gen: function (R) { var g = gnAleatoire(R), t = R.ent(0, 2), gn = g.mots.join(' ');
        if (t === 0) return { cle: 'gn' + gn, vis: '<span class="ph">' + esc(gn) + '</span>', q: 'Quel est le <b>nom noyau</b> de ce groupe nominal ?', rep: g.nom, choix: g.mots.map(lettre), cols: 2, expl: 'Le nom noyau est le mot principal : « ' + esc(g.nom) + ' ». C\'est lui qui donne son genre et son nombre au déterminant et aux adjectifs.' };
        if (t === 1) { var a = R.un(g.adj); return { cle: 'ga' + gn + a, vis: '<span class="ph">' + esc(gn) + '</span>', q: 'Quel mot est un <b>adjectif</b> ?', rep: a, choix: g.mots.map(lettre), cols: 2, expl: '« ' + esc(a) + ' » est un adjectif : il précise le nom « ' + esc(g.nom) + ' » et s\'accorde avec lui.' + (g.adj.length > 1 ? ' (« ' + esc(g.adj.filter(function (x) { return x !== a; })[0]) + ' » est aussi un adjectif.)' : '') }; }
        return { cle: 'gd' + gn, vis: '<span class="ph">' + esc(gn) + '</span>', q: 'Quel mot est le <b>déterminant</b> ?', rep: g.det, choix: g.mots.map(lettre), cols: 2, expl: 'Le déterminant est le petit mot placé avant le nom (et ses adjectifs) : « ' + esc(g.det) + ' ».' }; } },
    { id: 'determinants', niv: 'CM1', emoji: '👉', titre: 'Les déterminants', desc: 'Article, possessif, démonstratif',
      gen: function (R) { if (R.ent(0, 3) === 0) { var c = R.un(CE_CET); return { cle: 'dc' + c[0], vis: '<span class="ph">' + esc(c[0]) + '</span>', q: 'Quel déterminant démonstratif convient ?', rep: c[1], choix: R.mel([c[1]].concat(c[2])).map(lettre), cols: 3, expl: c[1] === 'cette' ? 'Le nom est féminin : cette.' : c[1] === 'cet' ? 'Le nom est masculin et commence par une voyelle ou un h muet : cet (on dit « cet arbre », pas « ce arbre »).' : 'Le nom est masculin et commence par une consonne : ce.' }; }
        var cats = Object.keys(DETS), cat = R.un(cats), serie = R.un(DETS[cat]), n = R.un(DET_NOMS), pl = R.ent(0, 2) === 0, d = pl ? serie[2] : serie[n[2] === 'f' ? 1 : 0], gn = d + ' ' + (pl ? n[1] : n[0]);
        return { cle: 'dt' + gn, vis: '<span class="ph"><mark>' + esc(d) + '</mark> ' + esc(pl ? n[1] : n[0]) + '</span>', q: 'Le déterminant surligné est…', rep: cat, choix: cats.map(lettre), cols: 1, expl: '« ' + esc(d) + ' » : ' + DET_EXPL[cat] }; } },
    /* 09/12 (Matthieu : « rajouter aussi des questions avec l'auxiliaire avoir ») : 1 question sur 3 avec avoir, complément placé après le verbe (pas de COD avant : aucun accord) */
    { id: 'pp-etre', niv: 'CM1', emoji: '🚪', titre: 'Le participe passé avec être ou avoir', desc: 'Elles sont parties, elles ont joué',
      gen: function (R) { if (!R.ent(0, 2)) return genPPAvoir(R); var s = R.un(SUJ_PP), v = R.un(PP_ETRE), pl = s[1].length > 1, fem = s[1][0] === 'f', b = v[1] + (fem ? 'e' : '') + (pl ? 's' : ''), aux = pl ? 'sont' : 'est';
        var formes = [v[1], v[1] + 'e', v[1] + 's', v[1] + 'es', v[0]].filter(function (x) { return x !== b; });
        return { cle: 'pe' + s[0] + v[0], vis: '<span class="ph">' + esc(s[0] + ' ' + aux + ' (' + v[0] + ') …') + '</span>', q: 'Choisis le participe passé bien écrit.', rep: b, choix: R.qcm(b, R.mel(formes), 4).map(lettre), cols: 2, expl: '<b>' + esc(s[0] + ' ' + aux + ' ' + b) + '.</b> Avec être, le participe passé s\'accorde avec le sujet : « ' + esc(s[0]) + ' » est ' + s[2] + (fem || pl ? ', on ajoute ' + (fem && pl ? '-es' : fem ? '-e' : '-s') + '.' : ', on n\'ajoute rien.') }; } },
    { id: 'radical', niv: 'CM1', emoji: '✍️', titre: 'Mangeons, appelle, nettoie', desc: 'Les verbes en -cer, -ger, -eler, -eter, -yer',
      gen: function (R) { var x = R.un(RADICAL); return { cle: 'rd' + x[0], vis: '<span class="ph">' + esc(x[0]) + '</span>', q: 'Choisis le verbe bien écrit.', rep: x[1], choix: R.mel([x[1]].concat(x[2])).map(lettre), cols: 3, expl: '<b>' + esc(x[0].replace(/\([^)]*\) …/, x[1])) + '</b> ' + esc(x[3]) }; } },
    { id: 'mots-invariables', niv: 'CM1', emoji: '🔗', titre: 'Mais, ou, et, donc, car…', desc: 'Les mots invariables',
      gen: function (R) { if (R.ent(0, 2)) { var x = R.un(COORD); return { cle: 'co' + x[0], vis: '<span class="ph">' + esc(x[0]) + '</span>', q: 'Quel mot complète la phrase ?', rep: x[1], choix: R.mel([x[1]].concat(x[2])).map(lettre), cols: 3, expl: '<b>' + esc(x[0].replace('…', x[1])) + '</b> ' + esc(x[3]) }; }
        var a = R.un(ADVERBES), l = R.tirer(VARIABLES, 3); return { cle: 'in' + a + l.join(), q: 'Quel mot est <b>invariable</b> (il ne change jamais d\'orthographe) ?', rep: a, choix: R.mel([a].concat(l)).map(lettre), cols: 2, expl: '« ' + esc(a) + ' » est un adverbe : il ne prend jamais de marque de genre ou de nombre. Les autres mots peuvent varier (singulier, pluriel, féminin, personne).' }; } },
    { id: 'negation', niv: 'CM1', emoji: '🚫', titre: 'La négation au passé composé', desc: 'Il n\'a pas mangé',
      gen: function (R) { var x = R.un(NEG_PC), neg = R.un(['pas', 'pas', 'jamais']), voy = /^[aeiouéè]/.test(x[1]), ne = voy ? 'n\'' : 'ne ', S = x[0], fin = ' ' + x[3] + '.', Sj = S === 'Je' && voy ? 'J\'' : S + ' ';
        var bon = S + ' ' + ne + x[1] + ' ' + neg + ' ' + x[2] + fin, l = [S + ' ' + ne + x[1] + ' ' + x[2] + ' ' + neg + fin, Sj + x[1] + ' ' + neg + ' ' + x[2] + fin, S + ' ne ' + neg + ' ' + x[1] + ' ' + x[2] + fin];
        return { cle: 'ne' + S + x[2] + neg, vis: '<span class="ph">' + esc(Sj + x[1] + ' ' + x[2] + fin) + '</span>', q: 'Écris cette phrase à la forme négative avec « ne… ' + neg + ' » : quelle phrase est juste ?', rep: bon, choix: R.mel([bon].concat(l)).map(lettre), cols: 1, expl: 'Au passé composé, la négation entoure l\'<b>auxiliaire</b> (' + x[1] + ') : <b>' + esc(bon) + '</b>' + (voy ? ' Devant une voyelle, « ne » devient « n\' ».' : '') }; } },
    { id: 'polysemie', niv: 'CM1', emoji: '🔀', titre: 'Les mots à plusieurs sens', desc: 'Le sens d\'un mot dépend de la phrase',
      gen: function (R) { var x = R.un(POLY), m = x[0].match(/<mark>(.*?)<\/mark>/)[1]; return { cle: 'po' + x[0], vis: '<span class="ph">' + x[0] + '</span>', q: 'Dans cette phrase, que veut dire « ' + m + ' » ?', rep: x[1], choix: R.mel([x[1]].concat(x[2])).map(lettre), cols: 1, expl: 'Ici, « ' + m + ' » veut dire : ' + esc(x[1]) + '. Un même mot peut avoir plusieurs sens : c\'est la phrase qui dit lequel.' }; } },
    { id: 'plus-que-parfait', niv: 'CM2', emoji: '⏪', titre: 'Le plus-que-parfait', desc: 'Il avait fini, elle était partie',
      gen: function (R) { var x = R.un(PQP), etre = /^ét/.test(x[1]); return { cle: 'pq' + x[0], vis: '<span class="ph">' + x[0] + '</span>', q: 'Quelle forme est au plus-que-parfait ?', rep: x[1], choix: R.mel([x[1]].concat(x[2])).map(lettre), cols: 2, expl: (etre ? 'Auxiliaire être à l\'imparfait + participe passé, accordé avec le sujet' : 'Auxiliaire avoir à l\'imparfait + participe passé') + ' : <b>' + esc(x[1]) + '</b>. Les autres formes sont au passé composé, à l\'imparfait et au futur.' }; } },
    { id: 'attribut', niv: 'CM2', emoji: '🪞', titre: 'L\'attribut du sujet', desc: 'Attribut, épithète ou COD ?',
      gen: function (R) { var x = R.un(ATTRIBUT); return { cle: 'at' + x[0], vis: '<span class="ph">' + x[0] + '</span>', q: 'Quelle est la fonction du groupe surligné ?', rep: x[1], choix: ATTRIBUT_L.map(lettre), cols: 1, expl: ATTRIBUT_X[x[1]] }; } },
    { id: 'complement-nom', niv: 'CM2', emoji: '🔗', titre: 'Le complément du nom', desc: 'La tarte aux pommes, le vélo de Léa',
      gen: function (R) { var x = R.un(CDN); return { cle: 'cn' + x[0], vis: '<span class="ph">' + x[0] + '</span>', q: 'Quel est le complément du nom dans cette phrase ?', rep: x[1], choix: R.mel([x[1]].concat(x[2])).map(lettre), cols: 1, expl: '« ' + esc(x[1]) + ' » complète le nom « ' + esc(x[3]) + ' ». Le complément du nom commence souvent par une préposition : de, à, en…' }; } },
    { id: 'phrase-complexe', niv: 'CM2', emoji: '🧩', titre: 'Phrase simple ou complexe', desc: 'Compter les verbes conjugués',
      gen: function (R) { var x = R.un(PH_CX); return { cle: 'px' + x[0], vis: '<span class="ph">' + x[0] + '</span>', q: 'Cette phrase est-elle simple ou complexe ?', rep: PH_CX_L[x[1]], choix: [PH_CX_L.s, PH_CX_L.c].map(lettre), cols: 1, expl: (x[1] === 's' ? 'Verbe conjugué : ' : 'Verbes conjugués : ') + esc(x[2]) + '. ' + (x[1] === 's' ? 'Un seul verbe conjugué : la phrase est simple.' : 'Plusieurs verbes conjugués : la phrase est complexe.') }; } },
    { id: 'cc-sens', niv: 'CM2', emoji: '🧭', titre: 'Temps, lieu, cause, manière', desc: 'Les compléments circonstanciels',
      gen: function (R) { var x = R.un(CC_SENS), b = CC_SENS_L[x[1]]; return { cle: 'cs' + x[0], vis: '<span class="ph">' + x[0] + '</span>', q: 'Ce complément circonstanciel est…', rep: b, choix: ['t', 'l', 'c', 'm'].map(function (k) { return lettre(CC_SENS_L[k]); }), cols: 1, expl: 'Le groupe surligné répond à la question ' + b.replace(/^.*\((.*)\)$/, '« $1 »') + ' : c\'est un complément circonstanciel ' + b.replace(/ \(.*$/, '') + '.' }; } },
    { id: 'sujet-inverse', niv: 'CM2', emoji: '🔄', titre: 'Le sujet inversé', desc: 'Quand le sujet est après le verbe',
      gen: function (R) { var x = R.un(SUJ_INV); return { cle: 'si' + x[0], vis: '<span class="ph">' + x[0] + '</span>', q: 'Quel est le sujet du verbe surligné ?', rep: x[1], choix: R.mel([x[1]].concat(x[2])).map(lettre), cols: 1, expl: 'Ici, le sujet est placé après le verbe : c\'est « ' + esc(x[1]) + ' » qui fait l\'action. Le verbe s\'accorde avec lui.' }; } },
    { id: 'en-y', niv: 'CM2', emoji: '↪️', titre: 'Les pronoms en et y', desc: 'J\'en mange, j\'y vais',
      gen: function (R) { var x = R.un(EN_Y); return { cle: 'ey' + x[0], vis: '<span class="ph">' + x[0] + '</span>', q: 'Quel pronom remplace le groupe surligné ?', rep: x[1], choix: ['en', 'y', 'lui'].map(lettre), cols: 3, expl: EN_Y_X[x[1]] + ' : <b>' + esc(x[2]) + '</b>' }; } },
    { id: 'dictionnaire', niv: 'CM2', emoji: '📖', titre: 'Chercher dans le dictionnaire', desc: 'L\'ordre des lettres, les abréviations',
      gen: function (R) { if (R.ent(0, 2) === 0) { var a = R.un(DICO_ABR); return { cle: 'da' + a[0], vis: '<span class="ph">' + a[0] + '</span>', q: 'Dans un dictionnaire, que veut dire cette abréviation ?', rep: a[1], choix: R.qcm(a[1], DICO_ABR.map(function (z) { return z[1]; }).filter(function (z) { return z !== a[1]; }), 4).map(lettre), cols: 2, expl: '« ' + a[0] + ' » veut dire « ' + a[1] + ' ». Ces abréviations, dans l\'article du dictionnaire, donnent des renseignements sur le mot : sa nature, son genre, son pluriel, ses synonymes ou ses contraires.' }; }
        var l = R.un(DICO_ORDRE), tri = l.slice().sort(comparer); return { cle: 'do' + l.join(), q: 'Dans le dictionnaire, quel mot vient en <b>premier</b> ?', dit: 'Dans le dictionnaire, quel mot vient en premier ?', rep: tri[0], choix: R.mel(l).map(lettre), cols: 2, expl: 'Les mots commencent par les mêmes lettres : on compare la première lettre différente. Ordre : ' + tri.join(', ') + '.' }; } },
    /* ---------- CP (06/12) : ajoutés en fin de liste ---------- */
    { id: 'majuscules-cp', niv: 'CP', emoji: '🔠', titre: 'Petite et grande lettre', desc: 'La majuscule de chaque lettre', audio: true,
      gen: function (R) { var l = R.un(Object.keys(MAJ_CP)), M = l.toUpperCase(); return { cle: 'mj' + l, vis: '<span style="font-size:72px;font-weight:600">' + l + '</span>', q: 'Quelle est la majuscule de cette lettre ?', dit: 'Quelle est la majuscule de cette lettre ?', rep: M, choix: R.mel([M].concat(MAJ_CP[l])).map(lettre), cols: 3, expl: 'La majuscule de « ' + l + ' » est « ' + M + ' ».' }; } },
    { id: 'mots-outils', niv: 'CP', emoji: '🧷', titre: 'Les petits mots', desc: 'le, dans, avec, sur… à lire tout de suite', audio: true,
      gen: function (R) { var m = R.un(MOTS_OUTILS); return { cle: 'mt' + m[0] + m[1].join(), vis: '<span aria-hidden="true">🔊</span>', q: 'Touche le mot que tu entends.', dit: m[0], rep: m[0], choix: R.mel([m[0]].concat(m[1])).map(lettre), cols: 2, expl: 'Le mot était « ' + m[0] + ' ». Ces petits mots reviennent tout le temps : on apprend à les reconnaître d\'un coup d\'œil.' }; } },
    { id: 'phrase-ecrite', niv: 'CP', emoji: '✍️', titre: 'Une phrase bien écrite', desc: 'Une majuscule au début, un point à la fin', audio: true,
      gen: function (R) { var p = R.un(PH_ECRITE), sansMaj = p.charAt(0).toLowerCase() + p.slice(1), sansPt = p.slice(0, -1); return { cle: 'pe' + p, q: 'Quelle phrase est bien écrite ?', dit: 'Quelle phrase est bien écrite ?', rep: p, choix: R.mel([p, sansMaj, sansPt]).map(lettre), cols: 1, expl: '« ' + p + ' » commence par une majuscule et finit par un point.' }; } },
    { id: 'intrus', niv: 'CP', emoji: '🕵️', titre: 'Trouve l\'intrus', desc: 'Ranger les mots par familles', audio: true,
      gen: function (R) { var cats = Object.keys(INTRUS), c = R.un(cats), autre = R.un(cats.filter(function (k) { return k !== c; })), bons = R.tirer(INTRUS[c], 3), x = R.un(INTRUS[autre]);
        return { cle: 'in' + c + bons.map(function (b) { return b[0]; }).join('') + x[0], q: 'Lequel n\'est pas ' + c + ' ?', dit: 'Lequel n\'est pas ' + c + ' ?', rep: x[1], choix: R.mel(bons.concat([x])).map(function (b) { return { t: b[0] + ' ' + esc(b[1]), v: b[1], dit: b[1] }; }), ecouteChoix: true, cols: 2, expl: esc(x[1].charAt(0).toUpperCase() + x[1].slice(1)) + ' ' + x[0] + (/^les /.test(x[1]) ? ' ne sont pas ' : ' n\'est pas ') + c + ' : ' + (/^les /.test(x[1]) ? 'ce sont des ' + autre.replace(/^un /, '') + 's' : 'c\'est ' + autre) + '.' }; } },
    { id: 'contraires-cp', niv: 'CP', emoji: '🔃', titre: 'Les contraires', desc: 'Grand ou petit, chaud ou froid', audio: true,
      gen: function (R) { var x = R.un(CONTRAIRES_CP); return { cle: 'ct' + x[0], q: 'Quel est le contraire ' + (/^[aeiouyéè]/.test(x[0]) ? 'd\'' : 'de ') + '« ' + x[0] + ' » ?', dit: 'Quel est le contraire ' + (/^[aeiouyéè]/.test(x[0]) ? 'd\'' : 'de ') + x[0] + ' ?', rep: x[1], choix: R.mel([x[1]].concat(x[2])).map(function (b) { return { t: esc(b), v: b, dit: b }; }), ecouteChoix: true, cols: 3, expl: 'Le contraire ' + (/^[aeiouyéè]/.test(x[0]) ? 'd\'' : 'de ') + '« ' + esc(x[0]) + ' », c\'est « ' + esc(x[1]) + ' ».' }; } },
    { id: 'rimes', niv: 'CP', emoji: '🎶', titre: 'Les mots qui riment', desc: 'Ils finissent par le même son', audio: true,
      gen: function (R) { var x = R.un(RIMES); return { cle: 'ri' + x[0][1], vis: img(x[0][0]) + '<div class="ph">' + x[0][1] + '</div>', q: 'Quel mot rime avec « ' + x[0][1] + ' » ?', dit: 'Quel mot finit comme : ' + x[0][1] + ' ?', rep: x[1][1], choix: R.mel([x[1]].concat(x[2])).map(function (b) { return { t: b[0] + ' ' + b[1], v: b[1], dit: b[1] }; }), ecouteChoix: true, cols: 1, expl: '« ' + x[0][1] + ' » et « ' + x[1][1] + ' » finissent pareil : ils riment.' }; } },
    { id: 'comprendre-cp', niv: 'CP', emoji: '🧐', titre: 'Lire et comprendre', desc: 'Une petite histoire, une question', audio: true,
      gen: function (R) { var x = R.un(COMPRENDRE); return { cle: 'cp' + x[0], vis: '<span class="ph">' + esc(x[0]) + '</span>', q: esc(x[1]), dit: x[0] + ' ' + x[1], rep: x[2], choix: R.mel([x[2]].concat(x[3])).map(function (b) { return { t: esc(b), v: b, dit: b }; }), ecouteChoix: true, cols: 1, expl: 'Dans le texte : « ' + esc(x[0]) + ' »' }; } },
    /* ===================== CE1 et CE2 (06/12 soir) : ajoutés en fin de liste ===================== */
    { id: 'ordre-alpha-ce1', niv: 'CE1', emoji: '🔤', titre: 'L\'ordre alphabétique', desc: 'Comme dans le dictionnaire', audio: true,
      gen: function (R) { var l = R.tirer(CE_ALPHA, 3); if (R.ent(0, 2) === 0) { var a = R.un(CE_ALPHA), m = CE_ALPHA.filter(function (x) { return x !== a && CE_SANSACC(x)[0] === CE_SANSACC(a)[0]; }); if (m.length >= 2) l = [a].concat(R.tirer(m, 2)); }
        var tri = l.slice().sort(comparer), A = CE_SANSACC(tri[0]), B = CE_SANSACC(tri[1]), i = 0; while (A[i] === B[i]) i++;
        return { cle: 'oa' + tri.join(), q: 'Quel mot vient en <b>premier</b> dans l\'ordre alphabétique ?', rep: tri[0], choix: R.mel(l).map(lettre), cols: 1, ecouteChoix: true,
          expl: (i === 0 ? 'On compare la première lettre : « ' + A[0] + ' » vient avant « ' + B[0] + ' » dans l\'alphabet.' : 'Même début « ' + A.slice(0, i) + ' » : on compare la lettre suivante, « ' + A[i] + ' » vient avant « ' + B[i] + ' ».') + ' Ordre : ' + tri.join(', ') + '.' + anAlpha(tri, i) }; } },
    { id: 'contraires-ce1', niv: 'CE1', emoji: '🔄', titre: 'Les contraires', desc: 'Des mots de sens opposé', audio: true,
      gen: function (R) { var x = R.un(CE_CONTRAIRES), m = x[0].replace(' ↔ …', '');
        return { cle: 'ct' + m, vis: '<span class="ph">' + esc(x[0]) + '</span>', q: 'Quel est le contraire ?', dit: 'Quel est le contraire de : ' + m + ' ?', rep: x[1], choix: R.mel([x[1]].concat(x[2])).map(lettre), cols: 1, ecouteChoix: true, expl: '« ' + m + ' » et « ' + x[1] + ' » ont des sens opposés.' }; } },
    { id: 'synonymes-ce1', niv: 'CE1', emoji: '🤝', titre: 'Des mots de même sens', desc: 'Les synonymes', audio: true,
      gen: function (R) { var x = R.un(CE_SYNONYMES), m = x[0].replace(' = …', '');
        return { cle: 'sy' + m, vis: '<span class="ph">' + esc(x[0]) + '</span>', q: 'Quel mot veut dire presque la même chose ?', dit: 'Quel mot veut dire presque la même chose que : ' + m + ' ?', rep: x[1], choix: R.mel([x[1]].concat(x[2])).map(lettre), cols: 1, ecouteChoix: true, expl: '« ' + m + ' » et « ' + x[1] + ' » ont presque le même sens : ce sont des synonymes.' }; } },
    { id: 'sujet-ce1', niv: 'CE1', emoji: '🙋', titre: 'Qui fait l\'action ?', desc: 'Trouver le sujet du verbe', audio: true,
      gen: function (R) { var x = R.un(CE_SUJETS);
        return { cle: 'sj' + x[0], vis: '<span class="ph">' + esc(x[0]) + '</span>', q: 'Qui fait l\'action ? Touche le <b>sujet</b>.', dit: x[0] + ' Qui fait l\'action ?', rep: x[1], choix: R.mel([x[1]].concat(x[2])).map(lettre), cols: 1, ecouteChoix: true, expl: 'Le sujet répond à la question « Qui est-ce qui fait l\'action ? » : c\'est « ' + x[1] + ' ».' }; } },
    { id: 'temps-ce1', niv: 'CE1', emoji: '⏳', titre: 'Hier, aujourd\'hui, demain', desc: 'Passé, présent ou futur ?', audio: true,
      gen: function (R) { var x = R.un(CE_TEMPS);
        return { cle: 'tp' + x[0], vis: '<span class="ph">' + esc(x[0]) + '</span>', q: 'Quand cela se passe-t-il ?', dit: 'Écoute : ' + x[0] + ' Quand cela se passe-t-il ?', rep: CE_TEMPS_L[x[1]], choix: CE_TEMPS_L.map(lettre), cols: 1, expl: esc(x[2]) }; } },
    { id: 'pluriel-ce1', niv: 'CE1', emoji: '✨', titre: 'Le pluriel des noms', desc: 'Un s, un x, ou rien ?', gen: liste(CE_PLURIEL, 'Comment s\'écrit le nom au pluriel ?', 3) },
    { id: 'comprendre-ce1', niv: 'CE1', emoji: '🧐', titre: 'Lire et comprendre', desc: 'Une petite histoire, une question', audio: true,
      gen: function (R) { var x = R.un(CE_LIRE1); return { cle: 'l1' + x[0], vis: '<span class="ph">' + esc(x[0]) + '</span>', q: esc(x[1]), dit: x[0] + ' ' + x[1], rep: x[2], choix: R.mel([x[2]].concat(x[3])).map(function (b) { return { t: esc(b), v: b, dit: b }; }), ecouteChoix: true, cols: 1, expl: 'Relis le texte : « ' + esc(x[0]) + ' »' }; } },
    { id: 'passe-compose-ce2', niv: 'CE2', emoji: '✅', titre: 'Le passé composé', desc: 'J\'ai chanté, je suis allé', gen: genConj('pc', CE_PC) },
    { id: 'gn-ce2', niv: 'CE2', emoji: '🧷', titre: 'Accorder dans le groupe nominal', desc: 'Le nom et son adjectif', audio: true,
      gen: function (R) { var x = R.un(CE_GN), pl = R.ent(0, 1), f = x[2] === 'f', k = (pl ? 2 : 0) + (f ? 1 : 0), det = pl ? R.un(['des', 'les', 'mes']) : f ? R.un(['une', 'la', 'ma']) : R.un(['un', 'le', 'mon']), nom = pl ? x[1] : x[0], bon = x[3][k];
        var gn = det + ' ' + nom + ' …'; var lib = ['masculin singulier', 'féminin singulier', 'masculin pluriel', 'féminin pluriel'][k];
        return { cle: 'gn' + det + nom + x[3][0], vis: '<span class="ph">' + esc(gn) + ' <span class="petit">(' + x[3][0] + ')</span></span>', q: 'Choisis l\'adjectif bien accordé.', dit: 'Complète : ' + det + ' ' + nom + '. Avec l\'adjectif ' + x[3][0] + '.', rep: bon, choix: R.qcm(bon, x[3], 4).map(lettre), cols: 2, expl: '« ' + det + ' ' + nom + ' » est au ' + lib + ' : l\'adjectif s\'accorde, on écrit « ' + det + ' ' + nom + ' ' + bon + ' ».' + anAccord(det, nom, x[3][0], bon) }; } },
    { id: 'homophones2-ce2', niv: 'CE2', emoji: '👂', titre: 'on/ont, ou/où', desc: 'Les mots qui se prononcent pareil', gen: liste(CE_HOMO2, 'Quel mot complète la phrase ?', 0, true) },
    { id: 'pronoms-ce2', niv: 'CE2', emoji: '👉', titre: 'Le bon pronom', desc: 'Il, elle, nous, vous, ils, elles', audio: true,
      gen: function (R) { var x = R.un(CE_PRONOMS), txt = x[0].replace(/<[^>]+>/g, '');
        return { cle: 'pn' + txt, vis: '<span class="ph">' + x[0] + '</span>', q: 'Quel pronom peut remplacer le groupe coloré ?', dit: txt + ' Quel pronom peut remplacer : ' + x[0].match(/<mark>(.*?)<\/mark>/)[1] + ' ?', rep: x[1], choix: R.mel([x[1]].concat(x[2])).map(lettre), cols: 3, ecouteChoix: true, expl: esc(x[3]) }; } },
    { id: 'affixes-ce2', niv: 'CE2', emoji: '🧱', titre: 'Préfixes et suffixes', desc: 'Re-, dé-, in-, -ette, -iste…', gen: liste(CE_AFFIXES, 'Quel mot convient ?', 1) },
    { id: 'generiques-ce2', niv: 'CE2', emoji: '🗂️', titre: 'Le mot qui regroupe', desc: 'Fruits, outils, métiers…', audio: true,
      gen: function (R) { var x = R.un(CE_GENERIQUES);
        return { cle: 'ge' + x[0], vis: '<span class="ph">' + esc(x[0]) + '</span>', q: 'Quel mot regroupe tous ces mots ?', dit: x[0] + '. Quel mot regroupe tous ces mots ?', rep: x[1], choix: R.mel([x[1]].concat(x[2])).map(lettre), cols: 1, ecouteChoix: true, expl: x[0].charAt(0).toUpperCase() + x[0].slice(1) + ' : ce sont ' + x[1] + '. Le mot qui regroupe les autres s\'appelle un mot générique.' }; } },
    { id: 'comprendre-ce2', niv: 'CE2', emoji: '🔎', titre: 'Lire entre les lignes', desc: 'Comprendre ce que le texte ne dit pas', audio: true,
      gen: function (R) { var x = R.un(CE_LIRE2); return { cle: 'l2' + x[0], vis: '<span class="ph">' + esc(x[0]) + '</span>', q: esc(x[1]), dit: x[0] + ' ' + x[1], rep: x[2], choix: R.mel([x[2]].concat(x[3])).map(function (b) { return { t: esc(b), v: b, dit: b }; }), ecouteChoix: true, cols: 1, expl: 'Les indices du texte : « ' + esc(x[0]) + ' »' }; } },
    /* ---------- 08/12/2026 : comprendre et relier, CE1-CE2 ---------- */
    { id: 'ordre-histoire-ce1', niv: 'CE1', emoji: '📚', titre: 'Dans quel ordre ?', desc: 'Remettre une histoire dans l\'ordre', audio: true,
      gen: function (R) { var h = R.un(FR_ORDRE), k = R.ent(0, 2), Q = ['Qu\'est-ce qui se passe en premier ?', 'Qu\'est-ce qui se passe ensuite ?', 'Qu\'est-ce qui se passe à la fin ?'], ev = h[1];
        return { cle: 'oh' + h[0] + k, vis: '<span class="ph">' + esc(h[0]) + '</span>', q: Q[k], dit: h[0] + ' ' + Q[k], rep: ev[k], choix: R.mel(ev.slice()).map(function (b) { return { t: esc(b), v: b, dit: b }; }), ecouteChoix: true, cols: 1, expl: 'L\'ordre de l\'histoire : 1. ' + ev[0] + ' 2. ' + ev[1] + ' 3. ' + ev[2] }; } },
    { id: 'connecteurs-ce1', niv: 'CE1', emoji: '🔗', titre: 'Et, mais, car, puis', desc: 'Les petits mots qui relient', audio: true,
      gen: function (R) { var x = R.un(FR_CONNECT), ph = x[0].replace('…', '___'); return { cle: 'cn' + x[0], vis: '<span class="ph">' + esc(ph) + '</span>', q: 'Quel mot relie le mieux les deux parties ?', dit: x[0] + ' Quel mot relie le mieux les deux parties ?', rep: x[1], choix: R.mel([x[1]].concat(x[2])).map(function (b) { return { t: b, v: b, dit: b }; }), ecouteChoix: true, cols: 2, expl: x[3] }; } },
    { id: 'reprises-ce2', niv: 'CE2', emoji: '🪞', titre: 'De qui parle-t-on ?', desc: 'Il, elle, le petit animal…', audio: true,
      gen: function (R) { var x = R.un(FR_REPRISES); return { cle: 'rp' + x[0] + x[1], vis: '<span class="ph">' + esc(x[0]).replace(/\[(.+?)\]/, '<b><u>$1</u></b>') + '</span>', q: 'Dans ce texte, de qui ou de quoi parle « ' + x[1] + ' » ?', dit: x[0].replace(/[\[\]]/g, '') + ' Dans ce texte, de qui ou de quoi parle : ' + x[1] + ' ?', rep: x[2], choix: R.mel([x[2]].concat(x[3])).map(function (b) { return { t: esc(b), v: b, dit: b }; }), ecouteChoix: true, cols: 1, expl: x[4] }; } },
    { id: 'polysemie-ce2', niv: 'CE2', emoji: '🔀', titre: 'Un mot, plusieurs sens', desc: 'Le sens dépend de la phrase', audio: true,
      gen: function (R) { var x = R.un(FR_POLY); return { cle: 'po' + x[0], vis: '<span class="ph">' + esc(x[0]).replace(/\[(.+?)\]/, '<b>$1</b>') + '</span>', q: 'Ici, que veut dire « ' + x[1] + ' » ?', dit: x[0].replace(/[\[\]]/g, '') + ' Ici, que veut dire : ' + x[1] + ' ?', rep: x[2], choix: R.mel([x[2]].concat(x[3])).map(function (b) { return { t: esc(b), v: b, dit: b }; }), ecouteChoix: true, cols: 1, expl: x[4] }; } },
    { id: 'complements-ce2', niv: 'CE2', emoji: '📍', titre: 'Où ? Quand ? Comment ?', desc: 'Les compléments de phrase', audio: true,
      gen: function (R) { var x = R.un(FR_COMPL), k = R.un(Object.keys(x[1])), Q = { ou: 'Quel groupe de mots dit où ?', quand: 'Quel groupe de mots dit quand ?', comment: 'Quel groupe de mots dit comment ?' }, autres = [x[2]];
        Object.keys(x[1]).forEach(function (c) { if (c !== k) autres.push(x[1][c]); });
        return { cle: 'cc' + x[0] + k, vis: '<span class="ph">' + esc(x[0]) + '</span>', q: Q[k], dit: x[0] + ' ' + Q[k], rep: x[1][k], choix: R.mel([x[1][k]].concat(autres)).map(function (b) { return { t: esc(b), v: b, dit: b }; }), ecouteChoix: true, cols: 1, expl: '« ' + x[1][k] + ' » répond à la question « ' + { ou: 'où', quand: 'quand', comment: 'comment' }[k] + ' ? ». On peut souvent le déplacer ou le supprimer : c\'est un complément de phrase.' }; } },
  ];
  /* ---------- 08/12/2026 : compréhension et liens dans le texte, CE1-CE2 (programme cycle 2, français) ---------- */
  var FR_ORDRE = [
    ['Le gâteau de Léa', ['Léa casse les œufs dans un saladier.', 'Elle met le gâteau au four.', 'Toute la famille mange le gâteau.']],
    ['La graine de haricot', ['Tom plante une graine dans un pot.', 'Une petite tige sort de la terre.', 'La plante donne des haricots.']],
    ['Le chaton perdu', ['Le chaton se cache sous une voiture.', 'Jade l\'entend miauler.', 'Elle le ramène à sa maison.']],
    ['La journée à la plage', ['Hugo met son maillot de bain.', 'Il construit un château de sable.', 'La mer recouvre le château.']],
    ['Le bonhomme de neige', ['La neige tombe toute la nuit.', 'Les enfants roulent de grosses boules.', 'Le soleil fait fondre le bonhomme.']],
    ['La lettre au Père Noël', ['Zoé écrit sa liste de cadeaux.', 'Elle met la lettre dans la boîte.', 'Le matin de Noël, elle ouvre ses cadeaux.']],
    ['Le papillon', ['Une chenille mange des feuilles.', 'Elle s\'enferme dans un cocon.', 'Un papillon sort du cocon et s\'envole.']],
    ['La dent de Noé', ['La dent de Noé bouge.', 'Elle tombe pendant le goûter.', 'Le matin, Noé trouve une pièce sous son oreiller.']],
    ['Le match de foot', ['Les joueurs entrent sur le terrain.', 'Malo marque un but.', 'L\'arbitre siffle la fin du match.']],
    ['La cabane', ['Lina et son frère ramassent des branches.', 'Ils construisent une cabane.', 'Ils goûtent à l\'abri dans la cabane.']],
    ['L\'anniversaire', ['Maman décore la salle avec des ballons.', 'Les invités arrivent.', 'Tom souffle ses bougies.']],
    ['Le pique-nique', ['Papa prépare les sandwichs.', 'La famille s\'installe dans l\'herbe.', 'Il commence à pleuvoir : tout le monde rentre.']],
    ['La poule rousse', ['La poule rousse trouve des grains de blé.', 'Elle sème les grains.', 'Elle fait du pain avec la farine.']],
    ['Le dessin', ['Inès prend une feuille et des feutres.', 'Elle dessine un grand arbre.', 'Elle accroche son dessin au mur.']]
  ];
  /* [phrase avec …, bon mot, leurres, explication] */
  var FR_CONNECT = [
    ['Il pleut … je prends mon parapluie.', 'donc', ['mais', 'car'], 'Donc : la 2e partie est la conséquence de la 1re (il pleut, alors je prends mon parapluie).'],
    ['Je prends mon parapluie … il pleut.', 'car', ['donc', 'mais'], 'Car : la 2e partie donne la raison (pourquoi je prends mon parapluie).'],
    ['Léa voulait jouer dehors, … il faisait trop froid.', 'mais', ['car', 'donc'], 'Mais : la 2e partie s\'oppose à la 1re (elle voulait, pourtant elle ne peut pas).'],
    ['Tom se lave les mains, … il passe à table.', 'puis', ['car', 'mais'], 'Puis : ce qui se passe après, dans l\'ordre.'],
    ['J\'aime les pommes … les poires.', 'et', ['mais', 'car'], 'Et : on ajoute une chose à une autre.'],
    ['Hugo est fatigué … il a couru longtemps.', 'car', ['donc', 'puis'], 'Car : la raison de sa fatigue.'],
    ['Hugo a couru longtemps, … il est fatigué.', 'donc', ['car', 'mais'], 'Donc : la conséquence d\'avoir couru.'],
    ['Le chat a faim, … il n\'y a plus de croquettes.', 'mais', ['donc', 'puis'], 'Mais : il y a un problème, cela s\'oppose à ce qu\'on attend.'],
    ['Zoé met son manteau, … elle sort.', 'puis', ['car', 'mais'], 'Puis : d\'abord le manteau, ensuite elle sort.'],
    ['Malo ne va pas à l\'école … il est malade.', 'car', ['donc', 'et'], 'Car : la raison pour laquelle il ne va pas à l\'école.'],
    ['Malo est malade, … il ne va pas à l\'école.', 'donc', ['car', 'mais'], 'Donc : la conséquence de la maladie.'],
    ['Le gâteau est beau … il n\'est pas bon.', 'mais', ['et', 'donc'], 'Mais : les deux parties s\'opposent (beau, pourtant pas bon).'],
    ['Nous avons visité le zoo … nous avons vu des girafes.', 'et', ['mais', 'car'], 'Et : on ajoute une information.'],
    ['Jade cherche ses lunettes … elle ne voit rien sans elles.', 'car', ['donc', 'puis'], 'Car : la raison pour laquelle elle les cherche.'],
    ['Le réveil sonne, … Noé se lève.', 'puis', ['mais', 'car'], 'Puis : ce qui se passe ensuite.'],
    ['La route est glissante, … papa roule doucement.', 'donc', ['car', 'mais'], 'Donc : la conséquence de la route glissante.'],
    ['Papa roule doucement … la route est glissante.', 'car', ['donc', 'mais'], 'Car : la raison pour laquelle il roule doucement.'],
    ['Lina a révisé sa leçon, … elle a oublié un mot.', 'mais', ['donc', 'car'], 'Mais : elle a révisé, pourtant elle a oublié un mot.'],
    ['Je mange une pomme … une banane.', 'et', ['car', 'donc'], 'Et : on ajoute un fruit à un autre.'],
    ['On épluche les carottes, … on les coupe en rondelles.', 'puis', ['mais', 'car'], 'Puis : l\'étape suivante de la recette.'],
    ['Le magasin est fermé, … nous rentrons à la maison.', 'donc', ['car', 'et'], 'Donc : la conséquence du magasin fermé.'],
    ['Nous rentrons à la maison … le magasin est fermé.', 'car', ['donc', 'puis'], 'Car : la raison pour laquelle nous rentrons.'],
    ['Le chien aboie fort, … il n\'est pas méchant.', 'mais', ['donc', 'car'], 'Mais : il aboie, pourtant il n\'est pas méchant.'],
    ['Inès range sa chambre … elle lit une histoire.', 'puis', ['car', 'mais'], 'Puis : d\'abord ranger, ensuite lire.'],
    ['Il fait nuit … les étoiles brillent.', 'et', ['mais', 'car'], 'Et : on ajoute une information sur le ciel.'],
    ['Tom a gagné la course, … il est très content.', 'donc', ['car', 'mais'], 'Donc : la conséquence de sa victoire.']
  ];
  /* [texte, mot repris (tel qu'écrit), à qui il renvoie, leurres, explication] */
  var FR_REPRISES = [
    ['Le renard s\'approche du poulailler. [Il] a très faim.', 'Il', 'le renard', ['le poulailler', 'le fermier'], '« Il » remplace « le renard », qui a faim.'],
    ['Léa a perdu sa poupée. Elle [la] cherche partout.', 'la', 'la poupée', ['Léa', 'la maison'], '« la » remplace « sa poupée » : Léa cherche sa poupée.'],
    ['Léa a perdu sa poupée. [Elle] la cherche partout.', 'Elle', 'Léa', ['la poupée', 'sa maman'], '« Elle » remplace Léa : c\'est Léa qui cherche.'],
    ['Un hérisson traverse la route. [Le petit animal] se roule en boule.', 'Le petit animal', 'le hérisson', ['la route', 'une voiture'], '« Le petit animal » est une autre façon de nommer le hérisson.'],
    ['Tom et Hugo jouent au ballon. [Ils] courent dans le jardin.', 'Ils', 'Tom et Hugo', ['le ballon', 'les voisins'], '« Ils » remplace Tom et Hugo : ce sont eux qui courent.'],
    ['Mamie prépare une soupe. Elle [la] sert bien chaude.', 'la', 'la soupe', ['Mamie', 'la table'], '« la » remplace la soupe : c\'est la soupe qui est servie.'],
    ['Le roi avait une fille. [La princesse] adorait les chevaux.', 'La princesse', 'la fille du roi', ['la reine', 'une servante'], '« La princesse » est la fille du roi.'],
    ['Zoé a reçu un vélo. Elle [l\']essaie tout de suite.', 'l\'', 'le vélo', ['Zoé', 'le cadeau de son frère'], '« l\' » remplace le vélo : Zoé essaie son vélo.'],
    ['Les oiseaux construisent un nid. Ils [y] pondront leurs œufs.', 'y', 'dans le nid', ['dans l\'arbre', 'dans le ciel'], '« y » veut dire « dans le nid ».'],
    ['Malo écrit à son grand-père. Il [lui] raconte ses vacances.', 'lui', 'au grand-père', ['à Malo', 'à sa maîtresse'], '« lui » veut dire « à son grand-père ».'],
    ['Malo écrit à son grand-père. [Il] lui raconte ses vacances.', 'Il', 'Malo', ['le grand-père', 'le facteur'], '« Il » remplace Malo : c\'est Malo qui raconte.'],
    ['Un énorme chien noir arrive. [Le molosse] grogne.', 'Le molosse', 'le chien noir', ['un loup', 'un ours'], 'Un molosse est un gros chien : c\'est le chien noir.'],
    ['Jade et Lina font un gâteau. Elles [le] partagent avec la classe.', 'le', 'le gâteau', ['Jade', 'la classe'], '« le » remplace le gâteau.'],
    ['Jade et Lina font un gâteau. [Elles] le partagent avec la classe.', 'Elles', 'Jade et Lina', ['les élèves', 'les maîtresses'], '« Elles » remplace Jade et Lina.'],
    ['La maîtresse lit une histoire aux élèves. [Ils] l\'écoutent en silence.', 'Ils', 'les élèves', ['la maîtresse', 'les parents'], '« Ils » remplace les élèves.'],
    ['Le loup frappe à la porte. [La bête affamée] veut entrer.', 'La bête affamée', 'le loup', ['la porte', 'le cochon'], '« La bête affamée » est une autre façon de nommer le loup.'],
    ['Noé a trouvé une pièce. Il [la] donne à sa sœur.', 'la', 'la pièce', ['sa sœur', 'Noé'], '« la » remplace la pièce.'],
    ['Noé a trouvé une pièce. [Il] la donne à sa sœur.', 'Il', 'Noé', ['sa sœur', 'la pièce'], '« Il » remplace Noé.'],
    ['Les pompiers arrivent vite. [Les soldats du feu] éteignent l\'incendie.', 'Les soldats du feu', 'les pompiers', ['les policiers', 'les voisins'], 'On appelle parfois les pompiers « les soldats du feu ».'],
    ['Inès a un hamster. Elle [le] nourrit chaque matin.', 'le', 'le hamster', ['Inès', 'le matin'], '« le » remplace le hamster.'],
    ['Le boulanger se lève à quatre heures. [Cet homme] travaille la nuit.', 'Cet homme', 'le boulanger', ['le client', 'le facteur'], '« Cet homme » renvoie au boulanger.'],
    ['Une baleine nage près du bateau. [L\'immense animal] souffle de l\'eau.', 'L\'immense animal', 'la baleine', ['le bateau', 'un dauphin'], '« L\'immense animal » est la baleine.'],
    ['Papa a acheté des tomates. Il [en] met dans la salade.', 'en', 'des tomates', ['de la salade', 'du pain'], '« en » veut dire « des tomates ».'],
    ['Les enfants vont à la piscine. Ils [y] vont le mercredi.', 'y', 'à la piscine', ['à l\'école', 'au parc'], '« y » veut dire « à la piscine ».'],
    ['Le magicien sort un lapin de son chapeau. Le public [l\']applaudit.', 'l\'', 'le magicien', ['le lapin', 'le chapeau'], 'Le public applaudit le magicien.']
  ];
  /* [phrase, mot, sens ici, leurres, explication] */
  var FR_POLY = [
    ['La [souris] de l\'ordinateur ne marche plus.', 'souris', 'un objet pour déplacer la flèche sur l\'écran', ['un petit animal gris', 'un fromage'], 'Ici, la souris est l\'objet relié à l\'ordinateur.'],
    ['Une [souris] grignote le fromage.', 'souris', 'un petit animal', ['un objet de l\'ordinateur', 'un jouet'], 'Ici, la souris est l\'animal qui grignote.'],
    ['Je mange une [glace] à la vanille.', 'glace', 'un dessert froid', ['un miroir', 'de l\'eau gelée sur la route'], 'Ici, on la mange : c\'est un dessert.'],
    ['Zoé se regarde dans la [glace].', 'glace', 'un miroir', ['un dessert', 'de l\'eau gelée'], 'Se regarder dans la glace : dans le miroir.'],
    ['Le [bouchon] de la bouteille est tombé.', 'bouchon', 'ce qui ferme la bouteille', ['beaucoup de voitures arrêtées', 'un petit seau'], 'Ici, c\'est ce qui ferme la bouteille.'],
    ['Sur l\'autoroute, il y a un gros [bouchon].', 'bouchon', 'beaucoup de voitures arrêtées', ['ce qui ferme une bouteille', 'un panneau'], 'Un bouchon sur la route : les voitures n\'avancent plus.'],
    ['Le facteur apporte une [lettre].', 'lettre', 'un message écrit dans une enveloppe', ['un signe de l\'alphabet', 'un colis'], 'Le facteur apporte du courrier : c\'est un message.'],
    ['Le mot « chat » commence par la [lettre] c.', 'lettre', 'un signe de l\'alphabet', ['un message dans une enveloppe', 'un mot entier'], 'Ici, c\'est une lettre de l\'alphabet.'],
    ['Le pêcheur s\'assoit sur le [banc].', 'banc', 'un siège long', ['un groupe de poissons', 'une table'], 'S\'asseoir sur un banc : c\'est un siège.'],
    ['Un [banc] de sardines nage près du bateau.', 'banc', 'un groupe de poissons', ['un siège', 'un filet'], 'Un banc de poissons : beaucoup de poissons qui nagent ensemble.'],
    ['Malo a mal à la [tête].', 'tête', 'la partie du corps', ['le premier de la course', 'le haut d\'une montagne'], 'Avoir mal à la tête : la partie du corps.'],
    ['Lina est en [tête] de la course.', 'tête', 'la première place', ['la partie du corps', 'un chapeau'], 'Être en tête : être devant tous les autres.'],
    ['La [baguette] du boulanger est encore chaude.', 'baguette', 'un pain long', ['un bâton magique', 'un bâton pour manger'], 'Chaude, chez le boulanger : c\'est du pain.'],
    ['La fée agite sa [baguette].', 'baguette', 'un bâton magique', ['un pain long', 'un crayon'], 'Une fée a une baguette magique.'],
    ['Le chien remue la [queue].', 'queue', 'le bout du corps de l\'animal', ['une file de personnes', 'une tige de fruit'], 'Le chien remue la queue : une partie de son corps.'],
    ['À la boulangerie, nous faisons la [queue].', 'queue', 'une file de personnes qui attendent', ['le bout du corps d\'un animal', 'une tresse'], 'Faire la queue : attendre chacun son tour.'],
    ['Hugo a une bonne [note] en dictée.', 'note', 'le résultat d\'un travail', ['un son de musique', 'un petit papier'], 'Une note en dictée : le résultat.'],
    ['Le piano joue une [note] aiguë.', 'note', 'un son de musique', ['un résultat d\'évaluation', 'un message'], 'Ici, c\'est un son.'],
    ['Le roi porte une [couronne] d\'or.', 'couronne', 'un bijou posé sur la tête', ['un gâteau rond', 'une dent abîmée'], 'Le roi la porte sur la tête.'],
    ['Pour la fête, on mange une [couronne] des rois.', 'couronne', 'un gâteau en forme d\'anneau', ['un bijou sur la tête', 'un collier'], 'Ici, on la mange : c\'est un gâteau.'],
    ['Inès tourne la [page] de son livre.', 'page', 'une feuille de livre', ['un jeune serviteur du roi', 'une image'], 'La page d\'un livre.'],
    ['Au Moyen Âge, le [page] servait le chevalier.', 'page', 'un jeune garçon au service d\'un seigneur', ['une feuille de livre', 'un cheval'], 'Le page (au masculin) est un jeune serviteur.'],
    ['Papa coupe une [tranche] de pain avec le couteau.', 'tranche', 'un morceau coupé', ['le côté d\'un livre', 'une boîte'], 'Une tranche de pain : un morceau coupé.'],
    ['Le titre est écrit sur la [tranche] du livre.', 'tranche', 'le côté du livre', ['un morceau de pain', 'la couverture'], 'La tranche d\'un livre : le côté qu\'on voit dans la bibliothèque.'],
    ['Jade a une [feuille] de papier.', 'feuille', 'un morceau de papier', ['une partie d\'une plante', 'un drap de lit'], 'Une feuille de papier : pour écrire ou dessiner.'],
    ['En automne, la [feuille] du chêne devient jaune.', 'feuille', 'une partie de l\'arbre', ['un morceau de papier', 'une fleur'], 'La feuille d\'un arbre.']
  ];
  /* [phrase, {ou, quand, comment}, leurre (souvent le sujet ou le COD)] */
  var FR_COMPL = [
    ['Ce matin, le chat dort tranquillement sur le canapé.', { ou: 'sur le canapé', quand: 'ce matin', comment: 'tranquillement' }, 'le chat'],
    ['Pendant les vacances, Léa nage joyeusement dans la mer.', { ou: 'dans la mer', quand: 'pendant les vacances', comment: 'joyeusement' }, 'Léa'],
    ['Le soir, papa lit une histoire doucement dans ma chambre.', { ou: 'dans ma chambre', quand: 'le soir', comment: 'doucement' }, 'une histoire'],
    ['À midi, les élèves mangent calmement à la cantine.', { ou: 'à la cantine', quand: 'à midi', comment: 'calmement' }, 'les élèves'],
    ['Dans le jardin, Tom creuse un trou avec une pelle depuis une heure.', { ou: 'dans le jardin', quand: 'depuis une heure', comment: 'avec une pelle' }, 'un trou'],
    ['Hier, Zoé a traversé la rue prudemment devant l\'école.', { ou: 'devant l\'école', quand: 'hier', comment: 'prudemment' }, 'la rue'],
    ['En hiver, les écureuils dorment profondément dans leur nid.', { ou: 'dans leur nid', quand: 'en hiver', comment: 'profondément' }, 'les écureuils'],
    ['Chaque samedi, Hugo joue au foot avec plaisir au stade.', { ou: 'au stade', quand: 'chaque samedi', comment: 'avec plaisir' }, 'au foot'],
    ['Demain, nous partirons en train à la montagne.', { ou: 'à la montagne', quand: 'demain', comment: 'en train' }, 'nous'],
    ['Après la classe, les enfants courent vite vers le préau.', { ou: 'vers le préau', quand: 'après la classe', comment: 'vite' }, 'les enfants'],
    ['Le dimanche, mamie prépare une tarte avec soin dans sa cuisine.', { ou: 'dans sa cuisine', quand: 'le dimanche', comment: 'avec soin' }, 'une tarte'],
    ['À la récréation, Lina saute à la corde dans la cour.', { ou: 'dans la cour', quand: 'à la récréation' }, 'à la corde'],
    ['Après le goûter, Noé fait ses devoirs en silence.', { quand: 'après le goûter', comment: 'en silence' }, 'ses devoirs'],
    ['Au printemps, les hirondelles reviennent dans notre village.', { ou: 'dans notre village', quand: 'au printemps' }, 'les hirondelles']
  ];

  /* ---------- Plus de questions (07/12/2026, Matthieu : « plus de questions sur les jeux ») ---------- */
  RIMES.push([['🐸', 'grenouille'], ['🍜', 'nouille'], [['🐱', 'chat'], ['🌸', 'fleur']]], [['🌙', 'lune'], ['🏜️', 'dune'], [['🐶', 'chien'], ['🍎', 'pomme']]], [['🍎', 'pomme'], ['🧔', 'homme'], [['🐟', 'poisson'], ['🚲', 'vélo']]], [['🪺', 'nid'], ['🍚', 'riz'], [['🐮', 'vache'], ['🚂', 'train']]], [['🐮', 'vache'], ['🪓', 'hache'], [['🐔', 'poule'], ['⭐', 'étoile']]], [['⭐', 'étoile'], ['⛵', 'voile'], [['🐶', 'chien'], ['🍞', 'pain']]], [['🚂', 'train'], ['🍞', 'pain'], [['🐱', 'chat'], ['🌙', 'lune']]], [['🦊', 'renard'], ['🦆', 'canard'], [['🐰', 'lapin'], ['🍎', 'pomme']]], [['🐴', 'cheval'], ['📰', 'journal'], [['🐟', 'poisson'], ['🌸', 'fleur']]], [['🧀', 'fromage'], ['☁️', 'nuage'], [['🐶', 'chien'], ['🍎', 'pomme']]]);
  CE_PRONOMS.push(['<mark>Les chats</mark> dorment.', 'Ils', ['Elles', 'Il'], 'Les chats : plusieurs, au masculin.'], ['<mark>Le soleil</mark> brille.', 'Il', ['Elle', 'Ils'], 'Le soleil : un seul, au masculin.'], ['<mark>Les fleurs</mark> poussent.', 'Elles', ['Ils', 'Elle'], 'Les fleurs : plusieurs, au féminin.'], ['<mark>Toi et moi</mark> partons demain.', 'Nous', ['Vous', 'Ils'], 'Toi et moi : je suis dedans, on dit « nous ».'], ['<mark>Ta sœur et toi</mark> dansez bien.', 'Vous', ['Nous', 'Elles'], 'Ta sœur et toi : on dit « vous ».'], ['<mark>Inès et Jade</mark> lisent.', 'Elles', ['Ils', 'Nous'], 'Inès et Jade : deux filles, on dit « elles ».'], ['<mark>Mon grand-père</mark> jardine.', 'Il', ['Elle', 'Ils'], 'Mon grand-père : un seul, au masculin.'], ['<mark>Les garçons et les filles</mark> chantent.', 'Ils', ['Elles', 'Vous'], 'Des garçons et des filles ensemble : on dit « ils ».']);
  PH_ECRITE.push('Le poisson nage.', 'Lina boit de l\'eau.', 'Le vent souffle.', 'Mamie fait un gâteau.', 'Le bus est jaune.', 'Je joue au ballon.', 'La fleur sent bon.', 'Noé dessine un bateau.');
  COMPRENDRE.push(['Emma a un chat noir. Il s\'appelle Pilou.', 'De quelle couleur est le chat ?', 'noir', ['blanc', 'roux']], ['Le matin, Noé boit un bol de lait.', 'Que boit Noé ?', 'un bol de lait', ['un jus d\'orange', 'de l\'eau']], ['Jade joue au ballon avec son papa dans le jardin.', 'Avec qui Jade joue-t-elle ?', 'avec son papa', ['avec sa maman', 'avec son chien']], ['Il neige. Les enfants font un bonhomme de neige.', 'Que font les enfants ?', 'un bonhomme de neige', ['un château de sable', 'un gâteau']], ['Le chien de Tom a mangé une chaussette !', 'Qu\'a mangé le chien ?', 'une chaussette', ['un os', 'une pomme']], ['Mamie arrive en train à midi.', 'Comment Mamie arrive-t-elle ?', 'en train', ['en voiture', 'en avion']], ['Inès a trois poissons et un lapin.', 'Combien de poissons a Inès ?', 'trois', ['un', 'quatre']], ['Le bébé pleure, car il a faim.', 'Pourquoi le bébé pleure-t-il ?', 'car il a faim', ['car il a froid', 'car il a peur']]);
  CE_SUJETS.push(['Le soleil chauffe la plage.', 'Le soleil', ['la plage', 'chauffe']], ['Les élèves écoutent la maîtresse.', 'Les élèves', ['la maîtresse', 'écoutent']], ['Mon grand frère répare son vélo.', 'Mon grand frère', ['son vélo', 'répare']], ['Vous regardez un film.', 'Vous', ['un film', 'regardez']], ['Au printemps, les fleurs poussent.', 'les fleurs', ['Au printemps', 'poussent']], ['Le pompier éteint le feu.', 'Le pompier', ['le feu', 'éteint']]);
  CE_HOMO2.push(['Mes parents … acheté une maison.', 'ont', ['on'], '« Mes parents avaient acheté » : ont.'], ['Demain, … ira à la piscine.', 'on', ['ont'], '« Demain, il ira à la piscine » : on.'], ['Les chats … faim.', 'ont', ['on'], '« Les chats avaient faim » : ont.'], ['Dis-moi … tu vas.', 'où', ['ou'], 'Il s\'agit d\'un lieu : où.'], ['Tu veux une pomme … une poire ?', 'ou', ['où'], '« Ou bien une poire » : ou.'], ['Le jardin … poussent les tomates est derrière la maison.', 'où', ['ou'], 'On parle d\'un lieu : où.']);
  CE_AFFIXES.push(['Le contraire de « lisible » :', 'illisible', ['délisible', 'relisible'], 'Le préfixe il- (devant un l) veut dire « pas » : illisible.'], ['Chauffer à nouveau :', 'réchauffer', ['déchauffer', 'inchauffer'], 'Ré- (ou re-) veut dire « encore une fois » : réchauffer.'], ['Le contraire de « boucher » (une bouteille) :', 'déboucher', ['reboucher', 'imboucher'], 'Dé- défait l\'action : déboucher.'], ['Une petite maison :', 'une maisonnette', ['une maisonniste', 'une maisonnage'], 'Le suffixe -ette veut dire « petit » : maisonnette.'], ['Celui qui joue du piano :', 'le pianiste', ['le pianier', 'le pianette'], 'Le suffixe -iste désigne celui qui pratique : pianiste.'], ['Le petit de l\'âne :', 'l\'ânon', ['l\'ânier', 'l\'ânette'], 'Le suffixe -on peut désigner un petit : ânon, chaton, ourson.']);
  CE_TEMPS.push(['L\'an dernier, j\'étais au CP.', 0, 'L\'an dernier : c\'est passé.'], ['Bientôt, ce sera Noël.', 2, 'Bientôt : ce n\'est pas encore arrivé.'], ['Aujourd\'hui, nous faisons de la peinture.', 1, 'Aujourd\'hui : c\'est le présent.'], ['Il y a très longtemps, les dinosaures vivaient sur Terre.', 0, 'Il y a très longtemps : c\'est passé.'], ['L\'année prochaine, j\'aurai huit ans.', 2, 'L\'année prochaine : c\'est le futur.'], ['Chut, la pluie tombe sur le toit.', 1, 'Ça se passe maintenant : le présent.']);

  /* ---------- Plus de questions, 2e vague (07/12/2026) : programme de français des cycles 2 et 3 (2025) ---------- */
  CE_LIRE1.push(['Lou a planté une graine de tournesol. Chaque jour, elle l\'arrose. Au bout d\'une semaine, une petite pousse verte sort de la terre.', 'Qu\'a planté Lou ?', 'une graine de tournesol', ['un arbre', 'une carotte']],
    ['Le facteur apporte un gros colis. Dedans, Nina trouve un puzzle de mille pièces.', 'Que trouve Nina dans le colis ?', 'un puzzle', ['une poupée', 'un ballon']],
    ['Après la récréation, Adam a les mains sales. Il va les laver avec du savon avant le repas.', 'Quand Adam se lave-t-il les mains ?', 'avant le repas', ['avant la récréation', 'le soir']],
    ['Mila promène son chien Biscuit au parc. Biscuit court après les pigeons, mais il n\'en attrape aucun.', 'Comment s\'appelle le chien ?', 'Biscuit', ['Mila', 'Caramel']],
    ['Le dimanche, Papi et Arthur vont à la pêche au bord de l\'étang. Arthur attrape deux poissons.', 'Combien de poissons Arthur attrape-t-il ?', 'deux', ['un', 'trois']],
    ['Emma a froid. Elle met son manteau, son écharpe et son bonnet avant de sortir.', 'Pourquoi Emma met-elle son manteau ?', 'parce qu\'elle a froid', ['parce qu\'il fait chaud', 'parce qu\'elle va dormir']],
    ['La maîtresse lit une histoire de dragon. Les élèves écoutent sans faire de bruit.', 'Que fait la maîtresse ?', 'elle lit une histoire', ['elle chante', 'elle dessine un dragon']],
    ['Rayan a mis la table : les assiettes, les verres et les fourchettes. Il a oublié les couteaux.', 'Qu\'a oublié Rayan ?', 'les couteaux', ['les verres', 'les assiettes']],
    ['Le petit chat grimpe dans le cerisier, mais il n\'arrive plus à descendre. Les pompiers viennent le chercher avec une grande échelle.', 'Qui vient chercher le petit chat ?', 'les pompiers', ['le facteur', 'le boulanger']]);
  CE_LIRE2.push(['Adam ouvre son parapluie et saute dans toutes les flaques avec ses bottes jaunes.', 'Quel temps fait-il ?', 'il pleut', ['il fait très chaud', 'il neige']],
    ['Nina regarde le panneau : le train pour Paris a une heure de retard. Elle soupire et s\'assoit sur un banc.', 'Où se trouve Nina ?', 'à la gare', ['à la piscine', 'à l\'école']],
    ['Quand Mila est entrée dans la cuisine, ça sentait bon le chocolat. Sur la table, il y avait un moule encore chaud.', 'Qu\'a-t-on sans doute préparé ?', 'un gâteau au chocolat', ['une soupe de légumes', 'une salade']],
    ['Arthur a révisé ses tables tous les soirs. Ce matin, il a eu toutes les réponses justes à l\'évaluation.', 'Pourquoi Arthur a-t-il tout réussi ?', 'il a bien révisé', ['il a eu de la chance', 'il a copié sur son voisin']],
    ['Le chien remue la queue et court vers la porte : il a entendu la voiture de Papa.', 'Comment se sent le chien ?', 'content', ['triste', 'en colère']],
    ['Lou enfile son pyjama, se brosse les dents et éteint la lumière.', 'Que va faire Lou ?', 'dormir', ['aller à l\'école', 'prendre son petit déjeuner']],
    ['Les pompiers sortent la grande échelle. De la fumée noire sort par la fenêtre du deuxième étage.', 'Pourquoi les pompiers sont-ils venus ?', 'parce qu\'il y a un incendie', ['parce que c\'est un anniversaire', 'parce qu\'il neige']],
    ['Rayan a les genoux tout rouges et son pantalon est déchiré. Son vélo est couché sur le trottoir.', 'Qu\'est-il arrivé à Rayan ?', 'il est tombé de vélo', ['il a gagné une course', 'il a fait du ski']],
    ['Emma tend son assiette vide : « Encore un peu, s\'il te plaît ! » Mamie sourit.', 'Que pense Emma du plat de Mamie ?', 'elle le trouve bon', ['elle le trouve mauvais', 'elle n\'a pas faim']]);
  CE_GENERIQUES.push(['vache, cochon, mouton, chèvre', 'des animaux de la ferme', ['des insectes', 'des oiseaux']],
    ['janvier, mars, juin, octobre', 'des mois', ['des jours', 'des saisons']],
    ['casserole, poêle, louche, passoire', 'des ustensiles de cuisine', ['des outils de jardin', 'des meubles']],
    ['bonnet, écharpe, gants, manteau', 'des vêtements', ['des chaussures', 'des jouets']],
    ['triangle, carré, cercle, rectangle', 'des figures', ['des nombres', 'des couleurs']],
    ['nez, bouche, oreille, œil', 'des parties du visage', ['des parties de la main', 'des outils']],
    ['France, Italie, Espagne, Allemagne', 'des pays', ['des villes', 'des fleuves']],
    ['Seine, Loire, Rhône, Garonne', 'des fleuves', ['des montagnes', 'des pays']],
    ['bottes, baskets, sandales, chaussons', 'des chaussures', ['des chapeaux', 'des meubles']]);
  CDN.push(['La niche du chien est derrière la maison.', 'du chien', ['La niche', 'la maison'], 'niche'],
    ['Il a acheté un pot de confiture.', 'de confiture', ['un pot', 'Il a acheté'], 'pot'],
    ['Le toit de la maison est rouge.', 'de la maison', ['Le toit', 'est rouge'], 'toit'],
    ['Nous prenons le train de nuit.', 'de nuit', ['le train', 'Nous prenons'], 'train'],
    ['Elle a perdu sa bague en or.', 'en or', ['sa bague', 'Elle a perdu'], 'bague'],
    ['La cour de l\'école est grande.', 'de l\'école', ['La cour', 'est grande'], 'cour'],
    ['Mon oncle a une moto à trois roues.', 'à trois roues', ['une moto', 'Mon oncle'], 'moto'],
    ['Les élèves de la classe chantent.', 'de la classe', ['Les élèves', 'chantent'], 'élèves'],
    ['J\'aime la soupe de légumes.', 'de légumes', ['la soupe', 'J\'aime'], 'soupe']);
  SUJ_INV.push(['Dans la mare <mark>nagent</mark> des canards.', 'des canards', ['la mare', 'nagent'] ],
    ['« Quelle chance ! » <mark>s\'exclama</mark> Inès.', 'Inès', ['Quelle chance', 'chance']],
    ['Que <mark>cherche</mark> ce chien ?', 'ce chien', ['que', 'cherche']],
    ['Au sommet de la montagne <mark>brille</mark> la neige.', 'la neige', ['la montagne', 'sommet']],
    ['<mark>Partez</mark>-vous en vacances ?', 'vous', ['vacances', 'en vacances']],
    ['Sur la table <mark>attendent</mark> les cadeaux.', 'les cadeaux', ['la table', 'attendent']],
    ['« Silence ! » <mark>ordonna</mark> le capitaine.', 'le capitaine', ['Silence', 'ordonna']],
    ['Où <mark>dorment</mark> les chauves-souris ?', 'les chauves-souris', ['où', 'dorment']],
    ['Dans le ciel <mark>passe</mark> un avion.', 'un avion', ['le ciel', 'passe']]);
  CONTRAIRES_CP.push(['lourd', 'léger', ['gros', 'grand']],
    ['dur', 'mou', ['sec', 'fort']],
    ['jeune', 'vieux', ['petit', 'gentil']],
    ['rire', 'pleurer', ['chanter', 'parler']],
    ['dessus', 'dessous', ['devant', 'dedans']],
    ['tôt', 'tard', ['vite', 'bien']],
    ['long', 'court', ['grand', 'fin']],
    ['facile', 'difficile', ['rapide', 'joli']],
    ['avant', 'après', ['devant', 'pendant']]);
  EN_Y.push(['Nous parlons <mark>de ce film</mark>.', 'en', 'Nous en parlons.'],
    ['Je retourne <mark>en Bretagne</mark> cet été.', 'y', 'J\'y retourne cet été.'],
    ['Il prend <mark>du pain</mark>.', 'en', 'Il en prend.'],
    ['Tu crois <mark>à cette histoire</mark> ?', 'y', 'Tu y crois ?'],
    ['Elle achète <mark>deux baguettes</mark>.', 'en', 'Elle en achète deux.'],
    ['Nous restons <mark>chez nous</mark> ce soir.', 'y', 'Nous y restons ce soir.'],
    ['Ils rêvent <mark>de ce voyage</mark>.', 'en', 'Ils en rêvent.'],
    ['Je pense souvent <mark>à mes vacances</mark>.', 'y', 'J\'y pense souvent.'],
    ['Vous sortez <mark>de la piscine</mark>.', 'en', 'Vous en sortez.']);
  PH_CX.push(['Le boulanger prépare le pain.', 's', 'prépare'],
    ['Nous avons visité un château.', 's', 'avons visité'],
    ['Mon frère adore les dinosaures.', 's', 'adore'],
    ['Les oiseaux partent vers le sud à l\'automne.', 's', 'partent'],
    ['Je lis un livre pendant que mon père cuisine.', 'c', 'lis, cuisine'],
    ['Le chien aboie car il a entendu un bruit.', 'c', 'aboie, a entendu'],
    ['Quand il neige, les enfants font des bonshommes de neige.', 'c', 'neige, font'],
    ['La fleur que tu as cueillie sent bon.', 'c', 'as cueillie, sent'],
    ['Il a faim, mais le repas n\'est pas prêt.', 'c', 'a, est']);
  CE_PLURIEL.push(['un cadeau → des …', 'cadeaux', ['cadeaus', 'cadeau'], 'Les noms en -eau prennent un x : des cadeaux.'],
    ['un neveu → des …', 'neveux', ['neveus', 'neveu'], 'Les noms en -eu prennent un x : des neveux.'],
    ['une voix → des …', 'voix', ['voixs', 'voixes'], 'Le nom se termine déjà par x : il ne change pas.'],
    ['un pays → des …', 'pays', ['payss', 'payes'], 'Le nom se termine déjà par s : il ne change pas.'],
    ['une maison → des …', 'maisons', ['maison', 'maisonx'], 'On ajoute un s : des maisons.'],
    ['un rideau → des …', 'rideaux', ['rideaus', 'rideau'], 'Les noms en -eau prennent un x : des rideaux.'],
    ['un vélo → des …', 'vélos', ['vélo', 'vélox'], 'On ajoute un s : des vélos.'],
    ['une croix → des …', 'croix', ['croixs', 'croixes'], 'Le nom se termine déjà par x : il ne change pas.']);
  MOTS_OUTILS.push(['et', ['en', 'te', 'un']],
    ['ou', ['on', 'vous', 'loup']],
    ['par', ['pas', 'pour', 'car']],
    ['car', ['par', 'cor', 'cri']],
    ['aussi', ['assis', 'ainsi', 'souci']],
    ['encore', ['enfin', 'corde', 'alors']],
    ['alors', ['dehors', 'aussi', 'lors']],
    ['toujours', ['jours', 'tous', 'tambour']]);
  CE_SYNONYMES.push(['rapide = …', 'vite', ['lent', 'gros']],
    ['un bateau = …', 'un navire', ['un avion', 'un camion']],
    ['parler = …', 'bavarder', ['écouter', 'courir']],
    ['grand = …', 'immense', ['minuscule', 'court']],
    ['effrayé = …', 'apeuré', ['joyeux', 'courageux']],
    ['un chemin = …', 'un sentier', ['un toit', 'un pont']],
    ['dormir = …', 'sommeiller', ['manger', 'sauter']],
    ['réparer = …', 'arranger', ['casser', 'perdre']]);
  PHRASES.push(['Le chat dort dans le panier.', '🐱🧺', ['🐶🧺', '🐱🥛', '🐭🧺']],
    ['La fille fait du ski.', '👧⛷️', ['👦⛷️', '👧🚲', '👧🏊']],
    ['Le garçon mange une glace.', '👦🍦', ['👧🍦', '👦🍎', '👦🍕']],
    ['La poule pond un œuf.', '🐔🥚', ['🦆🥚', '🐔🌽', '🐮🥚']],
    ['Le cheval saute la barrière.', '🐴🚧', ['🐄🚧', '🐴🥕', '🐶🚧']],
    ['Le chien mange un os.', '🐶🦴', ['🐱🦴', '🐶⚽', '🐭🦴']],
    ['La grenouille saute dans la mare.', '🐸💧', ['🐟💧', '🐸🌳', '🐰💧']],
    ['Maman lit un livre.', '👩📖', ['👨📖', '👩🚲', '👶📖']]);
  PONCT.push(['Que fais-tu ce soir', '?', ['.', '!'], 'On pose une question : point d\'interrogation.'],
    ['Le soleil se couche derrière la colline', '.', ['?', '!'], 'Une phrase qui raconte : un point.'],
    ['Quel beau dessin', '!', ['.', '?'], 'On exprime l\'émerveillement : point d\'exclamation.'],
    ['Est-ce que tu aimes les épinards', '?', ['.', '!'], 'On pose une question : point d\'interrogation.'],
    ['Mon frère joue au football le samedi', '.', ['?', '!'], 'Une phrase qui raconte : un point.'],
    ['Ouf, nous sommes arrivés à temps', '!', ['.', '?'], 'On exprime le soulagement : point d\'exclamation.'],
    ['Où as-tu rangé tes chaussures', '?', ['.', '!'], 'On pose une question : point d\'interrogation.']);
  /* ---------- Plus de questions, 3e vague (07/12/2026) : programme de français des cycles 2 et 3 (2025) ---------- */
  UNUNE.push(["🦁", "lion", "un"],
    ["🍓", "fraise", "une"],
    ["🐦🐦🐦", "oiseaux", "des"],
    ["🌳", "arbre", "un"],
    ["🐝", "abeille", "une"],
    ["🚀", "fusée", "une"],
    ["🦆🦆🦆", "canards", "des"],
    ["🎁", "cadeau", "un"],
    ["🐢", "tortue", "une"]);
  NOMBRE.push(["un cheval", "singulier", ["pluriel"], "Un : un seul."],
    ["mon ami", "singulier", ["pluriel"], "Mon : un seul."],
    ["leurs jouets", "pluriel", ["singulier"], "Leurs : plusieurs, et le s de jouets."],
    ["la noix", "singulier", ["pluriel"], "La : une seule (noix finit par x même au singulier !)."],
    ["des noix", "pluriel", ["singulier"], "Des : plusieurs. Ici, c'est le déterminant qui le dit."],
    ["cinq pommes", "pluriel", ["singulier"], "Cinq : plusieurs."],
    ["ce crayon", "singulier", ["pluriel"], "Ce : un seul."],
    ["vos chaussures", "pluriel", ["singulier"], "Vos : plusieurs."],
    ["sa poupée", "singulier", ["pluriel"], "Sa : une seule."]);
  HOMO_CE2.push(["Mon frère … un nouveau vélo.", "a", ["à"], "Mon frère avait un nouveau vélo : a (verbe avoir)."],
    ["Nous allons … la piscine.", "à", ["a"], "On ne peut pas dire « avait » : à."],
    ["La soupe … trop chaude.", "est", ["et"], "La soupe était trop chaude : est."],
    ["Le chat … le chien dorment.", "et", ["est"], "Le chat et puis le chien : et."],
    ["Mes parents … fatigués.", "sont", ["son"], "Ils étaient fatigués : sont."],
    ["Léa range … cahier.", "son", ["sont"], "Le sien : son."],
    ["Papa … une moustache.", "a", ["à"], "Papa avait une moustache : a."],
    ["Il joue … la marelle.", "à", ["a"], "On ne peut pas dire « avait » : à."],
    ["Le gâteau … délicieux.", "est", ["et"], "Le gâteau était délicieux : est."]);
  TYPES.push(["Quelle heure est-il ?", "interrogative", ["déclarative", "exclamative", "injonctive (un ordre)"], "Elle pose une question et finit par « ? »."],
    ["Prends ton goûter.", "injonctive (un ordre)", ["déclarative", "interrogative", "exclamative"], "Elle donne un ordre ou un conseil ; le verbe est souvent au début."],
    ["Le chat dort au soleil.", "déclarative", ["interrogative", "exclamative", "injonctive (un ordre)"], "Elle raconte ou donne une information, et finit par un point."],
    ["Quel froid il fait !", "exclamative", ["déclarative", "interrogative", "injonctive (un ordre)"], "Elle exprime une émotion et finit par « ! »."],
    ["Combien de crayons as-tu ?", "interrogative", ["déclarative", "exclamative", "injonctive (un ordre)"], "Elle pose une question et finit par « ? »."],
    ["Range tes chaussures dans le placard.", "injonctive (un ordre)", ["déclarative", "interrogative", "exclamative"], "Elle donne un ordre ou un conseil ; le verbe est souvent au début."],
    ["Ma grand-mère habite à Lyon.", "déclarative", ["interrogative", "exclamative", "injonctive (un ordre)"], "Elle raconte ou donne une information, et finit par un point."],
    ["Comme ce gâteau est bon !", "exclamative", ["déclarative", "interrogative", "injonctive (un ordre)"], "Elle exprime une émotion et finit par « ! »."]);
  SYN.push(["rapide", "lent", "con", ["vif", "pressé", "agile"]],
    ["triste", "malheureux", "syn", ["joyeux", "gai", "content"]],
    ["début", "fin", "con", ["départ", "commencement", "entrée"]],
    ["bavarder", "discuter", "syn", ["se taire", "écouter", "dormir"]],
    ["fort", "faible", "con", ["puissant", "costaud", "solide"]],
    ["briser", "casser", "syn", ["réparer", "coller", "construire"]],
    ["acheter", "vendre", "con", ["payer", "acquérir", "choisir"]],
    ["calme", "tranquille", "syn", ["agité", "bruyant", "nerveux"]],
    ["présent", "absent", "con", ["là", "ici", "proche"]]);
  PQP.push(["Nous (arriver) … en retard.", "étions arrivés", ["sommes arrivés", "arrivions", "arriverons"]],
    ["Tu (finir) … ton dessin.", "avais fini", ["as fini", "finissais", "finiras"]],
    ["Mes sœurs (sortir) … dans le jardin.", "étaient sorties", ["sont sorties", "sortaient", "sortiront"]],
    ["Le chien (manger) … sa pâtée.", "avait mangé", ["a mangé", "mangeait", "mangera"]],
    ["Vous (prendre) … le train.", "aviez pris", ["avez pris", "preniez", "prendrez"]],
    ["Ils (voir) … un arc-en-ciel.", "avaient vu", ["ont vu", "voyaient", "verront"]],
    ["Ma mère (partir) … très tôt.", "était partie", ["est partie", "partait", "partira"]],
    ["Lucie (entendre) … un bruit étrange.", "avait entendu", ["a entendu", "entendait", "entendra"]],
    ["Les touristes (venir) … de loin.", "étaient venus", ["sont venus", "venaient", "viendront"]]);
  CC_SENS.push(["<mark>Le dimanche</mark>, nous allons chez Mamie.", "t"],
    ["Le lapin se cache <mark>derrière la haie</mark>.", "l"],
    ["Elle tremble <mark>de froid</mark>.", "c"],
    ["Il range sa chambre <mark>avec soin</mark>.", "m"],
    ["<mark>Après le repas</mark>, nous jouons aux cartes.", "t"],
    ["Les canards nagent <mark>sur l'étang</mark>.", "l"],
    ["<mark>À cause du verglas</mark>, la route est fermée.", "c"],
    ["Le chat avance <mark>sans bruit</mark>.", "m"]);
  DICO_ABR.push(["prép.", "préposition"],
    ["pron.", "pronom"],
    ["conj.", "conjonction"],
    ["inv.", "invariable"],
    ["fam.", "familier"],
    ["ex.", "exemple"]);
  DICO_ORDRE.push(["lapin", "lampe", "lavabo", "lacet"],
    ["soleil", "sorcier", "sortie", "sommet"],
    ["bateau", "balle", "banane", "baguette"],
    ["fromage", "frite", "fraise", "frapper"]);
  CE_SUJETS.push(["La poule picore des graines.", "La poule", ["des graines", "picore"]],
    ["Mes cousins arrivent demain.", "Mes cousins", ["demain", "arrivent"]],
    ["Le maître lit une histoire.", "Le maître", ["une histoire", "lit"]],
    ["Je dessine un soleil.", "Je", ["un soleil", "dessine"]],
    ["Dans la mare, les grenouilles coassent.", "les grenouilles", ["Dans la mare", "coassent"]],
    ["Le petit chat boit du lait.", "Le petit chat", ["du lait", "boit"]],
    ["Ce soir, Mamie raconte une histoire.", "Mamie", ["Ce soir", "une histoire"]],
    ["Les pompiers arrivent vite.", "Les pompiers", ["vite", "arrivent"]]);
  CE_HOMO2.push(["Mes amis … un chat roux.", "ont", ["on"], "« Mes amis avaient un chat roux » : ont."],
    ["À la récréation, … joue à chat.", "on", ["ont"], "« À la récréation, il joue à chat » : on."],
    ["Les oiseaux … construit un nid.", "ont", ["on"], "« Les oiseaux avaient construit » : ont."],
    ["… a gagné le match !", "On", ["Ont"], "On peut dire « il a gagné le match » : c'est le pronom on."],
    ["Tu veux du riz … des pâtes ?", "ou", ["où"], "« Ou bien des pâtes » : ou."],
    ["… sont mes chaussons ?", "Où", ["Ou"], "Où pose une question sur le lieu : avec un accent."],
    ["Je cherche la maison … habite Léo.", "où", ["ou"], "On parle d'un lieu : où."],
    ["Il viendra à pied … à vélo.", "ou", ["où"], "« Ou bien à vélo » : ou."]);
  CE_PRONOMS.push(["<mark>Le boulanger</mark> fait du pain.", "Il", ["Elle", "Ils"], "Le boulanger : un seul, au masculin."],
    ["<mark>Les poules</mark> picorent.", "Elles", ["Ils", "Elle"], "Les poules : plusieurs, au féminin."],
    ["<mark>Mon frère et moi</mark> regardons un film.", "Nous", ["Ils", "Vous"], "Mon frère et moi : je suis dedans, on dit « nous »."],
    ["<mark>Ton amie et toi</mark> chantez fort.", "Vous", ["Elles", "Nous"], "Ton amie et toi : on dit « vous »."],
    ["<mark>La lune</mark> brille.", "Elle", ["Il", "Elles"], "La lune : une seule, au féminin."],
    ["<mark>Les camions</mark> roulent.", "Ils", ["Elles", "Il"], "Les camions : plusieurs, au masculin."],
    ["<mark>Hugo et Lina</mark> dessinent.", "Ils", ["Elles", "Nous"], "Hugo et Lina : un garçon et une fille, on dit « ils »."],
    ["<mark>Ma tante</mark> conduit le bus.", "Elle", ["Il", "Elles"], "Ma tante : une seule, au féminin."]);
  CE_AFFIXES.push(["Le contraire de « heureux » :", "malheureux", ["déheureux", "inheureux"], "Le préfixe mal- veut dire « pas » : malheureux."],
    ["Le contraire de « patient » :", "impatient", ["dépatient", "repatient"], "Im- (devant un p) veut dire « pas » : impatient."],
    ["Le contraire de « ranger » :", "déranger", ["reranger", "inranger"], "Dé- défait l'action : déranger."],
    ["Écrire à nouveau :", "réécrire", ["déécrire", "inécrire"], "Ré- veut dire « encore une fois » : réécrire."],
    ["Le petit du lion :", "le lionceau", ["le lionnier", "le lionnage"], "Le suffixe -eau peut désigner un petit : lionceau, éléphanteau."],
    ["Une petite cloche :", "une clochette", ["une clochiste", "une clochage"], "Le suffixe -ette veut dire « petit » : clochette."],
    ["Celui qui fait des gâteaux :", "le pâtissier", ["le pâtissette", "le pâtissiste"], "Le suffixe -ier désigne un métier : pâtissier, pompier."],
    ["Celui qui joue de la guitare :", "le guitariste", ["le guitarier", "le guitarette"], "Le suffixe -iste désigne celui qui pratique : guitariste."]);
  FAMILLES.push(["chat", "chaton, chatte, chatière", "château", ["chaton", "chatière"]],
    ["main", "manuel, manier, manucure", "matin", ["manuel", "manucure"]],
    ["roi", "royaume, royal, royauté", "roue", ["royaume", "royal"]],
    ["glace", "glacier, glaçon, glacial", "glisser", ["glaçon", "glacier"]],
    ["sable", "sablier, sablé, ensabler", "sabot", ["sablier", "ensabler"]],
    ["porte", "portail, portière, portier", "portrait", ["portail", "portière"]],
    ["école", "écolier, scolaire", "écorce", ["écolier", "scolaire"]],
    ["soleil", "ensoleillé, solaire", "solide", ["ensoleillé", "solaire"]]);
  CE_TEMPS.push(["Avant-hier, nous avons fait un gâteau.", 0, "Avant-hier : c'est passé."],
    ["Après-demain, nous irons au cinéma.", 2, "Après-demain : ce n'est pas encore arrivé."],
    ["Écoute, le bébé rit !", 1, "Ça se passe maintenant : le présent."],
    ["Le mois dernier, j'ai perdu une dent.", 0, "Le mois dernier : c'est passé."],
    ["L'été prochain, nous partirons à la montagne.", 2, "L'été prochain : c'est le futur."],
    ["En ce moment, Papa fait la vaisselle.", 1, "En ce moment : c'est le présent."],
    ["Quand j'étais bébé, je dormais beaucoup.", 0, "Quand j'étais bébé : c'est passé."],
    ["Un jour, je serai astronaute.", 2, "Un jour, plus tard : c'est le futur."]);
  SONS_CE1.push(["un rai…in (fruit)", "s", ["ss", "z"], "Entre deux voyelles, un seul s fait [z] : raisin."],
    ["un …ilet", "g", ["gu", "j"], "Devant i, le g fait [j] : gilet."],
    ["une …êpe", "gu", ["g", "j"], "Devant ê, il faut gu pour faire [g] : guêpe."],
    ["un …ollier", "c", ["ç", "k"], "Devant o, le c fait [k] : collier."],
    ["une chau…ette", "ss", ["s", "c"], "Entre deux voyelles, il faut ss pour faire [s] : chaussette."],
    ["une chai…e", "s", ["ss", "z"], "Entre deux voyelles, un seul s fait [z] : chaise."],
    ["un …ant (pour la main)", "g", ["gu", "j"], "Devant a, le g fait [g] : gant."],
    ["une o…bre", "m", ["n"], "Devant b, on écrit m : ombre."],
    ["un ma…teau", "n", ["m"], "Devant t, on écrit n : manteau."]);
  FEMININ.push(["un marchand → une …", "marchande", ["marchandesse", "marchante"], "On ajoute un e."],
    ["un lycéen → une …", "lycéenne", ["lycéene", "lycéenesse"], "-en devient -enne."],
    ["un nageur → une …", "nageuse", ["nagerice", "nageure"], "-eur devient souvent -euse."],
    ["un éducateur → une …", "éducatrice", ["éducateuse", "éducateure"], "-teur devient souvent -trice."],
    ["un ogre → une …", "ogresse", ["ogrette", "ogreuse"], "-esse : ogresse, princesse."],
    ["un neveu → une …", "nièce", ["neveuse", "neveue"], "Mot différent : nièce."],
    ["un cerf → une …", "biche", ["cerfe", "cerve"], "Mot différent : biche."],
    ["un veuf → une …", "veuve", ["veufe", "veuffe"], "-f devient -ve."],
    ["un gardien → une …", "gardienne", ["gardiene", "gardienesse"], "-ien devient -ienne."]);
  SUJETS.push(["Sur le toit miaule un chat.", "miaule", "un chat", ["le toit", "Sur le toit", "toit"]],
    ["Mes parents et moi partons en vacances.", "partons", "Mes parents et moi", ["en vacances", "moi", "Mes parents"]],
    ["Chaque hiver, les hirondelles partent vers l'Afrique.", "partent", "les hirondelles", ["Chaque hiver", "l'Afrique", "vers l'Afrique"]],
    ["Le gardien du musée ferme les portes.", "ferme", "Le gardien du musée", ["le musée", "les portes", "ferme"]],
    ["Tu prépares ton cartable.", "prépares", "Tu", ["ton cartable", "cartable", "prépares"]],
    ["Dans la classe entrent les élèves.", "entrent", "les élèves", ["la classe", "Dans la classe", "classe"]],
    ["Les feuilles de l'arbre tombent.", "tombent", "Les feuilles de l'arbre", ["l'arbre", "de l'arbre", "tombent"]],
    ["Léo et sa sœur mangent des crêpes.", "mangent", "Léo et sa sœur", ["sa sœur", "Léo", "des crêpes"]]);
  MOTS_INTERRO.push(["… pars-tu en vacances ? — En juillet.", "Quand", ["Où", "Qui", "Combien"]],
    ["… coûte ce livre ? — Dix euros.", "Combien", ["Comment", "Qui", "Où"]],
    ["… est ta couleur préférée ? — Le vert.", "Quelle", ["Quel", "Qui", "Où"]],
    ["… t'a offert ce cadeau ? — Ma tante.", "Qui", ["Où", "Quand", "Comment"]],
    ["… ris-tu ? — Parce que ce film est drôle.", "Pourquoi", ["Où", "Qui", "Combien"]]);
  ESTCEQUE.push(["Il fait froid.", "Est-ce qu'il fait froid ?", ["Est-ce que il fait froid ?", "Est ce qu'il fait froid ?", "Est-ce qu'il fait froid."]],
    ["Les enfants dorment.", "Est-ce que les enfants dorment ?", ["Est ce que les enfants dorment ?", "Est-ce que les enfants dorment.", "Est-ce les enfants dorment ?"]],
    ["On va au cinéma.", "Est-ce qu'on va au cinéma ?", ["Est-ce que on va au cinéma ?", "Est ce qu'on va au cinéma ?", "Est-ce qu'on va au cinéma."]]);
  INTERRO.push(["Elle a un chat.", "A-t-elle un chat ?", ["A-elle un chat ?", "At-elle un chat ?", "Elle a-t-elle un chat ?"]],
    ["Tu aimes la musique.", "Aimes-tu la musique ?", ["Aimes tu la musique ?", "Tu aimes-tu la musique ?", "Aimes-tu la musique."]],
    ["Il regarde la télévision.", "Regarde-t-il la télévision ?", ["Regarde-il la télévision ?", "Regarde t il la télévision ?", "Il regarde-t-il la télévision ?"]]);
  DERIVES.push(["sage → …", "sagement", ["sagment", "sagemment"], "Sage + -ment."],
    ["fier → …", "fièrement", ["fierment", "fiermant"], "Féminin « fière » + -ment."],
    ["bruyant → …", "bruyamment", ["bruyantment", "bruyemment"], "Adjectifs en -ant : -amment."],
    ["évident → …", "évidemment", ["évidentment", "évidamment"], "Adjectifs en -ent : -emment."],
    ["poli → …", "poliment", ["polliment", "polilement"], "Après une voyelle, on ajoute -ment au masculin : poliment, vraiment."],
    ["anti- dans « antivol » veut dire…", "contre", ["avant", "de nouveau"], "Anti- : contre (antivol, antibruit)."],
    ["sous- dans « sous-marin » veut dire…", "en dessous", ["au-dessus", "avant"], "Sous- : en dessous (sous-marin, sous-sol)."],
    ["-ière dans « théière » veut dire…", "le récipient", ["petit", "le contraire"], "-ière : un récipient (théière, salière)."]);
  ATTRIBUT.push(["Le chat paraît <mark>malade</mark>.", "attribut du sujet"],
    ["Mes voisins sont <mark>très gentils</mark>.", "attribut du sujet"],
    ["Ce garçon deviendra <mark>pilote</mark>.", "attribut du sujet"],
    ["Nous avons un <mark>beau</mark> jardin.", "épithète"],
    ["Elle mange une soupe <mark>chaude</mark>.", "épithète"],
    ["Les feuilles <mark>jaunes</mark> tombent.", "épithète"],
    ["Le chien ronge <mark>un vieil os</mark>.", "COD"],
    ["Tom ouvre <mark>la fenêtre</mark>.", "COD"]);
  PH_ECRITE.push("Le soleil brille.",
    "Léa chante.",
    "Le bébé dort.",
    "Papa conduit la voiture.",
    "Le canard nage.",
    "Tom aime les pommes.",
    "La vache mange.",
    "Nina lit un livre.");
  RIMES.push([["🦁", "lion"], ["🎈", "ballon"], [["🐮", "vache"], ["⭐", "étoile"]]],
    [["🐦", "oiseau"], ["🎩", "chapeau"], [["🐱", "chat"], ["🌙", "lune"]]],
    [["🐢", "tortue"], ["🥬", "laitue"], [["🐶", "chien"], ["🚲", "vélo"]]],
    [["🐛", "chenille"], ["👧", "fille"], [["🐮", "vache"], ["🌸", "fleur"]]],
    [["🐍", "serpent"], ["🦷", "dent"], [["🐔", "poule"], ["🍎", "pomme"]]],
    [["🌧️", "pluie"], ["🐭", "souris"], [["🚂", "train"], ["🐟", "poisson"]]],
    [["🐷", "cochon"], ["🍬", "bonbon"], [["🌙", "lune"], ["🐱", "chat"]]],
    [["👑", "roi"], ["☝️", "doigt"], [["🐮", "vache"], ["🌸", "fleur"]]],
    [["🧦", "chaussette"], ["🍴", "fourchette"], [["🐶", "chien"], ["🚲", "vélo"]]]);
  COMPRENDRE.push(["Tom a un vélo vert. Il roule dans le parc.", "De quelle couleur est le vélo ?", "vert", ["rouge", "bleu"]],
    ["Lola mange une glace à la fraise.", "Que mange Lola ?", "une glace", ["un gâteau", "une pomme"]],
    ["Le chien dort dans sa niche.", "Où dort le chien ?", "dans sa niche", ["sur le canapé", "sous la table"]],
    ["Papi a quatre poules.", "Combien de poules a Papi ?", "quatre", ["deux", "cinq"]],
    ["Ce matin, Lina va à la piscine avec son papa.", "Avec qui Lina va-t-elle à la piscine ?", "avec son papa", ["avec sa maman", "toute seule"]],
    ["Le petit chat a peur de l'orage.", "Qu'est-ce qui fait peur au petit chat ?", "l'orage", ["le chien", "la nuit"]],
    ["Malo a mal aux dents. Il va chez le dentiste.", "Chez qui va Malo ?", "chez le dentiste", ["chez le boulanger", "chez le coiffeur"]],
    ["Il fait chaud. Les enfants jouent dans l'eau.", "Quel temps fait-il ?", "il fait chaud", ["il pleut", "il neige"]]);
  FONCTIONS.push(["<mark>Le facteur</mark> apporte une lettre.", "sujet"],
    ["Le facteur apporte <mark>une lettre</mark>.", "COD"],
    ["Nous rêvons <mark>de la mer</mark>.", "COI"],
    ["Elle obéit <mark>à ses parents</mark>.", "COI"],
    ["<mark>Hier soir</mark>, nous avons vu un film.", "complément circonstanciel"],
    ["Les oiseaux chantent <mark>dans les arbres</mark>.", "complément circonstanciel"],
    ["<mark>Mes cousins</mark> arrivent demain.", "sujet"],
    ["Mamie tricote <mark>une écharpe</mark>.", "COD"]);

  /* ---------- corrections animées (08/12/2026, Matthieu : « des animations qui permettent de mieux comprendre ») ---------- */
  (function () {
    if (typeof document === 'undefined' || document.getElementById('an-css')) return;
    var st = document.createElement('style'); st.id = 'an-css';
    st.textContent = '.an{display:flex;flex-wrap:wrap;justify-content:center;align-items:flex-end;gap:6px 8px;margin:10px auto 6px;font-size:clamp(22px,6vw,30px);line-height:1.2}'
      + '.an .rg{width:100%;height:0}.an .ln{display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:6px;width:100%}'
      + '.an .it{display:inline-block;position:relative;opacity:0;animation:an-pop .35s ease-out forwards}'
      + '.an .it i{position:absolute;right:-8px;top:-10px;font-style:normal;font-size:11px;font-weight:700;background:#3b82f6;color:#fff;border-radius:9px;padding:0 5px;line-height:17px;font-family:system-ui,sans-serif}'
      + '.an .it.out{opacity:1;text-decoration:line-through;text-decoration-color:#ef476f;animation:an-out .5s ease-in forwards}'
      + '.an .tu{display:inline-block;padding:4px 9px;border-radius:9px;background:#e0f2fe;border:2px solid #38bdf8;font:700 18px system-ui,sans-serif;color:#0c4a6e}'
      + '.an .tu.hi{background:#ffd166;border-color:#f59e0b;color:#7c2d12}.an .tu.bl{background:#dbeafe;border-color:#2563eb}'
      + '.an mark{background:#ffd166;color:#7c2d12;border-radius:4px;padding:0 2px}.an .tu.hi mark{background:#ef476f;color:#fff}'
      + '.an .fl{font:700 18px system-ui,sans-serif;color:#64748b}'
      + '.an .eg{width:100%;text-align:center;font-size:17px;font-weight:700;font-family:system-ui,sans-serif;opacity:0;animation:an-pop .4s ease-out forwards}'
      + '.an .rc{position:relative;display:inline-flex;align-items:flex-end;justify-content:center;border:3px solid #64748b;border-top:0;border-radius:0 0 10px 10px;margin:0 6px}'
      + '.an .rc .eau{position:absolute;left:0;right:0;bottom:0;height:0;background:#7dd3fc;animation:an-eau 1.2s ease-out forwards}'
      + '.an .col{display:inline-flex;flex-direction:column;align-items:center;gap:3px}.an .col b{font:700 13px system-ui,sans-serif;color:#334155}'
      + '@keyframes an-pop{from{opacity:0;transform:scale(.3)}to{opacity:1;transform:scale(1)}}'
      + '@keyframes an-out{to{opacity:.3;text-decoration:line-through}}@keyframes an-eau{to{height:55%}}'
      + '@media (prefers-reduced-motion:reduce){.an .it,.an .eg{animation:none;opacity:1}.an .rc .eau{animation:none;height:55%}}';
    document.head.appendChild(st);
  })();
  var AN_it = function (h, t, badge, cls) { return '<span class="it' + (cls ? ' ' + cls : '') + '" style="animation-delay:' + t.toFixed(2) + 's">' + h + (badge != null ? '<i>' + badge + '</i>' : '') + '</span>'; };
  var AN_fin = function (txt, t) { return '<span class="eg" style="animation-delay:' + t.toFixed(2) + 's">' + txt + '</span>'; };
  var AN = function (c) { return '<span class="an" aria-hidden="true">' + c + '</span>'; };
  var AN_tu = function (h, cls) { return '<span class="tu' + (cls ? ' ' + cls : '') + '">' + h + '</span>'; };
  /* une liste qui défile dans l'ordre : le repère en bleu, la réponse en jaune */
  function anFile(L, iBase, iRep, fin) { var p = Math.min(.4, 4 / L.length), h = '';
    L.forEach(function (x, j) { h += AN_it(AN_tu(x, j === iRep ? 'hi' : j === iBase ? 'bl' : ''), j * p, null) + (j < L.length - 1 ? '<span class="fl">›</span>' : ''); });
    return AN(h + AN_fin(fin, L.length * p + .2)); }

  /* syllabe : la consonne et la voyelle se collent */
  function anColle(c, v, s) { return AN(AN_it(AN_tu(c), 0) + AN_it('<span class="fl">+</span>', .5) + AN_it(AN_tu(v), .8) + AN_it('<span class="fl">→</span>', 1.3) + AN_it(AN_tu(s, 'hi'), 1.6) + AN_fin(c + ' + ' + v + ' = ' + s, 2)); }
  /* conjugaison : on garde le radical, on change la terminaison */
  function anConj(v, t, p, bonne) { if (IRR[v] || t === 'pc') return '';
    var rad = t === 'fut' ? v : v.slice(0, -2), fin = bonne.slice(rad.length); if (bonne.indexOf(rad) !== 0 || !fin) return '';
    var suj = avecSujet(p, bonne).slice(0, -bonne.length);
    return AN('<span class="ln">' + AN_it(AN_tu(t === 'fut' ? v : rad + '<span class="it out" style="animation-delay:.6s">' + v.slice(-2) + '</span>'), 0) + '</span>'
      + '<span class="ln">' + AN_it(AN_tu(esc(suj.trim())), 1.2) + AN_it(AN_tu(rad), 1.5) + AN_it(AN_tu(fin, 'hi'), 1.9) + '</span>'
      + AN_fin((t === 'fut' ? 'infinitif « ' + v + ' »' : 'radical « ' + rad + ' »') + ' + terminaison « ' + fin + ' »', 2.3)); }
  /* l'adjectif s'accorde : la terminaison ajoutée s'allume */
  function anAccord(det, nom, base, bon) { var f = bon.indexOf(base) === 0 ? bon.slice(base.length) : '';
    return AN(AN_it(AN_tu(esc(det + ' ' + nom), 'bl'), 0) + AN_it(AN_tu(esc(f ? base : bon) + (f ? '<mark class="it" style="animation-delay:1s">' + f + '</mark>' : '')), .5) + (f ? AN_fin('« ' + esc(base) + ' » + « ' + f + ' »', 1.5) : '')); }
  /* ordre alphabétique : la lettre qui départage s'allume */
  function anAlpha(tri, i) { var h = '';
    tri.forEach(function (m, j) { h += AN_it(AN_tu(j < 2 ? esc(m.slice(0, i)) + '<mark>' + esc(m.charAt(i)) + '</mark>' + esc(m.slice(i + 1)) : esc(m), j ? '' : 'hi'), j * .6, j + 1); });
    return AN(h); }

  /* ---------- 6e (08/12/2026, Matthieu : « commencer à faire des jeux pour la 6e ») ----------
     Programme de français du cycle 3 (2025) et repères de 6e : classes de mots (dont adverbe, préposition, conjonction),
     pronoms compléments, imparfait et passé simple dans le récit, homophones, impératif, formation des mots (racines grecques et latines),
     culture de l'Antiquité (récits de création, héros et monstres). */
  var CL6 = ['nom', 'verbe', 'adjectif', 'déterminant', 'pronom', 'adverbe', 'préposition', 'conjonction de coordination'];
  var CL6_EXPL = { nom: 'Un nom désigne une personne, un animal, une chose ou une idée ; on peut mettre un déterminant devant.', verbe: 'Le verbe se conjugue : on peut changer son temps (hier, demain).', adjectif: 'L\'adjectif précise le nom et s\'accorde avec lui.', 'déterminant': 'Le déterminant est placé devant le nom et indique son genre et son nombre.', pronom: 'Le pronom remplace un nom ou un groupe nominal.', adverbe: 'L\'adverbe est invariable : il précise un verbe, un adjectif ou un autre adverbe (souvent, très, lentement).', 'préposition': 'La préposition est invariable et introduit un complément (à, de, dans, sur, avec, pour, sans…).', 'conjonction de coordination': 'La conjonction de coordination relie deux mots ou deux propositions : mais, ou, et, donc, or, ni, car.' };
  var NAT6 = [
    ['Le chat dort <mark>souvent</mark> au soleil.', 'adverbe'], ['Il marche <mark>lentement</mark> vers la porte.', 'adverbe'], ['Ce gâteau est <mark>très</mark> bon.', 'adverbe'], ['Nous partirons <mark>demain</mark> matin.', 'adverbe'],
    ['Le livre est <mark>sur</mark> la table.', 'préposition'], ['Elle part <mark>avec</mark> son frère.', 'préposition'], ['Je bois un verre <mark>d\'</mark>eau.', 'préposition'], ['Il est sorti <mark>sans</mark> parapluie.', 'préposition'], ['Nous jouons <mark>dans</mark> le jardin.', 'préposition'],
    ['Il pleut, <mark>mais</mark> nous sortons.', 'conjonction de coordination'], ['Veux-tu du thé <mark>ou</mark> du café ?', 'conjonction de coordination'], ['Je reste à la maison, <mark>car</mark> je suis malade.', 'conjonction de coordination'], ['Il a révisé, <mark>donc</mark> il est prêt.', 'conjonction de coordination'],
    ['Ulysse <mark>retrouve</mark> enfin Ithaque.', 'verbe'], ['Les héros <mark>affrontèrent</mark> le monstre.', 'verbe'], ['<mark>Leurs</mark> voiles blanches brillent au loin.', 'déterminant'], ['<mark>Cette</mark> légende est ancienne.', 'déterminant'], ['J\'ai lu <mark>plusieurs</mark> contes.', 'déterminant'],
    ['Le <mark>courage</mark> du héros impressionne la foule.', 'nom'], ['La <mark>colère</mark> de Zeus fut terrible.', 'nom'], ['Une <mark>immense</mark> vague frappa le navire.', 'adjectif'], ['Le cyclope avait un œil <mark>unique</mark>.', 'adjectif'],
    ['Le Minotaure, Thésée <mark>le</mark> combat dans le labyrinthe.', 'pronom'], ['Ses amis <mark>lui</mark> parlent.', 'pronom'], ['<mark>Nous</mark> lisons l\'Odyssée.', 'pronom'], ['Prends ce sac et donne-<mark>le</mark> à ta sœur.', 'pronom']
  ];
  var PRO6 = [
    ['Je donne le livre à ma sœur. → Je … donne le livre.', 'lui', ['la', 'leur', 'le'], 'Donner quelque chose À quelqu\'un : « à ma sœur » est un COI au singulier, on le remplace par « lui ».'],
    ['J\'appelle mes amis. → Je … appelle.', 'les', ['leur', 'lui', 'leurs'], 'Appeler quelqu\'un : « mes amis » est un COD au pluriel, on le remplace par « les ».'],
    ['Je parle à mes parents. → Je … parle.', 'leur', ['les', 'leurs', 'lui'], 'Parler À quelqu\'un : « à mes parents » est un COI au pluriel. Le pronom « leur » ne prend jamais de s.'],
    ['Tu regardes la mer. → Tu … regardes.', 'la', ['lui', 'le', 'les'], 'Regarder quelque chose : « la mer » est un COD féminin singulier, on le remplace par « la ».'],
    ['Elle écrit à son grand-père. → Elle … écrit.', 'lui', ['le', 'leur', 'la'], 'Écrire À quelqu\'un : COI singulier, on dit « lui », même pour un homme.'],
    ['Nous cherchons le trésor. → Nous … cherchons.', 'le', ['lui', 'la', 'leur'], 'Chercher quelque chose : « le trésor » est un COD masculin singulier, on dit « le ».'],
    ['Ulysse obéit aux dieux. → Ulysse … obéit.', 'leur', ['les', 'lui', 'leurs'], 'Obéir À quelqu\'un : « aux dieux » est un COI au pluriel, on dit « leur ».'],
    ['Le professeur félicite les élèves. → Le professeur … félicite.', 'les', ['leur', 'lui', 'leurs'], 'Féliciter quelqu\'un : COD au pluriel, on dit « les ».'],
    ['Je téléphone à Inès. → Je … téléphone.', 'lui', ['la', 'leur', 'le'], 'Téléphoner À quelqu\'un : COI au singulier, on dit « lui ».'],
    ['Vous rangez vos affaires. → Vous … rangez.', 'les', ['leur', 'lui', 'la'], 'Ranger quelque chose : « vos affaires » est un COD au pluriel, on dit « les ».'],
    ['Il offre des fleurs à ses voisines. → Il … offre des fleurs.', 'leur', ['les', 'lui', 'leurs'], 'Offrir quelque chose À quelqu\'un : « à ses voisines » est un COI au pluriel, on dit « leur ».'],
    ['Thésée tue le Minotaure. → Thésée … tue.', 'le', ['lui', 'la', 'les'], 'Tuer quelqu\'un : COD masculin singulier, on dit « le ».'],
    ['On raconte la légende aux enfants. → On … raconte la légende.', 'leur', ['les', 'lui', 'leurs'], 'Raconter quelque chose À quelqu\'un : COI au pluriel, on dit « leur ».'],
    ['Je connais cette histoire. → Je … connais.', 'la', ['lui', 'le', 'leur'], 'Connaître quelque chose : « cette histoire » est un COD féminin singulier, on dit « la ».']
  ];
  var PSI6 = [
    ['Il pleuvait depuis le matin. Soudain, la porte (s\'ouvrir)…', 's\'ouvrit', ['s\'ouvrait'], 'Une action soudaine, qui arrive une fois dans le récit : passé simple.'],
    ['Autrefois, le roi (habiter)… un immense palais.', 'habitait', ['habita'], 'Une situation qui dure, en arrière-plan du récit : imparfait.'],
    ['Chaque soir, Pénélope (défaire)… sa toile.', 'défaisait', ['défit'], 'Une action qui se répète (« chaque soir ») : imparfait.'],
    ['Tout à coup, le cyclope (pousser)… un cri terrible.', 'poussa', ['poussait'], '« Tout à coup » : une action brève et soudaine, au passé simple.'],
    ['La mer (être)… calme et le ciel était bleu.', 'était', ['fut'], 'Une description du décor : imparfait.'],
    ['Ulysse dormait quand ses compagnons (ouvrir)… l\'outre des vents.', 'ouvrirent', ['ouvraient'], 'L\'action qui vient interrompre le sommeil d\'Ulysse : passé simple.'],
    ['Le héros (saisir)… son épée et frappa le monstre.', 'saisit', ['saisissait'], 'Une suite d\'actions qui font avancer l\'histoire : passé simple.'],
    ['Le loup (avoir)… de grandes dents pointues.', 'avait', ['eut'], 'Un portrait, une description : imparfait.'],
    ['Un jour, une princesse (arriver)… au château.', 'arriva', ['arrivait'], '« Un jour » : un événement précis du récit, au passé simple.'],
    ['Les enfants (jouer)… dans la cour quand la cloche sonna.', 'jouaient', ['jouèrent'], 'L\'action en cours, interrompue par la cloche : imparfait.'],
    ['Enfin, Thésée (sortir)… du labyrinthe.', 'sortit', ['sortait'], '« Enfin » : une action qui fait avancer le récit, au passé simple.'],
    ['Dans la forêt, les oiseaux (chanter)… doucement.', 'chantaient', ['chantèrent'], 'Une description du décor qui dure : imparfait.'],
    ['À ce moment-là, Persée (lever)… son bouclier.', 'leva', ['levait'], 'Une action précise, à un moment donné : passé simple.'],
    ['D\'habitude, le berger (garder)… ses moutons sur la colline.', 'gardait', ['garda'], '« D\'habitude » : une habitude, à l\'imparfait.']
  ];
  var HOM6 = [
    ['… il fait beau, nous allons à la plage.', 'Quand', ['Quant', 'Qu\'en'], 'Quand = lorsque (on peut dire « lorsqu\'il fait beau »).'],
    ['… à moi, je préfère rester ici.', 'Quant', ['Quand', 'Qu\'en'], 'Quant à = pour ce qui est de. Il est toujours suivi de à, au ou aux.'],
    ['… penses-tu ?', 'Qu\'en', ['Quand', 'Quant'], 'Qu\'en = que + en : « que penses-tu de cela ? ».'],
    ['Il ne mange qu\'un … de pain.', 'peu', ['peut', 'peux'], 'Peu = pas beaucoup : on peut dire « un petit morceau ».'],
    ['Elle … venir avec nous.', 'peut', ['peu', 'peux'], 'Peut = verbe pouvoir avec il ou elle (on peut dire « pouvait »).'],
    ['Tu … partir maintenant.', 'peux', ['peut', 'peu'], 'Avec tu, le verbe pouvoir s\'écrit « peux ».'],
    ['… robe est jolie ?', 'Quelle', ['Qu\'elle', 'Quel'], 'Quelle accompagne le nom féminin « robe ».'],
    ['Je crois … viendra.', 'qu\'elle', ['quelle', 'quel'], 'Qu\'elle = que + elle : on peut dire « qu\'il viendra ».'],
    ['Il n\'a … frère … sœur.', 'ni', ['n\'y', 'nie'], 'Ni… ni… : ni l\'un, ni l\'autre.'],
    ['Il … a plus personne.', 'n\'y', ['ni', 'nie'], 'N\'y = ne + y : on dit « il y a », donc « il n\'y a plus ».'],
    ['Il est parti … dire au revoir.', 'sans', ['s\'en', 'cent'], 'Sans = pas avec : il est parti et n\'a pas dit au revoir.'],
    ['Elle … va à la piscine.', 's\'en', ['sans', 'cent'], 'S\'en = se + en : elle s\'en va (verbe s\'en aller).'],
    ['Les enfants … allés au cinéma.', 'sont', ['son', 'ont'], 'Sont = verbe être : on peut dire « étaient ».'],
    ['Ils … oublié leurs cahiers.', 'ont', ['on', 'sont'], 'Ont = verbe avoir : on peut dire « avaient ».'],
    ['Je … ai vu hier.', 'l\'ai', ['les', 'lait'], 'L\'ai = le + ai (verbe avoir) : je l\'avais vu.'],
    ['Le chat lèche … pattes.', 'ses', ['ces', 'c\'est'], 'Ses = les siennes, celles du chat.'],
    ['Regarde … nuages là-bas !', 'ces', ['ses', 'c\'est'], 'Ces = ceux-là, on les montre.'],
    ['Il faut … tableau.', 'regarder le', ['regardé le', 'regardez le'], 'Après « il faut », le verbe est à l\'infinitif : on peut dire « il faut voir le tableau ».']
  ];
  var IMP6 = [
    ['(manger, tu) … ta soupe !', 'Mange', ['Manges', 'Mangez'], 'À l\'impératif, les verbes en -er n\'ont pas de s avec « tu » : mange !'],
    ['(finir, tu) … ton exercice !', 'Finis', ['Finit', 'Fini'], 'Verbe en -ir comme finir : « finis » avec un s, comme au présent.'],
    ['(aller, tu) … au tableau !', 'Va', ['Vas', 'Vais'], 'Aller à l\'impératif : va, allons, allez.'],
    ['(être, tu) … sage !', 'Sois', ['Soit', 'Es'], 'Être à l\'impératif : sois, soyons, soyez.'],
    ['(avoir, vous) … du courage !', 'Ayez', ['Avez', 'Ayiez'], 'Avoir à l\'impératif : aie, ayons, ayez.'],
    ['(prendre, tu) … ton manteau !', 'Prends', ['Prend', 'Prent'], 'Prendre à l\'impératif : prends, prenons, prenez.'],
    ['(écouter, nous) … la consigne.', 'Écoutons', ['Écoutez', 'Écoute'], 'Avec « nous », l\'impératif se termine par -ons et n\'a pas de sujet.'],
    ['(ranger, tu) … ta chambre !', 'Range', ['Ranges', 'Rangez'], 'Verbe en -er : pas de s avec « tu » : range !'],
    ['(faire, vous) … attention !', 'Faites', ['Faisez', 'Fait'], 'Faire à l\'impératif : fais, faisons, faites.'],
    ['(savoir, tu) … ta leçon pour demain !', 'Sache', ['Sais', 'Saches'], 'Savoir à l\'impératif : sache, sachons, sachez.'],
    ['(ouvrir, tu) … la fenêtre !', 'Ouvre', ['Ouvres', 'Ouvris'], 'Ouvrir se conjugue comme un verbe en -er : ouvre, sans s.'],
    ['(venir, tu) … ici !', 'Viens', ['Vient', 'Vien'], 'Venir à l\'impératif : viens, venons, venez.'],
    ['(partir, nous) … tout de suite.', 'Partons', ['Partez', 'Pars'], 'Avec « nous », l\'impératif se termine par -ons.'],
    ['(lire, vous) … ce conte.', 'Lisez', ['Lis', 'Lisons'], 'Avec « vous », l\'impératif se termine par -ez : lisez.']
  ];
  var RAC6 = [
    ['« Hippo- » (hippopotame, hippodrome) vient du grec et veut dire…', 'cheval', ['eau', 'grand', 'rivière'], 'Hippos = cheval en grec. L\'hippopotame est le « cheval du fleuve ».'],
    ['« Géo- » (géographie, géologie) veut dire…', 'la terre', ['le dessin', 'la mer', 'le ciel'], 'Gê = la terre en grec. La géographie décrit la Terre.'],
    ['« Chrono- » (chronomètre, chronologie) veut dire…', 'le temps', ['la vitesse', 'la mesure', 'l\'ordre'], 'Chronos = le temps en grec. Un chronomètre mesure le temps.'],
    ['« Bio- » (biologie, biographie) veut dire…', 'la vie', ['la nature', 'la terre', 'le corps'], 'Bios = la vie en grec. La biologie étudie les êtres vivants.'],
    ['« -graphie » (orthographe, géographie) veut dire…', 'écrire, décrire', ['parler', 'mesurer', 'voir'], 'Graphein = écrire en grec.'],
    ['« Aqua- » (aquarium, aquatique) vient du latin et veut dire…', 'l\'eau', ['le poisson', 'le bleu', 'la mer'], 'Aqua = l\'eau en latin.'],
    ['« Télé- » (téléphone, télescope) veut dire…', 'loin', ['son', 'image', 'vite'], 'Têle = loin en grec : le téléphone porte la voix au loin.'],
    ['« Micro- » (microscope, microbe) veut dire…', 'petit', ['grand', 'regarder', 'vivant'], 'Mikros = petit en grec.'],
    ['« Phone » (téléphone, microphone) veut dire…', 'la voix, le son', ['la lumière', 'l\'image', 'la parole écrite'], 'Phônê = la voix, le son en grec.'],
    ['« Photo- » (photographie) veut dire…', 'la lumière', ['l\'image', 'la couleur', 'le soleil'], 'Phôs, phôtos = la lumière en grec : la photographie « écrit avec la lumière ».'],
    ['« Mono- » (monologue, monocycle) veut dire…', 'un seul', ['deux', 'tous', 'rond'], 'Monos = seul, unique en grec.'],
    ['« Poly- » (polygone, polyglotte) veut dire…', 'plusieurs', ['un seul', 'côté', 'langue'], 'Polus = nombreux en grec : un polygone a plusieurs angles.'],
    ['« -cide » (insecticide, pesticide) vient du latin et veut dire…', 'qui tue', ['qui soigne', 'qui nourrit', 'qui attire'], 'Caedere = tuer en latin : un insecticide tue les insectes.'],
    ['« -vore » (carnivore, herbivore) vient du latin et veut dire…', 'qui mange', ['qui vit', 'qui chasse', 'qui court'], 'Vorare = manger, dévorer en latin.'],
    ['« Panique » vient du nom d\'un dieu grec qui effrayait les voyageurs. Lequel ?', 'Pan', ['Zeus', 'Hermès', 'Apollon'], 'Pan, dieu des bergers, poussait des cris qui semaient la panique.'],
    ['Un travail « herculéen » est un travail…', 'qui demande une force immense', ['très rapide', 'très ancien', 'fait en équipe'], 'Comme les douze travaux d\'Hercule (Héraclès chez les Grecs).'],
    ['Une « odyssée » est…', 'un long voyage plein d\'aventures', ['un chant triste', 'une bataille', 'un repas de fête'], 'Comme l\'Odyssée d\'Homère, le long retour d\'Ulysse vers Ithaque.'],
    ['Un « dédale » est…', 'un endroit où l\'on se perd', ['une échelle', 'un jardin fleuri', 'un char de course'], 'Dédale est l\'architecte qui construisit le labyrinthe du Minotaure.']
  ];
  var MYT6 = [
    ['Qui est le roi des dieux de l\'Olympe ?', 'Zeus', ['Poséidon', 'Hadès', 'Arès'], 'Zeus règne sur l\'Olympe et lance la foudre.', '⚡'],
    ['Quel dieu grec règne sur les mers ?', 'Poséidon', ['Zeus', 'Apollon', 'Hermès'], 'Poséidon tient un trident et commande aux flots.', '🔱'],
    ['Quelle ruse permet aux Grecs d\'entrer dans Troie ?', 'un grand cheval de bois', ['un tunnel sous les murs', 'une échelle géante', 'un déguisement de berger'], 'Les soldats grecs se cachent dans le cheval, que les Troyens font entrer dans la ville.', '🐴'],
    ['Quel héros met dix ans à rentrer chez lui, à Ithaque ?', 'Ulysse', ['Achille', 'Thésée', 'Persée'], 'C\'est le voyage raconté dans l\'Odyssée d\'Homère.', '⛵'],
    ['Comment Ulysse échappe-t-il au cyclope Polyphème ?', 'il l\'aveugle puis sort caché sous un bélier', ['il le noie dans la mer', 'il l\'endort avec une chanson', 'il le transforme en pierre'], 'Ulysse se présente sous le nom de « Personne », aveugle le cyclope, puis s\'échappe accroché sous un bélier.', '👁️'],
    ['Qui aide Thésée à sortir du labyrinthe grâce à un fil ?', 'Ariane', ['Pénélope', 'Athéna', 'Médée'], 'Ariane lui donne une pelote de fil pour retrouver la sortie après avoir tué le Minotaure.', '🧶'],
    ['Quel monstre a un corps d\'homme et une tête de taureau ?', 'le Minotaure', ['le cyclope', 'la Méduse', 'le centaure'], 'Il était enfermé dans le labyrinthe de Crète.', '🐂'],
    ['Pourquoi ne faut-il pas regarder Méduse ?', 'son regard change en pierre', ['elle rend aveugle', 'elle endort pour cent ans', 'elle fait perdre la mémoire'], 'Persée la combat en regardant son reflet dans son bouclier.', '🐍'],
    ['Qui vole le feu aux dieux pour le donner aux hommes ?', 'Prométhée', ['Hermès', 'Icare', 'Héraclès'], 'Zeus le punit en l\'enchaînant à un rocher.', '🔥'],
    ['Pourquoi Icare tombe-t-il dans la mer ?', 'il vole trop près du soleil et la cire de ses ailes fond', ['il s\'endort en volant', 'un aigle l\'attaque', 'ses ailes sont trop lourdes'], 'Son père Dédale l\'avait pourtant prévenu de ne pas monter trop haut.', '☀️'],
    ['Qu\'est-ce qui s\'échappe de la boîte que Pandore ouvre ?', 'tous les malheurs du monde', ['des pièces d\'or', 'des oiseaux', 'la lumière du jour'], 'Seule l\'espérance reste au fond de la boîte.', '📦'],
    ['Combien de travaux Héraclès doit-il accomplir ?', 'douze', ['sept', 'trois', 'vingt'], 'Parmi eux : vaincre le lion de Némée et l\'hydre de Lerne.', '🦁'],
    ['Qui attend Ulysse pendant vingt ans en tissant une toile ?', 'Pénélope', ['Ariane', 'Hélène', 'Circé'], 'Elle défait sa toile chaque nuit pour repousser les prétendants.', '🧵'],
    ['Quelle déesse est la protectrice d\'Ulysse ?', 'Athéna', ['Aphrodite', 'Héra', 'Artémis'], 'Athéna, déesse de la sagesse, aide souvent Ulysse.', '🦉'],
    ['Où est le seul point faible d\'Achille ?', 'au talon', ['au cou', 'à l\'épaule', 'au genou'], 'Sa mère l\'avait plongé dans le Styx en le tenant par le talon : d\'où l\'expression « talon d\'Achille ».', '🛡️'],
    ['Que chantent les sirènes pour attirer les marins ?', 'un chant irrésistible', ['une berceuse', 'un chant de guerre', 'rien, elles sont muettes'], 'Ulysse se fait attacher au mât et ses marins se bouchent les oreilles avec de la cire.', '🧜']
  ];
  A.push(
    { id: 'nature-6e', niv: '6E', emoji: '🏷️', titre: 'Les classes de mots', desc: 'Adverbe, préposition, conjonction…',
      gen: function (R) { var n = R.un(NAT6); return { cle: 'n6' + n[0], vis: '<span class="ph">' + n[0] + '</span>', q: 'Quelle est la classe du mot surligné ?', rep: n[1], choix: R.qcm(n[1], R.mel(CL6), 4).map(lettre), cols: 1, expl: CL6_EXPL[n[1]] }; } },
    { id: 'pronoms-6e', niv: '6E', emoji: '🔁', titre: 'Le, la, les, lui, leur', desc: 'Remplacer un COD ou un COI', gen: liste(PRO6, 'Quel pronom complète la phrase ?', 2) },
    { id: 'ps-imparfait-6e', niv: '6E', emoji: '📜', titre: 'Imparfait ou passé simple ?', desc: 'Le décor ou l\'action du récit', gen: liste(PSI6, 'Quelle forme convient dans ce récit ?', 2) },
    { id: 'homophones-6e', niv: '6E', emoji: '👯', titre: 'Homophones de 6e', desc: 'quand/quant/qu\'en, peu/peut/peux…', gen: liste(HOM6, 'Quel mot complète la phrase ?') },
    { id: 'imperatif-6e', niv: '6E', emoji: '📣', titre: 'L\'impératif', desc: 'Mange ! Finis ! Soyez sages !', gen: liste(IMP6, 'Quelle forme de l\'impératif convient ?') },
    { id: 'racines-6e', niv: '6E', emoji: '🏛️', titre: 'Mots grecs et latins', desc: 'Hippo-, géo-, -vore, panique…', gen: liste(RAC6, 'Choisis la bonne réponse.', 1) },
    { id: 'mythes-6e', niv: '6E', emoji: '⚡', titre: 'Mythes et héros', desc: 'Ulysse, Thésée, Prométhée…',
      gen: function (R) { var x = R.un(MYT6); return { cle: 'my' + x[0], vis: '<span style="font-size:56px" aria-hidden="true">' + x[4] + '</span>', q: esc(x[0]), rep: x[1], choix: R.mel([x[1]].concat(x[2])).map(lettre), cols: 1, expl: esc(x[3]) }; } }
  );
  /* ---------- 11/12/2026 (Matthieu : « étoffer les jeux CP et CM1 ») ----------
     CP : programme de français du cycle 2 (annexe 3, BO n° 41 du 31 octobre 2024) : identifier et nommer les accents ; le pluriel (deux lapins, des pommes) ;
          masculin et féminin (un petit garçon → une petite fille) ; ordonner une phrase simple, majuscule et point ; la boîte des noms, la boîte des verbes, familles (chant, chanter).
     CM1 : programme du cycle 3 (2025) : les adverbes les plus fréquents et leur invariabilité ; distinguer les variations du verbe de celles du nom
          (il élève, tu élèves / une élève, des élèves) ; trouver le sens d'un mot inconnu grâce à sa formation. */
  var big = function (x) { return '<b style="font-size:26px">' + esc(x) + '</b>'; };
  /* [mot, accent, emoji, écrit avec l'accent grave à la place, écrit sans accent] : un seul e accentué par mot */
  var ACCENTS_CP = [
    ['école', 'aigu', '🏫'], ['café', 'aigu', '☕'], ['vélo', 'aigu', '🚲'], ['fée', 'aigu', '🧚'], ['étoile', 'aigu', '⭐'], ['désert', 'aigu', '🏜️'], ['cinéma', 'aigu', '🎬'], ['dé', 'aigu', '🎲'], ['épi', 'aigu', '🌾'], ['clé', 'aigu', '🔑'],
    ['mère', 'grave', '👩'], ['père', 'grave', '👨'], ['frère', 'grave', '👦'], ['flèche', 'grave', '🏹'], ['chèvre', 'grave', '🐐'], ['rivière', 'grave', '🏞️'], ['zèbre', 'grave', '🦓'], ['sorcière', 'grave', '🧙‍♀️'], ['crème', 'grave', '🍦'], ['lèvre', 'grave', '👄'],
    ['fête', 'circonflexe', '🎉'], ['tête', 'circonflexe', '🙂'], ['forêt', 'circonflexe', '🌲'], ['fenêtre', 'circonflexe', '🪟'], ['rêve', 'circonflexe', '💭'], ['crêpe', 'circonflexe', '🥞'], ['pêche', 'circonflexe', '🍑'], ['guêpe', 'circonflexe', '🐝'], ['tempête', 'circonflexe', '🌪️'], ['bête', 'circonflexe', '🐾']
  ];
  var ACC_L = { aigu: 'é', grave: 'è', circonflexe: 'ê' };
  /* [emoji, un/une, nom] : pluriel régulier en -s */
  var PLURIEL_CP = [['🐰', 'un', 'lapin'], ['🐱', 'un', 'chat'], ['🎈', 'un', 'ballon'], ['🍎', 'une', 'pomme'], ['🌸', 'une', 'fleur'], ['🐔', 'une', 'poule'], ['⭐', 'une', 'étoile'], ['🦆', 'un', 'canard'], ['🌳', 'un', 'arbre'], ['🚗', 'une', 'voiture'], ['📖', 'un', 'livre'], ['✏️', 'un', 'crayon'],
    ['🐟', 'un', 'poisson'], ['🍌', 'une', 'banane'], ['🐸', 'une', 'grenouille'], ['🦋', 'un', 'papillon'], ['🍓', 'une', 'fraise'], ['🐞', 'une', 'coccinelle'], ['🧦', 'une', 'chaussette'], ['🍪', 'un', 'biscuit'], ['🐌', 'un', 'escargot'], ['🐝', 'une', 'abeille'], ['🦒', 'une', 'girafe'], ['🥕', 'une', 'carotte']];
  /* [emoji, groupe à compléter, bon adjectif, adjectif au masculin, modèle au masculin] */
  var FEMININ_CP = [
    ['👧', 'une … fille', 'petite', 'petit', 'un petit garçon'], ['👩', 'une … sœur', 'grande', 'grand', 'un grand frère'], ['🐭', 'une souris …', 'grise', 'gris', 'un chat gris'],
    ['🍏', 'une pomme …', 'verte', 'vert', 'un citron vert'], ['🐑', 'une brebis …', 'blanche', 'blanc', 'un mouton blanc'], ['🍲', 'une soupe …', 'chaude', 'chaud', 'un chocolat chaud'],
    ['🧳', 'une valise …', 'lourde', 'lourd', 'un sac lourd'], ['🐳', 'une … baleine', 'grosse', 'gros', 'un gros poisson'], ['🧣', 'une écharpe …', 'longue', 'long', 'un long serpent'],
    ['🐕', 'une chienne …', 'gentille', 'gentil', 'un chien gentil'], ['👵', 'une … dame', 'vieille', 'vieux', 'un vieux monsieur'], ['👗', 'une … robe', 'belle', 'beau', 'un beau manteau'],
    ['🍕', 'une pizza …', 'froide', 'froid', 'un repas froid'], ['🐻', 'une ourse …', 'brune', 'brun', 'un ours brun'], ['🦉', 'une chouette …', 'grise', 'gris', 'un hibou gris'],
    ['🥧', 'une … tarte', 'bonne', 'bon', 'un bon gâteau'], ['👸', 'une princesse …', 'heureuse', 'heureux', 'un prince heureux'], ['🥤', 'une limonade …', 'fraîche', 'frais', 'un jus frais'],
    ['🛏️', 'une … chambre', 'petite', 'petit', 'un petit salon'], ['🐄', 'une vache …', 'noire', 'noir', 'un taureau noir'], ['🌧️', 'une … journée', 'mauvaise', 'mauvais', 'un mauvais rêve'], ['🐢', 'une tortue …', 'lente', 'lent', 'un escargot lent']
  ];
  /* [phrase bien rangée, [phrases mal rangées], emoji] */
  var ORDRE_CP = [
    ['Le chat dort sur le lit.', ['Le lit dort sur le chat.', 'Dort le chat sur le lit.'], '🐱'], ['Papa lit un livre.', ['Un livre lit papa.', 'Lit papa un livre.'], '📖'],
    ['La poule pond un œuf.', ['Un œuf pond la poule.', 'Pond la poule un œuf.'], '🐔'], ['Le chien mange sa soupe.', ['Sa soupe mange le chien.', 'Le chien sa soupe mange.'], '🐶'],
    ['Léo joue au ballon.', ['Le ballon joue à Léo.', 'Joue Léo au ballon.'], '⚽'], ['La maîtresse écrit au tableau.', ['Le tableau écrit à la maîtresse.', 'Écrit la maîtresse au tableau.'], '🧑‍🏫'],
    ['Le soleil brille dans le ciel.', ['Le ciel brille dans le soleil.', 'Brille le soleil dans le ciel.'], '☀️'], ['Ma sœur boit du lait.', ['Du lait boit ma sœur.', 'Boit ma sœur du lait.'], '🥛'],
    ['Le lapin mange une carotte.', ['Une carotte mange le lapin.', 'Mange le lapin une carotte.'], '🐰'], ['Les oiseaux volent dans le ciel.', ['Le ciel vole dans les oiseaux.', 'Volent les oiseaux dans le ciel.'], '🐦'],
    ['Zoé dessine une maison.', ['Une maison dessine Zoé.', 'Dessine Zoé une maison.'], '🏠'], ['Le poisson nage dans l\'eau.', ['L\'eau nage dans le poisson.', 'Nage le poisson dans l\'eau.'], '🐟'],
    ['Maman prépare un gâteau.', ['Un gâteau prépare maman.', 'Prépare maman un gâteau.'], '🎂'], ['Le bébé dort dans son lit.', ['Le lit dort dans son bébé.', 'Dort le bébé dans son lit.'], '👶'],
    ['Tom lance la balle.', ['La balle lance Tom.', 'Lance Tom la balle.'], '🎾'], ['Le vent pousse les nuages.', ['Les nuages poussent le vent.', 'Pousse le vent les nuages.'], '💨'],
    ['La souris mange du fromage.', ['Du fromage mange la souris.', 'Mange la souris du fromage.'], '🐭'], ['Le garçon monte à l\'arbre.', ['L\'arbre monte au garçon.', 'Monte le garçon à l\'arbre.'], '🌳'],
    ['Mon grand-père plante des fleurs.', ['Des fleurs plantent mon grand-père.', 'Plante mon grand-père des fleurs.'], '🌷'], ['La vache donne du lait.', ['Du lait donne la vache.', 'Donne la vache du lait.'], '🐄']
  ];
  var NOMS_CP = ['un chat', 'une table', 'le soleil', 'un vélo', 'la maison', 'une fleur', 'le pain', 'un oiseau', 'la mer', 'un livre', 'une pomme', 'le jardin', 'un crayon', 'la lune', 'un ballon', 'une école', 'le train', 'une robe'];
  var VERBES_CP = ['manger', 'courir', 'dormir', 'sauter', 'chanter', 'lire', 'jouer', 'nager', 'dessiner', 'écrire', 'rire', 'danser', 'parler', 'marcher', 'boire', 'grimper', 'regarder', 'peindre'];
  /* même famille : [nom, verbe] */
  var FAMILLES_CP = [['le chant', 'chanter'], ['le dormeur', 'dormir'], ['la danse', 'danser'], ['la nage', 'nager'], ['le saut', 'sauter'], ['le dessin', 'dessiner'], ['la course', 'courir'], ['le cri', 'crier'], ['le jardin', 'jardiner'], ['la marche', 'marcher'], ['la pêche', 'pêcher'], ['le travail', 'travailler'], ['la peinture', 'peindre'], ['le coiffeur', 'coiffer'], ['le nageur', 'nager'], ['le jeu', 'jouer']];

  var ADV_PH = [
    ['Mon frère lit souvent des bandes dessinées.', 'souvent', ['frère', 'lit', 'dessinées']], ['Les enfants jouent dehors.', 'dehors', ['enfants', 'jouent', 'les']],
    ['Hier, nous avons visité un musée.', 'hier', ['visité', 'musée', 'nous']], ['La tortue avance lentement.', 'lentement', ['tortue', 'avance', 'la']],
    ['Le bébé dort paisiblement.', 'paisiblement', ['bébé', 'dort', 'le']], ['Mes cousins arrivent demain.', 'demain', ['cousins', 'arrivent', 'mes']],
    ['Tom range toujours sa chambre.', 'toujours', ['Tom', 'range', 'chambre']], ['Les oiseaux chantent fort.', 'fort', ['oiseaux', 'chantent', 'les']],
    ['Elle parle doucement à son chat.', 'doucement', ['parle', 'chat', 'son']], ['Nous déjeunerons ici avec Mamie.', 'ici', ['déjeunerons', 'avec', 'Mamie']],
    ['Les élèves travaillent ensemble.', 'ensemble', ['élèves', 'travaillent', 'les']], ['Paul se lève tôt le samedi.', 'tôt', ['lève', 'samedi', 'Paul']],
    ['Ma grand-mère cuisine bien.', 'bien', ['grand-mère', 'cuisine', 'ma']], ['Le train est déjà parti.', 'déjà', ['train', 'parti', 'est']],
    ['Les chiens aboient beaucoup la nuit.', 'beaucoup', ['chiens', 'aboient', 'nuit']], ['Nous irons au cinéma aujourd\'hui.', 'aujourd\'hui', ['irons', 'cinéma', 'nous']],
    ['Le vent souffle violemment.', 'violemment', ['vent', 'souffle', 'le']], ['Mon oncle habite loin.', 'loin', ['oncle', 'habite', 'mon']],
    ['Les feuilles tombent rapidement en automne.', 'rapidement', ['feuilles', 'tombent', 'automne']], ['Ils ont longtemps attendu le bus.', 'longtemps', ['attendu', 'bus', 'ils']],
    ['Le marchand range soigneusement ses fruits.', 'soigneusement', ['marchand', 'range', 'fruits']], ['Parfois, il neige en avril.', 'parfois', ['neige', 'avril', 'il']]
  ];
  var ADV_INV = [['Elles courent vite.', 'Elles courent vites.'], ['Mes sœurs chantent fort.', 'Mes sœurs chantent forts.'], ['Ils travaillent bien.', 'Ils travaillent biens.'], ['Les tortues avancent lentement.', 'Les tortues avancent lentements.'],
    ['Ces fleurs poussent partout.', 'Ces fleurs poussent partouts.'], ['Les filles rient souvent.', 'Les filles rient souvents.'], ['Les enfants jouent ensemble.', 'Les enfants jouent ensembles.'], ['Nos voisins partent tôt.', 'Nos voisins partent tôts.']];
  var ADV_L = ['vite', 'souvent', 'toujours', 'hier', 'demain', 'lentement', 'beaucoup', 'ici', 'ensemble', 'doucement', 'bien', 'déjà', 'parfois', 'longtemps', 'dehors', 'tôt'];
  var NON_ADV = ['maison', 'rapide', 'chanter', 'jardin', 'petit', 'courir', 'table', 'joli', 'manger', 'soleil', 'heureux', 'lent', 'doux', 'cahier', 'partir', 'grand'];
  /* [phrase, bonne forme, type (n : nom au pluriel, ils : verbe avec un sujet pluriel, tu : verbe avec tu), infinitif] */
  var NOM_VERBE = [
    ['Les … de la maison sont fermées.', 'portes', 'n', 'porter'], ['Mes parents … les courses.', 'portent', 'ils', 'porter'], ['Tu … un joli bonnet.', 'portes', 'tu', 'porter'],
    ['Cet escalier a vingt … .', 'marches', 'n', 'marcher'], ['Les randonneurs … dans la forêt.', 'marchent', 'ils', 'marcher'], ['Tu … trop vite !', 'marches', 'tu', 'marcher'],
    ['Dans ce village, il y a deux … .', 'fermes', 'n', 'fermer'], ['Les magasins … à 19 heures.', 'ferment', 'ils', 'fermer'], ['Tu … la fenêtre.', 'fermes', 'tu', 'fermer'],
    ['Ces deux … indiquent la même heure.', 'montres', 'n', 'montrer'], ['Les guides … le chemin aux touristes.', 'montrent', 'ils', 'montrer'], ['Tu me … ton dessin ?', 'montres', 'tu', 'montrer'],
    ['Les … écoutent la maîtresse.', 'élèves', 'n', 'élever'], ['Ces fermiers … des moutons.', 'élèvent', 'ils', 'élever'], ['Tu … des poules dans ton jardin.', 'élèves', 'tu', 'élever'],
    ['Les … sont des fruits juteux.', 'pêches', 'n', 'pêcher'], ['Les pêcheurs … des sardines.', 'pêchent', 'ils', 'pêcher'], ['Tu … la truite avec ton grand-père.', 'pêches', 'tu', 'pêcher'],
    ['Au bal, les … se succèdent.', 'danses', 'n', 'danser'], ['Les enfants … la ronde.', 'dansent', 'ils', 'danser'], ['Tu … très bien la valse.', 'danses', 'tu', 'danser'],
    ['Le clown a les … toutes rouges.', 'joues', 'n', 'jouer'], ['Les chatons … avec une pelote.', 'jouent', 'ils', 'jouer'], ['Tu … aux cartes avec ta cousine.', 'joues', 'tu', 'jouer']
  ];
  /* [mot, sens, leurres, explication] */
  var SENS_MOT = [
    ['relire', 'lire à nouveau', ['lire à voix haute', 'ne pas lire', 'lire très vite'], 'Le préfixe re- veut dire « à nouveau » : relire, refaire, repartir.'],
    ['défaire', 'annuler ce qui a été fait', ['faire très bien', 'faire à nouveau', 'faire avec quelqu\'un'], 'Le préfixe dé- indique souvent le contraire : défaire, déboutonner, décoller.'],
    ['impossible', 'qui n\'est pas possible', ['qui est très possible', 'qui est possible plus tard', 'qui est presque possible'], 'Le préfixe im- (in- devant m, b, p) veut dire « pas » : impossible, impatient.'],
    ['inconnu', 'qu\'on ne connaît pas', ['qu\'on connaît très bien', 'qui connaît tout', 'qu\'on vient de connaître'], 'In- veut dire « pas » : inconnu = pas connu.'],
    ['malheureux', 'qui n\'est pas heureux', ['qui est très heureux', 'qui rend heureux', 'qui est heureux le matin'], 'Le préfixe mal- donne le sens contraire : malheureux, malhonnête.'],
    ['démonter', 'défaire ce qui était monté', ['monter très haut', 'monter à nouveau', 'monter avec quelqu\'un'], 'Dé- indique le contraire : démonter une tente, c\'est la défaire.'],
    ['lavable', 'qu\'on peut laver', ['qu\'on ne peut pas laver', 'qui lave tout seul', 'qui est déjà lavé'], 'Le suffixe -able veut dire « qu\'on peut » : lavable, mangeable, buvable.'],
    ['mangeable', 'qu\'on peut manger', ['qu\'on ne doit pas manger', 'qui mange beaucoup', 'qui a déjà été mangé'], 'Le suffixe -able veut dire « qu\'on peut » : mangeable.'],
    ['nageur', 'une personne qui nage', ['un endroit où l\'on nage', 'un objet pour nager', 'le fait de nager'], 'Le suffixe -eur désigne souvent celui qui fait l\'action : nageur, chanteur, danseur.'],
    ['fillette', 'une petite fille', ['une grande fille', 'la fille de ma fille', 'une fille très gentille'], 'Le suffixe -ette indique souvent quelque chose de petit : fillette, maisonnette.'],
    ['maisonnette', 'une petite maison', ['une très grande maison', 'une maison ancienne', 'une partie de la maison'], 'Le suffixe -ette indique souvent quelque chose de petit.'],
    ['jardinier', 'une personne qui s\'occupe du jardin', ['un outil de jardin', 'un petit jardin', 'une plante du jardin'], 'Le suffixe -ier peut désigner un métier : jardinier, pâtissier, policier.'],
    ['réchauffer', 'chauffer à nouveau', ['refroidir', 'chauffer très fort', 'ne pas chauffer'], 'Le préfixe ré- (ou re-) veut dire « à nouveau » : réchauffer, réécrire.'],
    ['illisible', 'qu\'on ne peut pas lire', ['qu\'on lit facilement', 'qu\'on a déjà lu', 'qu\'on lit à voix haute'], 'Il- (devant l) veut dire « pas », et -ible « qu\'on peut » : illisible = qu\'on ne peut pas lire.'],
    ['boulangerie', 'le magasin du boulanger', ['la femme du boulanger', 'le pain du matin', 'le métier de pâtissier'], 'Le suffixe -erie désigne souvent un magasin ou un atelier : boulangerie, boucherie.'],
    ['lentement', 'd\'une manière lente', ['très vite', 'pas du tout', 'une seule fois'], 'Le suffixe -ment forme des adverbes à partir d\'adjectifs : lent → lentement.'],
    ['imprudent', 'qui n\'est pas prudent', ['qui est très prudent', 'qui conseille la prudence', 'qui était prudent avant'], 'Im- veut dire « pas » : imprudent = pas prudent.'],
    ['décoller', 'détacher ce qui était collé', ['coller à nouveau', 'coller très fort', 'coller avec de la colle blanche'], 'Dé- indique le contraire : décoller une étiquette.'],
    ['inattendu', 'qu\'on n\'attendait pas', ['qu\'on attend depuis longtemps', 'qui attend', 'qui arrive à l\'heure'], 'In- veut dire « pas » : inattendu = pas attendu.'],
    ['gentillesse', 'le fait d\'être gentil', ['une personne gentille', 'un cadeau', 'une façon de parler fort'], 'Le suffixe -esse forme des noms de qualités : gentillesse, politesse, tendresse.'],
    ['pommier', 'l\'arbre qui donne des pommes', ['une tarte aux pommes', 'le marchand de pommes', 'une petite pomme'], 'Le suffixe -ier désigne souvent l\'arbre fruitier : pommier, poirier, cerisier.'],
    ['préchauffer', 'chauffer avant', ['chauffer après', 'arrêter de chauffer', 'chauffer à moitié'], 'Le préfixe pré- veut dire « avant » : préchauffer le four, prévoir.'],
    ['incassable', 'qu\'on ne peut pas casser', ['qui se casse facilement', 'qui est déjà cassé', 'qui casse les autres objets'], 'In- veut dire « pas » et -able « qu\'on peut » : incassable.'],
    ['danseuse', 'une femme qui danse', ['un endroit où l\'on danse', 'une musique pour danser', 'une danse très rapide'], 'Le suffixe -euse est le féminin de -eur : danseur, danseuse.']
  ];

  A.push(
    { id: 'accents-cp', niv: 'CP', emoji: '✍️', titre: 'Les accents', desc: 'é, è, ê : aigu, grave, circonflexe', audio: true,
      gen: function (R) { var m = R.un(ACCENTS_CP), L = ACC_L[m[1]];
        if (R.ent(0, 1)) return { cle: 'ac' + m[0], vis: img(m[2]) + '<div class="ph">' + esc(m[0]) + '</div>', q: 'Quel accent y a-t-il sur le e de « ' + esc(m[0]) + ' » ?', dit: 'Quel accent y a-t-il sur le e du mot : ' + m[0] + ' ?', rep: m[1],
          choix: [['aigu', 'é'], ['grave', 'è'], ['circonflexe', 'ê']].map(function (x) { return { t: '<b style="font-size:24px">' + x[1] + '</b> accent ' + x[0], v: x[0], dit: 'l\'accent ' + x[0] }; }), cols: 1,
          expl: 'Dans « ' + esc(m[0]) + ' », le e porte l\'accent ' + m[1] + ' : ' + L + '.' };
        var f = function (l) { return m[0].replace(L, l); }, autres = ['é', 'è', 'ê'].filter(function (x) { return x !== L; });
        return { cle: 'ae' + m[0], vis: img(m[2]), q: 'Quel mot est bien écrit ?', dit: 'Quel mot est bien écrit : ' + m[0] + ' ?', rep: m[0], choix: R.mel([m[0], f(autres[0]), f(autres[1]), f('e')]).map(function (x) { return { t: big(x), v: x }; }), cols: 2,
          expl: 'On écrit « ' + esc(m[0]) + ' », avec ' + L + ' (accent ' + m[1] + ').' }; } },
    { id: 'pluriel-cp', niv: 'CP', emoji: '🐑', titre: 'Un ou plusieurs ?', desc: 'des lapins : le s du pluriel', audio: true,
      gen: function (R) { var m = R.un(PLURIEL_CP), n = R.un([1, 2, 3, 4]), s = m[1] + ' ' + m[2], p = 'des ' + m[2] + 's', rep = n === 1 ? s : p;
        return { cle: 'pl' + m[2] + (n > 1), vis: '<span style="font-size:clamp(40px,11vw,56px);letter-spacing:6px">' + Array(n + 1).join(m[0]) + '</span>', q: 'Quelle étiquette va avec l\'image ?', dit: 'Quelle étiquette va avec l\'image ?', rep: rep,
          choix: R.mel([s, p, 'des ' + m[2], m[1] + ' ' + m[2] + 's']).map(function (x) { return { t: big(x), v: x }; }), cols: 2,
          expl: n === 1 ? 'Il y en a un seul : on écrit « ' + esc(s) + ' », sans s.' : 'Il y en a plusieurs : on écrit « ' + esc(p) + ' », avec un s à la fin. On ne l\'entend pas, mais on l\'écrit.' }; } },
    { id: 'feminin-cp', niv: 'CP', emoji: '👫', titre: 'Petit ou petite ?', desc: 'Un petit garçon, une petite fille', audio: true,
      gen: function (R) { var m = R.un(FEMININ_CP), ph = m[1].replace('…', m[2]);
        return { cle: 'fe' + m[1], vis: img(m[0]) + '<div class="ph">' + esc(m[1]) + '</div>', q: 'Quel mot complète : « ' + esc(m[1]) + ' » ?', dit: 'On dit : ' + m[4] + '. Quel mot va avec : ' + m[1].replace(' …', '').replace('… ', '') + ' ?', rep: m[2],
          choix: R.mel([m[2], m[3]]).map(function (x) { return { t: big(x), v: x, dit: x }; }), cols: 2,
          expl: 'On dit « ' + esc(m[4]) + ' », mais « ' + esc(ph) + ' » : le nom est féminin, alors le mot qui le décrit se met au féminin.' }; } },
    { id: 'ordre-cp', niv: 'CP', emoji: '🧩', titre: 'Les mots dans l\'ordre', desc: 'Une phrase qui veut dire quelque chose', audio: true,
      gen: function (R) { var m = R.un(ORDRE_CP), mots = m[0].replace(/\.$/, '').split(' ');
        return { cle: 'or' + m[0], vis: img(m[2]) + '<div>' + R.mel(mots.slice()).map(function (x) { return '<span style="display:inline-block;margin:3px;padding:6px 10px;border:2px solid #4d96ff;border-radius:10px;font-size:22px">' + esc(x) + '</span>'; }).join('') + '</div>', q: 'Quelle phrase est bien rangée ?', dit: 'Quelle phrase est bien rangée ?', rep: m[0],
          choix: R.mel([m[0]].concat(m[1])).map(function (x) { return { t: esc(x), v: x, dit: x }; }), cols: 1,
          expl: 'La bonne phrase : « ' + esc(m[0]) + ' » Elle veut dire quelque chose, commence par une majuscule et finit par un point.' }; } },
    { id: 'nom-verbe-cp', niv: 'CP', emoji: '📦', titre: 'La boîte des noms, la boîte des verbes', desc: 'Une chose ou une action ?', audio: true,
      gen: function (R) {
        if (R.ent(0, 2) === 0) { var f = R.un(FAMILLES_CP), autres = R.tirer(FAMILLES_CP.map(function (y) { return y[1]; }).filter(function (y, k, l) { return y !== f[1] && l.indexOf(y) === k; }), 3);
          return { cle: 'fa' + f[0], vis: '<div class="ph">' + esc(f[0]) + '</div>', q: 'Quel verbe est de la même famille que « ' + esc(f[0]) + ' » ?', dit: 'Quel verbe est de la même famille que : ' + f[0] + ' ?', rep: f[1], choix: R.mel([f[1]].concat(autres)).map(function (x) { return { t: big(x), v: x, dit: x }; }), cols: 2,
            expl: '« ' + esc(f[0]) + ' » et « ' + esc(f[1]) + ' » sont de la même famille : on entend le même morceau de mot.' }; }
        var v = R.ent(0, 1), mot = v ? R.un(VERBES_CP) : R.un(NOMS_CP);
        return { cle: 'nv' + mot, vis: '<div class="ph">' + esc(mot) + '</div>', q: 'Dans quelle boîte va « ' + esc(mot) + ' » ?', dit: 'Dans quelle boîte va le mot : ' + mot + ' ?', rep: v ? 'verbes' : 'noms',
          choix: [{ t: '📦 la boîte des noms', v: 'noms', dit: 'la boîte des noms' }, { t: '🏃 la boîte des verbes', v: 'verbes', dit: 'la boîte des verbes' }], cols: 1,
          expl: v ? '« ' + esc(mot) + ' » est une action : c\'est un verbe. On peut dire « je vais ' + esc(mot) + ' ».' : '« ' + esc(mot) + ' » désigne une chose, un animal ou un lieu : c\'est un nom, avec un petit mot devant.' }; } },
    { id: 'adverbes-cm1', niv: 'CM1', emoji: '🐢', titre: 'Les adverbes', desc: 'Vite, souvent, hier : des mots invariables',
      gen: function (R) { var t = R.ent(0, 2);
        if (t === 0) { var p = R.un(ADV_PH); return { cle: 'ad' + p[0], vis: '<span class="ph">' + esc(p[0]) + '</span>', q: 'Quel mot est un adverbe dans cette phrase ?', rep: p[1], choix: R.mel([p[1]].concat(p[2])).map(lettre), cols: 2,
          expl: '« ' + esc(p[1]) + ' » est un adverbe : il précise le verbe ou toute la phrase (comment ? quand ? où ? combien ?) et il ne s\'accorde jamais.' }; }
        if (t === 1) { var i = R.un(ADV_INV); return { cle: 'ai' + i[0], q: 'Quelle phrase est bien écrite ?', rep: i[0], choix: R.mel([i[0], i[1]]).map(lettre), cols: 1,
          expl: 'L\'adverbe est invariable : il ne prend jamais de s, même si le sujet est au pluriel. « ' + esc(i[0]) + ' »' }; }
        var a = R.un(ADV_L); return { cle: 'al' + a, q: 'Quel mot est un adverbe ?', rep: a, choix: R.mel([a].concat(R.tirer(NON_ADV, 3))).map(lettre), cols: 2,
          expl: '« ' + esc(a) + ' » est un adverbe : il est invariable. Les autres sont des noms, des verbes ou des adjectifs.' }; } },
    { id: 'nom-verbe-cm1', niv: 'CM1', emoji: '🔀', titre: 'Il élève, une élève', desc: 'Le nom ou le verbe ?',
      gen: function (R) { var m = R.un(NOM_VERBE), rad = m[1].replace(/(es|ent|e)$/, ''), formes = [rad + 'e', rad + 'es', rad + 'ent'];
        return { cle: 'nvc' + m[0], vis: '<span class="ph">' + esc(m[0]) + '</span>', q: 'Quelle forme complète la phrase ?', rep: m[1], choix: formes.map(lettre), cols: 3,
          expl: m[2] === 'n' ? 'Ici, « ' + m[1] + ' » est un nom au pluriel (on peut mettre « les » devant) : il prend un s.' : m[2] === 'ils' ? 'Ici, c\'est le verbe ' + m[3] + ' : le sujet est au pluriel (on peut le remplacer par « ils »), la terminaison est -ent.' : 'Ici, c\'est le verbe ' + m[3] + ' conjugué avec « tu » : la terminaison est -es.' }; } },
    { id: 'sens-mot-cm1', niv: 'CM1', emoji: '🔎', titre: 'Deviner le sens d\'un mot', desc: 'Préfixes et suffixes : re-, in-, -able, -eur…',
      gen: function (R) { var m = R.un(SENS_MOT); return { cle: 'sm' + m[0], vis: '<span class="ph">' + esc(m[0]) + '</span>', q: 'Que veut dire « ' + esc(m[0]) + ' » ?', rep: m[1], choix: R.mel([m[1]].concat(m[2])).map(lettre), cols: 1, expl: esc(m[3]) }; } }
  );
  /* 11/12/2026 : plus de questions pour les pronoms, le pluriel (CM1) et les contraires (CP) */
  PRONOMS.push(
    ['Tom écrit une carte <mark>à son grand-père</mark>.', 'Tom lui écrit une carte.', ['Tom les écrit une carte.', 'Tom leur écrit une carte.', 'Tom l\'écrit une carte.'], '« À son grand-père » : une seule personne, introduite par « à » → lui.'],
    ['Papa lave <mark>la voiture</mark>.', 'Papa la lave.', ['Papa lui lave.', 'Papa le lave.', 'Papa les lave.'], '« La voiture » : féminin singulier, complément du verbe → la.'],
    ['<mark>Le chien et le chat</mark> dorment.', 'Ils dorment.', ['Elles dorment.', 'Il dort.', 'Nous dormons.'], '« Le chien et le chat » : plusieurs, au masculin → ils.'],
    ['Nous regardons <mark>les étoiles</mark>.', 'Nous les regardons.', ['Nous leur regardons.', 'Nous la regardons.', 'Nous lui regardons.'], '« Les étoiles » : pluriel, complément du verbe → les.'],
    ['La maîtresse parle <mark>aux élèves</mark>.', 'La maîtresse leur parle.', ['La maîtresse les parle.', 'La maîtresse lui parle.', 'La maîtresse leurs parle.'], '« Aux élèves » : plusieurs personnes, introduites par « à » → leur (sans s).'],
    ['<mark>Toi et ton frère</mark> rangez la chambre.', 'Vous rangez la chambre.', ['Ils rangent la chambre.', 'Nous rangeons la chambre.', 'Tu ranges la chambre.'], '« Toi et ton frère » : toi + une autre personne → vous.'],
    ['Léo écoute <mark>son professeur</mark>.', 'Léo l\'écoute.', ['Léo lui écoute.', 'Léo leur écoute.', 'Léo les écoute.'], '« Son professeur » : masculin singulier, complément du verbe → le, qui devient l\' devant une voyelle.'],
    ['<mark>La neige</mark> recouvre les toits.', 'Elle recouvre les toits.', ['Il recouvre les toits.', 'Elles recouvrent les toits.', 'On recouvre les toits.'], '« La neige » : féminin singulier → elle.'],
    ['J\'offre des fleurs <mark>à mes parents</mark>.', 'Je leur offre des fleurs.', ['Je les offre des fleurs.', 'Je lui offre des fleurs.', 'Je leurs offre des fleurs.'], '« À mes parents » : plusieurs personnes, introduites par « à » → leur.']
  );
  PLURIEL.push(['bocal', 'bocaux', ['bocals', 'bocauxs', 'boceaux']], ['carnaval', 'carnavals', ['carnavaux', 'carnavales', 'carnavaus']], ['feu', 'feux', ['feus', 'feuxs', 'feues']],
    ['pou', 'poux', ['pous', 'pouxs', 'poues']], ['château', 'châteaux', ['châteaus', 'châteauxs', 'chateaus']], ['neveu', 'neveux', ['neveus', 'neveuxs', 'neveues']], ['vitrail', 'vitraux', ['vitrails', 'vitrauxs', 'vitreaux']],
    ['tapis', 'tapis', ['tapiss', 'tapix', 'tapies']], ['noyau', 'noyaux', ['noyaus', 'noyauxs', 'noyeaux']]);
  CONTRAIRES_CP.push(['blanc', 'noir', ['gris', 'rouge']], ['fort', 'faible', ['grand', 'gros']], ['riche', 'pauvre', ['joli', 'gentil']], ['commencer', 'finir', ['partir', 'jouer']],
    ['acheter', 'vendre', ['payer', 'prendre']], ['gentil', 'méchant', ['poli', 'calme']], ['sucré', 'salé', ['bon', 'chaud']], ['vrai', 'faux', ['juste', 'bon']]);
  ORDRE_CP.push(
    ['Le pompier éteint le feu.', ['Le feu éteint le pompier.', 'Éteint le pompier le feu.'], '🚒'], ['La chèvre mange de l\'herbe.', ['L\'herbe mange la chèvre.', 'Mange la chèvre de l\'herbe.'], '🐐'],
    ['Lili caresse son chat.', ['Son chat caresse Lili.', 'Caresse Lili son chat.'], '🐈'], ['Le boulanger fait du pain.', ['Le pain fait du boulanger.', 'Fait le boulanger du pain.'], '🥖'],
    ['Mon frère range ses jouets.', ['Ses jouets rangent mon frère.', 'Range mon frère ses jouets.'], '🧸'], ['Le singe mange une banane.', ['Une banane mange le singe.', 'Mange le singe une banane.'], '🐒']
  );
  FEMININ_CP.push(['🐰', 'une lapine …', 'grise', 'gris', 'un lapin gris'], ['🧑‍🍳', 'une cuisinière …', 'contente', 'content', 'un cuisinier content'], ['🦆', 'une … cane', 'petite', 'petit', 'un petit canard'], ['🎒', 'une … valise', 'grosse', 'gros', 'un gros sac']);
  /* ===================== 11/12/2026 : CE1 et CM1, 2e et 3e trimestres (programme de français 2024 : CE1 « au présent, à l'imparfait, au futur puis au passé composé » ; programme du cycle 3 2025 pour le CM1) ===================== */
  var POOL_CE1 = ['être', 'avoir', 'chanter', 'jouer', 'parler', 'marcher', 'danser', 'regarder', 'aimer', 'donner', 'sauter', 'écouter', 'dessiner', 'crier'];
  var POOL_PC_CE1 = ['être', 'avoir', 'chanter', 'jouer', 'parler', 'danser', 'regarder', 'donner', 'dessiner', 'arriver', 'tomber', 'rentrer'];
  var NEG_CE1 = [
    ['Je mange une pomme.', 'Je ne mange pas de pomme.', ['Je mange pas une pomme.', 'Je ne mange une pomme pas.'], 'La négation entoure le verbe : ne … pas. Et « une pomme » devient « de pomme ».'],
    ['Léo aime les épinards.', 'Léo n\'aime pas les épinards.', ['Léo aime pas les épinards.', 'Léo n\'aime les épinards pas.'], 'Devant une voyelle, ne devient n\' : Léo n\'aime pas.'],
    ['Il pleut.', 'Il ne pleut pas.', ['Il pleut pas.', 'Il ne pas pleut.'], '« Ne » se place avant le verbe, « pas » après le verbe.'],
    ['Nous jouons dans la cour.', 'Nous ne jouons pas dans la cour.', ['Nous jouons ne pas dans la cour.', 'Nous ne pas jouons dans la cour.'], 'Le verbe « jouons » est entouré par ne … pas.'],
    ['Tu es fatigué.', 'Tu n\'es pas fatigué.', ['Tu es pas fatigué.', 'Tu n\'es fatigué pas.'], 'Devant une voyelle, ne devient n\'.'],
    ['Le chat dort.', 'Le chat ne dort pas.', ['Le chat dort ne pas.', 'Le chat ne pas dort.'], 'Ne … pas encadre le verbe « dort ».'],
    ['J\'ai un vélo.', 'Je n\'ai pas de vélo.', ['J\'ai pas de vélo.', 'Je n\'ai un vélo pas.'], 'Je n\'ai pas : n\' devant une voyelle. Et « un vélo » devient « de vélo ».'],
    ['Elles chantent fort.', 'Elles ne chantent pas fort.', ['Elles chantent ne pas fort.', 'Elles ne chantent fort pas.'], 'Ne … pas autour du verbe « chantent ».'],
    ['Maman regarde la télévision.', 'Maman ne regarde pas la télévision.', ['Maman regarde pas la télévision.', 'Maman ne pas regarde la télévision.'], '« Ne » se place avant le verbe, « pas » après.'],
    ['Vous êtes en retard.', 'Vous n\'êtes pas en retard.', ['Vous êtes pas en retard.', 'Vous êtes ne pas en retard.'], 'Devant une voyelle, ne devient n\'.'],
    ['Le bébé pleure.', 'Le bébé ne pleure pas.', ['Le bébé pleure pas.', 'Le bébé pas ne pleure.'], 'Ne … pas encadre le verbe.'],
    ['Il y a du pain.', 'Il n\'y a pas de pain.', ['Il y a pas du pain.', 'Il n\'y a du pain pas.'], 'Il n\'y a pas : et « du pain » devient « de pain ».'],
    ['Nous avons des billes.', 'Nous n\'avons pas de billes.', ['Nous avons pas de billes.', 'Nous n\'avons des billes pas.'], 'N\' devant une voyelle ; « des billes » devient « de billes ».'],
    ['Tom écoute la maîtresse.', 'Tom n\'écoute pas la maîtresse.', ['Tom écoute pas la maîtresse.', 'Tom n\'écoute la maîtresse pas.'], 'N\' devant la voyelle de « écoute ».']];
  var TYPES_CE1 = [
    ['Range ta chambre.', 'impérative', 'On donne un ordre ou un conseil : phrase impérative.'], ['Le soleil brille.', 'déclarative', 'On raconte, on dit quelque chose : phrase déclarative.'], ['As-tu faim ?', 'interrogative', 'On pose une question, il y a un point d\'interrogation : phrase interrogative.'],
    ['Ferme la porte, s\'il te plaît.', 'impérative', 'On demande de faire quelque chose : phrase impérative.'], ['Où est mon cartable ?', 'interrogative', 'C\'est une question : phrase interrogative.'], ['Mon frère a sept ans.', 'déclarative', 'On donne une information : phrase déclarative.'],
    ['Est-ce que tu viens au parc ?', 'interrogative', 'Est-ce que… ? : c\'est une question.'], ['Mets ton manteau.', 'impérative', 'Un ordre : phrase impérative.'], ['Les oiseaux chantent dans l\'arbre.', 'déclarative', 'On raconte ce qui se passe : phrase déclarative.'],
    ['Lave-toi les mains.', 'impérative', 'Un ordre : phrase impérative.'], ['Pourquoi pleures-tu ?', 'interrogative', 'Une question : phrase interrogative.'], ['Nous partons en vacances demain.', 'déclarative', 'On donne une information : phrase déclarative.'],
    ['Écoutez bien la consigne.', 'impérative', 'Un ordre donné à plusieurs personnes : phrase impérative.'], ['Quel âge as-tu ?', 'interrogative', 'Une question : phrase interrogative.'], ['Le gâteau est dans le four.', 'déclarative', 'On dit quelque chose : phrase déclarative.']];
  var EXCL_CE1 = [['Quel beau dessin !', ['Tu as fait un dessin.', 'As-tu fait un dessin ?']], ['Comme il fait froid !', ['Il fait froid.', 'Fait-il froid ?']], ['Que ce gâteau est bon !', ['Ce gâteau est bon.', 'Ce gâteau est-il bon ?']], ['Quelle belle journée !', ['C\'est une belle journée.', 'Est-ce une belle journée ?']], ['Comme tu cours vite !', ['Tu cours vite.', 'Cours-tu vite ?']], ['Quel courage !', ['Il a du courage.', 'A-t-il du courage ?']], ['Que la mer est bleue !', ['La mer est bleue.', 'La mer est-elle bleue ?']], ['Comme ce chaton est mignon !', ['Ce chaton est mignon.', 'Ce chaton est-il mignon ?']]];
  /* accord dans le groupe nominal : [emoji, nom au singulier, nom au pluriel, genre, adjectif (m, f, m pl, f pl), adjectif placé avant le nom ?] */
  var ADJ_CE1 = { petit: ['petit', 'petite', 'petits', 'petites', 1], grand: ['grand', 'grande', 'grands', 'grandes', 1], noir: ['noir', 'noire', 'noirs', 'noires', 0], vert: ['vert', 'verte', 'verts', 'vertes', 0], joli: ['joli', 'jolie', 'jolis', 'jolies', 1], blanc: ['blanc', 'blanche', 'blancs', 'blanches', 0], rond: ['rond', 'ronde', 'ronds', 'rondes', 0], gris: ['gris', 'grise', 'gris', 'grises', 0], gros: ['gros', 'grosse', 'gros', 'grosses', 1] };
  var GN_CE1 = [['🐈', 'chat', 'chats', 'm', ['petit', 'noir', 'gris', 'gros']], ['🏠', 'maison', 'maisons', 'f', ['petit', 'grand', 'blanc', 'joli']], ['🍏', 'pomme', 'pommes', 'f', ['vert', 'rond', 'gros', 'petit']], ['🐘', 'éléphant', 'éléphants', 'm', ['gros', 'gris', 'petit']], ['🌹', 'fleur', 'fleurs', 'f', ['joli', 'blanc', 'petit']], ['🐑', 'mouton', 'moutons', 'm', ['blanc', 'noir', 'petit', 'gros']], ['🚗', 'voiture', 'voitures', 'f', ['vert', 'noir', 'petit', 'gris']], ['🎈', 'ballon', 'ballons', 'm', ['vert', 'rond', 'gros', 'petit']], ['🐭', 'souris', 'souris', 'f', ['gris', 'petit', 'blanc']], ['🦋', 'papillon', 'papillons', 'm', ['joli', 'blanc', 'petit']], ['🐸', 'grenouille', 'grenouilles', 'f', ['vert', 'petit', 'gros']], ['🚌', 'bus', 'bus', 'm', ['vert', 'grand', 'gris']]];
  var MUETTE_CE1 = [['un cha…', 't', ['d', 's'], 'On entend le t dans « chaton » : un chat.'], ['un ra…', 't', ['s', 'd'], 'On entend le t dans « raton » : un rat.'], ['gran…', 'd', ['t', 's'], 'Au féminin, on entend le d : grande. Donc grand.'], ['peti…', 't', ['d', 's'], 'Au féminin, on entend le t : petite. Donc petit.'], ['gri…', 's', ['t', 'x'], 'Au féminin, on entend le s : grise. Donc gris.'], ['blan…', 'c', ['t', 'd'], 'On entend un ch au féminin : blanche. Au masculin, on écrit blanc.'], ['un trico…', 't', ['d', 's'], 'On entend le t dans « tricoter » : un tricot.'], ['un galo…', 'p', ['t', 'd'], 'On entend le p dans « galoper » : un galop.'], ['un spor…', 't', ['d', 's'], 'On entend le t dans « sportif » : le sport.'], ['chau…', 'd', ['t', 's'], 'Au féminin, on entend le d : chaude. Donc chaud.'], ['froi…', 'd', ['t', 's'], 'Au féminin, on entend le d : froide. Donc froid.'], ['gro…', 's', ['t', 'x'], 'Au féminin, on entend le s : grosse. Donc gros.'], ['un renar…', 'd', ['t', 's'], 'On entend le d dans « renarde » : un renard.'], ['un sabo…', 't', ['d', 's'], 'On entend le t dans « saboter » : un sabot.'], ['le lai…', 't', ['s', 'd'], 'On entend le t dans « laitier » : le lait.'], ['un poin…', 't', ['d', 's'], 'On entend le t dans « pointu » : un point.'], ['un marchan…', 'd', ['t', 's'], 'On entend le d dans « marchande » : un marchand.'], ['un tapi…', 's', ['t', 'x'], 'On entend le s dans « tapisserie » : un tapis.'], ['un cam…', 'p', ['t', 'd'], 'On entend le p dans « camper » : un camp.'], ['un ri…', 'z', ['s', 'x'], 'On entend le z dans « rizière » : le riz.'], ['lon…', 'g', ['t', 'd'], 'Au féminin, on entend le g : longue. Donc long.'], ['un bon…', 'd', ['t', 's'], 'On entend le d dans « bondir » : un bond.'], ['un sau…', 't', ['d', 's'], 'On entend le t dans « sauter » : un saut.'], ['un dra…', 'p', ['t', 'd'], 'On entend le p dans « draper » : un drap.']];
  var COD_CM1 = [
    ['Léa regarde <mark>le chat</mark>.', 'Léa le regarde.', ['Léa la regarde.', 'Léa lui regarde.', 'Léa regarde le.'], '« Le chat » : masculin singulier, complément sans préposition → le.'],
    ['Je donne un os <mark>au chien</mark>.', 'Je lui donne un os.', ['Je le donne un os.', 'Je leur donne un os.', 'Je donne lui un os.'], 'On donne quelque chose À quelqu\'un : → lui.'],
    ['Tom parle <mark>à ses amis</mark>.', 'Tom leur parle.', ['Tom les parle.', 'Tom lui parle.', 'Tom leurs parle.'], 'Parler À plusieurs personnes → leur (sans s : c\'est un pronom).'],
    ['Nous aimons <mark>les fraises</mark>.', 'Nous les aimons.', ['Nous leur aimons.', 'Nous la aimons.', 'Nous aimons les.'], '« Les fraises » : pluriel, sans préposition → les.'],
    ['Maman range <mark>la vaisselle</mark>.', 'Maman la range.', ['Maman le range.', 'Maman lui range.', 'Maman range la.'], '« La vaisselle » : féminin singulier → la.'],
    ['Vous ouvrez <mark>la fenêtre</mark>.', 'Vous l\'ouvrez.', ['Vous lui ouvrez.', 'Vous les ouvrez.', 'Vous ouvrez la.'], '« La fenêtre » → la, qui devient l\' devant une voyelle : vous l\'ouvrez.'],
    ['Tu écoutes <mark>la maîtresse</mark>.', 'Tu l\'écoutes.', ['Tu lui écoutes.', 'Tu les écoutes.', 'Tu écoutes la.'], 'On écoute quelqu\'un (sans préposition) → la, puis l\' devant une voyelle.'],
    ['Les enfants obéissent <mark>à leurs parents</mark>.', 'Les enfants leur obéissent.', ['Les enfants les obéissent.', 'Les enfants lui obéissent.', 'Les enfants leurs obéissent.'], 'On obéit À quelqu\'un ; ici plusieurs personnes → leur.'],
    ['Le chien suit <mark>son maître</mark>.', 'Le chien le suit.', ['Le chien lui suit.', 'Le chien la suit.', 'Le chien suit le.'], 'On suit quelqu\'un (sans préposition), masculin singulier → le.'],
    ['Elle téléphone <mark>à sa sœur</mark>.', 'Elle lui téléphone.', ['Elle la téléphone.', 'Elle leur téléphone.', 'Elle téléphone lui.'], 'On téléphone À quelqu\'un → lui (pour une fille comme pour un garçon).'],
    ['Je cherche <mark>mes lunettes</mark>.', 'Je les cherche.', ['Je leur cherche.', 'Je la cherche.', 'Je cherche les.'], '« Mes lunettes » : pluriel → les.'],
    ['Papa répare <mark>le vélo</mark>.', 'Papa le répare.', ['Papa la répare.', 'Papa lui répare.', 'Papa répare le.'], '« Le vélo » : masculin singulier → le.'],
    ['Tu offres des fleurs <mark>à ta maman</mark>.', 'Tu lui offres des fleurs.', ['Tu les offres des fleurs.', 'Tu leur offres des fleurs.', 'Tu offres lui des fleurs.'], 'Offrir À quelqu\'un → lui.'],
    ['Le directeur félicite <mark>les élèves</mark>.', 'Le directeur les félicite.', ['Le directeur leur félicite.', 'Le directeur lui félicite.', 'Le directeur félicite les.'], 'On félicite quelqu\'un (sans préposition), au pluriel → les.'],
    ['Léo prête son ballon <mark>à Inès</mark>.', 'Léo lui prête son ballon.', ['Léo la prête son ballon.', 'Léo leur prête son ballon.', 'Léo prête lui son ballon.'], 'Prêter À quelqu\'un → lui.'],
    ['Mamie raconte une histoire <mark>aux enfants</mark>.', 'Mamie leur raconte une histoire.', ['Mamie les raconte une histoire.', 'Mamie lui raconte une histoire.', 'Mamie leurs raconte une histoire.'], 'Raconter À plusieurs personnes → leur.'],
    ['Nous attendons <mark>le bus</mark>.', 'Nous l\'attendons.', ['Nous lui attendons.', 'Nous les attendons.', 'Nous attendons le.'], '« Le bus » → le, qui devient l\' devant une voyelle.'],
    ['Je lave <mark>mes mains</mark>.', 'Je les lave.', ['Je leur lave.', 'Je la lave.', 'Je lave les.'], '« Mes mains » : pluriel → les.'],
    ['Tu dis bonjour <mark>au facteur</mark>.', 'Tu lui dis bonjour.', ['Tu le dis bonjour.', 'Tu leur dis bonjour.', 'Tu dis lui bonjour.'], 'Dire quelque chose À quelqu\'un → lui.'],
    ['Les élèves écrivent une lettre <mark>aux soldats</mark>.', 'Les élèves leur écrivent une lettre.', ['Les élèves les écrivent une lettre.', 'Les élèves lui écrivent une lettre.', 'Les élèves leurs écrivent une lettre.'], 'Écrire À plusieurs personnes → leur.'],
    ['Lina mange <mark>la tarte</mark>.', 'Lina la mange.', ['Lina le mange.', 'Lina lui mange.', 'Lina mange la.'], '« La tarte » : féminin singulier → la.'],
    ['Vous rangez <mark>vos jouets</mark>.', 'Vous les rangez.', ['Vous leur rangez.', 'Vous le rangez.', 'Vous rangez les.'], '« Vos jouets » : pluriel → les.'],
    ['Il sourit <mark>à la boulangère</mark>.', 'Il lui sourit.', ['Il la sourit.', 'Il leur sourit.', 'Il sourit lui.'], 'Sourire À quelqu\'un → lui.'],
    ['J\'invite <mark>mes cousins</mark>.', 'Je les invite.', ['Je leur invite.', 'J\'les invite.', 'J\'invite les.'], '« Mes cousins » : pluriel, sans préposition → les. Je ne s\'élide pas devant « les ».']];
  var ADJ_CM1 = [
    ['une fille … (heureux)', 'heureuse', ['heureuxe', 'heureux'], 'Les adjectifs en -eux font -euse au féminin : heureuse.'], ['une réponse … (faux)', 'fausse', ['fauxe', 'fausee'], 'Faux → fausse au féminin.'], ['une couleur … (vif)', 'vive', ['vife', 'vifve'], 'Les adjectifs en -f font -ve au féminin : vive.'], ['une robe … (neuf)', 'neuve', ['neufe', 'neufve'], 'Neuf → neuve au féminin.'],
    ['une maison … (ancien)', 'ancienne', ['anciene', 'ancien'], 'Les adjectifs en -ien doublent le n : ancienne.'], ['une … idée (bon)', 'bonne', ['bone', 'bon'], 'Bon → bonne : on double le n.'], ['une chienne … (gentil)', 'gentille', ['gentile', 'gentil'], 'Gentil → gentille : on double le l.'], ['une neige … (blanc)', 'blanche', ['blance', 'blanque'], 'Blanc → blanche au féminin.'],
    ['une route … (long)', 'longue', ['longe', 'long'], 'Long → longue : on ajoute u pour garder le son [g].'], ['une voix … (doux)', 'douce', ['douxe', 'douse'], 'Doux → douce au féminin.'], ['une … pomme (gros)', 'grosse', ['grose', 'gros'], 'Gros → grosse : on double le s.'], ['une fille … (sportif)', 'sportive', ['sportife', 'sportifve'], '-f → -ve : sportive.'],
    ['une … fleur (beau)', 'belle', ['beaue', 'bele'], 'Beau → belle au féminin.'], ['une … voiture (nouveau)', 'nouvelle', ['nouveaue', 'nouvele'], 'Nouveau → nouvelle au féminin.'], ['une … dame (vieux)', 'vieille', ['vieuxe', 'vieile'], 'Vieux → vieille au féminin.'], ['une eau … (frais)', 'fraîche', ['fraise', 'frèche'], 'Frais → fraîche, avec un accent circonflexe.'],
    ['une feuille … (sec)', 'sèche', ['sece', 'seche'], 'Sec → sèche, avec un accent grave.'], ['la … place (premier)', 'première', ['premiere', 'premiére'], 'Premier → première : -er devient -ère.'], ['les … châteaux (beau)', 'beaux', ['beaus', 'beau'], 'Les adjectifs en -eau prennent un x au pluriel : beaux.'], ['des résultats … (normal)', 'normaux', ['normals', 'normal'], 'Les adjectifs en -al font souvent -aux au pluriel : normaux.'],
    ['des chats … (gris)', 'gris', ['griss', 'grix'], 'Gris finit déjà par s : il ne change pas au pluriel.'], ['des garçons … (heureux)', 'heureux', ['heureuxs', 'heureus'], 'Heureux finit déjà par x : il ne change pas au masculin pluriel.'], ['des chaussures … (neuf)', 'neuves', ['neufs', 'neuve'], 'Chaussures : féminin pluriel. Neuf → neuve → neuves.'], ['des amies … (jaloux)', 'jalouses', ['jalouxes', 'jaloux'], 'Féminin pluriel : jaloux → jalouse → jalouses.'],
    ['les … nouvelles (bon)', 'bonnes', ['bones', 'bons'], 'Nouvelles : féminin pluriel. Bon → bonne → bonnes.'], ['des pays … (lointain)', 'lointains', ['lointaines', 'lointain'], 'Pays : masculin pluriel → lointains.']];
  /* groupe nominal : [groupe, nom noyau, adjectifs, déterminant] */
  var GN_CM1 = [['le petit chat noir', 'chat', ['petit', 'noir'], 'le'], ['une grande maison blanche', 'maison', ['grande', 'blanche'], 'une'], ['ce gros chien gentil', 'chien', ['gros', 'gentil'], 'ce'], ['mes nouvelles chaussures rouges', 'chaussures', ['nouvelles', 'rouges'], 'mes'], ['un long voyage', 'voyage', ['long'], 'un'], ['la jolie poupée', 'poupée', ['jolie'], 'la'], ['un vent froid', 'vent', ['froid'], 'un'], ['des fleurs jaunes', 'fleurs', ['jaunes'], 'des'], ['ma vieille voiture', 'voiture', ['vieille'], 'ma'], ['un énorme gâteau', 'gâteau', ['énorme'], 'un'], ['cette belle journée ensoleillée', 'journée', ['belle', 'ensoleillée'], 'cette'], ['les hautes montagnes', 'montagnes', ['hautes'], 'les'], ['un pull chaud', 'pull', ['chaud'], 'un'], ['une histoire drôle', 'histoire', ['drôle'], 'une'], ['ton cartable neuf', 'cartable', ['neuf'], 'ton'], ['un petit oiseau bleu', 'oiseau', ['petit', 'bleu'], 'un'], ['ces grands arbres verts', 'arbres', ['grands', 'verts'], 'ces'], ['notre jeune voisine', 'voisine', ['jeune'], 'notre']];
  var TEMPS_CM1_EXPL = { pr: 'Le verbe est au présent : l\'action se passe maintenant.', imp: 'Terminaison en -ais, -ait, -ions, -iez, -aient : on voit la marque -ai- ou -i- de l\'imparfait.', fut: 'On entend le r avant la terminaison (-rai, -ras, -ra, -rons, -rez, -ront) : c\'est le futur.', pc: 'L\'auxiliaire (être ou avoir) au présent + le participe passé : c\'est le passé composé.' };
  A.push(
    { id: 'imparfait-ce1', niv: 'CE1', emoji: '⏪', titre: 'L\'imparfait', desc: 'J\'étais, tu avais, il chantait', gen: genConj('imp', POOL_CE1) },
    { id: 'futur-ce1', niv: 'CE1', emoji: '⏩', titre: 'Le futur', desc: 'Je serai, tu auras, il chantera', gen: genConj('fut', POOL_CE1) },
    { id: 'passe-compose-ce1', niv: 'CE1', emoji: '✅', titre: 'Le passé composé', desc: 'J\'ai chanté, il est tombé', gen: genConj('pc', POOL_PC_CE1) },
    { id: 'formes-ce1', niv: 'CE1', emoji: '🚫', titre: 'Ne … pas, et les points', desc: 'Phrase négative, question, ordre, exclamation', audio: true,
      gen: function (R) { var t = R.ent(0, 2);
        if (t === 0) { var x = R.un(NEG_CE1); return { cle: 'ng' + x[0], vis: '<span class="ph">' + esc(x[0]) + '</span>', q: 'Quelle est la phrase à la <b>forme négative</b> ?', dit: 'Quelle est la phrase à la forme négative ?', rep: x[1], choix: R.mel([x[1]].concat(x[2])).map(lettre), cols: 1, expl: esc(x[3]) }; }
        if (t === 1) { var y = R.un(TYPES_CE1); return { cle: 'ty' + y[0], vis: '<span class="ph">' + esc(y[0]) + '</span>', q: 'Quel est le type de cette phrase ?', dit: 'Quel est le type de cette phrase ?', rep: y[1], choix: ['déclarative', 'interrogative', 'impérative'].map(lettre), cols: 1, expl: esc(y[2]) }; }
        var z = R.un(EXCL_CE1); return { cle: 'ex' + z[0], q: 'Quelle phrase est à la <b>forme exclamative</b> ?', dit: 'Quelle phrase est à la forme exclamative ?', rep: z[0], choix: R.mel([z[0]].concat(z[1])).map(lettre), cols: 1, expl: '« ' + esc(z[0]) + ' » exprime une émotion (surprise, joie, admiration) et se termine par un point d\'exclamation.' }; } },
    { id: 'accord-gn-ce1', niv: 'CE1', emoji: '🔗', titre: 'La chaîne des accords', desc: 'Les petits chats noirs', audio: true,
      gen: function (R) { var x = R.un(GN_CE1), a = ADJ_CE1[R.un(x[4])], pl = R.ent(0, 1), f = x[3] === 'f', k = (pl ? 2 : 0) + (f ? 1 : 0), avant = a[4];
        var voy = !avant && /^[aeéiouh]/.test(x[1]), det = pl ? (avant ? 'les' : R.un(['des', 'les'])) : f ? (voy ? 'une' : R.un(['une', 'la'])) : (voy ? 'un' : R.un(['un', 'le'])), nom = pl ? x[2] : x[1];
        var gn = function (adj, n) { return det + ' ' + (avant ? adj + ' ' + n : n + ' ' + adj); };
        var bon = gn(a[k], nom), l = [gn(a[pl ? (f ? 1 : 0) : (f ? 3 : 2)], nom), gn(a[(pl ? 2 : 0) + (f ? 0 : 1)], nom), gn(a[k], pl ? x[1] : x[2]), gn(a[f ? 1 : 0], pl ? x[1] : x[2])].filter(function (z) { return z !== bon; });
        return { cle: 'gn' + bon, vis: img(pl ? x[0] + x[0] + x[0] : x[0]), q: 'Quel groupe est bien accordé ?', dit: 'Quel groupe est bien accordé ?', rep: bon, choix: R.qcm(bon, R.mel(l), 3).map(lettre), cols: 1,
          expl: 'Le nom « ' + esc(nom) + ' » est ' + (f ? 'féminin' : 'masculin') + ' ' + (pl ? 'pluriel' : 'singulier') + ' : le déterminant et l\'adjectif s\'accordent avec lui. On écrit « ' + esc(bon) + ' ».' }; } },
    { id: 'lettre-muette-ce1', niv: 'CE1', emoji: '🤫', titre: 'La lettre muette', desc: 'Chat comme chaton, grand comme grande', audio: true, gen: liste(MUETTE_CE1, 'Quelle lettre muette faut-il écrire à la fin ?', 3) },
    { id: 'quel-temps-cm1', niv: 'CM1', emoji: '🕰️', titre: 'À quel temps est le verbe ?', desc: 'Présent, imparfait, futur, passé composé',
      gen: function (R) { var V = ['être', 'avoir', 'aller', 'faire', 'dire', 'venir', 'pouvoir', 'voir', 'vouloir', 'prendre'].concat(ER.slice(0, 12), IR.slice(0, 5)), v = R.un(V), t = R.un(['pr', 'imp', 'fut', 'pc']), p = R.ent(0, 5), f = conj(v, t, p);
        var etre = t === 'pc' && ((IRR[v] && IRR[v].aux === 'être') || AUX_ETRE_ER[v]), suj = p === 2 ? R.un(etre ? ['il', 'Léo'] : ['il', 'elle', 'Léo', 'Inès']) : p === 5 ? R.un(etre ? ['ils', 'les garçons'] : ['ils', 'elles', 'les enfants']) : PERS[p];
        var ph = p === 0 ? avecSujet(0, f) : suj + ' ' + f;
        return { cle: 'qt' + v + t + p + suj, vis: '<span class="ph">' + esc(ph) + '</span>', q: 'À quel temps est conjugué le verbe <b>' + v + '</b> ?', rep: TEMPS[t], choix: ['présent', 'imparfait', 'futur', 'passé composé'].map(lettre), cols: 2, expl: esc(TEMPS_CM1_EXPL[t]) }; } },
    { id: 'pronom-cod-cm1', niv: 'CM1', emoji: '🔁', titre: 'Le, la, les, lui, leur', desc: 'Remplacer un complément par un pronom',
      gen: function (R) { var x = R.un(COD_CM1); return { cle: 'pc' + x[0], vis: '<span class="ph">' + x[0] + '</span>', q: 'Remplace le groupe surligné par un pronom.', rep: x[1], choix: R.mel([x[1]].concat(R.tirer(x[2], 2))).map(lettre), cols: 1, expl: esc(x[3]) }; } },
    { id: 'adjectif-cm1', niv: 'CM1', emoji: '🎨', titre: 'Accorder l\'adjectif', desc: 'Heureux, heureuse ; beau, beaux', gen: liste(ADJ_CM1, 'Écris l\'adjectif bien accordé.', 3) },
    { id: 'nom-noyau-cm1', niv: 'CM1', emoji: '🎯', titre: 'Le nom noyau et l\'adjectif', desc: 'Dans le groupe nominal',
      gen: function (R) { var x = R.un(GN_CM1), mots = x[0].split(' ');
        if (R.ent(0, 1)) return { cle: 'nn' + x[0], vis: '<span class="ph">' + esc(x[0]) + '</span>', q: 'Quel est le <b>nom noyau</b> de ce groupe nominal ?', rep: x[1], choix: mots.map(lettre), cols: 2, expl: 'Le nom noyau est le mot principal : « ' + esc(x[1]) + ' ». Le déterminant (' + esc(x[3]) + ') et ' + (x[2].length > 1 ? 'les adjectifs (' + x[2].join(', ') + ')' : 'l\'adjectif (' + x[2][0] + ')') + ' s\'accordent avec lui.' };
        var a = R.un(x[2]), autres = mots.filter(function (m) { return x[2].indexOf(m) < 0; });
        return { cle: 'na' + x[0] + a, vis: '<span class="ph">' + esc(x[0]) + '</span>', q: 'Quel mot est un <b>adjectif</b> ?', rep: a, choix: R.mel([a].concat(autres)).map(lettre), cols: 2, expl: '« ' + esc(a) + ' » dit comment est le nom « ' + esc(x[1]) + ' » : c\'est un adjectif. Placé juste à côté du nom, on l\'appelle aussi adjectif épithète.' }; } }
  );
  /* 22/12 : programme du CP (cycle 2) : forme négative, pronoms personnels, synonymes. Ajoutés en fin de liste. */
  var NEGATION_CP = [['Le chat dort.', 'Le chat ne dort pas.'], ['Léa chante.', 'Léa ne chante pas.'], ['Tom joue au ballon.', 'Tom ne joue pas au ballon.'], ['Il pleut.', 'Il ne pleut pas.'], ['Le bébé pleure.', 'Le bébé ne pleure pas.'], ['Papa cuisine.', 'Papa ne cuisine pas.'], ['La porte est ouverte.', 'La porte n\'est pas ouverte.'], ['Le chien aboie.', 'Le chien n\'aboie pas.'], ['Mamie arrive.', 'Mamie n\'arrive pas.'], ['La soupe est chaude.', 'La soupe n\'est pas chaude.'], ['Nina saute.', 'Nina ne saute pas.'], ['Le train part.', 'Le train ne part pas.'], ['Je vois la lune.', 'Je ne vois pas la lune.'], ['Hugo aime les épinards.', 'Hugo n\'aime pas les épinards.'], ['Le lion rugit.', 'Le lion ne rugit pas.'], ['Il fait froid.', 'Il ne fait pas froid.']];
  var PRONOMS_CP = [['le chat', 'il'], ['la vache', 'elle'], ['les garçons', 'ils'], ['les filles', 'elles'], ['mon papa', 'il'], ['ma maman', 'elle'], ['le ballon', 'il'], ['la voiture', 'elle'], ['les chiens', 'ils'], ['les fleurs', 'elles'], ['Tom', 'il'], ['Léa', 'elle'], ['les oiseaux', 'ils'], ['les pommes', 'elles'], ['le soleil', 'il'], ['la lune', 'elle'], ['les arbres', 'ils'], ['les étoiles', 'elles']];
  var SYNONYMES_CP = [['content', 'joyeux', ['triste', 'fâché']], ['joli', 'beau', ['laid', 'vieux']], ['petit', 'minuscule', ['grand', 'lourd']], ['grand', 'immense', ['petit', 'court']], ['un vélo', 'une bicyclette', ['une voiture', 'un train']], ['une auto', 'une voiture', ['un avion', 'un bateau']], ['finir', 'terminer', ['commencer', 'ouvrir']], ['crier', 'hurler', ['chuchoter', 'dormir']], ['un docteur', 'un médecin', ['un boulanger', 'un pompier']], ['un habit', 'un vêtement', ['un jouet', 'un repas']], ['casser', 'briser', ['réparer', 'ranger']], ['regarder', 'observer', ['écouter', 'toucher']], ['un chemin', 'un sentier', ['une rivière', 'un pont']], ['un copain', 'un ami', ['un ennemi', 'un inconnu']], ['laver', 'nettoyer', ['salir', 'casser']], ['effrayé', 'apeuré', ['joyeux', 'endormi']]];
  A.push(
    { id: 'negation-cp', niv: 'CP', emoji: '🙅', titre: 'La phrase qui dit non', desc: 'ne… pas', audio: true,
      gen: function (R) { var x = R.un(NEGATION_CP), regle = 'Pour dire non, on met « ne » (ou « n\' ») avant le verbe et « pas » après.';
        if (R.ent(0, 1)) return { cle: 'ng' + x[0], q: 'Quelle phrase dit non ?', rep: x[1], choix: R.mel([x[0], x[1]]).map(lettre), cols: 1, expl: regle };
        var y = R.un(NEGATION_CP.filter(function (z) { return z !== x; }));
        return { cle: 'nc' + x[0], vis: '<span class="ph">' + esc(x[0]) + '</span>', q: 'Quelle phrase dit le contraire ?', dit: x[0] + ' Quelle phrase dit le contraire ?', rep: x[1], choix: R.mel([x[1], y[1], x[0]]).map(lettre), cols: 1, expl: regle }; } },
    { id: 'pronoms-cp', niv: 'CP', emoji: '🧒', titre: 'Il, elle, ils ou elles ?', desc: 'Les petits mots qui remplacent', audio: true,
      gen: function (R) { var x = R.un(PRONOMS_CP); return { cle: 'pr' + x[0], vis: '<span class="ph">' + esc(x[0]) + '</span>', q: 'Quel petit mot peut remplacer ces mots ?', dit: 'Quel petit mot peut remplacer : ' + x[0] + ' ?', rep: x[1], choix: ['il', 'elle', 'ils', 'elles'].map(lettre), cols: 2, expl: 'On peut remplacer « ' + x[0] + ' » par « ' + x[1] + ' ».' }; } },
    { id: 'synonymes-cp', niv: 'CP', emoji: '👯', titre: 'Presque pareil', desc: 'Deux mots qui veulent dire la même chose', audio: true,
      gen: function (R) { var x = R.un(SYNONYMES_CP); return { cle: 'sy' + x[0], vis: '<span class="ph">' + esc(x[0]) + '</span>', q: 'Quel mot veut dire presque la même chose ?', dit: 'Quel mot veut dire presque la même chose que : ' + x[0] + ' ?', rep: x[1], choix: R.mel([x[1]].concat(x[2])).map(lettre), cols: 1, expl: '« ' + x[0] + ' » et « ' + x[1] + ' » veulent dire presque la même chose : ce sont des synonymes.' }; } }
  );
  /* 22/12 : programme du CE2 (présent des verbes du 3e groupe, infinitif, sens propre et figuré). */
  var FIGURE_CE2 = [['Je dévore une pomme.', 0, 'On mange vraiment la pomme.'], ['Je dévore ce livre.', 1, 'On ne mange pas le livre : on le lit avec passion.'], ['Le lion rugit dans la savane.', 0, 'Le lion pousse vraiment son cri.'], ['Papa rugit de colère.', 1, 'Papa n\'est pas un lion : il crie très fort.'], ['La neige fond au soleil.', 0, 'La neige devient vraiment de l\'eau.'], ['Ce chaton me fait fondre.', 1, 'Personne ne devient liquide : on est très attendri.'], ['Il a cassé un verre.', 0, 'Le verre est vraiment en morceaux.'], ['Il me casse les oreilles.', 1, 'Les oreilles ne se cassent pas : il fait trop de bruit.'], ['Léa monte l\'escalier.', 0, 'Léa va vraiment vers le haut.'], ['La moutarde me monte au nez.', 1, 'Cela veut dire : je commence à me fâcher.'], ['Le bébé dort dans son lit.', 0, 'Le bébé est vraiment endormi.'], ['La ville dort sous la neige.', 1, 'Une ville ne dort pas : elle est très calme.'], ['Le feu brûle dans la cheminée.', 0, 'Il y a de vraies flammes.'], ['Je brûle d\'envie de jouer.', 1, 'Il n\'y a pas de flammes : j\'ai très envie de jouer.'], ['Le chien court après la balle.', 0, 'Le chien court vraiment.'], ['Le bruit court dans le village.', 1, 'Un bruit n\'a pas de jambes : on se répète la nouvelle.']];
  var INFINITIFS_CE2 = ['être', 'avoir', 'aller', 'faire', 'dire', 'venir', 'pouvoir', 'voir', 'vouloir', 'prendre', 'chanter', 'jouer', 'marcher', 'finir', 'grandir'];
  A.push(
    { id: 'present-ce2', niv: 'CE2', emoji: '▶️', titre: 'Le présent', desc: 'Je fais, vous dites, ils vont…', gen: genConj('pr', ['être', 'avoir', 'aller', 'faire', 'dire', 'venir', 'pouvoir', 'voir', 'vouloir', 'prendre']) },
    { id: 'infinitif-ce2', niv: 'CE2', emoji: '🔎', titre: 'Trouver l\'infinitif', desc: 'Nous allons : le verbe « aller »',
      gen: function (R) { var v = R.un(INFINITIFS_CE2), p = R.ent(0, 5), t = R.un(['pr', 'imp', 'fut']), forme = avecSujet(p, conj(v, t, p));
        return { cle: 'inf' + v + t + p, vis: '<span class="ph">' + esc(forme.charAt(0).toUpperCase() + forme.slice(1)) + '</span>', q: 'Quel est l\'infinitif de ce verbe ?', rep: v, choix: R.mel([v].concat(R.tirer(INFINITIFS_CE2.filter(function (x) { return x !== v; }), 3))).map(lettre), cols: 2, expl: 'L\'infinitif est le nom du verbe : « ' + forme + ' » vient du verbe « ' + v + ' ».' }; } },
    { id: 'figure-ce2', niv: 'CE2', emoji: '🎭', titre: 'Sens propre ou figuré ?', desc: 'Pour de vrai, ou une image ?',
      gen: function (R) { var x = R.un(FIGURE_CE2); return { cle: 'fg' + x[0], vis: '<span class="ph">' + esc(x[0]) + '</span>', q: 'Cette phrase est-elle au sens propre ou au sens figuré ?', rep: x[1] ? 'figuré' : 'propre', choix: [{ t: 'Sens propre (pour de vrai)', v: 'propre' }, { t: 'Sens figuré (une image)', v: 'figuré' }], cols: 1, expl: x[2] }; } }
  );
  /* 22/12 : programme du CM2 (BO n° 16 du 17/04/2025) : prépositions et conjonctions, négation aux temps composés. */
  var PREPCONJ_CM2 = [['Le chat dort [sous] la table.', 0], ['Je pars [avec] mon frère.', 0], ['Elle rentre [après] le repas.', 0], ['Nous jouons [dans] le jardin.', 0], ['Il travaille [pour] son examen.', 0], ['Léa marche [vers] la gare.', 0], ['Tom est sorti [sans] son manteau.', 0], ['Le livre [de] Nina est neuf.', 0], ['Je reste ici [parce que] il pleut.', 1], ['Nous sortirons [quand] il fera beau.', 1], ['Je pense [que] tu as raison.', 1], ['Il viendra [si] tu l\'invites.', 1], ['Elle lit [pendant que] son frère dort.', 1], ['Rangez vos affaires [avant que] la cloche sonne.', 1], ['Il court [comme] courent les champions.', 1], ['Léo se couvre [puisque] le vent souffle.', 1]];
  PREPCONJ_CM2[8][0] = 'Je reste ici [parce qu\']il pleut.';
  var NEGC_CM2 = [['J\'ai fini mon devoir.', 'Je n\'ai pas fini mon devoir.', 'Je n\'ai fini pas mon devoir.', 'J\'ai ne pas fini mon devoir.'], ['Tu avais compris la règle.', 'Tu n\'avais pas compris la règle.', 'Tu n\'avais compris pas la règle.', 'Tu avais ne pas compris la règle.'], ['Il est parti tôt.', 'Il n\'est pas parti tôt.', 'Il n\'est parti pas tôt.', 'Il est ne pas parti tôt.'], ['Nous avons vu le film.', 'Nous n\'avons pas vu le film.', 'Nous n\'avons vu pas le film.', 'Nous avons ne pas vu le film.'], ['Elles sont venues hier.', 'Elles ne sont pas venues hier.', 'Elles ne sont venues pas hier.', 'Elles sont ne pas venues hier.'], ['Vous aviez fermé la porte.', 'Vous n\'aviez pas fermé la porte.', 'Vous n\'aviez fermé pas la porte.', 'Vous aviez ne pas fermé la porte.'], ['Léa a pris son parapluie.', 'Léa n\'a pas pris son parapluie.', 'Léa n\'a pris pas son parapluie.', 'Léa a ne pas pris son parapluie.'], ['Mon frère avait dormi.', 'Mon frère n\'avait pas dormi.', 'Mon frère n\'avait dormi pas.', 'Mon frère avait ne pas dormi.']];
  A.push(
    { id: 'prep-conj-cm2', niv: 'CM2', emoji: '🔗', titre: 'Préposition ou conjonction ?', desc: 'avec, sous… ou parce que, quand…',
      gen: function (R) { var x = R.un(PREPCONJ_CM2), mot = x[0].match(/\[(.+)\]/)[1];
        return { cle: 'pj' + x[0], vis: '<span class="ph">' + esc(x[0]).replace(/\[(.+)\]/, '<b style="color:#ef476f">$1</b>') + '</span>', q: 'Le mot en couleur est…', rep: x[1] ? 'conjonction' : 'préposition', choix: [{ t: 'une préposition', v: 'préposition' }, { t: 'une conjonction de subordination', v: 'conjonction' }], cols: 1,
          expl: x[1] ? 'Une conjonction de subordination introduit une proposition, avec son propre verbe conjugué : « ' + esc(mot) + ' ».' : 'Une préposition introduit un nom ou un groupe nominal, sans verbe conjugué : « ' + esc(mot) + ' ».' }; } },
    { id: 'negation-composee-cm2', niv: 'CM2', emoji: '🚫', titre: 'La négation aux temps composés', desc: 'Je n\'ai pas fini',
      gen: function (R) { var x = R.un(NEGC_CM2); return { cle: 'nc' + x[0], vis: '<span class="ph">' + esc(x[0]) + '</span>', q: 'Quelle est la bonne phrase négative ?', rep: x[1], choix: R.mel([x[1], x[2], x[3]]).map(lettre), cols: 1, expl: 'Aux temps composés, « ne » et « pas » entourent l\'auxiliaire (avoir ou être) : « ' + x[1] + ' »' }; } }
  );
  A.forEach(function (a) { if (!a.options && a.gen.options) a.options = a.gen.options; });
  window.MATIERE = { id: 'francais', niveaux: ['CP', 'CE1', 'CE2', 'CM1', 'CM2', '6E'], ateliers: A };
  window.__conj = conj;
})();
