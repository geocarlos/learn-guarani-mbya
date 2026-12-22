/* Course content: Mbya Guarani, first steps. Spelling follows the Minidicionário Ilustrado Mbya Guarani (Aldeia Nhu Porã, 2022)
   and the Mbya school books in reference-material/. Where the books spell a word differently, the form shown is the one in the source named.
   Exercise types: mc = multiple choice (a = index of right option),
   type = typed answer (a = list of accepted answers), build = put word tiles in order (a = sentence). */

const VIDEO = id => `https://www.youtube.com/watch?v=${id}`;

const SOUNDS = [
  { l: "The letters", r: "The minidictionary lists the Mbya alphabet as A, MB, ND, E, G, H, I, J, K, M, N, O, P, R, T, U, V, X, W and Y, with the apostrophe and the tilde on the vowels. Spelling is mostly regular: you can read a word aloud from how it is written.", ex: [["ava", "boy"], ["ka'i", "monkey"], ["yvyra", "tree"], ["xeramõi", "my grandfather"]] },
  { l: "The apostrophe ( ' )", r: "The apostrophe marks a short catch in the voice, a glottal stop, like the break in English “uh-oh”. It is part of the word: leaving it out changes how you say it (EP 03 shows this with ava'i against avai).", ex: [["ha'e", "he, she"], ["ka'i", "monkey"], ["ka'aguy", "forest"], ["ndovy'a", "he is not happy"]] },
  { l: "Y", r: "Y is a vowel, not the English y of “yes”. Say i with your lips relaxed and the tongue pulled back. It is very common in Mbya: yy (water), yvy (earth), yvyra (tree). Description of the sound; the course's sources do not describe it.", ex: [["yy", "water"], ["yvy", "earth, land"], ["yvyra", "tree"], ["ype", "duck"]] },
  { l: "Nasal vowels", r: "A tilde makes a vowel nasal: air goes through the nose, as in Portuguese “irmã” or “põe”. Words can be nasal as a whole: the nasal sound spreads across the word.", ex: [["porã", "beautiful, good"], ["xeramõi", "my grandfather"], ["peẽ", "you all"], ["kyrĩ", "small"]] },
  { l: "MB, ND, NG", r: "These are single sounds: a nasal said together with the next consonant, “m-b”, “n-d” and “n-g” in one breath. EP 03 spells them out as the letters “mb”, “nd” and “ng”.", ex: [["mboi", "snake"], ["mbopi", "bat"], ["ndee", "you"], ["ndepo", "your hand"]] },
  { l: "NH", r: "Like Portuguese nh in “ninho” or “canyon” in English. Mbya writes nh where Paraguayan Guarani writes ñ (EP 03 says so).", ex: [["nhande", "we (including you)"], ["nhandu", "spider"], ["nhemongueta", "advice, a talk"]] },
  { l: "X", r: "Like English sh, as in Portuguese “xícara”.", ex: [["xee", "I"], ["xivi", "jaguar (also: cat)"], ["xanjau", "watermelon"]] },
  { l: "K", r: "Always a hard k. Mbya writes k, never c or qu (EP 03).", ex: [["kunha", "woman"], ["kuery", "(plural marker)"], ["kuaray", "sun"]] },
  { l: "R", r: "A light tap, like the r in Portuguese “caro”, even at the start of a word. Never rolled and never like the Portuguese guttural r (EP 03: ra, re, ri, ro, ru).", ex: [["rora", "toasted corn flour"], ["raka'e", "long ago"], ["rupi", "along, through"]] },
  { l: "G, V, J", r: "G is hard, as in “go” (gajo, gui). V is as in “vaca” (va'e, vaka). J is a soft j. Speakers differ between the j of English “jam” and a y-like sound, so listen to the people around you.", ex: [["gajo", "rooster"], ["gui", "from"], ["va'e", "the one that…"], ["jagua", "dog"], ["jety", "sweet potato"]] },
  { l: "Accents", r: "EP 03 notes that Guarani does not need written accent marks the way Portuguese does. Some books add them (aguyjevéte, Tupã), some do not (aguyjevete). Do not worry about them when you read; the stress is on the word as the speaker says it.", ex: [["aguyjevete", "Nhu Porã minidictionary"], ["aguyjevéte", "Livro Guarani"]] },
  { l: "Other spellings", r: "The Mbya books do not all spell alike, and Paraguayan Guarani differs again. You will see kuery and kuéry, peteĩ, petei and pete, mboapy and mbohapy, nhande and ñande, xee and chee. Same words. Each item in this course keeps the spelling of its source.", ex: [["kuery = kuéry", "(plural marker)"], ["mboapy = mbohapy", "three"], ["petei = peteĩ = pete", "one"], ["nhande = ñande", "we (including you)"]] }
];

const UNITS = [
{
  id: "u1", n: 1, nhe: "Aguyjevete!", title: "Greetings and who's who",
  goal: "Greet people at any time of day, say I, you, we and they, and mark a group with kuery.",
  src: "Livro Guarani (UFSC 2018), “Xarura: Cumprimento”, pp. 40–41; Minidicionário Mbya Guarani (Nhu Porã 2022), preface and ‘A’ list. Scene built from these descriptions, not a recorded conversation",
  videos: [["EP 03: Alfabeto e Gramática Mbya Guarani", "d40ndUXd2QU"], ["EP 04: Vocabulário e Matemática Mbya Guarani", "mR4ikVFG_2o"]],
  dialogue: { title: "Xarura: arriving at a tekoa", lines: [
    ["", "Aguyjevete paven'in!", "Hello, everyone! (how the minidictionary's teacher opens his preface)"],
    ["Visitor", "Aguyjevete!", "Greetings!"],
    ["Host", "Aguyjevete!", "Greetings! (the one who listens repeats the greeting of the one who arrives)"],
    ["", "Javyju!", "Good morning!"],
    ["", "Nhandekaruju!", "Good afternoon!"],
    ["", "Nhandepytuunju!", "Good evening!"],
    ["Elder", "(speaks)", "The elder speaks. The listeners say: Anhete!"],
    ["Listener", "Anhete!", "It's true! (said to show you are listening)"]
  ]},
  vocab: [
    ["aguyjevete", "greeting; thank you", "saudação; obrigado"],
    ["javyju", "good morning", "bom dia"],
    ["nhandekaruju", "good afternoon", "boa tarde"],
    ["nhandepytuunju", "good evening, good night", "boa noite"],
    ["anhete", "truly, it's true", "de verdade"],
    ["xarura", "the proper way of greeting", "cumprimento"],
    ["paven'in", "everyone (as in aguyjevete paven'in)", "todos"],
    ["xee", "I", "eu"],
    ["ndee", "you (one person)", "você"],
    ["ha'e", "he, she, it", "ele, ela"],
    ["ore", "we (not including you)", "nós (sem você)"],
    ["nhande", "we, our (including you)", "nós (com você), nosso"],
    ["peẽ", "you all (see the note in the grammar)", "vocês"],
    ["kuery", "marks a group (plural)", "marca o plural"],
    ["ha'e kuery", "they", "eles"],
    ["tekoa", "village, community", "aldeia"],
    ["opy", "prayer house (casa de reza)", "casa de reza"],
    ["xeramõi", "my grandfather; an elder man", "meu avô; ancião"],
    ["xejaryi", "my grandmother; an elder woman", "minha avó; anciã"],
    ["mbya", "the Mbya people", "o povo Mbya"],
    ["jurua", "non-Indigenous person", "não indígena"],
    ["nhande reko", "our way of life", "nosso modo de ser"]
  ],
  grammar: [
    { h: "Aguyjevete and the three easy greetings", p: "Aguyjevete is the Mbya greeting; the minidictionary lists it as saudação, and the books also use it to thank and to close a talk. The Livro Guarani says the elders' own greetings are long and hard to learn, and gives three easy ones for young people to start with.",
      ex: [["Aguyjevete!", "Greetings! Thank you!"], ["Javyju!", "Good morning!"], ["Nhandekaruju!", "Good afternoon!"], ["Nhandepytuunju!", "Good evening!"]] },
    { h: "The pronouns", p: "Mbya has six pronouns, and two kinds of “we”. Nhande includes the person you are talking to; ore leaves them out.",
      th: ["Pronoun", "English", "Seen in"],
      table: [["xee", "I", "Xee amombe'u… (I tell…)"], ["ndee", "you (one)", "Ndee pa reikuaa? (do you know?)"], ["ha'e", "he, she, it", "Ha'e oo. (he goes)"], ["nhande", "we (with you)", "nhande reko (our way of life)"], ["ore", "we (without you)", "ore rojapo (we make)"], ["peẽ", "you all (see note)", "pe- on verbs: Pejuma pekaru… (come and eat, you all)"], ["ha'e kuery", "they", "Ha'e kuery okyje (they were afraid)"]] },
    { h: "A note on peẽ", p: "The pe- prefix for “you all” is in the Mbya workbook (Pejuma pekaru…). The pronoun peẽ itself is not printed in the Mbya sources used for this course: it is the standard Guarani form, and EP 03 gives the matching “your (plural)”, pende. Check it with a Mbya speaker before you rely on it." },
    { h: "Kuery marks a group", p: "Put kuery after a noun to show that it means several, or the whole group. There is no a/the.",
      ex: [["mbya kuery", "the Mbya people"], ["xeramõi kuery", "the elders"], ["jurua kuery", "non-Indigenous people"], ["ha'e kuery", "they"]] }
  ],
  tips: [
    "Livro Guarani: when you arrive at another village, you walk around three times before the greeting; then the guests and the hosts line up and greet one another, one by one. Whoever arrives speaks first and the listener repeats.",
    "When an elder speaks, the listeners say Anhete! to show they are paying attention.",
    "The Livro Guarani gives a long form the elders use (it begins Aguyjevete, aupyty i rei ndaje…). It is not learned from a course: ask the elders.",
    "EP 04: the teachers say porã (good, beautiful) can be added to greetings, as in ara porã, a good day."
  ],
  ex: [
    { t: "mc", q: "How do you say “Good afternoon!”?", o: ["Javyju!", "Nhandekaruju!", "Nhandepytuunju!"], a: 1 },
    { t: "mc", q: "Which greeting is for the evening or night?", o: ["Javyju!", "Nhandekaruju!", "Nhandepytuunju!"], a: 2 },
    { t: "mc", q: "What does “xee” mean?", o: ["I", "you", "he, she"], a: 0 },
    { t: "mc", q: "Which word means “we”, including the person you are speaking to?", o: ["ore", "nhande", "peẽ"], a: 1 },
    { t: "type", q: "Write the word for “you all”.", a: ["peẽ"] },
    { t: "mc", q: "What does “mbya kuery” mean?", o: ["The Mbya people", "My grandfather", "A house of prayer"], a: 0 },
    { t: "type", q: "Complete: jurua ____ (non-Indigenous people). Which word marks the group?", a: ["kuery"] },
    { t: "mc", q: "An elder is speaking. What do the listeners say?", o: ["Anhete!", "Javyju!", "Xee!"], a: 0 }
  ]
},
{
  id: "u2", n: 2, nhe: "Xee ajapo", title: "I do, you do: verbs and “not”",
  goal: "Say who does what with the person prefixes, say “not” with nda-…-i, and mark future and past.",
  src: "Arandu Rapyta (2025), story 2 “Ovexa'i oirurã oekava'e”; Minidicionário Mbya Guarani (verb lists); Mbya Ma'e Tỹ Regua / Morro da Palha workbook (exercises); EP 03 (tense markers)",
  videos: [["EP 03: Alfabeto e Gramática Mbya Guarani", "d40ndUXd2QU"]],
  dialogue: { title: "Ovexa'i ha gajo: the sheep and the rooster", lines: [
    ["", "Oiko je petei ovexa'i oiko goo py, ndovy'a vei ha'e anho'i vy.", "There was a sheep that lived in a little house, but she was alone and no longer happy."],
    ["", "Oo vy oeja petei gajo, oexa vy oporandu joupe: mamo tu reo?", "On her way she met a rooster, saw him and asked him: where are you going?"],
    ["Ovexa", "Xee voy ndavy'a vei avi.", "I'm not happy any more either."],
    ["Gajo", "Xee ma xeja nonhatende xevei ramo aa ki katy rei.", "My owner doesn't look after me any more, so I'm off over there."],
    ["", "Jaa joupive.", "Let's go together."]
  ]},
  vocab: [
    ["iko", "to live, to be, to stay", "viver, estar"],
    ["oo", "he, she goes", "ele vai"],
    ["japo", "to make, to do", "fazer"],
    ["ju", "to come", "vir"],
    ["ru", "to bring", "trazer"],
    ["ikuaa", "to know", "saber"],
    ["ipota", "to want", "querer"],
    ["exa", "to see", "ver"],
    ["endu", "to hear", "ouvir"],
    ["u, karu", "to eat", "comer"],
    ["guata", "to walk", "andar"],
    ["oporandu", "he, she asks", "ele pergunta"],
    ["ma", "already; marks the topic", "já; marca o tema"],
    ["ta", "(will) future marker", "(vai) futuro"],
    ["va'ekue", "(that) was: past marker", "(que) era: passado"],
    ["raka'e", "long ago", "antigamente"],
    ["nda-…-i", "not (wraps the verb)", "não"],
    ["vei", "any more (ndovy'a vei: no longer happy)", "mais (não … mais)"],
    ["avi", "also", "também"],
    ["joupive", "together", "juntos"],
    ["ovy'a", "he, she is happy", "ele está feliz"],
    ["amongue", "some; sometimes", "alguns"]
  ],
  grammar: [
    { h: "Verbs start with a person prefix", p: "A small prefix on the verb says who is doing it. Here it is with japo, “make”. The forms ajapo, rejapo and pejapo follow the pattern: ajapota (“I will make”), ndere-japo-i (“you didn't make”) and the workbook's Pejuma pekaru… (“come and eat, you all”) show the same prefixes.",
      th: ["Pronoun", "Prefix", "japo", "Meaning"],
      table: [["xee", "a-", "ajapo", "I make"], ["ndee", "re-", "rejapo", "you make"], ["ha'e", "o-", "ojapo", "he, she makes"], ["nhande", "ja-", "jajapo", "we (with you) make"], ["ore", "ro-", "rojapo", "we (without you) make"], ["peẽ", "pe-", "pejapo", "you all make"]],
      ex: [["Xee aiko raka'e.", "I lived (there) long ago."], ["Ha'e oiko goo py.", "She lives in the house."], ["Roiko porãve.", "We live better. (Arandu Rapyta)"], ["Jaa joupive.", "Let's go together. (ja- + a, “we go”)"]] },
    { h: "Not: nda-…-i", p: "To say “not”, wrap the verb: the prefix joins an nd- in front, and -i goes at the end. Mbya often adds vei, “any more”.",
      th: ["Who", "Pattern", "Form", "Meaning"],
      table: [["xee", "nda-…-i", "ndaikuaai", "I don't know"], ["xee", "nda-…-i", "ndaipotai", "I don't want"], ["xee", "nda-…-i", "ndaexai", "I don't see"], ["xee", "nda-…-i", "ndajapoi", "I didn't make"], ["ndee", "ndere-…-i", "nderereui", "you didn't bring"], ["ha'e", "ndo-…-i", "ndoguerui", "he, she didn't bring"], ["ore", "ndoro-…-i", "ndorogueruí", "we didn't bring"]],
      ex: [["Ndovy'a vei.", "He is not happy any more."], ["Ndipoi.", "There is none. (ndi- + -poi)"]] },
    { h: "ma, ta and va'ekue", p: "Ma comes after the subject and often means “already”. It also marks the topic of a sentence. For time, EP 03 gives ma and va'ekue for the past and ta for the future. Ta goes on the end of the verb.",
      ex: [["Kunha ojapo ma avaxi kui.", "The woman makes avaxi kui (corn flour)."], ["Kurive ajapota petei mbo'y.", "Today I will make a necklace."], ["Aata.", "I will go. (a- + a + ta)"], ["Xee aiko raka'e.", "I lived there long ago."]] }
  ],
  tips: [
    "EP 03: the teacher gives the set for the verb karu, “eat”: a-karu, re-karu, o-karu, ja-karu, and the same three markers for time: ma and va'ekue for past, ta for future.",
    "Mbya has no word for “to be”: oiko means to live or to be somewhere.",
    "The minidictionary lists many verbs already in the first person, so ajau means “I bathed”, aipou “I visited”, amombe'uta “I will tell”.",
    "Ndaikuaai (“I don't know”) and ndaipotai (“I don't want”) are the two negatives you will use most."
  ],
  ex: [
    { t: "type", q: "Complete: Xee ____ (japo). I make.", a: ["ajapo"] },
    { t: "type", q: "Complete: Nhande ____ (japo). We (with you) make.", a: ["jajapo"] },
    { t: "type", q: "Complete: Ore ____ (japo). We (without you) make.", a: ["rojapo"] },
    { t: "mc", q: "What does “Ndaikuaai.” mean?", o: ["I don't know.", "I don't want.", "I don't see."], a: 0 },
    { t: "mc", q: "What does “ndaipotai” mean?", o: ["I don't see", "I don't want", "I didn't make"], a: 1 },
    { t: "type", q: "Make it negative: “I didn't make (it)”. Write the verb in Mbya.", a: ["ndajapoi"] },
    { t: "mc", q: "In “ajapota”, what does -ta show?", o: ["The future (will)", "The past", "No (not)"], a: 0 },
    { t: "build", q: "Put in order: “I'm not happy any more either.”", a: "Xee voy ndavy'a vei avi." }
  ]
},
{
  id: "u3", n: 3, nhe: "Petei, moko, mboapy…", title: "Numbers and colours",
  goal: "Count from one to ten, ask how many, and name seven colours.",
  src: "Minidicionário Mbya Guarani (Nhu Porã 2022), “Números” and “Cores” pages; Morro da Palha workbook (Mbya Ma'e Tỹ Regua), maths exercises; Arandu Rapyta (mboapy, mbovy)",
  videos: [["EP 04: Vocabulário e Matemática Mbya Guarani", "mR4ikVFG_2o"]],
  dialogue: { title: "Counting on your hands", lines: [
    ["", "Petei", "one"],
    ["", "Moko", "two"],
    ["", "Mboapy", "three"],
    ["", "Irundy", "four"],
    ["", "Pete po", "five: one hand"],
    ["", "Pete po pete", "six: one hand and one"],
    ["", "Pete po moko", "seven: one hand and two"],
    ["", "Pete po mboapy", "eight: one hand and three"],
    ["", "Pete po irundy", "nine: one hand and four"],
    ["", "Moko po", "ten: two hands"]
  ]},
  vocab: [
    ["petei", "one", "um"],
    ["moko", "two", "dois"],
    ["mboapy", "three", "três"],
    ["irundy", "four", "quatro"],
    ["pete po", "five", "cinco"],
    ["pete po pete", "six", "seis"],
    ["pete po moko", "seven", "sete"],
    ["pete po mboapy", "eight", "oito"],
    ["pete po irundy", "nine", "nove"],
    ["moko po", "ten", "dez"],
    ["po", "hand", "mão"],
    ["mbovy", "how many, how much", "quantos"],
    ["iju", "yellow", "amarelo"],
    ["pyta", "red", "vermelho"],
    ["hovy", "green; blue", "verde; azul"],
    ["huun", "black (as printed)", "preto"],
    ["narã", "orange (the colour and the fruit)", "laranja"],
    ["pitangy", "pink", "rosa"],
    ["xiin", "white (as printed)", "branco"],
    ["hi'a", "seed", "semente"],
    ["mbo'y", "necklace", "colar"],
    ["ajaka", "basket", "balaio"]
  ],
  grammar: [
    { h: "Counting with the hand", p: "Mbya counts one to four with words of their own, then uses po, “hand”: five is one hand, six is one hand and one, ten is two hands. The minidictionary prints petei as pete, and Arandu Rapyta writes peteĩ; mboapy is mbohapy in some books.",
      th: ["Number", "Mbya", "Built from"],
      table: [["1", "petei", ""], ["2", "moko", ""], ["3", "mboapy", ""], ["4", "irundy", ""], ["5", "pete po", "one hand"], ["6", "pete po pete", "hand + 1"], ["7", "pete po moko", "hand + 2"], ["8", "pete po mboapy", "hand + 3"], ["9", "pete po irundy", "hand + 4"], ["10", "moko po", "two hands"]] },
    { h: "Colours follow the noun", p: "A colour word goes after the thing it describes, followed by va'e (“the one that is…”). Hovy covers both green and blue; the minidictionary lists it twice. Ka'aguy hovy porã, “beautiful green forest”, is the name of a village in Arandu Rapyta.",
      ex: [["oga iju va'e", "the yellow house"], ["ka'aguy hovy porã", "beautiful green forest"], ["narã", "orange (colour and fruit)"]] },
    { h: "Asking how many", p: "Mbovy asks “how many” or “how much”. It comes with the question particle tu or pa.",
      ex: [["Mbovy tu jaiporuta?", "How many will we use? (Morro da Palha workbook)"], ["Petei mbo'y.", "One necklace."], ["Pete po hi'a.", "Five seeds."]] }
  ],
  tips: [
    "The Morro da Palha maths exercises (for years 1 to 5) use petei and mbovy, and count seeds, necklaces and baskets.",
    "EP 04 is called “Vocabulário e Matemática”; its transcript was too noisy to check number words against the written sources, so this unit follows the minidictionary and the workbook.",
    "The minidictionary prints xiin for “white” and also for “I”. If you hear a different word for white from a speaker, trust the speaker."
  ],
  ex: [
    { t: "mc", q: "What number is “mboapy”?", o: ["2", "3", "4"], a: 1 },
    { t: "type", q: "Write “two” in Mbya.", a: ["moko"] },
    { t: "mc", q: "What number is “pete po moko”?", o: ["5", "7", "10"], a: 1 },
    { t: "type", q: "Write “ten” in Mbya (two hands).", a: ["moko po"] },
    { t: "mc", q: "What does “po” mean?", o: ["Hand", "Seed", "Five"], a: 0 },
    { t: "mc", q: "Which colour word means both green and blue?", o: ["iju", "pyta", "hovy"], a: 2 },
    { t: "mc", q: "How do you say “the yellow house”?", o: ["oga iju va'e", "iju oga hovy", "oga pyta va'e"], a: 0 },
    { t: "build", q: "Put in order: “How many will we use?”", a: "Mbovy tu jaiporuta?" }
  ]
},
{
  id: "u4", n: 4, nhe: "Xe ru, xe xy", title: "Family and the body",
  goal: "Name your family, say my, your and his/her with xe-, nde- and i-, and name parts of the body.",
  src: "Minidicionário Mbya Guarani (Nhu Porã 2022): word lists and the nde- words in the ‘ND’ list; Livro Guarani, “Omenda va'e” (xeru, ha'i); Arandu Rapyta (xe ru, xe xy, xe jaryi, xe ryke'y)",
  videos: [["EP 04: Vocabulário e Matemática Mbya Guarani", "mR4ikVFG_2o"]],
  dialogue: { title: "Xe anama: my people (words, in pairs)", lines: [
    ["", "xe ru", "my father"],
    ["", "xe xy", "my mother"],
    ["", "xe jaryi", "my grandmother"],
    ["", "nde xy", "your mother"],
    ["", "nde jaryi", "your grandmother"],
    ["", "nde po", "your hand"],
    ["", "nde py", "your foot"],
    ["", "nde rova", "your face"],
    ["", "nde ryye", "your belly"],
    ["", "ha'e hova", "his or her face"]
  ]},
  vocab: [
    ["xeru", "my father", "meu pai"],
    ["xexy", "my mother", "minha mãe"],
    ["ha'i", "mother (a husband calls his wife ha'i)", "mãe"],
    ["xejaryi", "my grandmother", "minha avó"],
    ["xeramõi", "my grandfather", "meu avô"],
    ["ndexy", "your mother", "sua mãe"],
    ["ndejaryi", "your grandmother", "sua avó"],
    ["xe ryke'y", "my brother", "meu irmão"],
    ["kunha", "woman", "mulher"],
    ["ava", "boy; male", "menino"],
    ["avakue", "man", "homem"],
    ["kunhatain", "girl, young woman", "moça"],
    ["kunumin", "boy, young man", "rapaz"],
    ["mitai", "baby", "bebê"],
    ["kyringue", "children", "crianças"],
    ["imemby", "her child", "filho(a) dela"],
    ["inhakã", "head", "cabeça"],
    ["hexa", "eyes", "olhos"],
    ["inambi", "ear", "orelha"],
    ["ixi", "nose", "nariz"],
    ["ijuru", "mouth", "boca"],
    ["inhapekun", "tongue", "língua"],
    ["ipo", "hand", "mão"],
    ["ijyva", "arm", "braço"],
    ["ipy", "foot", "pé"],
    ["hetyma", "leg", "perna"],
    ["hye", "belly", "barriga"],
    ["ikupe", "back", "costas"]
  ],
  grammar: [
    { h: "My, your, his: xe-, nde-, i-", p: "A body or family word takes a prefix for the owner: xe- (my), nde- (your). For he or she, body words start with i- or h- (ipo, hexa), but you must learn which, word by word. These pairs are in the minidictionary.",
      th: ["his, her", "your", "English"],
      table: [["ipo", "ndepo", "hand"], ["ipy", "ndepy", "foot"], ["ijyva", "ndejyva", "arm"], ["iku'a", "ndeku'a", "waist"], ["hye", "ndery(e)", "belly"], ["hova", "nderova", "face"]],
      ex: [["xeru, xexy", "my father, my mother"], ["ndexy, ndejaryi", "your mother, your grandmother"]] },
    { h: "A little -i", p: "-i on the end of a word makes it small or dear. Arandu Rapyta tells jaguar and cat apart this way: xivi is the jaguar, xivi'i the little cat; the minidictionary lists xivi as “cat”.",
      ex: [["xivi → xivi'i", "jaguar → little cat"], ["ovexa → ovexa'i", "sheep → little sheep"], ["mitai", "baby"]] },
    { h: "Several: kuery", p: "Kuery makes a group, as in unit 1. In the minidictionary the old people are nhanerãmoi kuery, “our grandfathers”: nhane- is nhande- (our) before rãmoi, grandfather.",
      ex: [["xe ru kuery", "my parents (Arandu Rapyta)"], ["xe ryke'y kuery", "my brothers"], ["nhanerãmoi kuery", "our grandfathers"]] }
  ],
  tips: [
    "The Livro Guarani explains that, in a marriage, the man calls his wife ha'i, “mother”, and the woman calls her husband xeru, “my father”. It is a sign of respect, not a joke.",
    "Learn body words in pairs: the form you hear for “my” or “your” (ndepy, ndepo) is often easier to find than the plain word.",
    "Xexy and xe xy are the same, just written together or apart; the books differ."
  ],
  ex: [
    { t: "mc", q: "What does “xeru” mean?", o: ["My father", "My mother", "My grandmother"], a: 0 },
    { t: "mc", q: "How do you say “your mother”?", o: ["xexy", "ndexy", "ha'e xy"], a: 1 },
    { t: "type", q: "Write “your hand” in Mbya.", a: ["ndepo"] },
    { t: "type", q: "Write “your foot” in Mbya.", a: ["ndepy"] },
    { t: "mc", q: "What does “ijuru” mean?", o: ["Ear", "Mouth", "Nose"], a: 1 },
    { t: "mc", q: "What is “hexa”?", o: ["Eyes", "Tongue", "Back"], a: 0 },
    { t: "mc", q: "In Arandu Rapyta, which animal is “xivi'i”?", o: ["The little cat", "The jaguar", "The monkey"], a: 0 },
    { t: "mc", q: "What does “nhanerãmoi kuery” mean?", o: ["Our grandfathers", "My brothers", "The children"], a: 0 }
  ]
},
{
  id: "u5", n: 5, nhe: "Mymba kuery", title: "Animals and the forest",
  goal: "Name animals, plants and the weather, use ma and va'e in a sentence, and say what you are afraid of.",
  src: "Minidicionário Mbya Guarani (Nhu Porã 2022): illustrated words and example sentences; Arandu Rapyta (2025), story 2",
  videos: [["EP 06: Agricultura, caça e pesca", "rpz-kreX1-E"]],
  dialogue: { title: "Where will each animal sleep?", lines: [
    ["", "Kavaju, mamo tu reketa?", "Horse, where will you sleep?"],
    ["", "Ka'i, mamo tu reketa?", "Monkey, where will you sleep?"],
    ["Ka'i", "Aketa yvyra jero'a ary.", "I'll sleep up in the tree."],
    ["", "Avy ovexa?", "And the sheep?"],
    ["", "Ha'e oketa kapi'ipe py.", "She will sleep in the grass."]
  ]},
  vocab: [
    ["mymba kuery", "animals", "animais"],
    ["ovexa'i", "sheep", "ovelha"],
    ["gajo", "rooster", "galo"],
    ["ka'i", "monkey", "macaco"],
    ["kavaju", "horse", "cavalo"],
    ["xivi", "jaguar (the minidictionary: cat)", "onça (dicionário: gato)"],
    ["xivi'i", "little cat", "gatinho"],
    ["jagua", "dog", "cachorro"],
    ["tapixi", "rabbit", "coelho"],
    ["ype", "duck", "pato"],
    ["uru", "chicken", "galinha"],
    ["parakau", "parrot", "papagaio"],
    ["tukã", "toucan", "tucano"],
    ["mboi", "snake", "cobra"],
    ["nhandu", "spider", "aranha"],
    ["ta'i", "ant", "formiga"],
    ["eiru", "bee", "abelha"],
    ["pira", "fish", "peixe"],
    ["yy", "water", "água"],
    ["yvy", "earth, land", "terra"],
    ["yvyra", "tree", "árvore"],
    ["ka'aguy", "forest", "mata"],
    ["kuaray", "sun", "sol"],
    ["oky", "rain", "chuva"],
    ["guaxu", "big", "grande"],
    ["okyje", "he, she is afraid", "ele tem medo"]
  ],
  grammar: [
    { h: "Subject + ma + verb", p: "A sentence often has the subject first, then ma, then the verb. The minidictionary's example sentences show it.",
      ex: [["Kuaray ma omoexaka yvy rupa.", "The sun lights up the earth."], ["Tapixi ma hexa guaxu haegui inambi guaxu va'e.", "The rabbit has big eyes and big ears."], ["Rovo ma oiko yy py.", "The seal lives in the water."]] },
    { h: "Va'e: “the one that…”", p: "Va'e after a word turns it into “the one that is…” and lets you describe a noun. In the rabbit sentence, inambi guaxu va'e means “(one with) big ears”.",
      ex: [["inambi guaxu va'e", "(with) big ears"], ["oga iju va'e py", "in the yellow house (minidictionary)"], ["jajapo va'e", "what we make"]] },
    { h: "Afraid of: okyje … gui", p: "To be afraid of something, say okyje and put gui, “from”, after what scares you.",
      ex: [["Ha'e kuery okyje xivi gui.", "They were afraid of the jaguar. (Arandu Rapyta)"], ["Xejaryi okyje taguato gui.", "My grandmother is afraid of the hawk. (title of story 5)"]] }
  ],
  tips: [
    "In Arandu Rapyta, xivi is the jaguar and xivi'i the cat. The minidictionary gives xivi for “cat”: the word is used for the whole group of cats, small and big.",
    "The minidictionary says of the paca: Jaixa'i ma mbya kuery rymba'i, “the paca is a sacred animal for the Mbya”.",
    "Some animal words in the Mbya books are Portuguese loans in Guarani spelling: gajo (galo), kavaju (cavalo), ovexa (ovelha), vaka (vaca)."
  ],
  ex: [
    { t: "mc", q: "What is “gajo”?", o: ["A rooster", "A monkey", "A duck"], a: 0 },
    { t: "mc", q: "What does “ka'i” mean?", o: ["Monkey", "Forest", "Ant"], a: 0 },
    { t: "type", q: "Write the word for “water”.", a: ["yy"] },
    { t: "mc", q: "In Arandu Rapyta, who frightens the animals?", o: ["Xivi (the jaguar)", "Gajo (the rooster)", "Ovexa'i (the sheep)"], a: 0 },
    { t: "mc", q: "Tapixi ma hexa guaxu. What is big?", o: ["The rabbit's eyes", "The rabbit's feet", "The rabbit's tail"], a: 0 },
    { t: "mc", q: "What does “guaxu” mean?", o: ["Big", "Small", "Green"], a: 0 },
    { t: "build", q: "Put in order: “They were afraid of the jaguar.”", a: "Ha'e kuery okyje xivi gui." },
    { t: "mc", q: "Which word means “forest”?", o: ["ka'aguy", "yvyra", "kuaray"], a: 0 }
  ]
},
{
  id: "u6", n: 6, nhe: "Tembi'u", title: "Food and the garden",
  goal: "Name the main Guarani foods and garden plants, say what someone makes, and say “for” with haguã and “with” with reve.",
  src: "Minidicionário Mbya Guarani (Nhu Porã 2022); Mbya Ma'e Tỹ Regua / Morro da Palha workbook (Tekoa Itanhaén), exercises and recipes; Livro Guarani, “Tembi'u regua”",
  videos: [["EP 06: Agricultura, caça e pesca", "rpz-kreX1-E"]],
  dialogue: { title: "Sentences about food", lines: [
    ["", "Kunha ojapo ma avaxi kui.", "The woman makes avaxi kui (corn flour). From the Morro da Palha workbook; translation made from the words."],
    ["", "Xejary ojapo ma reviro.", "My grandmother makes reviro (wheat farofa). Workbook; same."],
    ["", "Manduvi avaxi ku'i reve ja'u ramo hee mive!", "It's so good to eat peanuts with pounded corn! (minidictionary)"],
    ["", "Avaxi ma mbya kuery rembi'u.", "Corn is the food of the Mbya. (minidictionary: “o milho é receita principal”)"],
    ["", "Ojapo mbyta ha'e gui avaxi ku'i.", "They make mbyta and corn flour. (minidictionary)"]
  ]},
  vocab: [
    ["tembi'u", "food", "comida"],
    ["avaxi", "corn", "milho"],
    ["avaxi ete", "the true (Guarani) corn", "milho verdadeiro"],
    ["avaxi ku'i", "pounded corn, corn flour", "milho socado, farinha"],
    ["mbyta", "pamonha: green corn paste baked in its husk", "pamonha"],
    ["mbojape", "corn cakes baked from green-corn dough", "bolinho de milho"],
    ["rora", "toasted corn flour (farofa)", "farofa de milho"],
    ["kaguyjy", "corn drink", "bebida de milho"],
    ["reviro", "wheat farofa", "farofa de trigo"],
    ["mandi'o", "manioc", "mandioca"],
    ["jety", "sweet potato", "batata-doce"],
    ["manduvi", "peanut", "amendoim"],
    ["narã", "orange", "laranja"],
    ["pakoa", "banana", "banana"],
    ["araxa", "guava", "goiaba"],
    ["xanjau", "watermelon", "melancia"],
    ["ei", "honey", "mel"],
    ["pira", "fish", "peixe"],
    ["ma'ety", "garden, planting", "plantação"],
    ["angu'a", "mortar (pilão)", "pilão"],
    ["ajaka", "basket", "balaio"],
    ["hee", "tasty, sweet", "gostoso"],
    ["haguã", "for, in order to", "para"],
    ["reve", "with", "com"],
    ["ro'u, ja'u", "we eat (ore, nhande)", "nós comemos"]
  ],
  grammar: [
    { h: "Who makes what", p: "The workbook sentence pattern is: who + ojapo ma + what. Ojapo is “makes”, and ma is the same marker as in unit 2.",
      ex: [["Kunha ojapo ma avaxi kui.", "The woman makes avaxi kui."], ["Xejary ojapo ma reviro.", "My grandmother makes reviro."], ["Kunhai ojapo ma rora.", "The girl makes rora."]] },
    { h: "Haguã: for, in order to", p: "Haguã after a verb gives the purpose. The minidictionary's examples: raising chickens “to eat” and using roots “to make” medicine.",
      ex: [["Uru ma roguereko ro'u haguã.", "We keep chickens to eat them."], ["Hapo ma mbya kuery oiporu ojapo haguã poã.", "The Mbya use roots to make medicine."]] },
    { h: "Reve: with", p: "Reve comes after the noun and means “with”. Ramo marks “when” or “if” (ja'u ramo, “when we eat”).",
      ex: [["avaxi ku'i reve", "with pounded corn"], ["Ja'u ramo hee mive!", "How good it tastes when we eat!"]] }
  ],
  tips: [
    "Corn (avaxi) is the main food: avaxi ete (the true, Guarani corn) is made into mbojape, avaxi ku'i, kaguyjy, rora and mbyta. The Morro da Palha workbook has a recipe for each.",
    "The workbook explains why the Guarani corn is kept: if it is not planted and looked after, it disappears quickly.",
    "Reviro and many other foods come from outside. The workbook says that sugar cane, rice, wheat, soy and coffee came on the first boats from Europe; the Guarani already had sweet potato, peanut, manioc and corn."
  ],
  ex: [
    { t: "mc", q: "What is “avaxi”?", o: ["Corn", "Manioc", "Honey"], a: 0 },
    { t: "mc", q: "What is “jety”?", o: ["Sweet potato", "Peanut", "Banana"], a: 0 },
    { t: "type", q: "Write the word for “honey”.", a: ["ei"] },
    { t: "mc", q: "What does “reve” mean?", o: ["With", "For", "From"], a: 0 },
    { t: "mc", q: "Kunha ojapo ma avaxi kui. Who makes avaxi kui?", o: ["The woman", "The boy", "The grandfather"], a: 0 },
    { t: "mc", q: "“Ojapo haguã poã” means “to make…”", o: ["medicine", "a house", "a basket"], a: 0 },
    { t: "build", q: "Put in order: “My grandmother makes reviro.”", a: "Xejary ojapo ma reviro." },
    { t: "type", q: "Write the word for “manioc”.", a: ["mandi'o"] }
  ]
},
{
  id: "u7", n: 7, nhe: "Mamo tu reo?", title: "Home, village and questions",
  goal: "Name the parts of a home and village, ask where, what, why and how many, and read your first story.",
  src: "Arandu Rapyta (2025), story 2 pre-reading questions (“Joguera ayvu katu: Trocando ideias”) with the book's Portuguese; Minidicionário Mbya Guarani; Livro Guarani",
  videos: [],
  dialogue: { title: "Mba'e pa? Questions from the school book", lines: [
    ["", "Ha'eve pa ndeanho'i reiko amongue py?", "Do you think it is good to be alone at times?"],
    ["", "Ha'eve pa jaiko nhane iru kuery reve?", "Do you think it is good to be with friends?"],
    ["", "Ndee reixã'ã ramo mba'ere tu ovexa oo oeka oirũrã?", "Why do you think the sheep went looking for friends?"],
    ["", "Mamo tu reo?", "Where are you going?"]
  ]},
  vocab: [
    ["oga", "house", "casa"],
    ["oeta", "window", "janela"],
    ["guapya", "chair", "cadeira"],
    ["tupa", "bed", "cama"],
    ["kuaxia", "paper", "papel"],
    ["oka", "yard in front of the prayer house", "pátio"],
    ["tape", "path, road", "caminho"],
    ["yvy rupa", "our territory", "território"],
    ["mamo", "where", "onde"],
    ["mba'e", "what", "o quê"],
    ["mba'ere", "why", "por quê"],
    ["mba'eixa", "how; what kind", "como"],
    ["mbovy", "how many", "quantos"],
    ["pa", "question marker (yes/no and others)", "partícula de pergunta"],
    ["tu", "question marker after question words", "partícula de pergunta"],
    ["ha'eve", "good, fine, yes", "pode sim"],
    ["ha'evearami", "that's right", "está certo"],
    ["ha'egui", "and, and then", "e"],
    ["ha'evy", "then", "então"],
    ["ha'eramo", "so, then", "então"],
    ["py", "in, at", "em"],
    ["gui", "from; of", "de"],
    ["rupi", "along, through", "por"],
    ["re", "on; about", "sobre"],
    ["pe", "to, for (a person)", "para"],
    ["iru", "friend, companion", "amigo, companheiro"]
  ],
  grammar: [
    { h: "Small words after the noun", p: "Mbya uses short words that come after the noun, where English uses a word in front. Learn them as a set.",
      th: ["Word", "Meaning", "Example"],
      table: [["py", "in, at", "goo py: in the house; yy py: in the water"], ["gui", "from", "Pará gui: from Pará; xivi gui: of the jaguar"], ["rupi", "along, through", "tape rupi: along the path; yvy rupi: across the land"], ["re", "on, about", "yvyra re: up the tree"], ["reve", "with", "avaxi ku'i reve: with corn flour"], ["pe", "to, for", "xivi pe: at the jaguar"]] },
    { h: "Question words", p: "Question words come first, and are usually followed by tu or pa. Mamo is where, mba'e what, mba'ere why, mbovy how many. For a yes/no question, pa goes after the word you are asking about.",
      ex: [["Mamo tu reo?", "Where are you going?"], ["Mba'ere tu ovexa oo?", "Why did the sheep go?"], ["Mbovy tu jaiporuta?", "How many will we use?"], ["Ndee pa reikuaa?", "Do you know?"]] },
    { h: "Joining sentences", p: "Ha'egui, ha'evy and ha'eramo all come from ha'e, “that”. They join one thing to the next in a story: “and”, “then”, “so”. You will see them all through Arandu Rapyta.",
      ex: [["Oo vy oeja petei gajo.", "She went and met a rooster."], ["Ha'eramo je ka'i oinupã xivi pe.", "Then the monkey hit the jaguar."]] }
  ],
  tips: [
    "The Portuguese in Arandu Rapyta sometimes says the idea rather than translating word for word, so Mamo tu reo? comes out as “what are you doing?” in the book. The words say “where are you going?”",
    "Unit 7 has two readings: a scene from the sheep story, and example sentences from the Nhu Porã minidictionary."
  ],
  ex: [
    { t: "mc", q: "What does “mamo” mean?", o: ["Where", "Why", "How many"], a: 0 },
    { t: "mc", q: "What does “mba'ere” mean?", o: ["Why", "What", "Where"], a: 0 },
    { t: "type", q: "Write “How many?” in Mbya (one word).", a: ["mbovy"] },
    { t: "mc", q: "Which word means “from”?", o: ["gui", "py", "reve"], a: 0 },
    { t: "mc", q: "“goo py” means…", o: ["in the house", "from the house", "with the house"], a: 0 },
    { t: "mc", q: "Which word means “with”?", o: ["reve", "rupi", "gui"], a: 0 },
    { t: "build", q: "Put in order: “Where are you going?”", a: "Mamo tu reo?" },
    { t: "mc", q: "Which joins sentences, meaning “then”?", o: ["ha'evy", "mamo", "oga"], a: 0 }
  ],
  readings: [{
    title: "Xivi ha xivi'i: the jaguar and the little cat",
    intro: "A scene from “Ovexa'i oirurã oekava'e” (The sheep who looked for friends) in Arandu Rapyta, told by Leandro Kuaray Mimbi Chamorro in the Tekoa Ka'aguy Hovy Porã. The animals have left their homes and sleep in a little house. The jaguar comes in the night. Printed as in the book; the English follows the book's own Portuguese version. Look for ha'egui, ha'evy and ha'eramo (unit 7), okyje … gui (unit 5) and the body word hova (unit 4).",
    lines: [
      ["Mboapy ma joguera'a: ovexa, gajo ha'egui ka'i.", "The three go on together: the sheep, the rooster and the monkey.", "Mboapy: three (unit 3). Joguera'a is “they go along together”; the book writes it joguera'a and jogueraa."],
      ["Ha'ekuery okyje xivi gui, oiko ramo ijyvyry.", "They were afraid of the jaguar, who was always prowling around there.", "okyje … gui: afraid of (unit 5). The book's Portuguese reads “que sempre estava rondando por lá”; ramo ijyvyry is the clause about the jaguar prowling."],
      ["Ha'egui ma oexa hexaka'i va'e: Tata'i oime ma ra'e apy.", "The jaguar saw little sparks and thought: “this is a fire”.", "oexa: o- (he, she) + exa (see). hexa: eyes (unit 4). So the “sparks” are the cat's eyes shining in the dark. tata: fire."],
      ["Oipeju nha'ã, ha'eramo xivi'i opo, ha'evy oikarãimba hova rupi.", "She tried to blow on it, but the little cat sprang at her and scratched her all over her face.", "ha'eramo: so, then. xivi'i: the little cat (unit 4). hova rupi: across her face (hova: her face; rupi: along, over)."],
      ["Ha'eramo je xivi oe nhã reve, oaxa ka'i oketa rupi, ojeupi nha'ã yvyra re, ha'eramo je ka'i oinupã guguai py xivi pe.", "Then the jaguar ran off, passed by where the monkey was sleeping and tried to climb the tree, and the monkey kept hitting her with its tail.", "oketa rupi: along where he sleeps (keta: sleep, unit 5). yvyra re: up the tree. guguai: tail. xivi pe: to the jaguar."]
    ],
    ex: [
      { t: "mc", q: "Why were the animals afraid? (Ha'ekuery okyje xivi gui.)", o: ["Of the jaguar", "Of the rain", "Of the owner"], a: 0 },
      { t: "mc", q: "What did the jaguar think she saw? (Tata'i oime ma ra'e apy.)", o: ["A fire", "A rabbit", "A house"], a: 0 },
      { t: "mc", q: "Who sprang at the jaguar? (xivi'i opo)", o: ["The little cat", "The monkey", "The rooster"], a: 0 },
      { t: "mc", q: "“hova rupi” in the story means…", o: ["across her face", "along the path", "in the water"], a: 0 },
      { t: "mc", q: "Where was the monkey sleeping? (ka'i oketa)", o: ["In the tree", "In the grass", "At the gate"], a: 0 }
    ],
    src: "Arandu Rapyta: Kaujo oguatava'e ka'aguy nhendu rupi (UFF/UERJ, Tekoa Ka'aguy Hovy Porã, 2025), História 2, “Ovexa'i oirurã oekava'e” (A ovelha à procura de amigos), pp. 25–30; text as printed, with the book's Portuguese"
  }, {
    title: "Frases do minidicionário: sentences from Nhu Porã",
    intro: "The Minidicionário Mbya Guarani of the Aldeia Nhu Porã (Torres, RS) has one example sentence for each letter, with the Portuguese beside it. The sentences are printed in capitals; here they are in lower case, as the book's own Portuguese is the base for the English. They show the sentence patterns of units 2, 5, 6 and 7.",
    lines: [
      ["Kuaray ma omoexaka yvy rupa.", "The sun lights up the earth.", "ma marks the subject (unit 2). yvy: earth (unit 5)."],
      ["Tapixi ma hexa guaxu haegui inambi guaxu va'e.", "The rabbit has big eyes and big ears.", "haegui = ha'egui: and (unit 7). hexa, inambi: body words (unit 4). guaxu: big."],
      ["Rovo ma oiko yy py, ha'egui okaru pira re.", "The seal lives in the water and feeds on fish.", "yy py: in the water (unit 7). okaru: o- + karu, eats (unit 2). pira re: on fish."],
      ["Yy ma jareko kuaa vaera, yy he'yn rema ndajaikoi.", "Water is life; we must look after the water.", "The book's translation is “a água é vida, devemos cuidar da água”. Ndajaikoi: nda-ja-iko-i, the negative of unit 2."],
      ["Manduvi avaxi ku'i reve ja'u ramo hee mive!", "It's so good to eat peanuts and pounded corn!", "reve: with (unit 6). ja'u: ja- + 'u, we eat."],
      ["Jaixa'i ma mbya kuery rymba'i.", "The paca is a sacred animal to the Mbya.", "mbya kuery: the Mbya (unit 1). The book says “animal sagrado”."],
      ["Oga iju va'e py ma xee xero.", "I live in the yellow house.", "oga iju va'e: the yellow house (unit 3). py: in. xee: I (unit 1)."],
      ["Xivi'i anguja rakykue onhã ramo aexa kuri.", "I saw a cat running after a rat today.", "aexa: a- + exa, I saw (unit 2). kuri: today, recently; xivi'i: the cat."]
    ],
    ex: [
      { t: "mc", q: "Rovo ma oiko yy py. Where does the seal live?", o: ["In the water", "In the forest", "In a house"], a: 0 },
      { t: "mc", q: "What does the rabbit have? (Tapixi ma hexa guaxu…)", o: ["Big eyes and big ears", "A long tail", "Small feet"], a: 0 },
      { t: "mc", q: "“Yy ma jareko kuaa vaera”: what is the water?", o: ["Life", "Rain", "A river"], a: 0 },
      { t: "type", q: "Write in Mbya: “the yellow house” (3 words).", a: ["oga iju va'e"] },
      { t: "mc", q: "Which animal is sacred to the Mbya in this book?", o: ["The paca", "The seal", "The rabbit"], a: 0 }
    ],
    src: "Minidicionário Mbya Guarani, Aldeia Indígena Nhu Porã, Torres/RS (IFSC/UFSC RExLab, 2022; CC BY-NC-SA 3.0), “Frase de exemplo” under letters A, E, G, H, I, J, M, R, T, X and Y"
  }]
},
{
  id: "u8", n: 8, nhe: "Xivi re ojepota", title: "The jaguar enchantment",
  goal: "Read a whole traditional story in Mbya, and learn the words for family, hunting, night and time that tell it.",
  src: "Arandu Rapyta (2025), story 7, “Xivi re ojepota va'e” (O encantamento da onça), by Izaque Kuaray Nhe'ery, with the book's Portuguese; Nhembiapo Ipara'a Regua (Itaty school, 2019), the story “Ojepota”",
  videos: [],
  dialogue: { title: "Questions about the story (from the book)", lines: [
    ["", "Mba'eixa ramo tu ta'y ojepota xivi re?", "Why did the son turn into a jaguar?"],
    ["", "Mba'e re tu tuu gua'yxy pe he'i: “jaeja”?", "Why did the father tell his wife “let's leave him”?"],
    ["", "Pendu ma pa xivi onhendu ramo?", "Have you ever heard a jaguar?"],
    ["", "Ndee pa rexa ma xivi?", "Have you ever seen a jaguar?"]
  ]},
  vocab: [
    ["ojepota", "is enchanted; turns into", "se encanta; se transforma"],
    ["xivi re ojepota", "turns into a jaguar", "vira onça"],
    ["tuu", "father (also xe ru, my father)", "pai"],
    ["ixy", "his or her mother", "sua mãe"],
    ["ta'y", "son (of a father)", "filho"],
    ["gua'y", "children, sons", "filhos"],
    ["xondaro", "warrior, guardian", "guerreiro"],
    ["xo'o", "meat; game", "carne; caça"],
    ["tatu", "armadillo", "tatu"],
    ["koxi", "wild pig", "porco do mato"],
    ["ojeporeka", "hunts", "caça"],
    ["ojuka", "kills", "mata"],
    ["omano", "dies", "morre"],
    ["opa", "all gone; the end", "acabou; fim"],
    ["pyavy", "night", "noite"],
    ["ko'ẽ", "morning (ko'ẽmba'i: early morning)", "manhã"],
    ["yma", "long ago", "antigamente"],
    ["raka'e, ra'e", "it is said (at the end of a story sentence)", "(conforme se conta)"],
    ["tekoa'i", "small village", "aldeiazinha"],
    ["mombyry", "far", "longe"],
    ["petei", "one; a (unit 3)", "um"],
    ["he'i, ijayvu", "says", "diz"],
    ["kaujo", "story", "história"],
    ["omombe'u", "tells", "conta"],
    ["oikuaa", "knows, finds out", "sabe, descobre"]
  ],
  grammar: [
    { h: "How the story starts", p: "Yma means “long ago”. Yma maje petei… is the way this book opens a story: “once, there was a …”. Raka'e or ra'e comes near the verb in a story told about the past: I read it as “it is said”, but the book does not explain it, so this is my reading, not theirs.",
      ex: [["Yma maje petei tekoa'i oĩ.", "Once there was a small village."], ["Oiko je petei omenda'i va'e.", "A married couple lived there."]] },
    { h: "Va'e makes a describing phrase", p: "Va'e comes after a verb and turns it into a describing phrase, “the one who …”. This is how the story names its actors: omenda'i va'e “the married one(s)”, ojepota va'e “the one who changes”, ogureko va'e “the one who has”.",
      ex: [["ogureko va'e mboapy ta'y kuery", "who has three children"], ["xivi re ojepota va'e", "the one who turns into a jaguar"]] },
    { h: "Jave and haguã from unit 6 return", p: "Jave is “when, at the time of”; haguã is “in order to” (unit 6). Both come after the verb or noun they belong to.",
      ex: [["pyavy jave", "at night"], ["ojeporeka haguã", "in order to hunt"]] }
  ],
  tips: [
    "Hunting stories are about food: the father brings tatu and koxi (armadillo and wild pig). The meat is cooked at night and is gone in the morning. That is the first clue that something is wrong.",
    "Izaque Kuaray's own introduction to the story, in Portuguese, says the story teaches how to behave at night: stay quiet and at home, do not walk in the forest or on the road, avoid eating meat and go to bed early, or the jaguar is attracted. The tip is about keeping the night quiet, not a rule for everyone; ask your teachers.",
    "The Itaty school book Nhembiapo Ipara'a Regua has the same story, called Ojepota, written by the pupil Osmar Xavier Gonçalves. There the text is in Portuguese only; only the title is in Guarani. The two other stories in that book are about a girl who goes into the woods (A lenda da Kerexu: the tapir, mboré) and a girl who becomes a mother of the fish (Kunhã ojepota pira guire).",
    "The story ends with Opa, “the end”. Many Mbya stories end with a danger, not a happy ending."
  ],
  ex: [
    { t: "mc", q: "What does “yma” mean?", o: ["Long ago", "Tomorrow", "Far"], a: 0 },
    { t: "mc", q: "What does “xivi re ojepota” mean?", o: ["Turns into a jaguar", "Goes to the river", "Hunts a pig"], a: 0 },
    { t: "mc", q: "What are “tatu” and “koxi”?", o: ["An armadillo and a wild pig", "A fish and a bird", "A tree and a fruit"], a: 0 },
    { t: "type", q: "Write the word for “night”.", a: ["pyavy"] },
    { t: "type", q: "Write the word for “warrior”.", a: ["xondaro"] },
    { t: "mc", q: "In “Pyavy jave”, what does “jave” mean?", o: ["When", "Because", "Where"], a: 0 },
    { t: "mc", q: "What does “opa” say at the end of the story?", o: ["It is finished", "It is far", "It is good"], a: 0 },
    { t: "build", q: "Put in order: “Where are you going?”", a: "Mamo tu reo?" }
  ],
  readings: [{
    title: "Xivi re ojepota va'e: the story of the jaguar",
    intro: "Lines from Izaque Kuaray Nhe'ery's story, as printed in Arandu Rapyta; the book gives the Portuguese beside each paragraph and the English here follows it. The book's paragraphs are longer; each line below is one of their sentences or clauses, kept in order, with the middle of the story left out. The notes link to units 2 to 8.",
    lines: [
      ["Yma maje petei tekoa'i oĩ mombyry amboae tekoa gui.", "Once there was a small village far from other villages.", "yma: long ago. mombyry: far. amboae tekoa gui: from another village (gui: from, unit 7). The book says the village was “isolated”."],
      ["Oiko je petei omenda'i va'e, ogureko va'e mboapy ta'y kuery.", "There lived a married couple with three children.", "mboapy: three (unit 3). ta'y kuery: sons, children. The book's Portuguese says “só tinha uma família, com três filhos”."],
      ["Tuu ma ojeporeka, ojuka tatu, koxi, ha'e ramingua.", "The father hunted and killed armadillo, wild pig and so on.", "ojeporeka: hunts. ojuka: o- + juka, kills. ha'e ramingua: like that (ramingua is also in the minidictionary as “like”)."],
      ["Ko'ẽmba'i ramo ve ovyvy ma oexa jepi xo'o okanhymba.", "In the early morning he got up and saw that all the meat was gone.", "oexa: o- + exa, sees (unit 2). jepi: always, every time. The book's Portuguese: “via que a carne toda tinha sumido”."],
      ["Ha'egui ma je tuu ijayvu ixype.", "Then the father spoke to the mother.", "ijayvu: he says; ixype: to his wife. pe: to (unit 7). “Vamos deixar ele”, the book says he said."],
      ["Ha'ekuery oo ma, tuu ha'egui ixy, gua'y kuery kyringueve'i reve.", "They went, father and mother, with the two small children.", "ha'ekuery: they (ha'e + kuery, unit 1). reve: with (unit 6). kyringue: children."],
      ["Ha'egui hare rire ma petei xondaro ovãe.", "After a long time, a xondaro arrived.", "hare rire: after a long time. ovãe: arrives. The book glosses xondaro as guerreiro."],
      ["Ha'e py ma, ha'e oikuaa omanomba'i hague guyrapa re rive'i ma, opa.", "Then he found out they were all dead. The end.", "oikuaa: finds out. omano: dies. guyrapa: bow and arrow. opa: finished. The book's Portuguese: “descobriu que todos estavam mortos. Fim.”"]
    ],
    ex: [
      { t: "mc", q: "How many children did the family have? (mboapy ta'y kuery)", o: ["Three", "Two", "Five"], a: 0 },
      { t: "mc", q: "What did the father hunt? (ojuka tatu, koxi)", o: ["Armadillo and wild pig", "Fish", "Birds"], a: 0 },
      { t: "mc", q: "When did he see the meat was gone? (Ko'ẽmba'i)", o: ["In the early morning", "At noon", "At night"], a: 0 },
      { t: "mc", q: "Who arrived after a long time? (petei xondaro ovãe)", o: ["A warrior", "A grandmother", "A hunter"], a: 0 },
      { t: "mc", q: "What does “opa” mean here?", o: ["The end", "A tree", "Far"], a: 0 }
    ],
    src: "Arandu Rapyta: Kaujo oguatava'e ka'aguy nhendu rupi (UFF/UERJ, Tekoa Ka'aguy Hovy Porã, 2025), História 7, “Xivi re ojepota va'e” (O encantamento da onça), by Izaque Kuaray Nhe'ery, pp. 89–104; text as printed, with the book's Portuguese"
  }]
},
{
  id: "u9", n: 9, nhe: "Xe kyrĩ jave", title: "When I was small",
  goal: "Tell what you did as a child, say when and why, and read two short memories by a Mbya teacher.",
  src: "Arandu Rapyta (2025), stories 4 and 5, “Para'i kyrĩ jave hexãga” (A criança chorona) and “Xejaryi okyje taguato gui” (A avó e o medo do gavião), both by Suzana Para'i, with the book's Portuguese",
  videos: [],
  dialogue: { title: "Questions about the memory (from the book)", lines: [
    ["", "Mamo tu oiko raka'e kaujo?", "Where did the story happen?"],
    ["", "Mba'e tu ijaryi ijayvu raka'e Suzana Para'i kyrĩ jave?", "What did Suzana Para'i's grandmother say to her when she was small?"],
    ["", "Pende pa pekyje avi taguato gui?", "Are you afraid of the hawk too?"],
    ["", "Mbovy hora jave tu kyringue oke jepi raka'e?", "At what time did the children go to bed?"]
  ]},
  vocab: [
    ["kyrĩ", "small; a child", "pequeno; criança"],
    ["xe kyrĩ jave", "when I was small", "quando eu era criança"],
    ["kyringue", "children", "crianças"],
    ["ojae'o", "cries", "chora"],
    ["rai", "a lot, very", "muito"],
    ["taguato", "hawk", "gavião"],
    ["xivi", "jaguar (unit 5)", "onça"],
    ["okyje", "is afraid (okyje … gui: of …)", "tem medo"],
    ["roke", "we sleep (without you)", "dormimos"],
    ["oke", "sleeps", "dorme"],
    ["rovy", "we get up", "acordamos"],
    ["voi", "early", "cedo"],
    ["voi'i", "early, quickly", "cedo, rapidinho"],
    ["ronheovamba", "we cover ourselves", "nos cobrimos"],
    ["romboty", "we close", "fechamos"],
    ["hexa", "eyes (unit 4)", "olhos"],
    ["ore rexa", "our eyes (we, not you)", "nossos olhos"],
    ["xe jary", "my grandmother (unit 4)", "minha avó"],
    ["ekyrirĩ", "stop it; calm down", "pare"],
    ["any ramo", "if not; otherwise", "senão"],
    ["oguenoẽ", "takes out, pulls out", "tira"]
  ],
  grammar: [
    { h: "Jave: when", p: "Jave comes after the time. Xe kyrĩ jave is “when I was little”, Paraty py roiko jave “when we lived in Paraty”, pyavy jave “at night”.",
      ex: [["Xe kyrĩ jave ma je xee xepiary rai raka'e.", "When I was a child I cried a lot."], ["Paraty py roiko jave…", "When we lived in Paraty…"]] },
    { h: "Ro-: we (without you) as a prefix", p: "In unit 2, ore goes with ro-: rojapo, we make. The same prefix is all through Suzana's text: roiko (we lived), roke (we slept), rovy (we got up), rokyje (we were afraid), romboty (we shut). In these memories “we” means the children of her village, not the reader.",
      th: ["Ro- form", "Meaning"],
      table: [["roiko", "we live, lived"], ["roke", "we sleep, slept"], ["rovy", "we get up"], ["rokyje", "we are afraid"], ["romboty", "we close, shut"]] },
    { h: "Any ramo: otherwise", p: "Any ramo is “if not, otherwise”. In the second memory the grandmother says: if we do not sleep early (any ramo), the hawk will come.",
      ex: [["roke voi haguã, any ramo ou vaerã taguato", "so that we go to sleep early, or the hawk will come"]] }
  ],
  tips: [
    "The two memories are told by Suzana Para'i, who is a teacher. She chose them because they really happened to her and she wanted to bring them to the school, so that the new generation reads them.",
    "In the story of the hawk, the grandmother who warns the children is also the pajé (spiritual guide) of the village. The story is about the grandmother's authority, not about hawks. Do not copy the warning as if it were a rule for you.",
    "The cross-reading in the book invites you to compare this memory to the book Ara Reko, memory and Guarani temporality (2005), where Guarani teachers of Araponga, Rio Pequeno and Sapukai write about the life of children in their villages.",
    "In the book's question about the hour, Mbovy hora jave tu kyringue oke jepi raka'e?, the Portuguese says “acordavam” (woke up) although oke is “sleep”. The same sentence in the story uses rovy for getting up. I follow the Guarani words."
  ],
  ex: [
    { t: "mc", q: "What does “xe kyrĩ jave” mean?", o: ["When I was small", "My small house", "My father"], a: 0 },
    { t: "mc", q: "What is a “taguato”?", o: ["A hawk", "A jaguar", "A monkey"], a: 0 },
    { t: "type", q: "Write the word for “children” (kyri…).", a: ["kyringue"] },
    { t: "mc", q: "Which prefix goes with “ore” (we, without you)?", o: ["ro-", "ja-", "re-"], a: 0 },
    { t: "mc", q: "What does “roke” mean?", o: ["We sleep", "We eat", "We go"], a: 0 },
    { t: "mc", q: "What does “any ramo” mean?", o: ["Otherwise", "Tomorrow", "Because"], a: 0 },
    { t: "type", q: "Write the word for “a lot, very” (3 letters).", a: ["rai"] },
    { t: "build", q: "Put in order: “Do you know?”", a: "Ndee pa reikuaa?" }
  ],
  readings: [{
    title: "Xe kyrĩ jave: the crying child",
    intro: "From “Para'i kyrĩ jave hexãga” (The crying child) by Suzana Para'i, Arandu Rapyta story 4. The English follows the book's own Portuguese. Look for jave, rai and the ro- prefix.",
    lines: [
      ["Xe kyrĩ jave ma je xee xepiary rai raka'e.", "When I was a child, I cried a lot.", "xe kyrĩ jave: when I was small. rai: a lot. xepiary (as printed): the cry-baby. raka'e: it is said, I read it as the story's past (unit 8)."],
      ["Xe jary he'i: “ekyrirĩ, ekyrirĩ”.", "My grandmother said: “stop crying, stop it”.", "xe jary: my grandmother (unit 4). he'i: says. The book's Portuguese: “para de chorar”."],
      ["Xe jary ijayvu: “Neraxẽme ma, outa xivi nderera haguã.”", "My grandmother said: “Stop crying, or the jaguar will come to take you.”", "xivi: jaguar. outa: will come (the book writes it outa). The book's Portuguese: “porque senão a onça vai vir!”"],
      ["Ha'egui ma xivi ovãe, aexa ovãe vy ma naxẽraxẽ vei.", "Then the jaguar arrived; when I saw it arrive, I did not cry any more.", "aexa: a- + exa, I saw (unit 2). naxẽraxẽ vei: I did not cry any more; vei: any more (unit 2). The book prints xixi here; it is a typo for xivi."]
    ],
    ex: [
      { t: "mc", q: "How did the child behave? (xepiary rai)", o: ["Cried a lot", "Slept a lot", "Ate a lot"], a: 0 },
      { t: "mc", q: "Who told the child to stop crying? (Xe jary he'i)", o: ["Her grandmother", "Her teacher", "Her brother"], a: 0 },
      { t: "mc", q: "Who would come? (outa xivi)", o: ["The jaguar", "The hawk", "The sheep"], a: 0 },
      { t: "mc", q: "What happened when the jaguar came? (naxẽraxẽ vei)", o: ["She stopped crying", "She cried more", "She ran away"], a: 0 }
    ],
    src: "Arandu Rapyta: Kaujo oguatava'e ka'aguy nhendu rupi (UFF/UERJ, Tekoa Ka'aguy Hovy Porã, 2025), História 4, “Para'i kyrĩ jave hexãga” (A criança chorona), by Suzana Para'i, pp. 51–58; text as printed, with the book's Portuguese"
  }, {
    title: "Xejaryi okyje taguato gui: the grandmother and the hawk",
    intro: "From “Xejaryi okyje taguato gui” (The grandmother and the fear of the hawk) by Suzana Para'i, Arandu Rapyta story 5, in the Paraty village. Look for the ro- forms: roiko, roke, rovy, rokyje.",
    lines: [
      ["Paraty py roiko jave, xe jary ijayvu orevy pe roke voi haguã, any ramo ou vaerã taguato oguenoẽ haguã ore rexa.", "When we lived in Paraty, my grandmother said that if we did not go to sleep early, the hawk would come to pull out our eyes.", "roiko jave: when we lived. roke voi haguã: so that we sleep early. any ramo: otherwise. ore rexa: our eyes. The book writes orevy pe; the book's Portuguese says “a gente”, we."],
      ["Ha'erami ramo rokyje rai jepi, ronheovamba ha'egui ore rexa romboty.", "So we were very afraid; we covered ourselves with the sheet and did not even look.", "rokyje: we were afraid. rai: a lot. jepi: every time. ronheovamba: we covered ourselves. The book says “colocava o lençol por cima e nem olhava”."],
      ["Ore oke voi'i, pojava roke.", "We went to sleep early, quickly.", "roke: we sleep. voi'i: early. The book's Portuguese: “rapidinho dormia”."],
      ["Va'eri rovy voi'i, 5 hora rã rovy ma.", "But we also got up early: at five in the morning we were already awake.", "rovy: we get up. hora: hour. The book adds that they fished and did many things."]
    ],
    ex: [
      { t: "mc", q: "Where did they live? (Paraty py roiko jave)", o: ["In Paraty", "In Torres", "In Biguaçu"], a: 0 },
      { t: "mc", q: "What would the hawk do? (oguenoẽ haguã ore rexa)", o: ["Pull out their eyes", "Take the meat", "Steal the fire"], a: 0 },
      { t: "mc", q: "How did the children react? (rokyje rai)", o: ["With great fear", "They laughed", "They went out"], a: 0 },
      { t: "mc", q: "When did they get up? (5 hora rã rovy)", o: ["At five in the morning", "At noon", "At dusk"], a: 0 }
    ],
    src: "Arandu Rapyta: Kaujo oguatava'e ka'aguy nhendu rupi (UFF/UERJ, Tekoa Ka'aguy Hovy Porã, 2025), História 5, “Xejaryi okyje taguato gui” (A avó e o medo do gavião), by Suzana Para'i, pp. 61–70; text as printed, with the book's Portuguese"
  }]
},
{
  id: "u10", n: 10, nhe: "Ava'i ka'i rami", title: "The boy who became a monkey",
  goal: "Read a short picture-book story in Mbya, and learn the verbs that tell what a boy did and what became of him.",
  src: "Arandu Rapyta (2025), story 3, “Ava'i nainhe'ẽ rendui va'e” (O menino que virou macaco), by Izaque Kuaray Nhe'ery, with the book's Portuguese",
  videos: [],
  dialogue: { title: "Questions about the story (from the book)", lines: [
    ["", "Reikuaa nha'ã kaujo ojepota va'e regua?", "Do you know a story about a person who changed into an animal?"],
    ["", "Mba'ere tu nhanderu ombojera ava'i va'e pe ka'i rami?", "Why did Nhanderu turn the boy into a monkey?"],
    ["", "Mba'e tu nhanembo'e kova'e kaujo?", "What does this story teach us?"]
  ]},
  vocab: [
    ["ava'i", "boy", "menino"],
    ["ka'i", "monkey", "macaco"],
    ["narãndy", "orange tree", "pé de laranja"],
    ["jety", "sweet potato (unit 6)", "batata-doce"],
    ["jetyty", "sweet potato planting", "plantação de batata-doce"],
    ["avaxity", "corn field", "plantação de milho"],
    ["tukã", "toucan", "tucano"],
    ["ita", "stone", "pedra"],
    ["ary", "on top of", "em cima de"],
    ["yvyra", "tree, wood", "árvore, madeira"],
    ["yvyra'a", "fruit of a tree", "fruta da árvore"],
    ["ho'u", "eats", "come"],
    ["oity", "knocks down", "derruba"],
    ["omondoro", "pulls out", "arranca"],
    ["ovy'a", "is happy", "fica feliz"],
    ["oguapy", "sits", "senta"],
    ["ombojera", "changes into; makes into", "transforma"],
    ["nhanderu", "our father, the creator", "nosso pai, o criador"],
    ["angy", "now", "agora"],
    ["okaru", "eats (a meal)", "come"],
    ["ojuka", "kills (unit 8)", "mata"],
    ["ovãe", "arrives (unit 8)", "chega"],
    ["vy", "and then (links two actions)", "e então"],
    ["pa", "all, completely", "tudo"],
    ["rei", "for nothing; just like that", "à toa"]
  ],
  grammar: [
    { h: "Vy joins what happens next", p: "Vy comes after a verb and joins it to the next action, like “and then”. The story runs on it: he arrived and ate, he went hunting and killed.",
      ex: [["Ovãe vy ho'u.", "He arrived and ate."], ["Oo oguyravy vy ojuka petei tukã.", "He went hunting and killed a toucan."]] },
    { h: "Places with -ty", p: "The book names the fields by the crop: jety-ty (sweet-potato field) and avaxi-ty (corn field). I read -ty as “the planting of”, from these two words; the book does not explain it. Py after the name means “at, in”.",
      ex: [["Jetyty py ovãe.", "He arrived at the sweet-potato field."], ["Ovãe avaxity py.", "He arrived at the corn field."]] },
    { h: "Pa: all of it", p: "Pa after a verb means the action was done to all of it: ho'u pa (ate it all), omondoro pa (pulled it all out), oity pa (knocked it all down). The story gets worse each time.",
      ex: [["Ho'u pa oity pa.", "He ate it all and knocked it all down."]] }
  ],
  tips: [
    "Izaque Kuaray's own note, in Portuguese, says his father told him this story so that he would not do the wrong things. The boy takes oranges, pulls up other people's plants and does not hear his parents' advice. His parents were trying to reach the Yvy Marae'ỹ (the land without evil).",
    "The book's cross-reading pairs this story with a book of fables about the jaguar Iauaretê by Kaká Werá Jecupé (Peirópolis, 2007).",
    "Nainhe'ẽ rendui in the title is the book's way to say “one who does not listen to advice”; the Portuguese title only says “menino que virou macaco”. This is my reading of the Guarani, so check it with a speaker."
  ],
  ex: [
    { t: "mc", q: "What is a “ka'i”?", o: ["A monkey", "A toucan", "A boy"], a: 0 },
    { t: "mc", q: "What is a “tukã”?", o: ["A toucan", "A jaguar", "A hawk"], a: 0 },
    { t: "type", q: "Write the word for “boy”.", a: ["ava'i"] },
    { t: "mc", q: "What does “angy” mean?", o: ["Now", "Long ago", "Far"], a: 0 },
    { t: "mc", q: "What does “ho'u pa” mean?", o: ["Ate it all", "Went away", "Slept"], a: 0 },
    { t: "mc", q: "Which word means “and then”, joining two actions?", o: ["vy", "ary", "ita"], a: 0 },
    { t: "mc", q: "“Ita ary” means…", o: ["On top of the stone", "In the water", "From the tree"], a: 0 },
    { t: "build", q: "Put in order: “He arrived and ate.”", a: "Ovãe vy ho'u." }
  ],
  readings: [{
    title: "Ava'i nainhe'ẽ rendui va'e: the story",
    intro: "The story is told in short captions under the pictures, each with its Portuguese. The English follows the Portuguese. Look for vy (unit 10), py (unit 7) and the verbs ho'u, ojuka and ovãe.",
    lines: [
      ["Oĩ je raka'e petei ava'i nainhe'ẽ rendui vai va'e.", "Once there was a very naughty boy.", "Oĩ: there was. The book prints okoi. nainhe'ẽ rendui: my reading is “does not listen to advice”; the Portuguese says “muito bagunceiro”."],
      ["Ava'i va'e je ovãe narãndy py vy ho'u pa oity pa rei tema rive.", "He came to the orange tree, ate, and knocked everything down.", "narãndy py: at the orange tree. vy: and then. ho'u pa, oity pa: ate it all, knocked it all down."],
      ["Ava'i oo oguyravy vy ojuka petei tukã.", "The boy went hunting and killed a toucan.", "petei: one (unit 3). tukã: toucan."],
      ["Jetyty py ava'i ovãe vy, omondoro pa.", "When he arrived at the sweet-potato field, he pulled up everything.", "jety: sweet potato (unit 6). omondoro: pulls out."],
      ["Ovãe avaxity py ju, ovy'a, ho'u, va'eri omboipa, omopẽmba rei.", "He arrived at the corn field, was happy, ate, but also pulled things out and knocked them down.", "avaxi: corn (unit 6). ovy'a: happy. va'eri: but. The book's Portuguese says “tirou e derrubou tudo”."],
      ["Ava'i va'e je oguapy ita ary.", "The boy sat down on top of a stone.", "oguapy: sits. ita ary: on top of the stone. In the book the next line is the one in which he becomes a monkey."],
      ["Ha'egui ma nhanderu ombojera ma ka'i.", "And then Nhanderu turned him into a monkey.", "nhanderu: our father (the creator). ombojera: turns into; the book also writes it omboera."],
      ["Ka'i angy ma okaru mba'e mo'a re yvyra re.", "The monkey now lives in the tree top and eats fruit.", "angy: now. yvyra re: up in the tree (unit 7). The book's Portuguese: “foi morar no alto da árvore”."]
    ],
    ex: [
      { t: "mc", q: "What did the boy kill? (ojuka petei tukã)", o: ["A toucan", "A monkey", "A pig"], a: 0 },
      { t: "mc", q: "Where did he sit? (oguapy ita ary)", o: ["On a stone", "In a tree", "On a path"], a: 0 },
      { t: "mc", q: "Who changed him? (nhanderu ombojera)", o: ["Nhanderu", "His father", "A hunter"], a: 0 },
      { t: "mc", q: "What is he now? (ka'i)", o: ["A monkey", "A toucan", "A jaguar"], a: 0 },
      { t: "mc", q: "He was happy at the corn field. Which word says so? (ovy'a)", o: ["ovy'a", "omondoro", "oguapy"], a: 0 }
    ],
    src: "Arandu Rapyta: Kaujo oguatava'e ka'aguy nhendu rupi (UFF/UERJ, Tekoa Ka'aguy Hovy Porã, 2025), História 3, “Ava'i nainhe'ẽ rendui va'e” (O menino que virou macaco), by Izaque Kuaray Nhe'ery, pp. 37–50; text as printed, with the book's Portuguese"
  }]
},
{
  id: "u11", n: 11, nhe: "Jaxy jatere", title: "The saci and the sieve",
  goal: "Follow a trickster story from the drought to the happy ending, and use ha'e vy to tell it in order.",
  src: "Arandu Rapyta (2025), story 6, “Peteingue jaxy pe okore jave” (O dia que o saci foi enganado), by Raphael Tupã Mirim, with the book's Portuguese",
  videos: [],
  dialogue: { title: "Questions about the saci (from the book)", lines: [
    ["", "Mba'e tu jaikuaa jaxy regua?", "What do we know about the saci?"],
    ["", "Rexa ma pa jaxy pe?", "Have you ever seen the saci?"],
    ["", "Mba'eixa tu jaxy hete?", "What is the saci's body like?"],
    ["", "Mba'e tu jaxy ojapo?", "What does the saci do?"]
  ]},
  vocab: [
    ["jaxy jatere", "the saci (a small, trickster forest being)", "o saci"],
    ["jaxy", "the saci (short form)", "o saci"],
    ["tajy'i", "daughter", "filha"],
    ["kunha'i", "girl", "menina"],
    ["ava", "man", "homem"],
    ["omenda'i va'e", "married couple (unit 8)", "casal"],
    ["oky", "rains", "chove"],
    ["yy", "water", "água"],
    ["ipiru", "dry", "seco"],
    ["oeka", "looks for", "procura"],
    ["otunhe'ẽ", "whistles", "assobia"],
    ["oendu", "hears", "ouve"],
    ["ojou", "finds", "encontra"],
    ["oporandu", "asks", "pergunta"],
    ["oipytyvõ", "helps", "ajuda"],
    ["yrupẽ", "sieve", "peneira"],
    ["ipy", "foot", "pé"],
    ["ojae'o", "cries (unit 9)", "chora"],
    ["ovy'a", "is happy (unit 10)", "fica feliz"],
    ["ha'e vy", "and so, and then", "então"],
    ["ha'erire", "after that", "depois disso"],
    ["va'eri", "but", "mas"],
    ["mombyry", "far (unit 8)", "longe"],
    ["he'i", "says (unit 8)", "diz"]
  ],
  grammar: [
    { h: "Ha'e vy: the thread of the story", p: "Ha'e vy (that, and then) begins almost every sentence of this story: “and so …”. Ha'erire is “after that”. Together with ma and ju (again) they carry the story along.",
      ex: [["Ha'e vy ava va'e oo oeka ka'aguy re.", "And so the man went to look for game in the forest."], ["Ha'erire ma ha'ekuery oaxa'axy.", "After that, they suffered."]] },
    { h: "Ro-: “I … you” in a verb", p: "The saci says Xee roipytyvõ: “I can help you”. Here ro- is “I to you”, one verb for two people. In unit 9 ro- was “we, without you”. Which is meant depends on the sentence. I read it from the book's Portuguese; confirm with a speaker.",
      ex: [["Xee roipytyvõ rã.", "I can help you."]] },
    { h: "Ipy: foot", p: "The book's picture shows the saci with one foot: ipy petei'i va'e would be “the one with one foot”. The book itself does not translate this phrase, so take it as my reading.",
      ex: [["ipy peteĩ'ĩ va'e", "one-footed (my reading)"]] }
  ],
  tips: [
    "Raphael Tupã Mirim's note says this story was passed from his father and grandfather, and that for the Guarani the saci is called jaxy jatere; he is short, brown-skinned, can become invisible, make a whirlwind and change his appearance.",
    "The cross-reading in the book pairs this story with a book by Geni Nuñez called Jaxy Jaterê, where the saci protects the forests and leads people who want to destroy them astray with his whistle.",
    "The ending turns on a trick: the man asks the saci to fill a vessel with water carried in a sieve. A sieve cannot hold water, so the saci cannot win."
  ],
  ex: [
    { t: "mc", q: "What is “jaxy jatere”?", o: ["The saci", "A rain spirit", "A bird"], a: 0 },
    { t: "mc", q: "What does “yy” mean?", o: ["Water", "Rain", "Dry"], a: 0 },
    { t: "type", q: "Write the word for “sieve”.", a: ["yrupẽ", "yrupe"] },
    { t: "type", q: "Write the word for “man”.", a: ["ava"] },
    { t: "mc", q: "What does “ha'e vy” do?", o: ["Joins the story: and so", "Asks a question", "Says no"], a: 0 },
    { t: "mc", q: "What does “oipytyvõ” mean?", o: ["Helps", "Hears", "Finds"], a: 0 },
    { t: "mc", q: "What does “va'eri” mean?", o: ["But", "After", "Far"], a: 0 },
    { t: "build", q: "Put in order: “What are you doing?” (the book's reading)", a: "Mba'e tu rejapo?" }
  ],
  readings: [{
    title: "Jaxy jatere: the story",
    intro: "A shortened telling of Raphael Tupã Mirim's story from Arandu Rapyta. The book has more sentences than are shown here; the English follows the book's Portuguese. Look for ha'e vy and ha'erire (unit 11).",
    lines: [
      ["Yma maje oiko petei omenda'i va'e, ogureko petei tajy'i.", "Once there was a couple, who had a daughter.", "tajy'i: daughter. ogureko: o- + gureko, has (unit 8)."],
      ["Ha'erire ma ha'ekuery oaxa'axy, nda'okyvei guive ramo ndogurekoi mba'eve.", "After that, they went through a drought: it did not rain any more and they had nothing.", "ha'erire: after that. nda'okyvei: nda- + oky + -vei, “it no longer rains” (unit 2). The Portuguese: “enfrentaram uma seca”."],
      ["Yy ha'eramigua ipiru pa.", "The wells of water dried up.", "yy: water. ipiru: dry. The book's Portuguese says “os poços de água secaram”."],
      ["Ha'e vy ava va'e oo oeka ka'aguy re mombyryvea katy, ha'e vy oendu otunhe'ẽ va'e.", "So the man went to look for game in other, far-off places. One day, far in the forest, he heard a whistle.", "oeka: looks for (unit 7). oendu: hears. otunhe'ẽ: whistles."],
      ["Ha'e vy ava va'e oo mombyry ve vy ojou petei jaxy jatere.", "Then he went even farther, and found a saci.", "mombyry ve: farther (-ve: more, unit 13). ojou: finds."],
      ["Jaxy oporandu: mba'e tu rejapo kova'e henda rupi?", "The saci asked him why he was there.", "oporandu: asks. mba'e tu rejapo: what are you doing (unit 7)? The Portuguese reads “por que ele estava por ali”."],
      ["Xee roipytyvõ rã, he'i jaxy.", "“I can help you”, said the saci.", "The saci offers help with plants and animals; in return, he wants the man's daughter when she turns twelve. After thinking long, the man agreed (the book)."],
      ["Ha'e vy jaxy oguery nha'ã yrupẽ py, ha'e py ika'aru rive.", "Then the saci tried and tried with the sieve, but did not manage.", "yrupẽ: sieve. The book's Portuguese: “tentou e tentou, mas não conseguiu”."],
      ["Ha'e vy ava va'e ha'egui ta'y kuery ovy'a pa.", "The man and his family lived happily.", "ovy'a: is happy (unit 10); pa: all of them. The book ends: “viveram felizes para sempre”."]
    ],
    ex: [
      { t: "mc", q: "What happened to the water? (yy ipiru pa)", o: ["It dried up", "It rose", "It was sold"], a: 0 },
      { t: "mc", q: "What did the man hear in the forest? (otunhe'ẽ)", o: ["A whistle", "A song", "A river"], a: 0 },
      { t: "mc", q: "What did the saci say? (Xee roipytyvõ rã)", o: ["I can help you", "I am hungry", "Go away"], a: 0 },
      { t: "mc", q: "What did the saci try with? (yrupẽ py)", o: ["A sieve", "A basket", "A bow"], a: 0 },
      { t: "mc", q: "How does it end? (ovy'a pa)", o: ["The family lived happily", "The saci wins", "The village leaves"], a: 0 }
    ],
    src: "Arandu Rapyta: Kaujo oguatava'e ka'aguy nhendu rupi (UFF/UERJ, Tekoa Ka'aguy Hovy Porã, 2025), História 6, “Peteingue jaxy pe okore jave” (O dia que o saci foi enganado), by Raphael Tupã Mirim, pp. 71–88; text as printed, with the book's Portuguese"
  }]
},
{
  id: "u12", n: 12, nhe: "Nhanhangareko nhande rete re", title: "Caring for our bodies: paint and wax",
  goal: "Read a teacher's memory of the paint, necklaces and wax bracelets of her childhood, and learn the words for materials taken from the forest.",
  src: "Arandu Rapyta (2025), story 9, “Nhanhangareko nhande rete re” (O cuidado do nosso corpo), by Iraci Para Poty Menegatti, with the book's Portuguese",
  videos: [],
  dialogue: { title: "Questions from the book", lines: [
    ["", "Ndee pa rejeguaxe vai nhenhemoporãve haguã?", "Do you like to dress up to look better?"],
    ["", "Ndee pa reiporu mba'emo rã rejegua?", "Do you use something to adorn yourself?"],
    ["", "Ejapo ne ra'anga mba'emo reiporu reve nde rete re.", "Draw yourself with the ornaments you like."]
  ]},
  vocab: [
    ["araku", "araku (a forest bird, the saracura-do-mato)", "saracura-do-mato"],
    ["ipy", "foot (of a bird)", "pé"],
    ["pytã", "red", "vermelho"],
    ["mbo'y", "necklace", "colar"],
    ["ikangue'i", "its small bones", "ossinhos"],
    ["jate'i", "a small stingless bee", "abelha jate'i"],
    ["yxy", "wax", "cera"],
    ["ei", "honey (unit 6)", "mel"],
    ["takua", "bamboo", "bambu"],
    ["rogue", "leaf", "folha"],
    ["kaigue", "ash", "cinza"],
    ["poapy", "bracelet, wrist ornament", "pulseira"],
    ["kunhatai", "girl, young woman", "mocinha"],
    ["ojegua", "adorns oneself", "se enfeita"],
    ["roiporu", "we use", "usamos"],
    ["rojapo", "we make (unit 2)", "fazemos"],
    ["rojou", "we find", "encontramos"],
    ["ro'u", "we eat", "comemos"],
    ["xo'o", "meat", "carne"],
    ["ro'o", "meat, flesh of …", "carne de …"],
    ["gui", "from; out of (unit 7)", "de"],
    ["avi", "also, too", "também"],
    ["ndorojuka vei", "we no longer kill", "não matamos mais"],
    ["Mata Verde Bonita", "Ka'aguy Hovy Porã, the village", "nome da aldeia"]
  ],
  grammar: [
    { h: "Ro-: we, in this teacher's memory", p: "Iraci writes “we” with ro- all the way through: roiporu (we used), rojapo (we made), rojou (we found), ro'u (we eat). It is the ro- of unit 9: she means her family and the village, not you.",
      th: ["Ro- form", "Meaning"],
      table: [["roiporu", "we use"], ["rojapo", "we make"], ["rojou", "we find"], ["ro'u", "we eat"]] },
    { h: "Gui: made from", p: "Gui means “from” (unit 7), and also “out of”, the material something is made from. The wax is mixed with ash; the necklace is made from the small bones.",
      ex: [["ikangue'i gui rojapo mbo'y", "from its small bones we made necklaces"], ["ipyrire'i gui ma tinta pytã va'e oxẽ", "from the little hairs of the foot, the red ink came out"]] },
    { h: "Nda…vei again", p: "The same nda- … vei “no more” from units 2 and 9. Here the book uses it for things that are no longer done: ndorojuka vei, “we no longer kill”.",
      ex: [["Ndorojuka vei ma.", "We no longer kill them."], ["Nda'ipovei ma ei.", "There is no more honey (there are no more hives)."]] }
  ],
  tips: [
    "Iraci Para Poty Menegatti tells the story as true: it happened in her childhood in Rio Grande do Sul and her youth in Santa Catarina. Para Poty means “flower of the sea”.",
    "The red paint came from the foot of the araku bird, her father hunted the bird and the family ate the meat and used the bones for necklaces. Today, she says, there are araku in the Mata Verde Bonita but they are not hunted any more.",
    "The wax of the jate'i bee was mixed with ash and shaped into a kind of bracelet, which was worn on the wrists and ankles. The book says it was used for protection, also by boys at the change from child to teenager. That part is not taught here: it belongs to the people who keep it.",
    "The book also names a plant (pipi, guinea herb) used for teas and for protection, and its cross-reading tells how Tupã Darci teaches children to keep jate'i bees in bamboo. Not taught here; ask the school."
  ],
  ex: [
    { t: "mc", q: "What is “araku”?", o: ["A forest bird", "A fish", "A plant"], a: 0 },
    { t: "mc", q: "What is “pytã”?", o: ["Red", "Green", "White"], a: 0 },
    { t: "type", q: "Write the word for “necklace”.", a: ["mbo'y"] },
    { t: "type", q: "Write the word for “wax”.", a: ["yxy"] },
    { t: "mc", q: "What does “ndorojuka vei” mean?", o: ["We no longer kill", "We kill", "We find"], a: 0 },
    { t: "mc", q: "In “ikangue'i gui rojapo mbo'y”, what does gui mean?", o: ["Out of; from", "With", "On"], a: 0 },
    { t: "mc", q: "What does “roiporu” mean?", o: ["We use", "I use", "You use"], a: 0 },
    { t: "build", q: "Put in order: “We no longer kill them.”", a: "Ndorojuka vei ma." }
  ],
  readings: [{
    title: "Xe kyrĩ jave: Iraci's memory of paint and wax",
    intro: "Lines from Iraci Para Poty Menegatti's story in Arandu Rapyta; the English follows the book's Portuguese. The book's paragraphs are longer. Look for ro- (we) and gui (from).",
    lines: [
      ["Xe kyrĩ jave, ore ndoroiporui va'ekue makiaje angygua kuery oiporua rami.", "In my childhood we did not use makeup the way people do today.", "ndoroiporui: ndo- + ro- + iporu + -i, “we did not use” (unit 2). makiaje: makeup, borrowed from Portuguese. angygua: of now."],
      ["Ore kunhatai jave roiporu araku py.", "When we were young girls we used the paint of the araku.", "kunhatai: girl. The book writes araku py in the line, meaning “the foot of the araku”; its Portuguese says “a tinta que tem no pé do pássaro araku”."],
      ["Ha'e ojuka araku, ipy pire omboi, ipyrire'i gui ma tinta pytã va'e oxẽ.", "He hunted the araku, scraped the foot, and a red paint came from the little hairs.", "ipy pire: the skin of the foot. pytã: red. gui: out of. oxẽ: comes out."],
      ["Araku ro'o ma xo'o avi, ikangue'i gui rojapo mbo'y ha'eramigua.", "The meat of the araku was food too, and from its little bones we made necklaces.", "ro'o: its meat. avi: also. rojapo: we make (unit 2). mbo'y: necklace."],
      ["Roiporu avi yxy, jate'i yxy, ka'aguy gui rojou va'ekue.", "We also used the wax of the jate'i bee, which we found in the forest.", "yxy: wax. ka'aguy gui: from the forest. rojou: we find. va'ekue: that which was (unit 2)."],
      ["Ei rojou ro'u haguã, ijayxy ma romboje'a takua rogue kaigue reve.", "We took the honey to eat, and mixed the wax with bamboo ash.", "ei: honey. haguã: in order to. takua rogue kaigue: bamboo leaf ash. The book's Portuguese says “cinza de bambu”."],
      ["Apy Mata Verde Bonita py ma ikuai avi, va'eri, ndorojuka vei ma.", "Here in the Mata Verde Bonita there are araku too, but we no longer kill them.", "ikuai: they live, they are there. ndorojuka vei: we no longer kill."]
    ],
    ex: [
      { t: "mc", q: "Where did the red paint come from? (araku ipy)", o: ["The foot of the araku", "A plant", "A stone"], a: 0 },
      { t: "mc", q: "What did they make from the small bones? (ikangue'i gui)", o: ["Necklaces", "Baskets", "Bows"], a: 0 },
      { t: "mc", q: "What was mixed with the wax? (kaigue)", o: ["Ash", "Water", "Honey"], a: 0 },
      { t: "mc", q: "Do they still hunt the araku? (ndorojuka vei)", o: ["No, not any more", "Yes, every day", "Only boys do"], a: 0 }
    ],
    src: "Arandu Rapyta: Kaujo oguatava'e ka'aguy nhendu rupi (UFF/UERJ, Tekoa Ka'aguy Hovy Porã, 2025), História 9, “Nhanhangareko nhande rete re” (O cuidado do nosso corpo), by Iraci Para Poty Menegatti, pp. 123–140; text as printed, with the book's Portuguese"
  }]
},
{
  id: "u13", n: 13, nhe: "Ore rekoa ka'aguy hovy porã", title: "Our territory and the long walk",
  goal: "Read about the long walk of the elders across the land, and learn words for years, journeys and the places where people settle.",
  src: "Arandu Rapyta (2025), story 1, “Ore rekoa ka'aguy hovy porã” (Nosso território: Tekoa Ka'aguy Hovy Porã), by Amarildo Vera Yapua, with the book's Portuguese",
  videos: [],
  dialogue: { title: "Questions for a visitor", lines: [
    ["", "Mamo gui tu peju, sul gui pa?", "Where have you come from, from the south?"],
    ["", "Ore ndorojui sul gui.", "We did not come from the south."]
  ]},
  vocab: [
    ["jeguata", "walk, journey", "caminhada"],
    ["ojeguata", "walks", "caminha"],
    ["tujakueve", "the elders", "os mais velhos"],
    ["xamoĩ kuery", "the grandfathers, the elders", "os avôs"],
    ["jurua", "non-Indigenous person", "não-indígena"],
    ["jurua kuery", "the non-Indigenous people", "os não-indígenas"],
    ["mbya kuery", "the Mbya (unit 1)", "os Mbya"],
    ["xondaro", "warrior (unit 8)", "guerreiro"],
    ["xondaro ruvixa", "leader of the warriors", "líder dos guerreiros"],
    ["yvy rupa", "territory (unit 7)", "território"],
    ["yvy marae'ỹ", "the land without evil", "terra sem males"],
    ["tekoa", "village", "aldeia"],
    ["tekoa pyau", "new village", "aldeia nova"],
    ["ano", "year", "ano"],
    ["mbaraete", "strong", "forte"],
    ["-ve", "more (mbaraeteve: stronger)", "mais"],
    ["onhemboaty", "gather, come together", "se reúnem"],
    ["oaxa", "crosses, passes through", "atravessa, passa"],
    ["ovãe", "arrives (unit 8)", "chega"],
    ["opyta", "stays", "fica"],
    ["ikuai", "they are there; they live", "estão, vivem"],
    ["amboae", "another, other", "outro"],
    ["py", "in, at (unit 7)", "em"],
    ["rupi", "along, through (unit 7)", "por"],
    ["ore reko", "our way of life (unit 1)", "nosso modo de vida"]
  ],
  grammar: [
    { h: "-ve: more", p: "The ending -ve makes a word “more” or “-er”. In this story: imbaraeteve (stronger), mombyryve (farther), iporãve (better). It is the same -ve as in unit 11's mombyry ve.",
      ex: [["Jeguata ma ojapo imbaraeteve haguã raka'e.", "The walking was also to be stronger (the book: a form of defence)."], ["oo mombyry ve vy", "he went farther"]] },
    { h: "Dates and years", p: "Years are said with the number, followed by py (in) or rupi (around). The Portuguese of the book gives them: “2013 py” is “in 2013”, and “ano 60 rupi” is “around the 1960s”.",
      ex: [["2013 py ma roju ropyta haguã.", "In 2013 we came to stay."], ["Mbya kuery ovãe raka'e ano 60 rupi.", "The Mbya arrived around the 1960s."]] },
    { h: "Kuery: the group", p: "Kuery from unit 1 appears in every kind of group name here: mbya kuery, jurua kuery, xamoĩ kuery. In the Guarani groups the book names Tambeope, Avá, Mbya and Xiripa.",
      ex: [["jurua kuery", "the non-Indigenous people"], ["xamoĩ kuery", "the elders (the grandfathers)"]] }
  ],
  tips: [
    "This is the history of the village Tekoa Ka'aguy Hovy Porã (Mata Verde Bonita), in Maricá, Rio de Janeiro, told by Amarildo Vera Yapua. The book's Portuguese says the elders walked a very long way, that this was also a way to flee the invasion that is now 525 years old, and that much violence happened.",
    "The visitors' question “did you come from the south?” is answered in the book: “we did not come from the south. We went there, and now we have come back.” The Guarani name for the coast is Yvyrupa.",
    "The family arrived in Maricá after an arson attack in Camboinhas and settled there on 19 April 2013, Indigenous Peoples' Day, after a survey of 93 hectares. The book's Portuguese tells this in more detail.",
    "The book's other reading mentions the cross-reading “Aqui é nosso corpo-território!” by Tupã Darci."
  ],
  ex: [
    { t: "mc", q: "What is a “jurua”?", o: ["A non-Indigenous person", "An elder", "A warrior"], a: 0 },
    { t: "mc", q: "What does “jeguata” mean?", o: ["Walk, journey", "House", "Year"], a: 0 },
    { t: "type", q: "Write the word for “village”.", a: ["tekoa"] },
    { t: "mc", q: "What does “mbaraeteve” mean?", o: ["Stronger", "Weaker", "Far"], a: 0 },
    { t: "mc", q: "What does “ano” mean?", o: ["Year", "Village", "Road"], a: 0 },
    { t: "mc", q: "What does “2013 py” mean?", o: ["In 2013", "Around 2013", "From 2013"], a: 0 },
    { t: "mc", q: "Which word makes a group: “mbya ___”?", o: ["kuery", "reve", "gui"], a: 0 },
    { t: "build", q: "Put in order: “Where are you going?”", a: "Mamo tu reo?" }
  ],
  readings: [{
    title: "Ore rekoa: the long walk",
    intro: "Lines from the first story of Arandu Rapyta, by Amarildo Vera Yapua. The book's paragraphs are long; each line below is one sentence, kept in order, with others left out. The English follows the book's Portuguese.",
    lines: [
      ["Jeguata ma tujakueve yma guive ojapo.", "The walk of the elders comes from a long time ago.", "jeguata: walk. tujakueve: the elders. yma guive: from long ago (guive: since)."],
      ["Jeguata ma ojapo imbaraeteve haguã raka'e.", "The walk was also a way of becoming stronger.", "imbaraeteve: i- + mbaraete + -ve (unit 13). The book's Portuguese: “uma forma de defesa”."],
      ["Jurua kuery onhemi vy, oguereko ma 525 ano.", "The invasion of the jurua, which has lasted 525 years.", "jurua kuery: the non-Indigenous people (unit 13). ano: year. The Portuguese says “fugir da invasão dos Jurua, que já tem 525 anos”."],
      ["Ikuai avi amboae mbya kuery, guarani tambeope, ava guarani, mbya guarani ha'egui guarani xiripa.", "There were also other Guarani: Tambeope, Avá, Mbya and Xiripa.", "ikuai: they were there. avi: also. amboae: other."],
      ["Oguereko xondaro ha'egui xondaro ruvixa.", "They had warriors and a leader of warriors.", "xondaro: warrior (unit 8). ruvixa: leader. The book says they were warriors who looked after the territory."],
      ["Mbya kuery ovãe raka'e Rio de Janeiro py ano 60 rupi.", "The Mbya arrived in Rio de Janeiro around the 1960s.", "ovãe: arrives (unit 8). ano 60 rupi: around the 60s."],
      ["2013 py ma roju ropyta haguã ma.", "Only in 2013 did we settle here.", "roju: we came (ro- + ju). ropyta: we stay. haguã: in order to. py: in (unit 7)."]
    ],
    ex: [
      { t: "mc", q: "Whose walk comes from long ago? (tujakueve)", o: ["The elders'", "The children's", "The jurua's"], a: 0 },
      { t: "mc", q: "How many years is “525 ano”?", o: ["525", "52", "5,250"], a: 0 },
      { t: "mc", q: "What is a “xondaro ruvixa”?", o: ["Leader of the warriors", "A teacher", "A child"], a: 0 },
      { t: "mc", q: "When did the Mbya arrive in Rio de Janeiro? (ano 60 rupi)", o: ["Around the 1960s", "In 2013", "525 years ago"], a: 0 }
    ],
    src: "Arandu Rapyta: Kaujo oguatava'e ka'aguy nhendu rupi (UFF/UERJ, Tekoa Ka'aguy Hovy Porã, 2025), História 1, “Ore rekoa ka'aguy hovy porã” (Nosso território), by Amarildo Vera Yapua, pp. 9–16; text as printed, with the book's Portuguese"
  }]
}
];

const PHRASES = [
  ["Aguyjevete!", "Greetings! Thank you!", "book"],
  ["Aguyjevete paven'in!", "Hello, everyone!", "book"],
  ["Javyju!", "Good morning!", "book"],
  ["Nhandekaruju!", "Good afternoon!", "book"],
  ["Nhandepytuunju!", "Good evening!", "book"],
  ["Anhete!", "It's true! (said when an elder speaks)", "book"],
  ["Ndaikuaai.", "I don't know.", "book"],
  ["Ndaipotai.", "I don't want.", "book"],
  ["Ndaexai.", "I don't see.", "book"],
  ["Ndipoi.", "There isn't any. / I don't have any.", "book"],
  ["Nda'evei.", "It can't be done.", "book"],
  ["Ndaxyi.", "It doesn't hurt.", "book"],
  ["Ha'eve.", "Yes, that's fine.", "book"],
  ["Ha'evearami.", "That's right.", "book"],
  ["Ejapura heme.", "Don't rush.", "book"],
  ["Mamo tu reo?", "Where are you going?", "book"],
  ["Mba'ere tu?", "Why?", "book"],
  ["Ndee pa reikuaa?", "Do you know?", "book"],
  ["Jaa joupive.", "Let's go together.", "book"],
  ["Emombe'u.", "Tell it. / Tell me.", "book"],
  ["Embopara apy.", "Write here.", "book"],
  ["Eju.", "Come.", "book"],
  ["Ejapyxaka.", "Listen. / Pay attention.", "book"]
];

const GUIDE_PHRASES = [];

/* Extra word lists from the minidictionary: only words whose picture caption or place in the list was clear.
   Items: [Mbya, English, Português, minidictionary form if different, note]. */
const GUIDE_WORDS = [
  { t: "Things at home", src: "minidicionario", items: [
    ["kuxa", "spoon", "colher", "kuxa", ""],
    ["karo", "mug", "caneco", "karo", ""],
    ["kuaxia", "paper", "papel", "kuaxia", ""],
    ["kaxon", "trousers", "calça", "kaxon", ""],
    ["kamixa", "shirt", "camisa", "kamixa", ""],
    ["vetiro", "dress", "vestido", "vetiro", "Loan from Portuguese."],
    ["voko", "bag, backpack", "mochila", "voko", ""],
    ["pava", "kettle", "chaleira", "pava", "Loan from Portuguese."],
    ["petyngua", "pipe (for smoking)", "cachimbo", "petyngua", ""],
    ["kanua", "canoe", "canoa", "kanua", ""]
  ]},
  { t: "More animals", src: "minidicionario", items: [
    ["kure", "pig", "porco", "kure", ""],
    ["vaka", "cow", "vaca", "vaka", "Loan from Portuguese."],
    ["xigyre", "armadillo", "tatu", "xigyre", ""],
    ["aguara'i", "wolf", "lobo", "aguara'i", ""],
    ["urukure'a", "owl", "coruja", "urukure'a", ""],
    ["parakau", "parrot", "papagaio", "parakau", ""],
    ["arapaxai", "macaw", "arara", "arapaxai", ""],
    ["mbopi", "bat", "morcego", "mbopi", ""],
    ["tuku", "grasshopper", "gafanhoto", "tuku", ""],
    ["akuxi", "agouti", "cutia", "akuxi", ""],
    ["evo'i", "earthworm", "minhoca", "evo'i", ""]
  ]},
  { t: "The weather and the land", src: "minidicionario", items: [
    ["oky", "rain", "chuva", "oky", ""],
    ["overa", "lightning", "raio", "overa", ""],
    ["yxyry", "river, waterfall", "rio, cachoeira", "yxyry", ""],
    ["yaka", "lake", "lagoa", "yakã", ""],
    ["yvate", "high", "alto", "yvate", ""],
    ["ita", "stone", "pedra", "ita", ""],
    ["amandau", "hail", "granizo", "amandau", ""],
    ["ko'enrõ", "tomorrow", "amanhã", "ko'enrõ", ""],
    ["ara pyau", "new time (spring and summer)", "tempo novo", "ara pyau", "From the Livro Guarani glossary: roughly September to March."],
    ["ara yma", "old time (autumn and winter)", "tempo velho", "ara yma", "From the Livro Guarani glossary: roughly March to September."]
  ]},
  { t: "People and describing words", src: "minidicionario", items: [
    ["iporã", "beautiful, good", "bonito", "iporã", "Porã is the same word on its own; see unit 3 (ka'aguy hovy porã)."],
    ["ikatu", "good", "bom", "ikatu", ""],
    ["iarandu", "clever, wise", "inteligente", "iarandu", "From arandu, wisdom."],
    ["arandu", "wisdom, knowledge", "sabedoria", "arandu", "The title of the Arandu Rapyta book: “saberes e raízes”."],
    ["inhakuã", "fast", "veloz", "inhakuã", ""],
    ["heta", "a lot, many", "muito", "heta", ""],
    ["tuvixa", "enormous", "enorme", "tuvixa", ""],
    ["hendy", "light", "luz", "hendy", ""],
    ["haxy", "pain", "dor", "haxy", ""],
    ["hapo", "root", "raiz", "hapo", ""],
    ["joupive", "together", "juntos", "joupive", ""],
    ["amongue", "some", "alguns", "amongue", ""]
  ]}
];

const SOURCES = [
  ["Minidicionário Ilustrado Mbya Guarani, Aldeia Indígena Nhu Porã, Torres/RS. J. J. S. da Rocha (coord.); text and translation by Adylson Acosta; drawings by pupils of the Nhu Porã school. IFSC Araranguá / UFSC RExLab, 2022, CC BY-NC-SA 3.0", "Backbone for the alphabet and word lists, numbers, colours, body words and the example sentences (reading 2 of unit 7)."],
  ["Arandu Rapyta: Kaujo oguatava'e ka'aguy nhendu rupi (Saberes e raízes). UFF/UERJ with the Escola Guarani Para Poty Nhe'e Ja, Tekoa Ka'aguy Hovy Porã, 2025", "Story 2, “Ovexa'i oirurã oekava'e” (the sheep who looked for friends): the dialogue of unit 2, the reading and the questions of unit 7. Stories 7, 4, 5, 3, 6, 9 and 1: units 8 to 13. Story 8 (a girl's first menstruation) is not used."],
  ["Mbya Ma'e Tỹ Regua (Taguato school, Tekoa Itanhaén, Biguaçu) and Material de Apoio Pedagógico: Tekoa Itanhaén (Morro da Palha). UFSC / SED SC / SECADI-MEC, 2018–2019", "Workbook sentences with the Portuguese in the exercises (units 2, 3 and 6): recipes, maths questions and food words."],
  ["Tape Mbaraete Anhetengua / Fortalecendo o caminho verdadeiro (Livro Guarani). UFSC, SED SC, SECADI-MEC, 2018", "Greetings (xarura), kinship terms, seasons and cultural background. The book is mostly in Portuguese. Its one passage about Tupã Ra'y as Jesus Christ is not used."],
  ["Cartilhas of the Ação Saberes Indígenas na Escola, Núcleo SC: Os Quatro Cantos Sagrados (Biguaçu 1 and 2), Marangatu, Morro Alto, Materiais Avulsos, Nhembiapo Ipara'a Regua", "Read for cross-checks of words and spelling. Little of their text is used directly."],
  ["Curso Mbya Guarani, EP 03 (Alfabeto e Gramática) and EP 04 (Vocabulário e Matemática), taught by Juliana Kerexu and Vera Tupã (video series, Procultura RS / Aldir Blanc)", "The notes on the apostrophe, k, nh, r, pronouns and the tense markers ma, va'ekue and ta. Machine transcripts of these two videos were noisy, so only points confirmed by a written source are used."],
  ["Not used: “Aula gratuita de linguagem Guarani” (aulas 1 and 2), the Kaingang book, and the Koronaviru COVID-19 booklet (Guarani and Kaiowá, Mato Grosso do Sul)", "Not Mbya: the two videos teach old Tupi examples (Itapiranga, Tupanetá); Kaingang is another language family; the booklet is Kaiowá. The user also said some downloaded documents were not Mbya, so nothing is taken from them."]
];
