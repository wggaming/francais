/* « Aller plus loin » : la règle ou l'astuce derrière chaque jeu, repliée sous le jeu (ouverte seulement si on la touche). */
window.PLUS = {
  /* ---------- CP ---------- */
  'lettres': `<p>b, d, p et q se ressemblent : c'est la même forme retournée. Des astuces pour ne plus les confondre :</p>
<ul><li><b>b</b> : on trace la grande barre d'abord, puis le ventre à droite.</li>
<li><b>d</b> : on trace le rond d'abord, puis la grande barre à droite.</li>
<li><b>p</b> et <b>q</b> descendent sous la ligne. Le q est presque toujours suivi d'un u : qu.</li></ul>`,
  'premier-son': `<p>Pour trouver le premier son, dis le mot lentement en étirant le début : « ssssserpent », « mmmmmaison ».</p>
<p>Attention : le son n'est pas toujours la lettre ! « <b>ch</b>at » commence par le son [ch], « <b>ph</b>oque » par le son [f].</p>`,
  'sons': `<p>Certains sons s'écrivent avec deux lettres qui ne se lisent pas séparément :</p>
<ul><li><b>ou</b> (loup), <b>on</b> (bonbon), <b>oi</b> (roi), <b>ch</b> (chat)</li>
<li><b>an</b> et <b>en</b> font le même son (maman, dent)</li>
<li><b>in</b>, <b>ain</b>, <b>ein</b> font aussi le même son (lapin, pain, plein)</li></ul>`,
  'syllabes': `<p>Une syllabe, c'est un morceau de mot qu'on dit d'un seul coup de voix. On peut les compter en tapant dans les mains : <b>ba-na-ne</b> = 3 syllabes.</p>
<p>Pour lire une syllabe, on « glisse » de la consonne à la voyelle : m + a = ma, l + i = li.</p>`,
  'mots': `<p>Pour lire un mot, découpe-le en syllabes, lis-les une par une, puis dis tout le mot d'un coup.</p>
<p>Regarde bien toutes les lettres : « poule » et « boule » ne changent que d'une lettre !</p>`,
  'ecouter-lire': `<p>Écoute bien chaque son du mot, dans l'ordre. Puis cherche le mot qui a <b>tous ces sons</b>, au bon endroit.</p>
<p>Les lettres muettes ne s'entendent pas mais s'écrivent : le <b>t</b> de chat, le <b>d</b> de canard.</p>`,
  'phrases': `<p>Une phrase commence par une <b>majuscule</b> et finit par un <b>point</b>. Elle a un sens : on peut la dessiner.</p>
<p>Lis la phrase en entier avant de choisir : un seul petit mot (« sous », « sur », « dans ») peut tout changer.</p>`,
  /* ---------- CM1 ---------- */
  'present': `<p>Au présent, les verbes en <b>-er</b> (1er groupe) se terminent par : -e, -es, -e, -ons, -ez, -ent. Je chante, tu chantes, ils chantent.</p>
<p>Les verbes en <b>-ir</b> qui font -issons (2e groupe) : -is, -is, -it, -issons, -issez, -issent. Je finis, nous finissons.</p>
<p>Être, avoir, aller, faire, dire, venir, prendre… sont irréguliers : ils s'apprennent par cœur.</p>`,
  'homophones': `<p>Des mots qui se prononcent pareil mais ne s'écrivent pas pareil. L'astuce : <b>remplacer</b> pour vérifier.</p>
<ul><li><b>a</b> / à : si on peut dire « avait », c'est a (verbe avoir). Sinon, à.</li>
<li><b>est</b> / et : si on peut dire « était », c'est est. Si on peut dire « et puis », c'est et.</li>
<li><b>sont</b> / son : « étaient » → sont ; « mon » → son.</li>
<li><b>ont</b> / on : « avaient » → ont ; « il » → on.</li></ul>`,
  'imparfait': `<p>L'imparfait raconte ce qui durait ou se répétait dans le passé : « Quand j'étais petit, je jouais au parc. »</p>
<p>Ses terminaisons sont les mêmes pour tous les verbes : <b>-ais, -ais, -ait, -ions, -iez, -aient</b>. Nous finissions, ils allaient.</p>`,
  'futur': `<p>Le futur dit ce qui va arriver. Pour la plupart des verbes, on garde l'infinitif et on ajoute : <b>-ai, -as, -a, -ons, -ez, -ont</b>. Je chanterai, nous finirons.</p>
<p>Certains verbes changent de radical : être → je serai, avoir → j'aurai, aller → j'irai, faire → je ferai, venir → je viendrai, voir → je verrai.</p>`,
  'passe-compose': `<p>Le passé composé a deux morceaux : l'auxiliaire <b>avoir</b> ou <b>être</b> au présent, et le participe passé. J'ai mangé, elle est partie.</p>
<ul><li>Avec <b>être</b>, le participe s'accorde avec le sujet : elles sont venu<b>es</b>.</li>
<li>Avec <b>avoir</b>, il ne s'accorde pas avec le sujet : elles ont mangé.</li></ul>
<p>Participe en -é ou en -er ? Remplace par « vendu » : j'ai mangé (j'ai vendu) ✓.</p>`,
  'nature': `<ul><li>Le <b>nom</b> désigne une personne, un animal, une chose ou une idée. On peut mettre « le », « la » ou « un » devant.</li>
<li>Le <b>verbe</b> dit une action ou un état, et il se conjugue : on peut ajouter « hier » ou « demain » et il change.</li>
<li>L'<b>adjectif</b> dit comment est le nom : un chat <b>noir</b>.</li>
<li>Le <b>déterminant</b> est le petit mot devant le nom : le, une, mon, ces…</li></ul>`,
  'sujet': `<p>Pour trouver le sujet, pose la question « <b>Qui est-ce qui</b> » ou « <b>Qu'est-ce qui</b> » devant le verbe.</p>
<p>« Dans la cour, les enfants jouent. » Qui est-ce qui joue ? <b>Les enfants</b>. On peut aussi l'encadrer par « c'est… qui » : ce sont les enfants qui jouent.</p>
<p>Le sujet commande le verbe : c'est lui qui décide de sa terminaison.</p>`,
  'accords': `<p>Dans le groupe nominal, le <b>déterminant</b> et l'<b>adjectif</b> s'accordent avec le nom : même genre (masculin ou féminin) et même nombre (singulier ou pluriel).</p>
<p>« un petit chat » → « les petit<b>s</b> chat<b>s</b> » ; « une petit<b>e</b> chatte » → « les petit<b>es</b> chatte<b>s</b> ».</p>
<p>Astuce : trouve d'abord le nom, puis regarde son déterminant pour savoir s'il est au pluriel.</p>`,
  'pluriel': `<p>Au pluriel, on ajoute en général un <b>s</b>. Mais :</p>
<ul><li>-au, -eau, -eu prennent un <b>x</b> : des bateaux, des jeux (sauf pneus, bleus).</li>
<li>-al devient <b>-aux</b> : un cheval, des chevaux (sauf bals, festivals, carnavals…).</li>
<li>7 noms en -ou prennent un x : bijou, caillou, chou, genou, hibou, joujou, pou.</li>
<li>Les noms finis par s, x ou z ne changent pas : un nez, des nez.</li></ul>`,
  'synonymes': `<p>Les <b>synonymes</b> ont presque le même sens : content et joyeux. Ils évitent de répéter le même mot.</p>
<p>Les <b>contraires</b> (ou antonymes) ont un sens opposé : grand et petit. On en fait souvent avec in-, im-, dé- ou mal- : possible → impossible, faire → défaire, heureux → malheureux.</p>`,
  'alphabet': `<p>Pour ranger des mots, on regarde la 1re lettre. Si elle est pareille, on regarde la 2e, puis la 3e…</p>
<p>« chat », « cheval », « chien » : c-h pareil, puis a avant e avant i. Dans le dictionnaire, c'est comme ça qu'on trouve vite un mot.</p>`
};
Object.assign(window.PLUS, {
  /* ---------- CE1 ---------- */
  'sons-ce1': `<ul><li><b>c</b> fait [k] devant a, o, u (car, col, cube) et [s] devant e, i (cerise, ici). Pour faire [s] devant a, o, u, on ajoute une cédille : <b>ç</b> (garçon, reçu).</li>
<li><b>g</b> fait [g] devant a, o, u (gare) et [j] devant e, i (girafe). Pour faire [g] devant e, i : <b>gu</b> (bague). Pour faire [j] devant a, o : <b>ge</b> (pigeon).</li>
<li>Entre deux voyelles, <b>s</b> fait [z] (rose) ; pour faire [s], on double : <b>ss</b> (poisson).</li>
<li>Devant m, b, p, on écrit <b>m</b> au lieu de n : jambe, pompe, emmener.</li></ul>`,
  'genre': `<p>Chaque nom a un <b>genre</b> : masculin (le, un) ou féminin (la, une). Le genre ne s'invente pas, il s'apprend avec le mot : dis « un » ou « une » devant pour l'entendre.</p>
<p>Devant une voyelle ou un h muet, le et la deviennent <b>l'</b> : l'arbre, l'école, l'horloge.</p>`,
  'singulier': `<p><b>Singulier</b> = un seul ; <b>pluriel</b> = plusieurs. C'est surtout le <b>déterminant</b> qui l'indique : le, la, un, une, mon (singulier) ; les, des, mes, ces, deux… (pluriel).</p>
<p>Au pluriel, le nom prend souvent un s ou un x qu'on n'entend pas. Mais certains noms finissent déjà par s, x ou z : une souris, des souris.</p>`,
  'present-ce1': `<p>Les verbes en -er : <b>-e, -es, -e, -ons, -ez, -ent</b>. Je joue, tu joues, il joue, nous jouons, vous jouez, ils jouent.</p>
<p>À savoir par cœur :</p><ul><li>être : je suis, tu es, il est, nous sommes, vous êtes, ils sont</li><li>avoir : j'ai, tu as, il a, nous avons, vous avez, ils ont</li><li>aller : je vais, tu vas, il va, nous allons, vous allez, ils vont</li></ul>`,
  'ponctuation': `<ul><li>Le <b>point</b> ( . ) termine une phrase qui raconte ou explique.</li>
<li>Le <b>point d'interrogation</b> ( ? ) termine une question.</li>
<li>Le <b>point d'exclamation</b> ( ! ) montre une émotion forte : joie, surprise, colère, ou un ordre.</li></ul>
<p>Après chacun de ces points, la phrase suivante commence par une majuscule.</p>`,
  'familles': `<p>Les mots d'une même <b>famille</b> sont construits à partir d'un même mot (le radical) et ont un <b>sens proche</b> : dent → dentiste, dentifrice.</p>
<p>Attention aux mots qui se ressemblent seulement par le son ou l'écriture : « danse » n'a rien à voir avec les dents !</p>`,
  'nature-ce1': `<ul><li>Le <b>nom</b> : on peut mettre le, la, un ou une devant (un lapin).</li>
<li>Le <b>verbe</b> : il change avec le temps (il mange, il mangeait, il mangera).</li>
<li>L'<b>adjectif</b> : il dit comment est le nom (un lapin <b>gris</b>) et s'accorde avec lui.</li></ul>`,
  /* ---------- CM2 ---------- */
  'passe-simple': `<p>Le passé simple est le temps des <b>récits</b> et des contes : « Il était une fois… Le prince <b>arriva</b>. »</p>
<ul><li>Verbes en -er : il chant<b>a</b>, ils chant<b>èrent</b>.</li>
<li>Verbes en -ir comme finir et beaucoup d'autres : il fin<b>it</b>, ils fin<b>irent</b> ; il pr<b>it</b>, il f<b>it</b>.</li>
<li>Être, avoir, pouvoir : il f<b>ut</b>, il <b>eut</b>, il p<b>ut</b>. Venir : il v<b>int</b>, ils v<b>inrent</b>.</li></ul>`,
  'temps': `<ul><li><b>Présent</b> : maintenant. <b>Futur</b> : plus tard (je chanterai).</li>
<li><b>Imparfait</b> : une action qui dure ou se répète dans le passé (-ais, -ait, -aient).</li>
<li><b>Passé composé</b> : en deux mots, auxiliaire + participe (j'ai fini, elle est partie).</li>
<li><b>Passé simple</b> : en un seul mot, surtout dans les récits (il partit).</li></ul>`,
  'homophones-cm2': `<ul><li><b>c'est</b> = cela est ; <b>s'est</b> devant un participe (il s'est levé) ; <b>ses</b> = les siens ; <b>ces</b> = ceux-là.</li>
<li><b>là</b> = le lieu ; <b>l'a</b> = l'avait ; <b>la</b> devant un nom.</li>
<li><b>leur</b> devant un verbe (je leur parle) ne prend jamais de s ; <b>leurs</b> devant un nom pluriel.</li>
<li><b>quel(le)</b> devant un nom ; <b>qu'elle</b> si on peut dire « qu'il ».</li></ul>`,
  'participe': `<p>Avec <b>être</b>, le participe passé s'accorde avec le sujet, comme un adjectif : elles sont venu<b>es</b>.</p>
<p>Avec <b>avoir</b>, il ne s'accorde jamais avec le sujet : elles ont mangé.</p>
<p>Pour trouver la lettre muette d'un participe, mets-le au féminin : pris → prise, écrit → écrite, fini → finie.</p>`,
  'fonctions': `<ul><li><b>Sujet</b> : qui est-ce qui fait l'action ? Il commande l'accord du verbe.</li>
<li><b>COD</b> (complément d'objet direct) : le verbe + quoi ? ou qui ?, sans préposition (il mange <i>une pomme</i>).</li>
<li><b>COI</b> (indirect) : relié au verbe par à ou de (il parle <i>à son ami</i>).</li>
<li><b>Complément circonstanciel</b> : où, quand, comment. On peut le déplacer ou le supprimer.</li></ul>`,
  'derives': `<p>Un <b>préfixe</b> se met avant le radical et change le sens : re- (de nouveau), in-/im- (le contraire), pré- (avant).</p>
<p>Un <b>suffixe</b> se met après : -ette (petit), -able (qu'on peut), -ier (l'arbre ou le métier), -ment (un adverbe : la manière).</p>
<p>Adverbes : adjectif au féminin + -ment (douce → doucement). Les adjectifs en -ent font -emment, en -ant font -amment (prudemment, vaillamment).</p>`
});
Object.assign(window.PLUS, {
  /* ---------- CE2 ---------- */
  'present-ce2': `<p>Au <b>présent</b>, les verbes très utilisés changent beaucoup : je <b>vais</b>, nous <b>allons</b> ; je <b>fais</b>, vous <b>faites</b> ; je <b>dis</b>, vous <b>dites</b>.</p>`,
  'infinitif-ce2': `<p>L'<b>infinitif</b> est le verbe quand il n'est pas conjugué : chanter, finir, prendre. On le trouve en disant « il faut… ».</p>`,
  'figure-ce2': `<p>Au <b>sens propre</b>, la phrase dit ce qui se passe pour de vrai. Au <b>sens figuré</b>, elle utilise une image : « je dévore un livre ».</p>`,
  'prep-conj-cm2': `<p>Une <b>préposition</b> (à, de, avec, sous…) introduit un nom. Une <b>conjonction de subordination</b> (que, quand, si, parce que…) introduit une partie de phrase qui a son propre verbe.</p>`,
  'negation-composee-cm2': `<p>Aux temps composés, <b>ne… pas</b> entoure l'auxiliaire : je <b>n'</b>ai <b>pas</b> fini.</p>`,
  'imparfait-ce2': `<p>L'imparfait raconte ce qui se passait autrefois, ou ce qui durait : « Avant, je <b>jouais</b> au parc tous les jours. »</p>
<p>Les terminaisons sont toujours les mêmes : <b>-ais, -ais, -ait, -ions, -iez, -aient</b>. Être : j'étais, nous étions. Avoir : j'avais.</p>`,
  'futur-ce2': `<p>Le futur dit ce qui va se passer plus tard : « Demain, je <b>jouerai</b> dehors. »</p>
<p>Pour les verbes en -er, on garde tout l'infinitif et on ajoute <b>-ai, -as, -a, -ons, -ez, -ont</b>. À connaître : je serai (être), j'aurai (avoir), j'irai (aller), je ferai (faire).</p>`,
  'homophones-ce2': `<ul><li><b>a</b> ou <b>à</b> ? Si on peut dire « avait », c'est a, sans accent.</li>
<li><b>est</b> ou <b>et</b> ? Si on peut dire « était », c'est est. Si on peut dire « et puis », c'est et.</li>
<li><b>sont</b> ou <b>son</b> ? Si on peut dire « étaient », c'est sont. Si on peut dire « mon », c'est son.</li></ul>`,
  'accord-verbe': `<p>Le verbe s'accorde avec son <b>sujet</b>. Trouve d'abord le sujet (qui est-ce qui ?), puis remplace-le par un pronom : les oiseaux → ils.</p>
<p>Verbes en -er au présent : je -e, tu -es, il/elle -e, nous -ons, vous -ez, ils/elles <b>-ent</b> (qu'on n'entend pas !).</p>`,
  'feminin': `<p>Souvent, on ajoute un <b>e</b> : ami → amie. Mais il y a des familles de terminaisons :</p>
<ul><li>-er → -ère (boulangère) · -eur → -euse (chanteuse) · -teur → -trice (actrice)</li>
<li>-ien → -ienne, -on → -onne (on double la consonne) · -f → -ve</li></ul>
<p>Et certains noms changent complètement : roi → reine, coq → poule, garçon → fille.</p>`,
  'types-phrases': `<ul><li><b>Déclarative</b> : elle raconte ou informe. Elle finit par un point.</li>
<li><b>Interrogative</b> : elle pose une question. Point d'interrogation.</li>
<li><b>Exclamative</b> : elle montre une émotion. Point d'exclamation.</li>
<li><b>Injonctive</b> : elle donne un ordre ou un conseil (« Range ta chambre. »).</li></ul>`
});

Object.assign(window.PLUS, {
  /* ---------- nouveaux jeux CP et CM1 ---------- */
  'interrogative-cp': `<p>Une phrase commence par une <b>majuscule</b> et finit par un <b>point</b>.</p>
<p>Quand elle <b>pose une question</b>, elle finit par un <b>point d'interrogation (?)</b>. Souvent, elle commence par un mot qui interroge : où, qui, quand, comment, pourquoi, est-ce que…</p>`,
  'un-une': `<p>Devant un nom, on met un petit mot : le <b>déterminant</b>.</p>
<ul><li><b>un</b> pour un mot masculin : un chat, un vélo ;</li>
<li><b>une</b> pour un mot féminin : une pomme, une maison ;</li>
<li><b>des</b> quand il y en a plusieurs (pluriel) : des chats, des pommes. Le nom prend souvent un <b>s</b>.</li></ul>`,
  'interrogative': `<p>Une phrase interrogative pose une question et finit par un <b>point d'interrogation</b>. On peut l'écrire de trois façons :</p>
<ul><li>avec l'intonation (à l'oral) : Tu viens ?</li>
<li>avec <b>est-ce que</b> : Est-ce que tu viens ? (est-ce qu' devant une voyelle) ;</li>
<li>avec l'<b>inversion du sujet</b> : Viens-tu ? Le sujet passe après le verbe, avec un trait d'union. Si le verbe finit par une voyelle devant il, elle ou on, on ajoute <b>-t-</b> : A-t-il faim ? Va-t-elle à la piscine ?</li></ul>
<p>Les mots interrogatifs : <b>où</b> (lieu), <b>quand</b> (moment), <b>qui</b> (personne), <b>comment</b> (manière), <b>pourquoi</b> (cause), <b>combien</b> (quantité), <b>quel, quelle</b> (accordé avec le nom).</p>`,
  'formes-phrases': `<p>Il y a trois <b>types</b> de phrases :</p>
<ul><li><b>déclarative</b> : elle donne une information (Le chat dort.) ;</li>
<li><b>interrogative</b> : elle pose une question (Le chat dort-il ?) ;</li>
<li><b>impérative</b> : elle donne un ordre ou un conseil (Dors !).</li></ul>
<p>Chaque phrase peut aussi prendre une <b>forme</b> : <b>négative</b> (ne… pas, ne… jamais, ne… plus) ou <b>exclamative</b>, quand elle exprime une émotion et finit par un point d'exclamation.</p>`,
  'complements': `<p>Le <b>complément d'objet</b> complète le verbe : on ne peut ni le déplacer ni le supprimer (Léa mange <i>une pomme</i>). Il répond à la question « quoi ? » ou « qui ? » posée après le verbe.</p>
<p>Le <b>complément circonstanciel</b> donne une précision sur le lieu, le moment ou la manière : on peut le <b>déplacer</b> ou le <b>supprimer</b> (<i>Le matin</i>, je bois du lait → Je bois du lait <i>le matin</i>).</p>`,

  /* ---------- CM1 : nouveaux jeux (06/12) ---------- */
  'pronoms': `<p>Le pronom remplace un groupe nominal pour éviter de le répéter. Sujet : je, tu, il, elle, on, nous, vous, ils, elles.</p>
<p>Complément : <b>le, la, l', les</b> (on regarde quelqu'un ou quelque chose) ; <b>lui, leur</b> (on parle à quelqu'un). Le pronom complément se place devant le verbe : je <b>le</b> regarde, je <b>leur</b> parle.</p>`,
  'groupe-nominal': `<p>Le groupe nominal est construit autour d'un nom, le <b>nom noyau</b>. Autour de lui : un déterminant (le, mon, ces…) et parfois des adjectifs (petit, vert…).</p>
<p>C'est le nom noyau qui commande les accords : <b>ces</b> petit<b>es</b> maison<b>s</b> blanch<b>es</b>.</p>`,
  'determinants': `<ul><li>Articles définis : le, la, l', les. Articles indéfinis : un, une, des.</li><li>Possessifs : mon, ton, son, notre, votre, leur (et ma, mes, nos, leurs…).</li><li>Démonstratifs : ce, cet, cette, ces.</li></ul>
<p>Devant un nom masculin qui commence par une voyelle ou un h muet, on écrit <b>cet</b> : cet arbre, cet homme.</p>`,
  'pp-etre': `<p>Avec l'auxiliaire <b>être</b>, le participe passé s'accorde avec le sujet, comme un adjectif.</p>
<p>Il est parti, elle est parti<b>e</b>, ils sont parti<b>s</b>, elles sont parti<b>es</b>. Astuce : on l'accorde comme un adjectif : il est petit, elle est petit<b>e</b> ; il est parti, elle est parti<b>e</b>.</p>
<p>Avec l'auxiliaire <b>avoir</b>, le participe passé ne s'accorde pas avec le sujet : il a joué, elle a joué, ils ont joué, elles ont joué.</p>`,
  'radical': `<ul><li>-cer : ç devant a et o (nous commençons, il lançait).</li><li>-ger : ge devant a et o (nous mangeons, il nageait).</li><li>appeler, jeter : on double la consonne devant un e muet (il appelle, elle jette).</li><li>acheter, geler, lever, peser, répéter : accent grave devant un e muet (il achète, il répète).</li><li>-oyer, -uyer : y devient i devant un e muet (il nettoie, tu essuies).</li></ul>`,
  'mots-invariables': `<p>Les mots invariables ne changent jamais : mais, ou, et, donc, or, ni, car (conjonctions de coordination), et les adverbes comme souvent, toujours, très, vite, hier.</p>
<p>« Car » donne la cause, « donc » la conséquence, « mais » une opposition, « ou » un choix.</p>`,
  'negation': `<p>La négation a deux morceaux : <b>ne… pas</b>, <b>ne… jamais</b>, <b>ne… plus</b>. Au passé composé, ils entourent l'auxiliaire : il <b>n'</b>a <b>pas</b> mangé ; elle <b>n'</b>est <b>jamais</b> venue.</p>
<p>À l'oral, on oublie souvent le « ne » : à l'écrit, il est obligatoire.</p>`,
  'polysemie': `<p>Beaucoup de mots ont plusieurs sens : une <b>feuille</b> d'arbre ou de papier, une <b>pièce</b> de monnaie ou de la maison.</p>
<p>Pour trouver le bon sens, on lit toute la phrase : les autres mots donnent l'indice.</p>`,
  'plus-que-parfait': `<p>Le <b>plus-que-parfait</b> raconte une action passée qui a eu lieu <b>avant</b> une autre action passée : « Quand je suis arrivé, le film avait commencé. »</p>
<p>On le forme avec l'auxiliaire avoir ou être <b>à l'imparfait</b> + le participe passé : il avait fini, elles étaient parties (avec être, on accorde avec le sujet).</p>`,
  'attribut': `<p>L'<b>attribut du sujet</b> dit comment est le sujet. Il est relié au sujet par un <b>verbe d'état</b> : être, sembler, devenir, paraître, rester. « La soupe est chaude. »</p>
<p>L'<b>épithète</b> est collé au nom (une soupe chaude) ; le <b>COD</b> suit un verbe d'action (Léa mange la soupe).</p>`,
  'complement-nom': `<p>Le <b>complément du nom</b> complète un nom pour le préciser : le vélo <b>de mon frère</b>, une tarte <b>aux pommes</b>, une robe <b>en soie</b>.</p>
<p>Il commence le plus souvent par une préposition : de, à, en, du, des, aux…</p>`,
  'phrase-complexe': `<p>Pour savoir si une phrase est simple ou complexe, on compte ses <b>verbes conjugués</b>.</p>
<ul><li>Un seul verbe conjugué : phrase <b>simple</b> (« Je veux jouer » : jouer est à l'infinitif).</li>
<li>Plusieurs verbes conjugués : phrase <b>complexe</b>, avec plusieurs propositions (« Je mange quand j'ai faim »).</li></ul>`,
  'cc-sens': `<p>Le complément circonstanciel donne une précision sur l'action. On trouve son sens avec une question :</p>
<ul><li><b>Quand ?</b> temps : ce matin, en 1789.</li><li><b>Où ?</b> lieu : dans la cour.</li>
<li><b>Pourquoi ?</b> cause : à cause de la pluie, parce qu'il est tombé.</li><li><b>Comment ?</b> manière : lentement, avec douceur.</li></ul>`,
  'sujet-inverse': `<p>Le sujet est parfois placé <b>après le verbe</b> : dans les questions (Où vas-tu ?), après une parole rapportée (« Bonjour ! » dit la maîtresse) ou quand la phrase commence par un lieu (Dans la forêt vivait un loup).</p>
<p>Le verbe s'accorde toujours avec son sujet, même placé après : Dans le ciel brill<b>ent</b> les étoiles.</p>`,
  'en-y': `<p><b>en</b> remplace un groupe introduit par <b>de</b> (du, de la, des) ou une quantité : Je mange de la soupe → J'en mange. Elle a trois chats → Elle en a trois.</p>
<p><b>y</b> remplace un lieu, ou une chose introduite par <b>à</b> : Je vais au marché → J'y vais. Tu penses à ton anniversaire → Tu y penses.</p>`,
  'dictionnaire': `<p>Quand deux mots commencent par les mêmes lettres, on compare la <b>première lettre différente</b> : parachute vient avant parapluie (c avant p).</p>
<p>Après le mot, le dictionnaire donne sa nature en abrégé : n. m. (nom masculin), n. f. (nom féminin), adj. (adjectif), v. (verbe), adv. (adverbe).</p>`,
  'majuscules-cp': `<p>Chaque lettre a une <b>minuscule</b> (petite lettre) et une <b>majuscule</b> (grande lettre) : a et A, b et B, d et D. On met une majuscule au début d'une phrase et au début d'un prénom.</p>`,
  'mots-outils': `<p>Certains petits mots reviennent dans presque toutes les phrases : le, la, les, un, une, il, elle, dans, avec, sur, sous, mais, pour, qui… Les reconnaître d'un coup d'œil aide à lire plus vite.</p>`,
  'phrase-ecrite': `<p>Une phrase commence par une <b>majuscule</b> et se termine par un <b>point</b> : « Le chat dort. »</p>`,
  'intrus': `<p>On range les mots par familles : les fruits, les animaux, les vêtements, les moyens de transport… L'<b>intrus</b> est le mot qui n'appartient pas à la même famille que les autres.</p>`,
  'negation-cp': `<p>Une phrase peut dire <b>oui</b> ou <b>non</b>. Pour dire non, on entoure le verbe avec <b>ne</b> et <b>pas</b> : « Le chat ne dort pas. » Devant une voyelle, « ne » devient <b>n'</b> : « Le chien n'aboie pas. »</p>`,
  'pronoms-cp': `<p><b>Il</b> remplace un nom masculin, <b>elle</b> un nom féminin. S'il y en a plusieurs, on écrit <b>ils</b> ou <b>elles</b>, avec un <b>s</b> qu'on n'entend pas.</p>`,
  'synonymes-cp': `<p>Des <b>synonymes</b> sont des mots qui veulent dire presque la même chose : « content » et « joyeux ». Ils servent à ne pas répéter toujours le même mot.</p>`,
  'contraires-cp': `<p>Le <b>contraire</b> d'un mot dit l'inverse : grand et petit, chaud et froid, ouvert et fermé, monter et descendre.</p>`,
  'rimes': `<p>Deux mots <b>riment</b> quand ils finissent par le même son : chat et rat, bateau et gâteau, lapin et sapin. Pour vérifier, on dit les deux mots à voix haute et on écoute la fin.</p>`,
  'comprendre-cp': `<p>Pour répondre à une question sur une histoire, on relit la phrase et on cherche le mot qui répond : <b>qui</b> (une personne, un animal), <b>où</b> (un lieu), <b>combien</b> (un nombre), <b>pourquoi</b> (une raison).</p>`,
  /* ---------- CE1 et CE2 (06/12 soir) ---------- */
  'ordre-alpha-ce1': `<p>Dans le dictionnaire, les mots sont rangés dans l'<b>ordre alphabétique</b> : a, b, c, d… jusqu'à z.</p>
<p>On compare la <b>première lettre</b>. Si elle est pareille (ballon, banane), on compare la deuxième, puis la troisième : ba<b>l</b>lon vient avant ba<b>n</b>ane, car l est avant n.</p>`,
  'contraires-ce1': `<p>Deux mots <b>contraires</b> ont des sens opposés : grand / petit, ouvrir / fermer, le jour / la nuit.</p>
<p>Astuce : pour trouver le contraire, imagine l'inverse de la situation.</p>`,
  'synonymes-ce1': `<p>Deux <b>synonymes</b> veulent dire presque la même chose : un vélo / une bicyclette, content / joyeux.</p>
<p>Ils servent à ne pas répéter toujours le même mot quand on écrit.</p>`,
  'sujet-ce1': `<p>Le <b>sujet</b>, c'est qui fait l'action. On le trouve avec la question « <b>Qui est-ce qui</b> … ? ».</p>
<p>Le chat attrape une souris : qui est-ce qui attrape ? <b>Le chat</b>. Le sujet est souvent avant le verbe, mais pas toujours !</p>`,
  'temps-ce1': `<ul><li><b>Passé</b> : c'est déjà arrivé (hier, autrefois, l'an dernier).</li><li><b>Présent</b> : ça se passe maintenant (aujourd'hui, en ce moment).</li><li><b>Futur</b> : ça arrivera plus tard (demain, la semaine prochaine).</li></ul>
<p>Les mots comme « hier » ou « demain » aident, et le verbe change aussi : je jouais, je joue, je jouerai.</p>`,
  'pluriel-ce1': `<p>Au pluriel, la plupart des noms prennent un <b>s</b> : un chat, des chats.</p>
<ul><li>Les noms en <b>-eau</b> et <b>-eu</b> prennent un <b>x</b> : des bateaux, des jeux.</li><li>Les noms qui finissent déjà par <b>s, x ou z</b> ne changent pas : des souris, des noix, des nez.</li></ul>`,
  'comprendre-ce1': `<p>Pour bien répondre, je lis le texte <b>en entier</b>, puis je lis la question, et je <b>retourne</b> dans le texte chercher la phrase qui répond.</p>
<p>Les mots de la question (où, quand, qui, pourquoi, combien) disent ce qu'il faut chercher : un lieu, un moment, une personne, une raison, un nombre.</p>`,
  'passe-compose-ce2': `<p>Le <b>passé composé</b> se fait en deux mots : l'<b>auxiliaire</b> avoir ou être au présent, puis le <b>participe passé</b>.</p>
<ul><li>Avec avoir : j'ai chanté, tu as fini, nous avons fait.</li><li>Avec être (aller, venir, partir, tomber…) : je suis allé, elle est allée, ils sont allés.</li></ul>
<p>Les verbes en -er ont un participe en <b>-é</b> : chanté, joué, parlé.</p>`,
  'gn-ce2': `<p>Dans le groupe nominal, l'<b>adjectif s'accorde</b> avec le nom : il prend son genre et son nombre.</p>
<ul><li>Au féminin, on ajoute souvent un <b>e</b> : un chat noir, une pomme verte.</li><li>Au pluriel, on ajoute un <b>s</b> : des chats noirs, des pommes vertes.</li></ul>
<p>Le déterminant (un, une, des, les) donne un indice.</p>`,
  'homophones2-ce2': `<ul><li><b>on</b> : un pronom, on peut le remplacer par « il ». <b>ont</b> : le verbe avoir, on peut le remplacer par « avaient ».</li><li><b>ou</b> : on peut dire « ou bien ». <b>où</b> (avec un accent) : il parle d'un lieu.</li></ul>`,
  'pronoms-ce2': `<p>Un <b>pronom</b> remplace un nom pour ne pas le répéter : il, elle, nous, vous, ils, elles.</p>
<ul><li>Un garçon et une fille ensemble : <b>ils</b>.</li><li>« Moi » est dans le groupe : <b>nous</b>. « Toi » est dans le groupe : <b>vous</b>.</li></ul>`,
  'affixes-ce2': `<ul><li>Un <b>préfixe</b> se met au début du mot : <b>re</b>- (encore : relire), <b>dé</b>- (défaire : décoller), <b>in</b>-, <b>im</b>-, <b>mé</b>- (pas : invisible, impoli, mécontent).</li><li>Un <b>suffixe</b> se met à la fin : -<b>ette</b>, -<b>on</b> (petit : fillette, chaton), -<b>iste</b>, -<b>er</b> (un métier : fleuriste, boulanger).</li></ul>`,
  'generiques-ce2': `<p>Un <b>mot générique</b> regroupe plusieurs mots de la même famille de sens : pomme, poire et banane sont des <b>fruits</b>.</p>
<p>Il sert à classer, et à éviter les répétitions : « J'ai acheté des pommes et des poires. Ces fruits sont délicieux. »</p>`,
  'comprendre-ce2': `<p>Un texte ne dit pas toujours tout : il faut chercher les <b>indices</b>.</p>
<p>La cage est vide et le chat se lèche les babines : le texte ne le dit pas, mais on <b>devine</b> ce qui s'est passé. On appelle ça une <b>inférence</b>.</p>`,
  'ordre-histoire-ce1': `<p>Une histoire suit un <b>ordre</b> : le début, le milieu, la fin. On ne peut pas manger le gâteau avant de l'avoir fait cuire !</p>
<p>Les petits mots aident à trouver l'ordre : <b>d'abord</b>, <b>ensuite</b>, <b>puis</b>, <b>enfin</b>.</p>`,
  'connecteurs-ce1': `<p><b>et</b> ajoute, <b>mais</b> s'oppose, <b>puis</b> dit ce qui vient après.</p>
<p><b>car</b> donne la raison (pourquoi ?), <b>donc</b> donne la conséquence : « Il pleut, donc je prends mon parapluie. » « Je prends mon parapluie car il pleut. »</p>`,
  'reprises-ce2': `<p>Pour ne pas répéter le même mot, un texte le <b>remplace</b> : par un pronom (il, elle, le, la, lui, y, en…) ou par un autre groupe de mots (le renard → l'animal rusé).</p>
<p>Pour comprendre, on cherche <b>à quoi renvoie</b> chaque mot : qui fait l'action ? de quoi parle-t-on ?</p>`,
  'polysemie-ce2': `<p>Beaucoup de mots ont <b>plusieurs sens</b> : la souris (l'animal ou l'objet de l'ordinateur), la glace (le dessert ou le miroir).</p>
<p>C'est la <b>phrase</b> qui dit quel sens choisir. Dans le dictionnaire, chaque sens a son numéro.</p>`,
  'complements-ce2': `<p>Les <b>compléments de phrase</b> disent <b>où</b> (dans la cour), <b>quand</b> (ce matin) ou <b>comment</b> (doucement).</p>
<p>On peut souvent les <b>déplacer</b> ou les <b>supprimer</b> : « Ce matin, le chat dort. » → « Le chat dort ce matin. » → « Le chat dort. »</p>`,
  /* ---------- 6e (08/12/2026) ---------- */
  'nature-6e': `<p>Les mots <b>variables</b> changent de forme : nom, verbe, adjectif, déterminant, pronom.</p>
<p>Les mots <b>invariables</b> ne changent jamais : l'<b>adverbe</b> (souvent, très, vite), la <b>préposition</b> (à, de, dans, sur, avec, pour, sans) et la <b>conjonction de coordination</b> (mais, ou, et, donc, or, ni, car).</p>`,
  'pronoms-6e': `<p><b>COD</b> (sans préposition) : on le remplace par <b>le, la, l', les</b>. J'appelle mes amis → je les appelle.</p>
<p><b>COI</b> (avec « à ») : on le remplace par <b>lui</b> (singulier) ou <b>leur</b> (pluriel). Je parle à mes parents → je leur parle. Le pronom <b>leur</b> devant un verbe ne prend jamais de s.</p>`,
  'ps-imparfait-6e': `<p>Dans un récit au passé, l'<b>imparfait</b> sert au décor, aux descriptions, aux habitudes et aux actions qui durent : il pleuvait, chaque soir elle tissait.</p>
<p>Le <b>passé simple</b> sert aux actions précises qui font avancer l'histoire : soudain, la porte s'ouvrit.</p>`,
  'homophones-6e': `<p>Pour choisir, on <b>remplace</b> : quand → lorsque ; quant à → pour ce qui est de ; peut → pouvait ; peu → pas beaucoup ; qu'elle → qu'il ; sans → avec (le contraire).</p>
<p>Si le remplacement marche, c'est la bonne orthographe.</p>`,
  'imperatif-6e': `<p>L'<b>impératif</b> sert à donner un ordre ou un conseil. Il n'a que trois personnes (tu, nous, vous) et pas de sujet : mange, mangeons, mangez.</p>
<p>Avec « tu », les verbes en <b>-er</b> (et ouvrir, offrir, cueillir) n'ont <b>pas de s</b> : mange ! Mais : finis, prends, viens. À retenir : sois, aie, va, sache.</p>`,
  'racines-6e': `<p>Beaucoup de mots français sont fabriqués avec des <b>racines grecques ou latines</b> : connaître la racine aide à deviner le sens d'un mot nouveau.</p>
<p>Exemples : hippo (cheval), géo (terre), chrono (temps), bio (vie), graphie (écrire), télé (loin), micro (petit), -vore (qui mange).</p>`,
  'mythes-6e': `<p>Les <b>mythes</b> grecs racontent les dieux de l'Olympe (Zeus, Poséidon, Athéna…) et les exploits des héros : Ulysse, Thésée, Persée, Héraclès.</p>
<p>Beaucoup d'expressions en viennent : un travail herculéen, une odyssée, le talon d'Achille, la boîte de Pandore.</p>`,
});

/* 11/12/2026 : nouveaux jeux CP et CM1 */
Object.assign(window.PLUS, {
  'accents-cp': `<p>Trois accents sur le e : l'accent <b>aigu</b> é (école), l'accent <b>grave</b> è (mère), l'accent <b>circonflexe</b> ê (fête). L'accent change le son du e : on dit « é » dans école et « è » dans mère et fête.</p>`,
  'pluriel-cp': `<p>Quand il y en a <b>plusieurs</b>, on écrit souvent un <b>s</b> à la fin du mot : un lapin, des lapins. On ne l'entend pas, mais on l'écrit. Le petit mot devant aide : <b>des</b>, <b>les</b>, <b>deux</b> annoncent le pluriel.</p>`,
  'feminin-cp': `<p>Le mot qui décrit va avec le nom : un <b>petit</b> garçon, une <b>petite</b> fille. Au féminin, on ajoute souvent un <b>e</b> (grand → grande, gris → grise). Attention : blanc → blanche, gros → grosse, beau → belle.</p>`,
  'ordre-cp': `<p>Une phrase a un <b>sens</b> : on se demande qui fait quoi (« Le chat dort »). Elle commence par une <b>majuscule</b> et se termine par un <b>point</b>.</p>`,
  'nom-verbe-cp': `<p>Dans la <b>boîte des noms</b> : des personnes, des animaux, des choses, des lieux (un chat, la maison) ; on peut mettre un petit mot devant. Dans la <b>boîte des verbes</b> : souvent des actions (courir, manger). Des mots de la même <b>famille</b> se ressemblent : le chant, chanter.</p>`,
  'adverbes-cm1': `<p>L'<b>adverbe</b> précise le verbe ou la phrase : <b>comment</b> (vite, lentement, bien), <b>quand</b> (hier, demain, souvent, toujours), <b>où</b> (ici, loin, dehors), <b>combien</b> (beaucoup, trop).</p>
<p>Il est <b>invariable</b> : « Elles courent vite », jamais « vites ». Beaucoup d'adverbes se terminent par <b>-ment</b> : lent → lentement.</p>`,
  'nom-verbe-cm1': `<p>Un même mot peut être un <b>nom</b> ou un <b>verbe</b>. Nom au pluriel : un <b>s</b> (les élèves, des portes). Verbe avec <b>tu</b> : -es (tu élèves, tu portes). Verbe avec <b>ils / elles</b> : -ent (ils élèvent, elles portent).</p>
<p>Astuce : si on peut mettre « les » devant, c'est un nom ; si on peut mettre « ils » ou « tu », c'est un verbe.</p>`,
  'sens-mot-cm1': `<p>Un mot se fabrique avec un <b>radical</b>, parfois un <b>préfixe</b> devant et un <b>suffixe</b> derrière. <b>re-</b> : à nouveau (relire). <b>in-, im-, il-</b> : pas (impossible). <b>dé-</b> : le contraire (défaire). <b>pré-</b> : avant.</p>
<p><b>-able</b> : qu'on peut (lavable). <b>-eur</b> : celui qui fait (nageur). <b>-ette</b> : petit (fillette). <b>-ment</b> : d'une manière (lentement).</p>`
});
/* 11/12/2026 : CE1 et CM1, 2e et 3e trimestres */
Object.assign(window.PLUS, {
  'imparfait-ce1': `<p>À l'<b>imparfait</b>, les terminaisons sont les mêmes pour tous les verbes : -ais, -ais, -ait, -ions, -iez, -aient. J'étais, tu avais, il chantait, nous jouions.</p>`,
  'futur-ce1': `<p>Au <b>futur</b>, on entend le r : je chanterai, tu chanteras, il chantera, nous chanterons, vous chanterez, ils chanteront. Être : je serai ; avoir : j'aurai.</p>`,
  'passe-compose-ce1': `<p>Le <b>passé composé</b> se forme avec l'auxiliaire <b>avoir</b> ou <b>être</b> au présent et le participe passé : j'ai chanté, il est tombé. Avec être, le participe s'accorde avec le sujet : elles sont tombées.</p>`,
  'formes-ce1': `<p>Phrase <b>déclarative</b> : on raconte (.). Phrase <b>interrogative</b> : on pose une question (?). Phrase <b>impérative</b> : on donne un ordre ou un conseil.</p>
<p>À la <b>forme négative</b>, ne … pas entoure le verbe : il ne pleut pas (n' devant une voyelle). La <b>forme exclamative</b> exprime une émotion : Quel beau dessin !</p>`,
  'accord-gn-ce1': `<p>Dans le groupe nominal, le <b>nom</b> commande : le déterminant et l'adjectif prennent son genre et son nombre. Les petits chats noirs ; une grande maison ; des pommes vertes.</p>`,
  'lettre-muette-ce1': `<p>Beaucoup de mots finissent par une lettre qu'on n'entend pas. Pour la trouver, on cherche un mot de la même famille ou le féminin : chat → chaton, grand → grande, lait → laitier.</p>`,
  'quel-temps-cm1': `<p><b>Imparfait</b> : la marque -ai- ou -i- (je chantais, nous chantions). <b>Futur</b> : le r avant la terminaison (je chanterai). <b>Passé composé</b> : un auxiliaire et un participe passé (j'ai chanté, il est venu).</p>`,
  'pronom-cod-cm1': `<p>Pour éviter une répétition, on remplace un complément par un <b>pronom</b>, placé avant le verbe. Sans préposition : <b>le, la, les</b> (Léa regarde le chat → Léa le regarde). Avec « à » : <b>lui, leur</b> (Je parle à mes amis → Je leur parle).</p>
<p>Le pronom <b>leur</b> ne prend jamais de s. Devant une voyelle, le et la deviennent l' : je l'écoute.</p>`,
  'adjectif-cm1': `<p>L'adjectif s'accorde en genre et en nombre avec le nom. Certains féminins sont particuliers : heureux → heureuse, vif → vive, ancien → ancienne, beau → belle, vieux → vieille.</p>
<p>Au pluriel : beau → beaux, normal → normaux ; gris et heureux ne changent pas au masculin pluriel.</p>`,
  'nom-noyau-cm1': `<p>Dans un groupe nominal, le <b>nom noyau</b> est le mot principal. Le <b>déterminant</b> et les <b>adjectifs</b> s'accordent avec lui. Un adjectif placé juste à côté du nom est un adjectif <b>épithète</b> : le petit chat noir.</p>`
});
