// The content of the site: eras and events of Algerian history.
// Years are numbers for sorting and placing (negative = BCE). `when` is the label people read.
// Where historians disagree on a date or a figure, the text says so instead of picking one.

export type Theme = "origins" | "states" | "faith" | "resistance" | "cities" | "independence";

export const themes: { id: Theme; label: string }[] = [
  { id: "origins", label: "First peoples" },
  { id: "states", label: "Kingdoms and states" },
  { id: "faith", label: "Faith and learning" },
  { id: "cities", label: "Cities and monuments" },
  { id: "resistance", label: "Resistance" },
  { id: "independence", label: "Independence" },
];

export type Era = {
  id: string;
  name: string;
  span: string;
  from: number;
  to: number;
  photo: string;
  alt: string;
  line: string;
  summary: string;
};

export const eras: Era[] = [
  {
    id: "prehistory",
    name: "Prehistory",
    span: "2.4 million years ago to about 1000 BCE",
    from: -2_400_000,
    to: -1000,
    photo: "f17280843",
    alt: "Sandstone towers and dunes of the Tassili n'Ajjer, with a camel caravan crossing the sand",
    line: "Stone tools near Sétif, rock art in the Tassili.",
    summary:
      "People have lived in what is now Algeria for at least 2.4 million years. When the Sahara was green, hunters and herders painted giraffes, cattle and swimmers on the rocks of the Tassili n'Ajjer.",
  },
  {
    id: "numidia",
    name: "Numidia and Carthage",
    span: "About 1000 BCE to 46 BCE",
    from: -1000,
    to: -46,
    photo: "f62087282",
    alt: "The round stepped tomb of the Medracen near Batna, ringed by columns",
    line: "Punic ports on the coast, Amazigh kings inland.",
    summary:
      "Phoenician and Carthaginian traders set up ports along the coast. Inland, Amazigh kings built Numidia, united under Massinissa with its capital at Cirta, today's Constantine.",
  },
  {
    id: "rome",
    name: "Roman, Vandal and Byzantine Africa",
    span: "46 BCE to the 680s",
    from: -46,
    to: 680,
    photo: "f114460652",
    alt: "Columns and paved streets of Roman Cuicul at Djemila, with a rider on a donkey",
    line: "Timgad, Djemila, Tipasa and Saint Augustine.",
    summary:
      "Rome absorbed Numidia and Mauretania and built Timgad, Djemila and Tipasa. Augustine was bishop of Hippo, today's Annaba. Vandals and then Byzantium followed.",
  },
  {
    id: "dynasties",
    name: "Islamic dynasties",
    span: "The 680s to 1516",
    from: 680,
    to: 1516,
    photo: "f94858284",
    alt: "The minaret of the Qal'at Beni Hammad standing alone in hills under low cloud",
    line: "Tahert, the Qal'a, Béjaïa and Tlemcen.",
    summary:
      "Arab armies arrived in the 680s and met hard resistance from Kusaila and Dihya. Islam spread, and Amazigh dynasties ruled from Tahert, the Qal'a of the Beni Hammad, Béjaïa and Tlemcen.",
  },
  {
    id: "regency",
    name: "Regency of Algiers",
    span: "1516 to 1830",
    from: 1516,
    to: 1830,
    photo: "f95652025",
    alt: "A stepped lane and fountain in the Casbah of Algiers between white houses",
    line: "Algiers as an Ottoman port state.",
    summary:
      "The Barbarossa brothers took Algiers in 1516 and tied it to the Ottoman Empire. Ruled by pashas, aghas and then deys, the Regency was a Mediterranean power for three centuries.",
  },
  {
    id: "colonial",
    name: "French colonial rule",
    span: "1830 to 1954",
    from: 1830,
    to: 1954,
    photo: "f32982222",
    alt: "An iron bridge spanning the Rhumel gorge in Constantine, around 1900",
    line: "Conquest, revolts and the rise of nationalism.",
    summary:
      "France landed at Sidi Fredj in 1830. Conquest took decades and met revolts led by Emir Abdelkader, Lalla Fatma N'Soumer and El Mokrani. In the 20th century, parties and scholars built the case for a nation.",
  },
  {
    id: "war",
    name: "War of Independence",
    span: "1954 to 1962",
    from: 1954,
    to: 1962,
    photo: "f18816880",
    alt: "Algerian fighters, many of them women, carrying the national flag in the countryside",
    line: "From 1 November 1954 to the Évian Accords.",
    summary:
      "On 1 November 1954 the FLN launched an armed revolution. Seven and a half years of war followed, in the mountains, in the Casbah of Algiers and in Paris, until the Évian Accords of March 1962.",
  },
  {
    id: "republic",
    name: "Independent Algeria",
    span: "1962 to today",
    from: 1962,
    to: 2026,
    photo: "f146820712",
    alt: "The lit minaret of the Great Mosque of Algiers over the bay at night",
    line: "A republic from 5 July 1962.",
    summary:
      "Independence was proclaimed on 5 July 1962. The young republic nationalised its oil and gas, went through the crisis of the 1990s and, in 2019, saw millions march in the Hirak.",
  },
];

export type Event = {
  slug: string;
  year: number;
  when: string;
  title: string;
  place: string;
  /** [latitude, longitude] when the event happened inside Algeria. */
  at?: [number, number];
  era: string;
  themes: Theme[];
  photo?: string;
  alt?: string;
  summary: string;
  body: string[];
  people?: { name: string; role: string }[];
};

export const events: Event[] = [
  // Prehistory
  {
    slug: "ain-boucherit",
    year: -2_400_000,
    when: "About 2.4 million years ago",
    title: "Stone tools at Ain Boucherit",
    place: "Ain Boucherit, near Sétif",
    at: [36.15, 5.69],
    era: "prehistory",
    themes: ["origins"],
    summary:
      "Stone tools and cut-marked animal bones found near Sétif are about 2.4 million years old, among the oldest traces of human ancestors in North Africa.",
    body: [
      "Excavations at Ain Boucherit, published in 2018, found Oldowan-type stone tools beside animal bones that carry cut marks from butchery. The layers were dated to about 2.4 and 1.9 million years ago.",
      "The find pushed back the known human presence in North Africa by several hundred thousand years, and showed that early toolmakers were not confined to East Africa.",
    ],
  },
  {
    slug: "tighennif",
    year: -700_000,
    when: "About 700,000 years ago",
    title: "Early humans at Tighennif",
    place: "Tighennif (Ternifine), Mascara province",
    at: [35.42, 0.33],
    era: "prehistory",
    themes: ["origins"],
    summary:
      "Jawbones of early humans, once called Atlanthropus, were dug out of a sand quarry at Tighennif in 1954 and 1955.",
    body: [
      "The palaeontologist Camille Arambourg found three lower jaws and a skull bone in old lake deposits, with hand axes and the bones of elephants, hippos and giraffes.",
      "The fossils are now grouped with Homo erectus. They are among the best evidence for how early humans lived in the Maghreb during the Middle Pleistocene.",
    ],
  },
  {
    slug: "capsian",
    year: -10_000,
    when: "About 10,000 to 6000 BCE",
    title: "The Capsian culture",
    place: "Around Tébessa and the high plains",
    at: [35.4, 8.12],
    era: "prehistory",
    themes: ["origins"],
    summary:
      "Hunter-gatherers of the eastern high plains left mounds of ash, tools and land-snail shells known as escargotières.",
    body: [
      "The Capsian culture is named after Gafsa, across today's border in Tunisia, but many of its sites lie around Tébessa. Its people made fine stone blades and engraved ostrich eggshells.",
      "Their shell mounds show a diet of snails, plants and game. Many historians link them to the ancestors of the Amazigh peoples of North Africa.",
    ],
  },
  {
    slug: "tassili-rock-art",
    year: -9500,
    when: "From about 10,000 BCE",
    title: "The rock art of the Tassili n'Ajjer",
    place: "Tassili n'Ajjer, near Djanet",
    at: [25.2, 8.5],
    era: "prehistory",
    themes: ["origins", "cities"],
    photo: "f47427525",
    alt: "Cattle engraved into a sandstone rock face in the Tassili n'Ajjer",
    summary:
      "More than 15,000 paintings and engravings record a green Sahara of giraffes, cattle herds and rivers, and its slow drying.",
    body: [
      "Over thousands of years, people on the Tassili plateau painted and carved wild animals, then herds of cattle, then horses and finally camels. The sequence follows the Sahara as it turned from savanna to desert.",
      "The Tassili n'Ajjer was listed by UNESCO in 1982. Djanet is the gateway to the plateau, and the engraving of the weeping cows lies just outside the town.",
    ],
  },

  // Numidia and Carthage
  {
    slug: "punic-ports",
    year: -800,
    when: "From about 800 BCE",
    title: "Phoenician and Punic ports",
    place: "Tipasa, Icosium (Algiers), Hippo (Annaba)",
    at: [36.59, 2.45],
    era: "numidia",
    themes: ["cities"],
    photo: "f126837721",
    alt: "Stone tombs and columns of ancient Tipasa on the shore, with the Chenoua mountain across the bay",
    summary:
      "Sailors from Phoenicia and then Carthage founded a chain of harbours along the Algerian coast, a day's sail apart.",
    body: [
      "Icosium, which grew into Algiers, Hippo, Rusicade (Skikda), Iol (Cherchell) and Tipasa began as Punic trading posts. They traded with the Amazigh peoples inland for grain, ivory and livestock.",
      "Tipasa's oldest graves are Punic. Rome later rebuilt the town, and its ruins by the sea are now a UNESCO site.",
    ],
  },
  {
    slug: "medracen",
    year: -300,
    when: "About the 3rd century BCE",
    title: "The Medracen royal tomb",
    place: "Near Batna",
    at: [35.73, 6.36],
    era: "numidia",
    themes: ["states", "cities"],
    photo: "f62087282",
    alt: "The round stepped tomb of the Medracen, ringed by columns, on the plain near Batna",
    summary:
      "A round stepped tomb 59 metres across, built for Numidian kings, is one of the oldest royal monuments in North Africa.",
    body: [
      "The Medracen (Imedghassen) sits on the plain between Batna and Constantine. Its drum of cut stone is ringed by 60 columns and topped by a stepped cone.",
      "It mixes Amazigh tomb forms with Greek and Punic details, a sign of how connected the Numidian kingdoms were to the Mediterranean.",
    ],
  },
  {
    slug: "massinissa",
    year: -202,
    when: "202 BCE",
    title: "Massinissa unites Numidia",
    place: "Cirta (Constantine)",
    at: [36.365, 6.61],
    era: "numidia",
    themes: ["states"],
    photo: "f126838032",
    alt: "A stone gateway and walls of the hill town of Tiddis, near Constantine",
    summary:
      "After fighting beside Rome at Zama, Massinissa ruled a united Numidia from Cirta for more than fifty years.",
    body: [
      "Massinissa, king of the Massyli, sided with Rome against Carthage in the Second Punic War. After the battle of Zama in 202 BCE he took over the lands of his rival Syphax and joined the two Numidian kingdoms.",
      "He reigned until his death in 148 BCE, encouraged farming and towns, and made Cirta a royal capital. Tiddis, a fortified hill town near Cirta, belonged to its territory.",
    ],
    people: [
      { name: "Massinissa", role: "King of Numidia, 202 to 148 BCE" },
      { name: "Syphax", role: "King of the Masaesyli, his rival" },
    ],
  },
  {
    slug: "jugurtha",
    year: -112,
    when: "112 to 105 BCE",
    title: "Jugurtha's war against Rome",
    place: "Numidia",
    at: [36.2, 6.9],
    era: "numidia",
    themes: ["resistance", "states"],
    summary:
      "Massinissa's grandson fought Rome for seven years. He was handed over by his father-in-law and died in a Roman prison.",
    body: [
      "Jugurtha took the Numidian throne by force, and the massacre of Italian traders at Cirta in 112 BCE brought Rome to war. He beat Roman armies and bribed Roman envoys, and Sallust's account of the war made him famous.",
      "In 105 BCE Bocchus I of Mauretania betrayed him to the Roman officer Sulla. Jugurtha was paraded in Rome and died in the Tullianum prison in 104 BCE.",
    ],
    people: [
      { name: "Jugurtha", role: "King of Numidia" },
      { name: "Bocchus I", role: "King of Mauretania" },
    ],
  },
  {
    slug: "juba-ii",
    year: -25,
    when: "25 BCE",
    title: "Juba II, king of Mauretania",
    place: "Caesarea (Cherchell) and Tipaza",
    at: [36.57, 2.56],
    era: "numidia",
    themes: ["states", "cities"],
    photo: "f62087872",
    alt: "The round stone Royal Mausoleum of Mauretania on its hill near Tipaza",
    summary:
      "Raised in Rome, the son of Juba I ruled Mauretania from Cherchell and wrote books on geography and natural history.",
    body: [
      "After Juba I died fighting Caesar in 46 BCE, eastern Numidia became the Roman province of Africa Nova. His son grew up in Rome, and in 25 BCE Augustus made him king of Mauretania.",
      "Juba II and his wife Cleopatra Selene, daughter of Cleopatra and Mark Antony, built Caesarea into a Greek-and-Roman court city. The Royal Mausoleum of Mauretania near Tipaza is thought to be their tomb.",
    ],
    people: [
      { name: "Juba II", role: "King of Mauretania, 25 BCE to 23 CE" },
      { name: "Cleopatra Selene", role: "Queen of Mauretania" },
    ],
  },

  // Rome, Vandals, Byzantium
  {
    slug: "timgad",
    year: 100,
    when: "100 CE",
    title: "Trajan founds Timgad",
    place: "Timgad, near Batna",
    at: [35.48, 6.47],
    era: "rome",
    themes: ["cities"],
    photo: "f62087295",
    alt: "Columns lining the paved main street of Timgad up to Trajan's Arch",
    summary:
      "Emperor Trajan founded Thamugadi as a colony for army veterans, laid out on a perfect grid at the foot of the Aurès.",
    body: [
      "Timgad was built for veterans of the Third Augustan Legion. Its square plan, forum, theatre, library and baths make it one of the clearest Roman town plans anywhere.",
      "Sand covered the town after its decline and kept it whole. It was listed by UNESCO in 1982.",
    ],
  },
  {
    slug: "djemila",
    year: 97,
    when: "Late 1st century CE",
    title: "Cuicul, the Roman town at Djemila",
    place: "Djemila, Sétif province",
    at: [36.32, 5.74],
    era: "rome",
    themes: ["cities"],
    photo: "f114460652",
    alt: "Broken columns and paved streets of Roman Cuicul at Djemila",
    summary:
      "A colony on a mountain ridge, Cuicul grew from a veterans' town into a city of temples, markets and churches.",
    body: [
      "Cuicul was founded under the emperor Nerva at the end of the 1st century, on a narrow ridge 900 metres up. Its builders adapted the Roman grid to the slope.",
      "Its forum, the temple of the Severan family and its mosaics survive. Djemila was listed by UNESCO in 1982.",
    ],
  },
  {
    slug: "augustine",
    year: 396,
    when: "396 CE",
    title: "Augustine becomes bishop of Hippo",
    place: "Hippo Regius (Annaba)",
    at: [36.88, 7.75],
    era: "rome",
    themes: ["faith"],
    photo: "f48882308",
    alt: "Stone blocks and columns of the ruins of Hippo Regius under green hills",
    summary:
      "Born at Thagaste, today's Souk Ahras, Augustine wrote the Confessions and The City of God as bishop of Hippo.",
    body: [
      "Augustine was born in 354 to a Christian mother, Monica, and studied at Madauros and Carthage before teaching in Rome and Milan. He came home, was ordained, and became bishop of Hippo in 396.",
      "He led the church there for 34 years and died in 430, while Vandal armies besieged the town. His writing shaped Christian thought for the next thousand years.",
    ],
    people: [
      { name: "Augustine of Hippo", role: "Bishop and writer, 354 to 430" },
      { name: "Monica", role: "His mother, from Thagaste" },
    ],
  },
  {
    slug: "vandals",
    year: 429,
    when: "429 to 533",
    title: "Vandals, then Byzantium",
    place: "Hippo Regius and the coast",
    at: [36.9, 7.6],
    era: "rome",
    themes: ["states"],
    summary:
      "The Vandal king Genseric crossed from Spain in 429 and took Roman Africa. A century later Byzantium took it back.",
    body: [
      "Genseric's army besieged Hippo in 430 and took Carthage in 439. The Vandal kingdom ruled the coast for about a hundred years, while Amazigh kingdoms held the mountains and the high plains.",
      "In 533 the Byzantine general Belisarius defeated the Vandals. Byzantium held the coastal towns and built new forts, but its hold inland stayed weak.",
    ],
    people: [
      { name: "Genseric", role: "King of the Vandals" },
      { name: "Belisarius", role: "Byzantine general" },
    ],
  },

  // Islamic dynasties
  {
    slug: "kusaila",
    year: 682,
    when: "682 or 683",
    title: "Kusaila defeats Uqba ibn Nafi",
    place: "Tahuda, near Biskra",
    at: [34.75, 5.9],
    era: "dynasties",
    themes: ["resistance", "faith"],
    summary:
      "The Amazigh leader Kusaila (Aksel) ambushed and killed the Arab commander Uqba ibn Nafi on his way back from the Atlantic.",
    body: [
      "Uqba ibn Nafi had led an army across North Africa to the Atlantic. On his return, Kusaila, chief of the Awraba, ambushed his column near Biskra and killed him.",
      "Uqba's tomb is in the mosque of the town of Sidi Okba, named after him. Kusaila held Kairouan for a few years before he was killed in turn.",
    ],
    people: [
      { name: "Kusaila (Aksel)", role: "Chief of the Awraba" },
      { name: "Uqba ibn Nafi", role: "Umayyad commander" },
    ],
  },
  {
    slug: "dihya",
    year: 698,
    when: "About 698 to 703",
    title: "Dihya leads the Aurès",
    place: "The Aurès mountains",
    at: [35.3, 6.8],
    era: "dynasties",
    themes: ["resistance"],
    summary:
      "Dihya, known in Arabic sources as al-Kahina, led the last great Amazigh resistance to the Arab conquest.",
    body: [
      "Dihya, a queen of the Aurès, defeated the Umayyad general Hassan ibn al-Nu'man and drove his army back to Libya for several years.",
      "Hassan returned with a larger force, and Dihya was killed in battle around the turn of the 8th century. She is remembered as a symbol of Amazigh resistance, and a statue of her stands in Khenchela.",
    ],
    people: [
      { name: "Dihya (al-Kahina)", role: "Queen of the Aurès" },
      { name: "Hassan ibn al-Nu'man", role: "Umayyad general" },
    ],
  },
  {
    slug: "rustamids",
    year: 777,
    when: "776 or 777",
    title: "The Rustamid imamate at Tahert",
    place: "Tahert (Tiaret)",
    at: [35.37, 1.32],
    era: "dynasties",
    themes: ["states", "faith"],
    summary:
      "The first state with its capital in today's Algeria after the conquest was an Ibadi imamate that lasted 130 years.",
    body: [
      "Abd al-Rahman ibn Rustam founded Tahert in the 760s and was chosen imam by the Ibadi community. Tahert became a market town on the trade routes to the Sahara, known for its libraries.",
      "The Fatimids took Tahert in 909. Many Ibadis moved south to Ouargla and later to the M'zab valley.",
    ],
    people: [{ name: "Abd al-Rahman ibn Rustam", role: "First Rustamid imam" }],
  },
  {
    slug: "fatimids",
    year: 909,
    when: "909",
    title: "The Kutama bring the Fatimids to power",
    place: "Little Kabylia",
    at: [36.45, 5.9],
    era: "dynasties",
    themes: ["states", "faith"],
    summary:
      "Kutama Amazigh fighters from Little Kabylia overthrew the Aghlabids and put the Fatimid caliphs on the throne.",
    body: [
      "The missionary Abu Abdallah al-Shi'i won the Kutama tribes to the cause of a Fatimid imam. Their army took Raqqada in 909, and Ubayd Allah al-Mahdi was proclaimed caliph.",
      "When the Fatimids moved to Cairo in 973, they left the Maghreb to their Zirid governors, an Amazigh family from the central Maghreb.",
    ],
    people: [
      { name: "Abu Abdallah al-Shi'i", role: "Fatimid missionary" },
      { name: "Ubayd Allah al-Mahdi", role: "First Fatimid caliph" },
    ],
  },
  {
    slug: "mzab",
    year: 1012,
    when: "From 1012",
    title: "The towns of the M'zab valley",
    place: "Ghardaïa and the M'zab valley",
    at: [32.49, 3.67],
    era: "dynasties",
    themes: ["cities", "faith"],
    photo: "f144094655",
    alt: "The tight houses of the ksar of Beni Isguen climbing a hill in the M'zab valley",
    summary:
      "Ibadi communities built five walled towns in a dry valley of the northern Sahara, each around its mosque.",
    body: [
      "El Atteuf was founded in 1012, followed by Bou Noura, Ghardaïa, Melika and, in 1347, Beni Isguen. Water from deep wells and shared rules on building kept the towns alive in the desert.",
      "Their plain, functional houses later impressed architects such as Le Corbusier. The M'zab valley was listed by UNESCO in 1982.",
    ],
  },
  {
    slug: "qala-beni-hammad",
    year: 1007,
    when: "1007",
    title: "The Hammadids found the Qal'a",
    place: "Qal'at Beni Hammad, M'sila province",
    at: [35.82, 4.79],
    era: "dynasties",
    themes: ["states", "cities"],
    photo: "f94858284",
    alt: "The lone minaret of the Qal'at Beni Hammad in the Hodna hills",
    summary:
      "Hammad ibn Buluggin built a fortified capital in the Hodna mountains. Its minaret still stands, 25 metres tall.",
    body: [
      "Hammad, a Zirid prince, broke away from his family and founded his own dynasty and capital in 1007. The Qal'a grew rich on trade, with palaces, gardens and a great mosque.",
      "Raids from the south pushed the Hammadids to the coast in the late 11th century. The ruins were listed by UNESCO in 1980.",
    ],
    people: [{ name: "Hammad ibn Buluggin", role: "Founder of the Hammadid dynasty" }],
  },
  {
    slug: "bejaia",
    year: 1067,
    when: "1067",
    title: "Béjaïa becomes a capital",
    place: "Béjaïa",
    at: [36.75, 5.08],
    era: "dynasties",
    themes: ["cities", "faith"],
    photo: "f78980141",
    alt: "The bay of Béjaïa and its port seen from the heights of Mount Gouraya",
    summary:
      "The Hammadid ruler al-Nasir founded a new capital on the bay of Béjaïa. It became a port of scholars and merchants.",
    body: [
      "Al-Nasir built al-Nasiriyya in 1067 and the court moved there for good in 1090. Béjaïa traded with Pisa, Genoa and Marseille, and its candles gave the French word bougie.",
      "As a boy around 1190, Leonardo of Pisa, later known as Fibonacci, learned the Hindu-Arabic numerals in Béjaïa, where his father worked at the customs house. He brought them to Europe in his Liber Abaci of 1202.",
    ],
    people: [
      { name: "Al-Nasir ibn Alnas", role: "Hammadid ruler" },
      { name: "Leonardo of Pisa (Fibonacci)", role: "Mathematician who studied there" },
    ],
  },
  {
    slug: "zayyanids",
    year: 1236,
    when: "1236",
    title: "The Zayyanid kingdom of Tlemcen",
    place: "Tlemcen",
    at: [34.88, -1.32],
    era: "dynasties",
    themes: ["states", "faith"],
    photo: "f130796980",
    alt: "The brick minaret of the Great Mosque of Tlemcen above its white arcaded courtyard",
    summary:
      "Yaghmurasen ibn Zyan made Tlemcen the capital of a kingdom that lasted more than three centuries.",
    body: [
      "Yaghmurasen, chief of the Abd al-Wadid, ruled from 1236 and added the minaret of the Great Mosque, first built under the Almoravids in 1136. Tlemcen sat on the gold routes from the Sahara to the Mediterranean.",
      "The kingdom held out against its Marinid neighbours to the west and Hafsid neighbours to the east until the Ottomans ended it in the 1550s.",
    ],
    people: [{ name: "Yaghmurasen ibn Zyan", role: "Founder of the Zayyanid kingdom" }],
  },
  {
    slug: "mansourah",
    year: 1299,
    when: "1299 to 1307",
    title: "The siege of Tlemcen and Mansourah",
    place: "Mansourah, beside Tlemcen",
    at: [34.87, -1.35],
    era: "dynasties",
    themes: ["cities", "resistance"],
    photo: "f153565802",
    alt: "Half of the stone minaret of the Mansourah mosque standing against a blue sky",
    summary:
      "A Marinid army besieged Tlemcen for eight years and built a whole walled city, Mansourah, to do it.",
    body: [
      "The Marinid sultan Abu Yaqub Yusuf camped outside Tlemcen in 1299 and turned his camp into a city with walls, a palace and a great mosque.",
      "The siege ended when he was murdered in 1307. Half of Mansourah's minaret still stands, its other half lost.",
    ],
  },
  {
    slug: "ibn-khaldun",
    year: 1377,
    when: "1377",
    title: "Ibn Khaldun writes the Muqaddimah",
    place: "Qal'at Ibn Salama, near Frenda",
    at: [35.06, 1.04],
    era: "dynasties",
    themes: ["faith"],
    summary:
      "In a castle near Tiaret, Ibn Khaldun wrote the introduction to his history of the world, a founding text of sociology.",
    body: [
      "After years serving rulers in Fez, Granada, Béjaïa and Tlemcen, Ibn Khaldun withdrew to Qal'at Ibn Salama with his family. There, in 1377, he finished a first version of the Muqaddimah.",
      "It explains how dynasties rise and fall through asabiyya, the bond that holds a group together. He later revised it in Tunis and Cairo.",
    ],
    people: [{ name: "Ibn Khaldun", role: "Historian, 1332 to 1406" }],
  },

  // Regency of Algiers
  {
    slug: "spanish-oran",
    year: 1509,
    when: "1509",
    title: "Spain takes Oran",
    place: "Oran and Mers el-Kébir",
    at: [35.7, -0.63],
    era: "regency",
    themes: ["resistance", "cities"],
    photo: "f82552005",
    alt: "Fort Santa Cruz on its mountain above the port and city of Oran",
    summary:
      "Spain seized Mers el-Kébir in 1505 and Oran in 1509, and held them, with one break, for almost three centuries.",
    body: [
      "Cardinal Cisneros's army took Oran in 1509, and Spain went on to seize Béjaïa and an island fort off Algiers in 1510. Fort Santa Cruz was later built on the mountain over Oran.",
      "The Regency took Oran back in 1708, lost it in 1732, and recovered it for good in 1792, after an earthquake had ruined the city.",
    ],
  },
  {
    slug: "barbarossa",
    year: 1516,
    when: "1516",
    title: "The Barbarossa brothers take Algiers",
    place: "Algiers",
    at: [36.785, 3.06],
    era: "regency",
    themes: ["states"],
    photo: "f95652025",
    alt: "A stepped lane and stone fountain in the Casbah of Algiers",
    summary:
      "Called in to fight the Spanish, the corsair Aruj took Algiers. His brother Hayreddin placed it under the Ottoman sultan.",
    body: [
      "Aruj Barbarossa took Algiers in 1516 and was killed near Tlemcen in 1518. Hayreddin pledged the city to the Ottoman sultan, who named him governor and sent janissaries.",
      "In 1529 Hayreddin took the Spanish island fort and joined it to the shore with a jetty, making Algiers a safe harbour. The Casbah grew on the hill above it.",
    ],
    people: [
      { name: "Aruj Barbarossa", role: "Corsair, died 1518" },
      { name: "Hayreddin Barbarossa", role: "Governor of Algiers, later Ottoman admiral" },
    ],
  },
  {
    slug: "charles-v",
    year: 1541,
    when: "October 1541",
    title: "Charles V fails before Algiers",
    place: "Algiers",
    at: [36.75, 3.12],
    era: "regency",
    themes: ["resistance"],
    summary:
      "The emperor Charles V landed a great army at Algiers. A storm wrecked his fleet and he sailed home within days.",
    body: [
      "Charles V brought some 500 ships to take Algiers in October 1541. Rain soaked the army's powder and a gale drove many ships onto the shore.",
      "Defended by Hasan Agha, the city held. The defeat kept Algiers out of Spanish hands for the rest of the Ottoman period.",
    ],
  },
  {
    slug: "ketchaoua",
    year: 1612,
    when: "1612",
    title: "The Ketchaoua Mosque is built",
    place: "The Casbah of Algiers",
    at: [36.79, 3.06],
    era: "regency",
    themes: ["faith", "cities"],
    photo: "f62087833",
    alt: "The twin towers and arched front of the Ketchaoua Mosque in Algiers",
    summary:
      "Built under the Regency, then turned into a cathedral by the French, Ketchaoua became a mosque again in 1962.",
    body: [
      "Ketchaoua was built in 1612 and rebuilt in 1794 under Hassan Pasha. In 1832 the French army took it over and later rebuilt it as the cathedral of Saint-Philippe.",
      "Its return to a mosque after independence made it a symbol of 1962. It stands at the foot of the Casbah, listed by UNESCO in 1992.",
    ],
  },
  {
    slug: "bombardment-1816",
    year: 1816,
    when: "27 August 1816",
    title: "The bombardment of Algiers",
    place: "The harbour of Algiers",
    at: [36.78, 3.08],
    era: "regency",
    themes: ["resistance"],
    photo: "f84932593",
    alt: "An engraving of British and Dutch warships firing on the harbour of Algiers in 1816",
    summary:
      "A British and Dutch fleet under Lord Exmouth shelled Algiers for a day to end the taking of Christian captives.",
    body: [
      "After a day of firing that destroyed much of the Regency's fleet, Dey Omar agreed to free more than a thousand captives and stop enslaving Christians.",
      "The Regency rebuilt its harbour, but its sea power never recovered, and Europe's navies now set the rules in the Mediterranean.",
    ],
  },
  {
    slug: "fly-whisk",
    year: 1827,
    when: "April 1827",
    title: "The fly-whisk affair",
    place: "The palace of the dey, Algiers",
    at: [36.79, 3.05],
    era: "regency",
    themes: ["states"],
    summary:
      "In a row over France's unpaid debts for wheat, Dey Hussein struck the French consul with his fly whisk.",
    body: [
      "France owed Algiers for grain bought during the Revolution and the Napoleonic wars. When Dey Hussein pressed the consul Pierre Deval for payment, the meeting ended with a blow from the dey's fly whisk.",
      "France answered with a naval blockade, and three years later used the insult as a pretext for invasion.",
    ],
    people: [
      { name: "Hussein Dey", role: "Last dey of Algiers" },
      { name: "Pierre Deval", role: "French consul" },
    ],
  },

  // French colonial rule
  {
    slug: "invasion-1830",
    year: 1830,
    when: "5 July 1830",
    title: "France takes Algiers",
    place: "Sidi Fredj and Algiers",
    at: [36.76, 2.85],
    era: "colonial",
    themes: ["resistance", "states"],
    photo: "f132765581",
    alt: "A French print of 1830 showing the fleet bombarding Algiers and troops storming the city",
    summary:
      "A French army landed at Sidi Fredj on 14 June 1830. Three weeks later Dey Hussein surrendered Algiers.",
    body: [
      "About 37,000 soldiers landed west of Algiers, beat the dey's army at Staouéli and took the Emperor's Fort above the city. On 5 July Hussein Dey signed the surrender and left for exile.",
      "France seized the Regency's treasury and began a conquest of the whole country that would take more than forty years.",
    ],
    people: [
      { name: "Hussein Dey", role: "Last dey of Algiers" },
      { name: "Louis de Bourmont", role: "French commander" },
    ],
  },
  {
    slug: "abdelkader",
    year: 1832,
    when: "1832 to 1847",
    title: "Emir Abdelkader's state and war",
    place: "Mascara and the west",
    at: [35.4, 0.14],
    era: "colonial",
    themes: ["resistance", "states"],
    photo: "f131532859",
    alt: "A 19th-century photograph of Emir Abdelkader standing in a white burnous",
    summary:
      "Chosen as leader near Mascara at 24, Abdelkader built a state with its own army, taxes and courts, and fought France for fifteen years.",
    body: [
      "The tribes of the west chose Abdelkader as emir in 1832. The Treaty of the Tafna in 1837 recognised his rule over most of the interior, until war resumed in 1839.",
      "France's scorched-earth campaigns took his mobile capital, the smala, in 1843, and he surrendered on 23 December 1847. Freed in 1852, he lived in Damascus, where in 1860 he sheltered thousands of Christians during riots. His remains came home in 1966.",
    ],
    people: [
      { name: "Emir Abdelkader", role: "Leader of the resistance, 1808 to 1883" },
      { name: "Thomas Robert Bugeaud", role: "French governor general" },
    ],
  },
  {
    slug: "constantine-1837",
    year: 1837,
    when: "13 October 1837",
    title: "The fall of Constantine",
    place: "Constantine",
    at: [36.365, 6.615],
    era: "colonial",
    themes: ["resistance", "cities"],
    photo: "f32982222",
    alt: "An iron bridge across the deep Rhumel gorge in Constantine, photographed around 1900",
    summary:
      "Ahmed Bey's city on its gorge beat back a French attack in 1836, then fell to a second siege a year later.",
    body: [
      "Constantine sits on a rock ringed by the Rhumel gorge. Ahmed Bey, the last bey of Constantine, held it against a first French assault in November 1836.",
      "A larger army breached the walls on 13 October 1837 after a week of shelling. Ahmed Bey fought on in the Aurès until 1848.",
    ],
    people: [{ name: "Ahmed Bey", role: "Last bey of Constantine" }],
  },
  {
    slug: "fatma-nsoumer",
    year: 1857,
    when: "July 1857",
    title: "Lalla Fatma N'Soumer is captured",
    place: "Kabylia",
    at: [36.5, 4.3],
    era: "colonial",
    themes: ["resistance"],
    summary:
      "A scholar's daughter from Kabylia, Lalla Fatma N'Soumer led the defence of the Djurdjura mountains against the French army.",
    body: [
      "From the early 1850s she organised villages and fighters in Kabylia, alongside Cherif Boubaghla, and won several battles against French columns.",
      "Marshal Randon's army took the Djurdjura in 1857 and captured her in July. She died in detention in 1863, aged about 33.",
    ],
    people: [
      { name: "Lalla Fatma N'Soumer", role: "Leader of the Kabyle resistance" },
      { name: "Cherif Boubaghla", role: "Resistance leader" },
    ],
  },
  {
    slug: "mokrani",
    year: 1871,
    when: "March 1871",
    title: "The Mokrani revolt",
    place: "Medjana and Kabylia",
    at: [36.07, 4.76],
    era: "colonial",
    themes: ["resistance"],
    summary:
      "Cheikh El Mokrani and Cheikh Aheddad raised a third of the country in the largest revolt since the conquest.",
    body: [
      "Cheikh El Mokrani rose in March 1871, and in April the Rahmaniyya brotherhood under Cheikh Aheddad called its followers to join. El Mokrani was killed in battle on 5 May.",
      "The revolt was crushed by the end of the year. France seized hundreds of thousands of hectares and deported leaders to New Caledonia.",
    ],
    people: [
      { name: "Cheikh El Mokrani", role: "Leader of the revolt" },
      { name: "Cheikh Aheddad", role: "Head of the Rahmaniyya brotherhood" },
    ],
  },
  {
    slug: "star-of-north-africa",
    year: 1926,
    when: "1926",
    title: "The North African Star",
    place: "Paris, among Algerian workers",
    era: "colonial",
    themes: ["independence"],
    summary:
      "Founded among North African workers in Paris, the Étoile Nord-Africaine was the first party to demand Algeria's independence.",
    body: [
      "Under Messali Hadj, the Star called openly for independence. France banned it in 1929 and again in 1937.",
      "Messali founded the Algerian People's Party (PPA) in 1937. Its members later founded the FLN.",
    ],
    people: [{ name: "Messali Hadj", role: "Nationalist leader" }],
  },
  {
    slug: "ulama",
    year: 1931,
    when: "5 May 1931",
    title: "The Association of Algerian Muslim Ulama",
    place: "Algiers and Constantine",
    at: [36.37, 6.6],
    era: "colonial",
    themes: ["faith", "independence"],
    summary:
      "Abdelhamid Ben Badis and his fellow scholars opened schools to teach Arabic and Islam, and gave the nation a creed.",
    body: [
      "Ben Badis, a teacher from Constantine, led the association from its founding. Its schools, newspapers and circles spread across the country.",
      "Its motto was \"Islam is my religion, Arabic is my language, Algeria is my homeland\". Ben Badis died on 16 April 1940, now kept as Knowledge Day.",
    ],
    people: [
      { name: "Abdelhamid Ben Badis", role: "President of the association" },
      { name: "Bachir El Ibrahimi", role: "His successor" },
    ],
  },
  {
    slug: "may-1945",
    year: 1945,
    when: "8 May 1945",
    title: "The massacres of Sétif, Guelma and Kherrata",
    place: "Sétif, Guelma and Kherrata",
    at: [36.19, 5.41],
    era: "colonial",
    themes: ["resistance", "independence"],
    summary:
      "On the day the war ended in Europe, a march for independence in Sétif turned into weeks of killing by the army, police and settler militias.",
    body: [
      "Marchers in Sétif carried the green and white flag. A police officer shot a young scout, Bouzid Saal, and riots followed in which more than a hundred Europeans were killed.",
      "The repression that followed killed thousands of Algerians. Estimates range from about 1,500, the French official figure, to 45,000, the Algerian official figure. Many nationalists date their turn to armed struggle from that May.",
    ],
    people: [{ name: "Bouzid Saal", role: "The scout shot in Sétif" }],
  },

  // War of Independence
  {
    slug: "november-1954",
    year: 1954,
    when: "1 November 1954",
    title: "The revolution begins",
    place: "The Aurès and across the country",
    at: [35.4, 6.4],
    era: "war",
    themes: ["independence", "resistance"],
    photo: "f18816880",
    alt: "Algerian fighters, many of them women, carrying the national flag through the countryside",
    summary:
      "In the first hours of 1 November, the new National Liberation Front (FLN) struck targets across the country and called for independence.",
    body: [
      "Six leaders had planned the rising: Mostefa Ben Boulaïd, Larbi Ben M'hidi, Mourad Didouche, Mohamed Boudiaf, Rabah Bitat and Krim Belkacem. Their proclamation called for a sovereign Algerian state.",
      "The Aurès was the centre of the first fighting. The date is now Revolution Day, a national holiday.",
    ],
    people: [
      { name: "Mostefa Ben Boulaïd", role: "Leader in the Aurès" },
      { name: "Larbi Ben M'hidi", role: "Leader in the Oranie" },
      { name: "Krim Belkacem", role: "Leader in Kabylia" },
    ],
  },
  {
    slug: "august-1955",
    year: 1955,
    when: "20 August 1955",
    title: "The North Constantine offensive",
    place: "Skikda (Philippeville) and the north-east",
    at: [36.88, 6.9],
    era: "war",
    themes: ["independence", "resistance"],
    summary:
      "Zighoud Youcef led a mass rising around Skikda. Its brutal repression turned a revolt into a national war.",
    body: [
      "On 20 August 1955 fighters and villagers attacked towns and mines across the north of the Constantine region. Europeans and Algerians were killed.",
      "The army and settler militias answered with mass killings. Thousands of Algerians died, and many who had held back joined the FLN.",
    ],
    people: [{ name: "Zighoud Youcef", role: "Commander of the region" }],
  },
  {
    slug: "soummam",
    year: 1956,
    when: "20 August 1956",
    title: "The Soummam Congress",
    place: "Ifri, in the Soummam valley",
    at: [36.55, 4.6],
    era: "war",
    themes: ["independence", "states"],
    summary:
      "FLN leaders met in secret in a Kabyle village and gave the revolution its first structure and programme.",
    body: [
      "Abane Ramdane and Larbi Ben M'hidi led the congress at Ifri. It set up the six wilayas, a national council (CNRA) and an executive committee.",
      "It put political leaders over military ones and fighters inside the country over those outside, rules that caused bitter disputes later.",
    ],
    people: [
      { name: "Abane Ramdane", role: "Organiser of the congress" },
      { name: "Larbi Ben M'hidi", role: "Chair of the congress" },
    ],
  },
  {
    slug: "battle-of-algiers",
    year: 1957,
    when: "January to October 1957",
    title: "The Battle of Algiers",
    place: "The Casbah of Algiers",
    at: [36.786, 3.062],
    era: "war",
    themes: ["independence", "resistance"],
    summary:
      "Paratroopers took over Algiers to break the FLN's network in the Casbah, using mass arrests and torture.",
    body: [
      "General Massu's paratroopers were given police powers in January 1957 and broke a general strike. Larbi Ben M'hidi was captured in February and killed in custody in March.",
      "The last cell fell when Ali la Pointe, Hassiba Ben Bouali and others died in a blown-up hideout on 8 October. The use of torture became a scandal in France.",
    ],
    people: [
      { name: "Larbi Ben M'hidi", role: "FLN leader in Algiers" },
      { name: "Ali la Pointe", role: "FLN fighter" },
      { name: "Hassiba Ben Bouali", role: "FLN fighter" },
    ],
  },
  {
    slug: "gpra",
    year: 1958,
    when: "19 September 1958",
    title: "A provisional government in exile",
    place: "Cairo and Tunis",
    era: "war",
    themes: ["independence", "states"],
    summary:
      "The FLN named a Provisional Government of the Algerian Republic (GPRA), led by Ferhat Abbas, to speak for Algeria abroad.",
    body: [
      "Proclaimed in Cairo and based in Tunis, the GPRA was recognised by many Arab, Asian and communist states. It gave the FLN a government to negotiate with France.",
      "Benyoucef Benkhedda took over from Ferhat Abbas in 1961 and led it to the Évian talks.",
    ],
    people: [
      { name: "Ferhat Abbas", role: "First president of the GPRA" },
      { name: "Benyoucef Benkhedda", role: "Second president of the GPRA" },
    ],
  },
  {
    slug: "december-1960",
    year: 1960,
    when: "11 December 1960",
    title: "The December 1960 demonstrations",
    place: "Algiers and other cities",
    at: [36.74, 3.1],
    era: "war",
    themes: ["independence"],
    summary:
      "During de Gaulle's visit, crowds poured out of the Algiers neighbourhoods with the green and white flag.",
    body: [
      "Thousands of Algerians marched in Belcourt and other districts for independence. The army and police fired on the crowds, and more than a hundred people were killed in a few days.",
      "The marches showed the world that the FLN had the support of the cities, and the UN backed Algeria's right to self-determination that month.",
    ],
  },
  {
    slug: "october-1961",
    year: 1961,
    when: "17 October 1961",
    title: "The massacre of 17 October in Paris",
    place: "Paris",
    era: "war",
    themes: ["independence"],
    summary:
      "Paris police attacked a peaceful march of Algerians against a curfew. Many were beaten to death or thrown into the Seine.",
    body: [
      "Some 30,000 Algerians marched at the FLN's call against a curfew imposed on them alone. Police under prefect Maurice Papon arrested more than 11,000.",
      "The state denied the killings for decades. Historians' estimates of the dead range from several dozen to more than 200.",
    ],
  },
  {
    slug: "evian",
    year: 1962,
    when: "18 March 1962",
    title: "The Évian Accords",
    place: "Évian-les-Bains, France",
    era: "war",
    themes: ["independence"],
    summary:
      "France and the GPRA signed a ceasefire and a path to a vote on independence. The fighting stopped the next day.",
    body: [
      "Krim Belkacem led the Algerian side at Évian. The ceasefire came into force on 19 March 1962, now kept as Victory Day.",
      "The OAS, a French settler terror group, kept bombing and shooting for months, and most of the European population left for France that summer.",
    ],
    people: [{ name: "Krim Belkacem", role: "Head of the Algerian delegation" }],
  },
  {
    slug: "independence",
    year: 1962,
    when: "5 July 1962",
    title: "Independence",
    place: "Algiers and the whole country",
    at: [36.745, 3.07],
    era: "war",
    themes: ["independence"],
    photo: "f98125025",
    alt: "The Martyrs' Memorial in Algiers seen through orange trees and palms",
    summary:
      "In a referendum on 1 July, 99.72 percent voted for independence. It was proclaimed on 5 July, 132 years after the fall of Algiers.",
    body: [
      "France recognised the result on 3 July, and Algeria chose 5 July as its independence day, the anniversary of the 1830 surrender.",
      "The war had cost hundreds of thousands of Algerian lives. The Martyrs' Memorial, Maqam Echahid, was opened above Algiers in 1982 for the twentieth anniversary.",
    ],
  },

  // Independent Algeria
  {
    slug: "ben-bella",
    year: 1963,
    when: "September 1963",
    title: "The first constitution and president",
    place: "Algiers",
    at: [36.75, 3.04],
    era: "republic",
    themes: ["states"],
    summary:
      "After a summer of rivalry between FLN factions, Ahmed Ben Bella became the first president under a one-party constitution.",
    body: [
      "The constitution of September 1963 made the FLN the single party. Ben Bella launched self-management of the farms and factories left by departed settlers.",
      "That October a border war with Morocco, the Sand War, broke out over the region of Tindouf.",
    ],
    people: [{ name: "Ahmed Ben Bella", role: "President, 1963 to 1965" }],
  },
  {
    slug: "boumediene",
    year: 1965,
    when: "19 June 1965",
    title: "Boumediene takes power",
    place: "Algiers",
    at: [36.73, 3.02],
    era: "republic",
    themes: ["states"],
    summary:
      "Defence minister Houari Boumediene deposed Ben Bella and led the country until his death in 1978.",
    body: [
      "Boumediene ruled through a Revolutionary Council and pushed heavy industry, land reform and free schooling. Algeria became a leading voice of the non-aligned world.",
      "On 24 February 1971 he nationalised the gas fields and took a 51 percent share of the French oil companies, the foundation of the economy since.",
    ],
    people: [{ name: "Houari Boumediene", role: "President, 1965 to 1978" }],
  },
  {
    slug: "berber-spring",
    year: 1980,
    when: "April 1980",
    title: "The Berber Spring",
    place: "Tizi Ouzou",
    at: [36.71, 4.05],
    era: "republic",
    themes: ["resistance", "faith"],
    summary:
      "When a lecture on old Kabyle poetry was banned, students and workers in Kabylia struck for the Amazigh language and culture.",
    body: [
      "The authorities cancelled a talk by the writer Mouloud Mammeri at Tizi Ouzou in March 1980. Students occupied the university and strikes spread through Kabylia until a crackdown on 20 April.",
      "Tafsut Imazighen started a long movement. Tamazight became a national language in 2002 and an official language in 2016, and Yennayer, the Amazigh new year, has been a public holiday since 2018.",
    ],
    people: [{ name: "Mouloud Mammeri", role: "Writer and scholar of Tamazight" }],
  },
  {
    slug: "october-1988",
    year: 1988,
    when: "5 October 1988",
    title: "The October riots and a new constitution",
    place: "Algiers and other cities",
    at: [36.77, 3.0],
    era: "republic",
    themes: ["states"],
    summary:
      "Young people angry at shortages and joblessness rioted for a week. The army fired on crowds, and the one-party state ended within months.",
    body: [
      "Several hundred people were killed when the army put down the riots. President Chadli Bendjedid answered with reforms.",
      "The constitution of February 1989 allowed political parties, and dozens were founded, among them the Islamic Salvation Front (FIS).",
    ],
    people: [{ name: "Chadli Bendjedid", role: "President, 1979 to 1992" }],
  },
  {
    slug: "black-decade",
    year: 1992,
    when: "1992 to 2002",
    title: "The crisis of the 1990s",
    place: "Across northern Algeria",
    at: [36.5, 3.2],
    era: "republic",
    themes: ["states"],
    summary:
      "The army halted elections the FIS was set to win in January 1992. A decade of armed conflict followed between the state and Islamist groups.",
    body: [
      "President Mohamed Boudiaf, a founder of the FLN called back from exile, was assassinated in June 1992. Massacres of villagers, killings of journalists and writers, and state repression marked the years that followed.",
      "Estimates of the dead commonly run from 150,000 to 200,000. A Civil Concord law in 1999 and a Charter for Peace and National Reconciliation in 2005 offered amnesty to fighters who laid down their arms.",
    ],
    people: [{ name: "Mohamed Boudiaf", role: "Head of state, January to June 1992" }],
  },
  {
    slug: "hirak",
    year: 2019,
    when: "22 February 2019",
    title: "The Hirak",
    place: "Algiers, Blida and every large town",
    at: [36.47, 2.83],
    era: "republic",
    themes: ["independence"],
    photo: "f77231028",
    alt: "A dense crowd with Algerian flags filling a square in Blida in 2019",
    summary:
      "Millions marched every Friday against a fifth term for President Bouteflika. He resigned on 2 April 2019.",
    body: [
      "The marches began on 22 February 2019 and were peaceful, with flags, songs and street cleaning after each Friday. Students marched on Tuesdays.",
      "Abdelaziz Bouteflika, president since 1999, resigned on 2 April. The weekly marches went on until the Covid-19 pandemic halted them in March 2020.",
    ],
    people: [{ name: "Abdelaziz Bouteflika", role: "President, 1999 to 2019" }],
  },
  {
    slug: "djamaa-el-djazair",
    year: 2024,
    when: "25 February 2024",
    title: "The Great Mosque of Algiers opens",
    place: "Mohammadia, Algiers",
    at: [36.73, 3.14],
    era: "republic",
    themes: ["faith", "cities"],
    photo: "f146820712",
    alt: "The lit minaret of the Great Mosque of Algiers standing over the bay at night",
    summary:
      "Djamaa El Djazaïr, with the world's tallest minaret at 265 metres, was formally inaugurated on the bay of Algiers.",
    body: [
      "The mosque holds 120,000 worshippers across its prayer hall and courtyard, and its minaret has 43 floors with a museum of Algerian history and a viewing deck.",
      "It stands on the site of a former colonial seminary in Mohammadia, facing the city across the bay.",
    ],
  },
];

events.sort((a, b) => a.year - b.year);

export const eventBySlug = (slug: string) => events.find((e) => e.slug === slug);
export const eraById = (id: string) => eras.find((e) => e.id === id)!;
export const eventsInEra = (id: string) => events.filter((e) => e.era === id);

/** "202 BCE", "1830", "2.4 million years ago": the short year label for a row. */
export function yearLabel(year: number): string {
  if (year <= -100_000) {
    const m = -year / 1_000_000;
    return m >= 1 ? `${m} million years ago` : `${Math.round(-year / 1000)},000 years ago`;
  }
  if (year < 0) return `${(-year).toLocaleString("en-GB")} BCE`;
  return String(year);
}
