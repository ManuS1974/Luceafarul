export type DictionaryCategory = 'arhaic' | 'popular' | 'neologic';

export interface DictionaryEntry {
  term: string;
  category: DictionaryCategory;
  definition: string;
  source?: string;
}

const RAW_DICTIONARY_ENTRIES: DictionaryEntry[] = [
  {
    term: 'abstracție / abstract',
    category: 'neologic',
    definition: 'Noțiune sau reprezentare obținută prin desprinderea însușirilor esențiale de concret; în text, „seninătate abstractă” desemnează contemplația pură, impersonală a geniului.',
  },
  {
    term: 'acu-i acu',
    category: 'popular',
    definition: 'Expresie familiară care arată sosirea momentului decisiv, potrivit pentru a acționa („Ei, Cătălin, acu-i acu”).',
    source: 'str. 47',
  },
  {
    term: 'a împlé (se împle)',
    category: 'popular',
    definition: 'Variantă a verbului „a se umple” („De dorul lui și inima / Și sufletu-i se împle”).',
    source: 'str. 6',
  },
  {
    term: 'alegorie',
    category: 'neologic',
    definition: 'Construcție simbolică amplă ce traduce o idee filosofică în poveste; Eminescu definește „Luceafărul” drept o alegorie a condiției geniului.',
  },
  {
    term: 'amor',
    category: 'neologic',
    definition: 'Iubire, dragoste; folosit în poem atât cu nuanță patetică („crudul tău amor”), cât și ironică sau idilică („din bob în bob amorul”).',
    source: 'str. 37, 51',
  },
  {
    term: 'anamneză',
    category: 'neologic',
    definition: 'Readucere în memorie, reamintire a unei cunoașteri sau identități uitate; Demiurgul realizează o anamneză numindu-l pe astru „Hyperion”.',
  },
  {
    term: 'antinomie / antinomic',
    category: 'neologic',
    definition: 'Contradicție ireductibilă între două idei, principii sau lumi opuse (eternitate vs. efemeritate).',
  },
  {
    term: 'antiteză',
    category: 'neologic',
    definition: 'Procedeu stilistic și compozițional bazat pe punerea în contrast puternic a două personaje, stări, idei sau planuri ontologice.',
  },
  {
    term: 'apolinic',
    category: 'neologic',
    definition: 'Caracterizat prin echilibru, măsură, armonie și seninătate rațională (asociat zeului Apollo; opus dionisiacului).',
  },
  {
    term: 'aripe',
    category: 'arhaic',
    definition: 'Plural poetic pentru „aripi” („Creșteau / În cer a lui aripe”).',
    source: 'str. 65',
  },
  {
    term: 'ataraxie',
    category: 'neologic',
    definition: 'Stare filosofică de liniște sufletească deplină, detașare stoică și impasibilitate în fața tulburărilor și a deziluziilor lumii.',
  },
  {
    term: 'bată-i vina',
    category: 'popular',
    definition: 'Locuțiune cu nuanță glumeață, de mustrare afectuoasă sau admirație („De rumeni, bată-i vina”).',
    source: 'str. 46',
  },
  {
    term: 'băiat din flori',
    category: 'popular',
    definition: 'Expresie care desemnează un copil nelegitim, crescut fără o origine oficială cunoscută.',
    source: 'str. 45',
  },
  {
    term: 'bălai',
    category: 'popular',
    definition: 'Blond, cu părul de culoare deschisă, aurie-luminoasă („în părul tău bălai”).',
    source: 'str. 35, 93',
  },
  {
    term: 'boltă',
    category: 'arhaic',
    definition: 'Arcadă impunătoare a unui castel sau a cerului („Din umbra falnicelor bolți”).',
    source: 'str. 3',
  },
  {
    term: 'cămără (cămară)',
    category: 'arhaic',
    definition: 'Încăpere, cameră de locuit („Ca în cămara ta să vin”).',
    source: 'str. 20',
  },
  {
    term: 'chaos',
    category: 'neologic',
    definition: 'Grafie etimologică pentru „haos”: spațiul primordial nediferențiat, de dinaintea facerii lumii.',
    source: 'str. 29, 67, 74',
  },
  {
    term: 'chip de lut',
    category: 'popular',
    definition: 'Metaforă pentru ființa omenească trecătoare, fragilă, plăsmuită din țărână.',
    source: 'str. 97',
  },
  {
    term: 'copil de casă',
    category: 'arhaic',
    definition: 'Slujitor tânăr, paj la curtea unui domnitor sau împărat.',
    source: 'str. 44',
  },
  {
    term: 'cosmogonic',
    category: 'neologic',
    definition: 'Referitor la originea și formarea universului, a cosmosului (cosmogonie).',
  },
  {
    term: 'crezământ',
    category: 'popular',
    definition: 'Încredere, credință sinceră, statornicie („Dar dacă vrei cu crezământ”).',
    source: 'str. 40',
  },
  {
    term: '(de) pripas',
    category: 'popular',
    definition: 'Adunat de pe drumuri, fără rost sau căpătâi statornic; pripășit.',
    source: 'str. 45',
  },
  {
    term: 'deşert (deşerte)',
    category: 'arhaic',
    definition: 'Gol, zadarnic, lipsit de consistență și durabilitate („Deșerte idealuri”).',
    source: 'str. 77',
  },
  {
    term: 'demiurg',
    category: 'neologic',
    definition: 'Termen filosofic provenit din Platon, desemnând Creatorul și ordonatorul universului fizic.',
  },
  {
    term: '(din) bob în bob',
    category: 'popular',
    definition: 'Locuțiune cu sensul de „cu de-amănuntul, pas cu pas, pe îndelete”.',
    source: 'str. 51',
  },
  {
    term: 'dionisiac',
    category: 'neologic',
    definition: 'Impulsiv, pasional, tumultuos, răzvrătit împotriva limitelor (asociat zeului Dionysos; opus apolinicului).',
  },
  {
    term: 'dor',
    category: 'popular',
    definition: 'Sentiment complex, intraductibil exact, care îmbină iubirea, melancolia, nostalgia și aspirația arzătoare.',
    source: 'str. 6, 50, 68',
  },
  {
    term: 'a dura (durează)',
    category: 'arhaic',
    definition: 'A clădi, a zidi, a înălța ceva trainic (aici folosit ironic: „durează-n vânt” = clădesc iluzii).',
    source: 'str. 77',
  },
  {
    term: 'efemer / efemeritate',
    category: 'neologic',
    definition: 'Trecător, vremelnic, de scurtă durată; condiția perisabilă a muritorilor.',
  },
  {
    term: 'exegeză',
    category: 'neologic',
    definition: 'Interpretare riguroasă, aprofundată a unui text literar sau filosofic.',
  },
  {
    term: 'falnic',
    category: 'arhaic',
    definition: 'Măreț, impunător, trufaș, înalt („Din umbra falnicelor bolți”).',
    source: 'str. 3',
  },
  {
    term: 'firmament',
    category: 'neologic',
    definition: 'Bolta cerească, cerul înstelat.',
  },
  {
    term: 'a furişa (se furişează)',
    category: 'popular',
    definition: 'A se strecura pe tăcute, pe nesimțite, cu viclenie.',
    source: 'str. 46',
  },
  {
    term: 'genune',
    category: 'arhaic',
    definition: 'Abis, prăpastie cosmică adâncă și nemărginită („Hyperion, ce din genuni / Răsai”).',
    source: 'str. 75',
  },
  {
    term: 'giulgi',
    category: 'arhaic',
    definition: 'Pânză subțire, manta sau văl de înmormântare („Un vânăt giulgi”, „Din negru giulgi”).',
    source: 'str. 17, 31',
  },
  {
    term: 'guraliv',
    category: 'popular',
    definition: 'Vorbeț, care vorbește mult, adesea ușuratic („Și guraliv și de nimic”).',
    source: 'str. 57',
  },
  {
    term: 'hermeneutică',
    category: 'neologic',
    definition: 'Arta și metoda interpretării sensurilor profunde ale textelor literare, filosofice sau sacre.',
  },
  {
    term: 'himeric',
    category: 'neologic',
    definition: 'Straniu, ireal, fantastic, care pare plăsmuit din vis sau închipuire („Lucesc adânc himeric”).',
    source: 'str. 32',
  },
  {
    term: 'Hyperion',
    category: 'neologic',
    definition: 'Nume mitologic grecesc (din „hyper-eon” — „cel care merge pe deasupra”), purtat de titanul care s-a răzvrătit împotriva lui Zeus.',
    source: 'str. 75, 81, 86',
  },
  {
    term: 'impasibilitate',
    category: 'neologic',
    definition: 'Lipsă de emoție vizibilă, calm rece, neclintire în fața suferinței sau a bucuriilor lumești.',
  },
  {
    term: 'imuabil',
    category: 'neologic',
    definition: 'Neschimbător, care rămâne mereu identic cu sine, neafectat de trecerea timpului.',
  },
  {
    term: 'înseriabil',
    category: 'neologic',
    definition: 'Care își pierde unicitatea și devine asemenea tuturor celorlalți dintr-o categorie sau serie.',
  },
  {
    term: 'înţelepciune',
    category: 'popular',
    definition: 'Cunoaștere adâncă a vieții și a lumii, dreaptă judecată; unul dintre darurile oferite de Demiurg.',
    source: 'str. 81',
  },
  {
    term: 'letargie',
    category: 'neologic',
    definition: 'Stare de somnolență adâncă, de amorțire sau de iluzie (ex. „letargia îndrăgostirii”).',
  },
  {
    term: 'luceafăr',
    category: 'popular',
    definition: 'Denumirea planetei Venus, prima stea luminoasă vizibilă seara sau în zori.',
    source: 'str. 3',
  },
  {
    term: 'luminiş',
    category: 'popular',
    definition: 'Rază de lumină limpede, strălucire răspândită („Și din oglindă luminiș”).',
    source: 'str. 10',
  },
  {
    term: 'mărgéan (mărgean)',
    category: 'arhaic',
    definition: 'Coral roșu sau roz folosit ca podoabă în basme („palate de mărgean”).',
    source: 'str. 22',
  },
  {
    term: 'marmoreu',
    category: 'neologic',
    definition: 'De marmură; alb, rece și sculptat ca marmura („Marmoreele brațe”).',
    source: 'str. 31',
  },
  {
    term: 'mesean',
    category: 'popular',
    definition: 'Oaspete așezat la masă, participant la un ospăț („Mesenilor la masă”).',
    source: 'str. 44',
  },
  {
    term: 'metamorfoză',
    category: 'neologic',
    definition: 'Transformare, preschimbare a înfățișării sau a naturii unei ființe (cele două întrupări ale Luceafărului).',
  },
  {
    term: 'mreajă',
    category: 'arhaic',
    definition: 'Plasă, țesătură fină sau capcană fermecată („O mreajă de văpaie”).',
    source: 'str. 8',
  },
  {
    term: 'mumă',
    category: 'arhaic',
    definition: 'Variantă pentru „mamă” („Și mumă-mea e marea”).',
    source: 'str. 19, 33',
  },
  {
    term: 'mundan',
    category: 'neologic',
    definition: 'Lumesc, pământesc, aparținând existenței obișnuite, trecătoare.',
  },
  {
    term: 'negrăit',
    category: 'arhaic',
    definition: 'De nespus, care nu poate fi exprimat prin cuvinte („Și negrăit de dulce”).',
    source: 'str. 89',
  },
  {
    term: 'nimb',
    category: 'neologic',
    definition: 'Aureolă, cerc de lumină strălucitoare ce înconjoară o ființă divină sau astrală („al nemuririi nimb”).',
    source: 'str. 73',
  },
  {
    term: 'odor',
    category: 'arhaic',
    definition: 'Lucru sau ființă extrem de scumpă, prețioasă; apelativ de tandrețe („odorul meu nespus”).',
    source: 'str. 21, 34',
  },
  {
    term: 'oniric',
    category: 'neologic',
    definition: 'Care ține de vis, de lumea închipuirilor din timpul somnului.',
  },
  {
    term: 'ontologic',
    category: 'neologic',
    definition: 'Care privește ființa, esența și modul fundamental de existență al lucrurilor și al lumilor.',
  },
  {
    term: 'orizon',
    category: 'arhaic',
    definition: 'Variantă poetică pentru „orizont” („Dă orizon nemărginit”).',
    source: 'str. 58',
  },
  {
    term: 'oximoron',
    category: 'neologic',
    definition: 'Figură de stil care asociază doi termeni cu sensuri contradictorii („un mort frumos cu ochii vii”, „recile scântei”).',
  },
  {
    term: 'paj',
    category: 'neologic',
    definition: 'Tânăr de la curtea nobiliară sau împărătească, însărcinat cu servicii ceremoniale.',
    source: 'str. 45',
  },
  {
    term: 'patimă',
    category: 'arhaic',
    definition: 'Pasiune puternică, dorință arzătoare sau suferință sufletească („Ca două patimi fără saț”).',
    source: 'str. 32, 90',
  },
  {
    term: 'perisabil / perisabilitate',
    category: 'neologic',
    definition: 'Supus morții și pieirii, lipsit de statornicie în timp.',
  },
  {
    term: 'a petrece',
    category: 'arhaic',
    definition: 'Verb cu sensul de „a însoți, a călăuzi” („Norocul vă petrece”).',
    source: 'str. 98',
  },
  {
    term: 'polifonie',
    category: 'neologic',
    definition: 'Împletire a mai multor voci sau perspective distincte în același text literar.',
  },
  {
    term: 'prigonire',
    category: 'arhaic',
    definition: 'Împotrivire, lovitură potrivnică, hărțuire a sorții („Și prigoniri de soarte”).',
    source: 'str. 78',
  },
  {
    term: 'repaos',
    category: 'neologic',
    definition: 'Variantă pentru „repaus”: odihnă veșnică, liniște supremă, neființă primordială.',
    source: 'str. 74',
  },
  {
    term: 'rumen',
    category: 'popular',
    definition: 'Roșu aprins, îmbujorat, strălucitor („rumene văpăi”, „obrăjei ca doi bujori / De rumeni”).',
    source: 'str. 29, 46',
  },
  {
    term: 'sára',
    category: 'popular',
    definition: 'Variantă regională pentru „seară” („În orişicare sară”, „Căci este sara-n asfinţit”).',
    source: 'str. 7, 87',
  },
  {
    term: 'saţ',
    category: 'arhaic',
    definition: 'Saturație, îndestulare, măsură împlinită („fără saț” = nesățios, nemărginit).',
    source: 'str. 32',
  },
  {
    term: 'sferă',
    category: 'neologic',
    definition: 'Plan, domeniu, lume sau orbită cerească superioară („Din sfera mea venii cu greu”).',
    source: 'str. 19, 33',
  },
  {
    term: 'sincretism',
    category: 'neologic',
    definition: 'Îmbinare armonioasă a mai multor elemente, registre sau arte diferite în aceeași operă.',
  },
  {
    term: 'soarte',
    category: 'arhaic',
    definition: 'Variantă pentru „soartă”, destin („Dar dă-mi o altă soarte”).',
    source: 'str. 72, 78',
  },
  {
    term: 'stepă',
    category: 'neologic',
    definition: 'Câmpie întinsă, uscată și lipsită de păduri; imagine a pustietății sufletești.',
    source: 'str. 62',
  },
  {
    term: 'stoicism',
    category: 'neologic',
    definition: 'Atitudine filosofică de stăpânire de sine, răbdare și detașare senină în fața sorții.',
  },
  {
    term: 'străveziu',
    category: 'arhaic',
    definition: 'Transparent, limpede, palid ca lumina filtrată („umbra feței străvezii”).',
    source: 'str. 18',
  },
  {
    term: 'şăgalnic',
    category: 'popular',
    definition: 'Glumeț, vesel, zburdalnic, plin de cochetărie și umor.',
  },
  {
    term: 'teluric',
    category: 'neologic',
    definition: 'Care aparține pământului, planului terestru și material (opus cosmicului/celestului).',
  },
  {
    term: 'toiag',
    category: 'arhaic',
    definition: 'Baston de conducător, sceptru simbolic („Un toiag / Încununat cu trestii”).',
    source: 'str. 16',
  },
  {
    term: 'a transcende',
    category: 'neologic',
    definition: 'A depăși o limită, o stare sau o condiție omenească obișnuită.',
  },
  {
    term: 'ungher',
    category: 'popular',
    definition: 'Colț retras al unei încăperi („Într-un ungher degrabă”).',
    source: 'str. 48',
  },
  {
    term: 'vanitas vanitatum',
    category: 'neologic',
    definition: 'Locuțiune latină („deșertăciunea deșertăciunilor”) evocând zădărnicia lucrurilor lumești și trecătoare.',
  },
  {
    term: 'văpaie',
    category: 'arhaic',
    definition: 'Flacără mare, lumină fierbinte și strălucitoare („O mreajă de văpaie”, „rumene văpăi”).',
    source: 'str. 8, 29',
  },
  {
    term: 'vânăt',
    category: 'popular',
    definition: 'De culoare albastru-închis spre violet sau plumburiu („Un vânăt giulgi”).',
    source: 'str. 17',
  },
  {
    term: 'vecinicie (veşnicie)',
    category: 'arhaic',
    definition: 'Sinonim pentru „veșnicie”, eternitate fără început și fără sfârșit.',
    source: 'str. 42, 71, 79',
  },
  {
    term: 'voievod',
    category: 'arhaic',
    definition: 'Domnitor, conducător de oști și stăpânitor în Evul Mediu românesc („Părea un tânăr voievod”).',
    source: 'str. 17',
  },
  {
    term: 'vremelnicie',
    category: 'arhaic',
    definition: 'Caracterul trecător, schimbător și pieritor al vieții omenești.',
  },
];

// Return the central word key used for alphabetical sorting:
// - ignores leading infinitive marker "a " on verbs (e.g., "a furişa" -> "furişa")
// - ignores leading parenthetical preposition on expressions (e.g., "(de) pripas" -> "pripas")
export function getDictionarySortKey(term: string): string {
  return term
    .trim()
    .replace(/^\([^)]*\)\s*/, '')
    .replace(/^a\s+/i, '')
    .trim();
}

export function getDictionaryLetter(term: string): string {
  return getDictionarySortKey(term)
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .charAt(0)
    .toUpperCase();
}

export const DICTIONARY_ENTRIES: DictionaryEntry[] = [...RAW_DICTIONARY_ENTRIES].sort((a, b) =>
  getDictionarySortKey(a.term).localeCompare(getDictionarySortKey(b.term), 'ro', {
    sensitivity: 'base',
  })
);

export function getDictionaryAnchorId(term: string): string {
  const slug = term
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
  return `dict-${slug}`;
}
