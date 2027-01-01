export type GameId =
  | 'cine-a-zis'
  | 'zbor-cosmic'
  | 'vanatoare-rime'
  | 'memorie-astrala'
  | 'chat-castel'
  | 'ghicitori-sferelor';

export interface GameMeta {
  id: GameId;
  number: string;
  title: string;
  rules: string[];
}

export const GAMES_CATALOG: GameMeta[] = [
  {
    id: 'cine-a-zis',
    number: '01',
    title: 'Cătălin vs. Hyperion: Cine a zis?',
    rules: [
      'Citește replica rostită în poem și alege rolul liric care a pronunțat-o.',
      'Primești puncte bonus pentru serii de răspunsuri corecte la rând și comentarii scurte.',
      'Treci între replici cu butoanele-săgeată (← / →) din colțurile opuse. Fiecare partidă extrage 12 replici din cele 24.',
    ],
  },
  {
    id: 'zbor-cosmic',
    number: '02',
    title: 'Zborul spre Demiurg: Labirintul Sferelor',
    rules: [
      'Ghidează Luceafărul exclusiv prin săgețile tastaturii (sau WASD) ori prin butoanele direcționale ▲ ▼ ◄ ► — fără click pe căsuțele tablei.',
      'Colectează toate cele 5 scântei ale nemuririi înainte de a intra pe Tronul Demiurgului.',
      'Ocolește capcanele pământești (ai 3 vieți); fiecare reluare deschide una dintre cele 6 hărți cosmice.',
    ],
  },
  {
    id: 'vanatoare-rime',
    number: '03',
    title: 'Vânătoarea de rime: Atelierul Poetului',
    rules: [
      'Completează cuvântul lipsă din fiecare catren alegând varianta potrivită cu ritmul și rima poemului.',
      'Variantele greșite dezvăluie o glumă de atelier și îți permit să încerci din nou până găsești rima autentică.',
      'Navighezi între catrene prin săgețile ← / →. Fiecare partidă extrage 10 catrene din cele 16 și contorizează reușitele din prima încercare.',
    ],
  },
  {
    id: 'memorie-astrala',
    number: '04',
    title: 'Memorie Astrală: Perechile Poemului',
    rules: [
      'Întoarce câte două cartonașe pe tură pentru a descoperi toate cele 6 perechi de pe tablă.',
      'Atenție: cartonașele pereche pot fi identice (același text) sau doar înrudite ca sens în universul operei!',
      'Încearcă să închei tabla din cât mai puține mutări din setul extins de 12 perechi posibile.',
    ],
  },
  {
    id: 'chat-castel',
    number: '05',
    title: 'Chat din Castel: Cine dă seen?',
    rules: [
      'Citește mesajul primit (parodie declarată) și alege răspunsul fidel firului poemului.',
      'Fiecare răspuns corect aduce +10 puncte (și bonus la serii de 3+).',
      'Schimbă mesajele folosind doar săgețile ← / →. Fiecare partidă extrage 10 scenarii din cele 20.',
    ],
  },
  {
    id: 'ghicitori-sferelor',
    number: '06',
    title: 'Ghicitori cu vibe cosmic: Îți pică fisa?',
    rules: [
      'Citește primul indiciu și alege răspunsul corect pentru +10 puncte.',
      'Dacă ai dubii, poți cere al 2-lea indiciu, dar ghicitoarea va valora +5 puncte.',
      'Poți reveni sau avansa între ghicitori cu săgețile ← / →. Fiecare partidă extrage 10 ghicitori din cele 20.',
    ],
  },
];

export const GAME_COMPLIMENTS: string[] = [
  'Vibe de Hyperion!',
  'Duce al Sferelor!',
  'Zero emoții, 100% geniu!',
  'Baronul Rimelor!',
  'Ai rupt bolta cerească!',
  'Contele de Aur!',
  'Flex astral curat!',
  'Cavalerul Mărețului Vis!',
  'Respect maxim, boss!',
  'Coroana Metaforei!',
  'Legendă vie!',
  'Logofătul Luminii!',
  'Nu dai seen, dai gol!',
  'Voievodul Versului!',
  'Aura +1000!',
  'Lordul Ferestrei!',
  'GOAT pe „Luceafărul”!',
  'Top tier pe rime!',
  'Slay de Tabloul IV!',
  'Blană pe versuri!',
  'Big brain cosmic!',
  'Sceptrul e al tău!',
];

export const GAME_FAIL_REACTIONS: string[] = [
  'Ups, ai dat fail pe un vers!',
  'Luceafărul a clipit dezamăgit!',
  'Aproape! Mai bagă o fisă cosmică!',
  'Ai dat miss — resetăm vibe-ul!',
  'Cătălin râde pe ascuns, revii tu!',
  'Te-ai pierdut un pic în negură!',
  'O secundă de lag astral!',
  'Plot twist: răspunsul era altul!',
  'Îți scapă raza printre degete!',
  'Demiurgul zice: mai încearcă!',
  'Fail simpatic, nu te lăsa!',
  'Ai atins steaua greșită!',
];

export type SpeakerRole = 'Cătălin' | 'Cătălina' | 'Luceafărul' | 'Demiurgul';

export interface QuoteDuelQuestion {
  id: string;
  quote: string;
  speaker: SpeakerRole;
  wrongQuip: Record<SpeakerRole, string>;
  rightNote: string;
}

export const QUOTE_DUEL_BANK: QuoteDuelQuestion[] = [
  {
    id: 'q1',
    quote: '„— Ce voi? Aş vrea să nu mai stai / Pe gânduri totdeauna, / Să râzi mai bine şi să-mi dai / O gură, numai una.”',
    speaker: 'Cătălin',
    wrongQuip: {
      Cătălin: '',
      Cătălina: 'Cătălina îl respinge la început pe paj; replica îi aparține băiatului îndrăzneț.',
      Luceafărul: 'Astrul cere jertfă și nemurire, nu „o gură, numai una” în glumă!',
      Demiurgul: 'Stăpânul eternității nu glumește prin ungherele palatului.',
    },
    rightNote: 'Cătălin o ispitește jucăuș pe Cătălina în Tabloul III (str. 49).',
  },
  {
    id: 'q2',
    quote: '„— Dacă nu ştii, ţi-aş arăta / Din bob în bob amorul, / Ci numai nu te mânia, / Ci stai cu binişorul.”',
    speaker: 'Cătălin',
    wrongQuip: {
      Cătălin: '',
      Cătălina: 'Ea ascultă mirată lecția de iubire lumească, nu o predă!',
      Luceafărul: 'Luceafărul vorbește solemn despre sfere și vecinicie, nu „din bob în bob”.',
      Demiurgul: 'Demiurgul rostește legi cosmice, nu lecții de cochetărie.',
    },
    rightNote: 'Pajul îi explică fetei iubirea omenească pas cu pas (str. 51).',
  },
  {
    id: 'q3',
    quote: '„Şi ca să-ţi fie pe deplin / Iubirea cunoscută, / Când sărutându-te mă-nclin, / Tu iarăşi mă sărută.”',
    speaker: 'Cătălin',
    wrongQuip: {
      Cătălin: '',
      Cătălina: 'Cătălina abia învață jocul; cel care dictează regulile sărutului e pajul.',
      Luceafărul: 'Astrul rămâne rece și nemuritor; nu inițiază un joc pământean de sărutări.',
      Demiurgul: 'Creatorul lumilor nu dă asemenea îndemnuri amoroase!',
    },
    rightNote: 'Cătălin își încheie „lecția” de dragoste lumească (str. 55).',
  },
  {
    id: 'q4',
    quote: '„— Tu eşti copilă, asta e... / Hai ş-om fugi în lume, / Doar ni s-or pierde urmele / Şi nu ne-or şti de nume,”',
    speaker: 'Cătălin',
    wrongQuip: {
      Cătălin: '',
      Cătălina: 'Cătălina încă suspină după Luceafăr; Cătălin îi propune fuga.',
      Luceafărul: 'Astrul îi oferă ceruri și palate de mărgean, nu fuga anonimă în lume.',
      Demiurgul: 'Demiurgul nu își părăsește tronul cosmic ca să fugă prin pădure.',
    },
    rightNote: 'Cătălin îi propune fetei evadarea într-o idilă simplă, pământeană (str. 63).',
  },
  {
    id: 'q5',
    quote: '„Căci amândoi vom fi cuminţi, / Vom fi voioşi şi teferi, / Vei pierde dorul de părinţi / Şi visul de luceferi.”',
    speaker: 'Cătălin',
    wrongQuip: {
      Cătălin: '',
      Cătălina: 'Tocmai ea poartă încă „visul de luceferi”; celălalt vrea să i-l vindece.',
      Luceafărul: 'Luceafărul n-ar îndemna-o niciodată să uite „visul de luceferi”!',
      Demiurgul: 'Nu Demiurgul promite trai tihnit departe de părinți.',
    },
    rightNote: 'Pajul îi făgăduiește o fericire calmă și pământească (str. 64).',
  },
  {
    id: 'q6',
    quote: '„— O, lasă-mi capul meu pe sân, / Iubito, să se culce / Sub raza ochiului senin / Şi negrăit de dulce;”',
    speaker: 'Cătălin',
    wrongQuip: {
      Cătălin: '',
      Cătălina: 'El i se adresează ei cu „iubito” sub teiul înflorit din Tabloul V.',
      Luceafărul: 'În Tabloul V, Luceafărul privește de sus scena îndrăgostiților, fără să coboare.',
      Demiurgul: 'Demiurgul a rămas în absolutul său, departe de crângul cu tei.',
    },
    rightNote: 'Cătălin își rostește declarația plină de farmec sub tei, în Tabloul V (str. 89).',
  },
  {
    id: 'q7',
    quote: '„- O, dulce-al nopţii mele domn, / De ce nu vii tu? Vină!”',
    speaker: 'Cătălina',
    wrongQuip: {
      Cătălin: 'Cătălin n-ar numi pe nimeni „dulce-al nopții mele domn”.',
      Cătălina: '',
      Luceafărul: 'Astrul este cel chemat prin aceste versuri, nu cel care le rostește.',
      Demiurgul: 'Demiurgul stăpânește eternitatea, nu suspină în somn chemând un astru.',
    },
    rightNote: 'Fata de împărat își cheamă iubitul astral în vis (str. 12).',
  },
  {
    id: 'q8',
    quote: '„— O, eşti frumos, cum numa-n vis / Un înger se arată, / Dară pe calea ce-ai deschis / N-oi merge niciodată;”',
    speaker: 'Cătălina',
    wrongQuip: {
      Cătălin: 'Pajul nu admiră angelic Luceafărul și nici nu primește o cale astrală.',
      Cătălina: '',
      Luceafărul: 'Astrul îi întinde mâna spre lumea sa; răspunsul de refuz vine de la ea.',
      Demiurgul: 'Demiurgul nu refuză un înger apărut în vis.',
    },
    rightNote: 'Cătălina respinge prima chemare a Luceafărului întrupat ca înger (str. 23).',
  },
  {
    id: 'q9',
    quote: '„— Nu caut vorbe pe ales, / Nici ştiu cum aş începe - / Deşi vorbeşti pe înţeles, / Eu nu te pot pricepe;”',
    speaker: 'Cătălina',
    wrongQuip: {
      Cătălin: 'Cătălin ar fi zis ceva scurt și șugubăț, fără reflecții asupra neputinței de a înțelege.',
      Cătălina: '',
      Luceafărul: 'Tocmai el vorbește „pe înțeles”, dar nu poate fi pătruns de mintea muritoare.',
      Demiurgul: 'Demiurgul este chiar rațiunea supremă a universului — nu spune că nu pricepe!',
    },
    rightNote: 'Fata mărturisește prăpastia de cunoaștere dintre ea și geniu (str. 39).',
  },
  {
    id: 'q10',
    quote: '„— Dar nici nu ştiu măcar ce-mi ceri, / Dă-mi pace, fugi departe - / O, de luceafărul din cer / M-a prins un dor de moarte.”',
    speaker: 'Cătălina',
    wrongQuip: {
      Cătălin: 'Cătălin este cel căruia i se cere să plece („dă-mi pace, fugi departe”).',
      Cătălina: '',
      Luceafărul: 'El nu are cum să fie cuprins de dor după „luceafărul din cer”!',
      Demiurgul: 'Demiurgul nu îi alungă pe îndrăgostiții castelului.',
    },
    rightNote: 'Cătălina îl respinge inițial pe Cătălin, mărturisindu-și dorul de astru (str. 50).',
  },
  {
    id: 'q11',
    quote: '„— Încă de mic / Te cunoşteam pe tine, / Şi guraliv şi de nimic, / Te-ai potrivi cu mine...”',
    speaker: 'Cătălina',
    wrongQuip: {
      Cătălin: 'Chiar dacă i se potrivește portretul, nu el rostește această replică.',
      Cătălina: '',
      Luceafărul: 'Astrul n-a crescut „de mic” prin odăile curții împărătești!',
      Demiurgul: 'Nimeni nu l-ar numi pe Demiurg „guraliv și de nimic”.',
    },
    rightNote: 'Fata recunoaște cu luciditate și duioșie asemănarea cu Cătălin (str. 57).',
  },
  {
    id: 'q12',
    quote: '„— Cobori în jos, luceafăr blând, / Alunecând pe-o rază, / Pătrunde-n codru şi în gând, / Norocu-mi luminează!”',
    speaker: 'Cătălina',
    wrongQuip: {
      Cătălin: 'Cătălin este deja alături de ea sub tei; nu invocă Luceafărul.',
      Cătălina: '',
      Luceafărul: 'Astrul ascultă de sus chemarea, dar fata o rostește în codru.',
      Demiurgul: 'Creatorul nu invocă raze ca să-și lumineze norocul!',
    },
    rightNote: 'A treia și ultima chemare rostită de Cătălina în codru, în Tabloul V (str. 95).',
  },
  {
    id: 'q13',
    quote: '„— Din sfera mea venii cu greu / Ca să-ţi urmez chemarea, / Iar cerul este tatăl meu / Şi mumă-mea e marea.”',
    speaker: 'Luceafărul',
    wrongQuip: {
      Cătălin: 'Cătălin este „băiat din flori și de pripas”, nicidecum fiu al cerului și al mării!',
      Cătălina: 'Fata este muritoare din „rude mari împărătești”, nu fiică a cerului.',
      Luceafărul: '',
      Demiurgul: 'Demiurgul nu coboară în cămara fetei la chemarea ei.',
    },
    rightNote: 'Astrul își dezvăluie obârșia cosmică la prima întrupare angelică (str. 19).',
  },
  {
    id: 'q14',
    quote: '„Colo-n palate de mărgean / Te-oi duce veacuri multe, / Şi toată lumea-n ocean / De tine o s-asculte.”',
    speaker: 'Luceafărul',
    wrongQuip: {
      Cătălin: 'Cătălin o invită în crâng și în lume, nu în palate submarine de mărgean.',
      Cătălina: 'Ea ascultă oferta fantastică, nu o propune.',
      Luceafărul: '',
      Demiurgul: 'Demiurgul stăpânește întregul haos, nu oferă palate de mărgean unei fete.',
    },
    rightNote: 'Luceafărul o cheamă pe fată în împărăția eternă a apelor (str. 22).',
  },
  {
    id: 'q15',
    quote: '„— Dar cum ai vrea să mă cobor? / Au nu-nţelegi tu oare, / Cum că eu sunt nemuritor, / Şi tu eşti muritoare?”',
    speaker: 'Luceafărul',
    wrongQuip: {
      Cătălin: 'Pajul este la fel de muritor ca și ea!',
      Cătălina: 'Ea își dorește coborârea lui, fără a-i înțelege încă imposibilitatea.',
      Luceafărul: '',
      Demiurgul: 'Discuția are loc în odaia fetei, între ea și a doua întrupare a astrului.',
    },
    rightNote: 'Luceafărul îi explică fetei incompatibilitatea lor ontologică (str. 38).',
  },
  {
    id: 'q16',
    quote: '„Da, mă voi naşte din păcat, / Primind o altă lege; / Cu vecinicia sunt legat, / Ci voi să mă dezlege.”',
    speaker: 'Luceafărul',
    wrongQuip: {
      Cătălin: 'Cătălin n-are nicio legătură cu veșnicia pe care s-o rupă.',
      Cătălina: 'Fata este deja supusă legii pământești, nu trebuie să se nască din păcat.',
      Luceafărul: '',
      Demiurgul: 'Demiurgul este cel rugat să acorde dezlegarea, nu cel care o cere.',
    },
    rightNote: 'Hotărârea de sacrificiu a Luceafărului la capătul Tabloului II (str. 42).',
  },
  {
    id: 'q17',
    quote: '„Reia-mi al nemuririi nimb / Şi focul din privire, / Şi pentru toate dă-mi în schimb / O oră de iubire...”',
    speaker: 'Luceafărul',
    wrongQuip: {
      Cătălin: 'Pajul nu posedă „al nemuririi nimb” la care să renunțe.',
      Cătălina: 'Ea se află pe pământ, nu în haosul primordial din fața Tatălui.',
      Luceafărul: '',
      Demiurgul: 'Hyperion îi adresează această rugă fierbinte Demiurgului, nu invers.',
    },
    rightNote: 'Rugăciunea supremă a lui Hyperion către Demiurg în Tabloul IV (str. 73).',
  },
  {
    id: 'q18',
    quote: '„Trăind în cercul vostru strâmt / Norocul vă petrece, / Ci eu în lumea mea mă simt / Nemuritor şi rece.”',
    speaker: 'Luceafărul',
    wrongQuip: {
      Cătălin: 'Cătălin aparține chiar „cercului strâmt” și „norocului” pământean.',
      Cătălina: 'Ea a ales iubirea muritoare sub tei.',
      Luceafărul: '',
      Demiurgul: 'Sentința finală aparține lui Hyperion, întors pe bolta cerească.',
    },
    rightNote: 'Strofa finală a poemului, rostită de Luceafărul detașat și rece (str. 98).',
  },
  {
    id: 'q19',
    quote: '„— Hyperion, ce din genuni / Răsai c-o-ntreagă lume, / Nu cere semne şi minuni / Care n-au chip şi nume;”',
    speaker: 'Demiurgul',
    wrongQuip: {
      Cătălin: 'Cătălin nici nu știe că Luceafărul se numește Hyperion.',
      Cătălina: 'Fata îl cheamă cu „luceafăr blând”, nu îl mustră pe Hyperion.',
      Luceafărul: 'Aici tocmai i se vorbește lui Hyperion — el ascultă răspunsul.',
      Demiurgul: '',
    },
    rightNote: 'Demiurgul își începe răspunsul solemn către Hyperion (str. 75).',
  },
  {
    id: 'q20',
    quote: '„Tu vrei un om să te socoţi / Cu ei să te asameni? / Dar piară oamenii cu toţi, / S-ar naşte iarăşi oameni.”',
    speaker: 'Demiurgul',
    wrongQuip: {
      Cătălin: 'Cătălin e deja om și nu ar privi astfel condiția trecătoare a omenirii.',
      Cătălina: 'Nu fata judecă din perspectiva eternității specia umană.',
      Luceafărul: 'Hyperion este cel care dorește să devină om; glasul suprem îl oprește.',
      Demiurgul: '',
    },
    rightNote: 'Demiurgul arată efemeritatea oamenilor în fața legii cosmice (str. 76).',
  },
  {
    id: 'q21',
    quote: '„Ei doar au stele cu noroc / Şi prigoniri de soarte, / Noi nu avem nici timp, nici loc / Şi nu cunoaştem moarte.”',
    speaker: 'Demiurgul',
    wrongQuip: {
      Cătălin: 'Oamenii sunt cei cu „stele cu noroc” și soartă trecătoare.',
      Cătălina: 'Ea aparține timpului și locului, nu eternității fără moarte.',
      Luceafărul: 'Demiurgul rostește „Noi”, incluzându-l pe Hyperion în ordinea nemuririi.',
      Demiurgul: '',
    },
    rightNote: 'Demiurgul definește opoziția radicală dintre muritori și principiile eterne (str. 78).',
  },
  {
    id: 'q22',
    quote: '„Părând pe veci a răsări, / Din urmă moartea-l paşte, / Căci toţi se nasc spre a muri / Şi mor spre a se naşte.”',
    speaker: 'Demiurgul',
    wrongQuip: {
      Cătălin: 'Pajul trăiește clipa, nu meditează filosofic asupra ciclului nașterii și morții.',
      Cătălina: 'Nu fata îi ține această cuvântare metafizică lui Hyperion.',
      Luceafărul: 'Hyperion ascultă în tăcere revelația rostită de Tatăl ceresc.',
      Demiurgul: '',
    },
    rightNote: 'Meditația demiurgică asupra destinului ciclic al lumii muritoare (str. 80).',
  },
  {
    id: 'q23',
    quote: '„Îţi dau catarg lângă catarg, / Oştiri spre a străbate / Pământu-n lung şi marea-n larg, / Dar moartea nu se poate...”',
    speaker: 'Demiurgul',
    wrongQuip: {
      Cătălin: 'Singurele „oștiri” ale lui Cătălin sunt mesele de la curte!',
      Cătălina: 'Fata n-are nici flote, nici puterea să refuze moartea cuiva.',
      Luceafărul: 'Hyperion vrea o oră de iubire și moartea; celălalt îi oferă putere lumească.',
      Demiurgul: '',
    },
    rightNote: 'Demiurgul îi oferă gloria pământeană, dar refuză imposibila dezlegare de nemurire (str. 84).',
  },
  {
    id: 'q24',
    quote: '„Şi pentru cine vrei să mori? / Întoarce-te, te-ndreaptă / Spre-acel pământ rătăcitor / Şi vezi ce te aşteaptă.”',
    speaker: 'Demiurgul',
    wrongQuip: {
      Cătălin: 'Cătălin n-ar numi niciodată propria lume „pământ rătăcitor”.',
      Cătălina: 'Fata nu îl trimite din cer înapoi spre pământ!',
      Luceafărul: 'Acesta este îndemnul final primit de Hyperion înainte de a privi spre tei.',
      Demiurgul: '',
    },
    rightNote: 'Demiurgul își încheie cuvântarea invitându-l pe Hyperion să privească pământul (str. 85).',
  },
];

export interface RhymePuzzle {
  id: string;
  stanzaLines: [string, string, string, string];
  missingLineIndex: number; // 0-3
  answer: string;
  decoys: string[];
  explanation: string;
  funnyMistake: string;
}

export const RHYME_PUZZLES: RhymePuzzle[] = [
  {
    id: 'r1',
    stanzaLines: [
      'A fost odată ca-n poveşti,',
      'A fost ca niciodată.',
      'Din rude mari împărăteşti,',
      'O prea frumoasă [ ___ ].',
    ],
    missingLineIndex: 3,
    answer: 'fată',
    decoys: ['cucoană', 'ceată', 'fântână'],
    explanation: '„Fată” rimează cu „niciodată” (rimă încrucișată) și păstrează măsura de 7 silabe.',
    funnyMistake: '„O prea frumoasă cucoană” ar fi trimis basmul direct într-o comedie de Caragiale!',
  },
  {
    id: 'r2',
    stanzaLines: [
      'Şi era una la părinţi',
      'Şi mândră-n toate cele,',
      'Cum e Fecioara între sfinţi',
      'Şi luna între [ ___ ].',
    ],
    missingLineIndex: 3,
    answer: 'stele',
    decoys: ['mărgele', 'nuiele', 'rândunele'],
    explanation: '„Stele” închide rima încrucișată cu „cele” și sporește comparația astrală.',
    funnyMistake: 'Luna printre „mărgele” ar transforma bolta cerească într-o cutie cu bijuterii!',
  },
  {
    id: 'r3',
    stanzaLines: [
      'Din umbra falnicelor bolţi',
      'Ea pasul şi-l îndreaptă',
      'Lângă fereastră, unde-n colţ',
      'Luceafărul [ ___ ].',
    ],
    missingLineIndex: 3,
    answer: 'aşteaptă',
    decoys: ['se plimbă', 'doarme', 'clipeşte'],
    explanation: 'Verbul „aşteaptă” închide rima feminină cu „îndreaptă” și creează tensiunea contemplării.',
    funnyMistake: 'Dacă Luceafărul dormea în colț la fereastră, povestea s-ar fi încheiat la strofa 3!',
  },
  {
    id: 'r4',
    stanzaLines: [
      'Şi cât de viu s-aprinde el',
      'În orişicare sară,',
      'Spre umbra negrului castel',
      'Când ea o să-i [ ___ ].',
    ],
    missingLineIndex: 3,
    answer: 'apară',
    decoys: ['răsară', 'dispară', 'coboară'],
    explanation: '„Apară” rimează cu „sară” (formă populară veche pentru seară) și marchează momentul întâlnirii.',
    funnyMistake: 'Dacă ea ar „dispară”, bietul astru ar rămâne să privească un zid gol!',
  },
  {
    id: 'r5',
    stanzaLines: [
      'Cobori în jos, luceafăr blând,',
      'Alunecând pe-o rază,',
      'Pătrunde-n casă şi în gând',
      'Şi viaţa-mi [ ___ ]!',
    ],
    missingLineIndex: 3,
    answer: 'luminează',
    decoys: ['colorează', 'desenează', 'păstrează'],
    explanation: '„Luminează” rimează cu „rază” și exprimă idealul aspirației către absolut.',
    funnyMistake: '„Viața-mi colorează” sună ca un caiet de desen, nu ca un descântec eminescian!',
  },
  {
    id: 'r6',
    stanzaLines: [
      'Părea un tânăr voievod',
      'Cu păr de aur moale,',
      'Un vânăt giulgi se-ncheie nod',
      'Pe umerele [ ___ ].',
    ],
    missingLineIndex: 3,
    answer: 'goale',
    decoys: ['late', 'bătrâne', 'reci'],
    explanation: 'Adjectivul „goale” se împletește sonor cu „moale”, completând portretul angelic.',
    funnyMistake: 'Umerele „bătrâne” nu prea merg cu „tânăr voievod”!',
  },
  {
    id: 'r7',
    stanzaLines: [
      'Iar umbra feţei străvezii',
      'E albă ca de ceară —',
      'Un mort frumos cu ochii vii',
      'Ce scânteie-n [ ___ ].',
    ],
    missingLineIndex: 3,
    answer: 'afară',
    decoys: ['odaie', 'grădină', 'pivniţă'],
    explanation: '„Afară” rimează cu „ceară”, accentuând contrastul straniu dintre paloarea morții și strălucirea privirii.',
    funnyMistake: 'Scânteierea „în pivniță” n-ar fi impresionat-o deloc pe prințesă!',
  },
  {
    id: 'r8',
    stanzaLines: [
      'Străin la vorbă şi la port,',
      'Luceşti fără de viaţă,',
      'Căci eu sunt vie, tu eşti mort,',
      'Şi ochiul tău [ ___ ].',
    ],
    missingLineIndex: 3,
    answer: 'mă-ngheaţă',
    decoys: ['mă-ncântă', 'mă cheamă', 'răsfaţă'],
    explanation: '„Mă-ngheaţă” rimează cu „viaţă” și concentrează spaima muritoarei în fața făpturii reci.',
    funnyMistake: 'Un ochi care „răsfață” ar șterge tot fiorul romantic al acestei antiteze!',
  },
  {
    id: 'r9',
    stanzaLines: [
      '—Din sfera mea venii cu greu',
      'Ca să te-ascult ş-acuma,',
      'Şi soarele e tatăl meu,',
      'Iar noaptea-mi este [ ___ ];',
    ],
    missingLineIndex: 3,
    answer: 'muma',
    decoys: ['umbra', 'steaua', 'luna'],
    explanation: 'Termenul popular arhaic „muma” rimează cu „acuma” și conferă măreție mitică genealogiei demonice.',
    funnyMistake: 'Cu „steaua”, rima cu „acuma” s-ar fi rupt complet!',
  },
  {
    id: 'r10',
    stanzaLines: [
      'Da, mă voi naşte din păcat,',
      'Primind o altă lege;',
      'Cu vecinicia sunt legat,',
      'Ci voi să mă [ ___ ].',
    ],
    missingLineIndex: 3,
    answer: 'dezlege',
    decoys: ['alege', 'întrebe', 'opteze'],
    explanation: '„Dezlege” rimează exact cu „lege” și exprimă voința jertfirii nemuririi.',
    funnyMistake: '„Să mă opteze” ar suna ca un formular administrativ modern, nu ca o rugă cosmică!',
  },
  {
    id: 'r11',
    stanzaLines: [
      '—Dar nici nu ştiu măcar ce-mi ceri,',
      'Dă-mi pace, fugi departe -',
      'O, de luceafărul din cer',
      'M-a prins un dor de [ ___ ].',
    ],
    missingLineIndex: 3,
    answer: 'moarte',
    decoys: ['carte', 'şoapte', 'stele'],
    explanation: '„Moarte” rimează cu „departe” și redă intensitatea tragică a dorului ei.',
    funnyMistake: '„Un dor de carte” ar fi transformat suspinul amoros într-o vizită la bibliotecă!',
  },
  {
    id: 'r12',
    stanzaLines: [
      'Căci amândoi vom fi cuminţi,',
      'Vom fi voioşi şi teferi,',
      'Vei pierde dorul de părinţi',
      'Şi visul de [ ___ ].',
    ],
    missingLineIndex: 3,
    answer: 'luceferi',
    decoys: ['îngeri', 'păsări', 'nori'],
    explanation: 'Pluralul „luceferi” rimează bogat cu „teferi” și demitizează aspirația spre astru.',
    funnyMistake: 'Niciun alt cuvânt din vers nu se potrivește sonor cu „teferi” așa cum o face „luceferi”!',
  },
  {
    id: 'r13',
    stanzaLines: [
      'Porni luceafărul. Creşteau',
      'În cer a lui aripe,',
      'Şi căi de mii de ani treceau',
      'În tot atâtea [ ___ ].',
    ],
    missingLineIndex: 3,
    answer: 'clipe',
    decoys: ['ore', 'veacuri', 'zile'],
    explanation: '„Clipe” formează rima cu „aripe” (formă poetică arhaică pentru aripi) și comprimă timpul cosmic.',
    funnyMistake: 'Cu „ore” în loc de „clipe”, zborul cosmic pierdea toată iuțeala fulgerătoare!',
  },
  {
    id: 'r14',
    stanzaLines: [
      'Ei doar au stele cu noroc',
      'Şi prigoniri de soarte,',
      'Noi nu avem nici timp, nici loc',
      'Şi nu cunoaştem [ ___ ].',
    ],
    missingLineIndex: 3,
    answer: 'moarte',
    decoys: ['somnul', 'frică', 'sfârşit'],
    explanation: '„Moarte” rimează impecabil cu „soarte” și sintetizează opoziția muritor–nemuritor.',
    funnyMistake: 'Nimic nu rimează cu „soarte” mai lapidar și filosofic decât „moarte”.',
  },
  {
    id: 'r15',
    stanzaLines: [
      'Miroase florile-argintii',
      'Şi cad, o dulce ploaie,',
      'Pe creştetele-a doi copii',
      'Cu plete lungi, [ ___ ].',
    ],
    missingLineIndex: 3,
    answer: 'bălaie',
    decoys: ['creţe', 'negre', 'scurte'],
    explanation: '„Bălaie” rimează muzical cu „ploaie” în idila nocturnă sub tei din Tabloul V.',
    funnyMistake: '„Plete lungi, scurte” ar fi chiar o contradicție amuzantă!',
  },
  {
    id: 'r16',
    stanzaLines: [
      'Trăind în cercul vostru strâmt',
      'Norocul vă petrece,',
      'Ci eu în lumea mea mă simt',
      'Nemuritor şi [ ___ ].',
    ],
    missingLineIndex: 3,
    answer: 'rece',
    decoys: ['vesel', 'singur', 'cald'],
    explanation: 'Finalul absolut: „rece” rimează cu „petrece” și pecetluiește ataraxia geniului.',
    funnyMistake: 'Un Hyperion „vesel” în ultima strofă ar fi răsturnat toată filosofia poemului!',
  },
];

export type MemoryMatchKind = 'identic' | 'înrudit';

export interface MemoryPair {
  pairId: string;
  matchKind: MemoryMatchKind;
  left: string;
  right: string;
  note: string;
}

export const MEMORY_PAIRS: MemoryPair[] = [
  // Perechi identice
  {
    pairId: 'id1',
    matchKind: 'identic',
    left: 'Oglinda din odaie',
    right: 'Oglinda din odaie',
    note: 'Pereche identică — oglinda reflectă visul fetei.',
  },
  {
    pairId: 'id2',
    matchKind: 'identic',
    left: 'Palate de mărgean',
    right: 'Palate de mărgean',
    note: 'Pereche identică — împărăția acvatică oferită de Luceafăr.',
  },
  {
    pairId: 'id3',
    matchKind: 'identic',
    left: 'Nemuritor şi rece',
    right: 'Nemuritor şi rece',
    note: 'Pereche identică — atitudinea finală a geniului.',
  },
  {
    pairId: 'id4',
    matchKind: 'identic',
    left: 'Teiul cu flori argintii',
    right: 'Teiul cu flori argintii',
    note: 'Pereche identică — copacul sacru al idilei terestre.',
  },
  // Perechi înrudite ca sens
  {
    pairId: 'r1',
    matchKind: 'înrudit',
    left: 'Luceafărul',
    right: 'Hyperion',
    note: 'Pereche înrudită — numele pământean și numele primordial.',
  },
  {
    pairId: 'r2',
    matchKind: 'înrudit',
    left: 'Cătălin',
    right: 'Viclean copil de casă',
    note: 'Pereche înrudită — pajul și caracterizarea sa din poem.',
  },
  {
    pairId: 'r3',
    matchKind: 'înrudit',
    left: 'Cătălina',
    right: 'O prea frumoasă fată',
    note: 'Pereche înrudită — eroina și portretul ei inițial de basm.',
  },
  {
    pairId: 'r4',
    matchKind: 'înrudit',
    left: 'Cerul şi marea',
    right: 'Chipul de înger',
    note: 'Pereche înrudită — părinții cosmici ai primei întrupări.',
  },
  {
    pairId: 'r5',
    matchKind: 'înrudit',
    left: 'Soarele şi noaptea',
    right: 'Chipul de demon',
    note: 'Pereche înrudită — părinții cosmici ai celei de-a doua întrupări.',
  },
  {
    pairId: 'r6',
    matchKind: 'înrudit',
    left: 'Demiurgul',
    right: 'Nu cere semne şi minuni',
    note: 'Pereche înrudită — Creatorul și îndemnul său adresat lui Hyperion.',
  },
  {
    pairId: 'r7',
    matchKind: 'înrudit',
    left: 'Zborul cosmic',
    right: 'Căi de mii de ani',
    note: 'Pereche înrudită — călătoria astrală și dimensiunea ei temporală.',
  },
  {
    pairId: 'r8',
    matchKind: 'înrudit',
    left: 'Mreaja de văpaie',
    right: 'Raza de lună',
    note: 'Pereche înrudită — țesătura de lumină și mijlocul coborârii.',
  },
];

export type LabyrinthTileType = 'empty' | 'wall' | 'spark' | 'trap' | 'gate';

export interface LabyrinthMap {
  id: number;
  name: string;
  start: { r: number; c: number };
  gate: { r: number; c: number };
  walls: [number, number][];
  sparks: [number, number][];
  traps: { r: number; c: number; label: string; quip: string }[];
}

export const LABYRINTH_MAPS: LabyrinthMap[] = [
  {
    id: 1,
    name: 'Haosul dintâi',
    start: { r: 5, c: 0 },
    gate: { r: 0, c: 5 },
    walls: [
      [1, 1],
      [1, 2],
      [3, 1],
      [3, 3],
      [3, 4],
      [4, 4],
    ],
    sparks: [
      [4, 0],
      [2, 1],
      [0, 2],
      [2, 4],
      [5, 3],
    ],
    traps: [
      { r: 4, c: 2, label: 'Cupa de vin', quip: 'Ai dat peste cupa de vin a lui Cătălin! Încă un pas grijuliu.' },
      { r: 2, c: 3, label: 'Mreaja', quip: 'Te-ai încurcat într-o mreajă de văpaie — scapă repede!' },
      { r: 0, c: 4, label: 'Chip de lut', quip: 'Ispita lutului încearcă să te oprească chiar înainte de poartă!' },
      { r: 5, c: 2, label: 'Norocul strâmt', quip: 'Cercul strâmt al norocului te-a încetinit puțin.' },
    ],
  },
  {
    id: 2,
    name: 'Bolta cu stele',
    start: { r: 5, c: 2 },
    gate: { r: 0, c: 2 },
    walls: [
      [1, 1],
      [1, 3],
      [2, 2],
      [3, 1],
      [4, 4],
    ],
    sparks: [
      [5, 0],
      [5, 5],
      [2, 0],
      [2, 5],
      [0, 4],
    ],
    traps: [
      { r: 4, c: 3, label: 'Oglinda aburită', quip: 'Oglinda ți-a reflectat un vis înșelător!' },
      { r: 1, c: 2, label: 'Visul spulberat', quip: 'Un vis spulberat îți taie calea spre Demiurg.' },
      { r: 3, c: 3, label: 'Ușa închisă', quip: 'Palatul pământesc a tras obloanele!' },
      { r: 0, c: 0, label: 'Umbra norilor', quip: 'Un nor rătăcit ți-a întunecat raza pentru o clipă.' },
    ],
  },
  {
    id: 3,
    name: 'Puntea eternității',
    start: { r: 0, c: 0 },
    gate: { r: 5, c: 5 },
    walls: [
      [0, 2],
      [1, 4],
      [2, 1],
      [2, 2],
      [4, 2],
    ],
    sparks: [
      [1, 0],
      [0, 4],
      [3, 1],
      [3, 4],
      [5, 1],
    ],
    traps: [
      { r: 1, c: 2, label: 'Paharul de ospăț', quip: 'Zgomotul ospățului pământesc te-a distras!' },
      { r: 3, c: 3, label: 'Teiul ademenitor', quip: 'Florile de tei vor să te adoarmă sub ramuri.' },
      { r: 5, c: 0, label: 'Steaua cu noroc', quip: 'O stea căzătoare te-a deviat din drumul veșnic.' },
      { r: 2, c: 4, label: 'Privirea de lut', quip: 'O privire pământeană te trage spre pământ!' },
    ],
  },
  {
    id: 4,
    name: 'Oglinda din castel',
    start: { r: 5, c: 5 },
    gate: { r: 0, c: 0 },
    walls: [
      [1, 1],
      [1, 3],
      [3, 1],
      [4, 2],
      [4, 4],
    ],
    sparks: [
      [5, 1],
      [3, 0],
      [1, 4],
      [0, 3],
      [2, 2],
    ],
    traps: [
      { r: 4, c: 3, label: 'Fereastra închisă', quip: 'Zăbrelele ferestrei ți-au întârziat elanul!' },
      { r: 2, c: 1, label: 'Şoapta în somn', quip: 'Chemarea din vis te-a făcut să șovăi.' },
      { r: 0, c: 2, label: 'Negura apelor', quip: 'Un val rece din adâncuri te-a abătut din drum.' },
      { r: 3, c: 4, label: 'Cununa de trestii', quip: 'Toiagul cu trestii s-a agățat de marginea sferelor.' },
    ],
  },
  {
    id: 5,
    name: 'Crângul cu tei',
    start: { r: 2, c: 0 },
    gate: { r: 2, c: 5 },
    walls: [
      [1, 2],
      [2, 2],
      [3, 2],
      [1, 4],
      [4, 3],
    ],
    sparks: [
      [0, 1],
      [5, 0],
      [4, 2],
      [0, 4],
      [5, 5],
    ],
    traps: [
      { r: 1, c: 1, label: 'Ploaia de flori', quip: 'Parfumul florilor argintii te îndeamnă la popas!' },
      { r: 3, c: 1, label: 'Cărarea din crâng', quip: 'O cărare ascunsă te duce spre cuplul pământean.' },
      { r: 2, c: 4, label: 'Ispita pământeană', quip: 'Lumea strâmtă încearcă să te oprească la un pas de Tron.' },
      { r: 4, c: 4, label: 'Umbra teiului', quip: 'Ramurile de tei îți acoperă o clipă lumina.' },
    ],
  },
  {
    id: 6,
    name: 'Sfera lui Hyperion',
    start: { r: 0, c: 3 },
    gate: { r: 5, c: 3 },
    walls: [
      [1, 2],
      [1, 3],
      [2, 4],
      [3, 1],
      [4, 1],
      [4, 4],
    ],
    sparks: [
      [0, 0],
      [0, 5],
      [2, 2],
      [3, 5],
      [5, 0],
    ],
    traps: [
      { r: 1, c: 4, label: 'Fulgerul rătăcit', quip: 'Un fulger al haosului te-a făcut să ocolești!' },
      { r: 2, c: 1, label: 'Uitarea oarbă', quip: 'Adâncul uitării cerești te-a prins pentru o clipă.' },
      { r: 3, c: 3, label: 'Valul vremii', quip: 'Timpul încearcă în zadar să te tragă înapoi.' },
      { r: 4, c: 3, label: 'Măria efemeră', quip: 'Ispita puterii pământești stă chiar în fața Tronului!' },
    ],
  },
];

/* ---------------- GAME 5: Chat din Castel (20 scenarii — parodie declarată) ---------------- */
export interface ChatScenario {
  id: string;
  sender: string;
  responder: string;
  contextTag: string;
  incomingMsg: string;
  correctReply: string;
  decoys: [string, string, string];
  note: string;
}

export const CHAT_SCENARIOS: ChatScenario[] = [
  {
    id: 'c1',
    sender: 'Cătălina (la fereastră)',
    responder: 'Luceafărul',
    contextTag: 'Parodie · Tabloul II (str. 13–14)',
    incomingMsg: 'Hei, vii puțin jos? Chiar am nevoie de un vibe bun azi...',
    correctReply: 'Vin pe o rază și mă nasc din cer și mare imediat.',
    decoys: ['Nu pot, am ședință cu stelele.', 'Trimite locația pe Maps și văd luni.', 'Lasă că vin mâine cu bicicleta.'],
    note: 'Astrul răspunde cu devotament și se cufundă fulgerător în mare la prima chemare (str. 14).',
  },
  {
    id: 'c2',
    sender: 'Luceafărul (înger palid)',
    responder: 'Cătălina',
    contextTag: 'Parodie · Tabloul II (str. 22–24)',
    incomingMsg: 'Vrei să te mut cu mine în palate de mărgean? E all-inclusive veșnic!',
    correctReply: 'Arăți ca un înger, dar îmi îngheți sufletul — eu rămân pe pământ.',
    decoys: ['Gata, mi-am făcut bagajele!', 'Există Wi-Fi sub apă?', 'Super, iau și pisica și cobor!'],
    note: 'Fata îl admiră, dar îi refuză lumea rece pentru că ea e vie și el pare mort (str. 23–24).',
  },
  {
    id: 'c3',
    sender: 'Cătălina (a doua noapte)',
    responder: 'Luceafărul',
    contextTag: 'Parodie · Tabloul II (str. 27–33)',
    incomingMsg: 'Poate n-a mers prima dată... mai încerci o intrare?',
    correctReply: 'Schimb outfitul: soarele mi-e tată, noaptea mi-e mamă!',
    decoys: ['Gata, ți-am dat block.', 'Încerc numai dacă îmi dai abonament.', 'Mă îmbrac ca un paj și vin.'],
    note: 'A doua metamorfoză e cea demonică, din soare și noapte (str. 29–33).',
  },
  {
    id: 'c4',
    sender: 'Luceafărul (demon cu foc)',
    responder: 'Cătălina',
    contextTag: 'Parodie · Tabloul II (str. 37–40)',
    incomingMsg: 'De data asta e ok? Vii pe bolta mea?',
    correctReply: 'Fii muritor ca mine și atunci vorbim serios!',
    decoys: ['Rămân la ceruri chiar fără tine.', 'Îți dau 10/10 și urc acum.', 'Mergem întâi la Demiurg să întrebăm.'],
    note: 'Cătălina îi cere să renunțe la nemurire și să coboare pe pământ (str. 40).',
  },
  {
    id: 'c5',
    sender: 'Cătălina',
    responder: 'Luceafărul',
    contextTag: 'Parodie · Tabloul II (str. 41–42)',
    incomingMsg: 'Renunți chiar la nemurire pentru mine?',
    correctReply: 'Da! Mă duc la Tatăl să mă dezlege de veșnicie.',
    decoys: ['Niciodată, îmi place prea mult aura.', 'Poate la anul, dacă mai am chef.', 'Îți trimit o carte poștală în schimb.'],
    note: 'Astrul acceptă sacrificiul suprem și pornește spre Demiurg (str. 42–43).',
  },
  {
    id: 'c6',
    sender: 'Cătălin (pajul)',
    responder: 'Cătălina',
    contextTag: 'Parodie · Tabloul III (str. 48–50)',
    incomingMsg: 'Ce faci, prințesă? Dă-mi și mie o gură, nu mai fi așa serioasă!',
    correctReply: 'Fugi de-aici, am treabă și mi-e dor de Luceafăr!',
    decoys: ['Bine, hai imediat la masă!', 'Ești exact idealul meu cosmic.', 'Te aștept la fereastră cu o rază.'],
    note: 'La început, Cătălina îl respinge mărturisindu-și dorul de astru (str. 48, 50).',
  },
  {
    id: 'c7',
    sender: 'Cătălina',
    responder: 'Cătălin',
    contextTag: 'Parodie · Tabloul III (str. 51–55)',
    incomingMsg: 'Nici măcar nu știu ce tot îmi ceri tu acolo...',
    correctReply: 'Stai liniștită, îți explic eu pas cu pas cum merge amorul!',
    decoys: ['Caută în manualul de astronomie.', 'Te las singură să te rogi la stele.', 'Pleacă departe, eu fug în ceruri.'],
    note: 'Cătălin îi predă jucăuș „din bob în bob amorul” (str. 51–55).',
  },
  {
    id: 'c8',
    sender: 'Cătălin',
    responder: 'Cătălina',
    contextTag: 'Parodie · Tabloul III (str. 57)',
    incomingMsg: 'Ei, ce zici, nu-ți place cum am explicat?',
    correctReply: 'Sincer, guraliv cum ești, chiar te potrivești cu mine...',
    decoys: ['Nu te cunosc deloc, ești străin.', 'Mă mut definitiv în ocean.', 'Chem Demiurgul să te oprească!'],
    note: 'Cătălina recunoaște cu luciditate compatibilitatea cu Cătălin (str. 57).',
  },
  {
    id: 'c9',
    sender: 'Cătălina',
    responder: 'Cătălin',
    contextTag: 'Parodie · Tabloul III (str. 63–64)',
    incomingMsg: 'Dar eu tot mai oftez noaptea după steaua de sus...',
    correctReply: 'Hai să fugim în lume și uiți tu de luceferi!',
    decoys: ['Sun-o atunci și invit-o la noi.', 'Stau aici să privesc și eu cerul.', 'Scrie-i un mesaj și așteapt-o zece ani.'],
    note: 'Pajul îi propune fuga simplă și tămăduirea de „visul de luceferi” (str. 63–64).',
  },
  {
    id: 'c10',
    sender: 'Hyperion',
    responder: 'Demiurgul',
    contextTag: 'Parodie · Tabloul IV (str. 71–75)',
    incomingMsg: 'Tată, îmi anulezi și mie abonamentul la nemurire? Vreau o oră de iubire.',
    correctReply: 'Nu cere minuni imposibile — ești etern, rămâi în sfera ta!',
    decoys: ['Gata, îți șterg contul într-un minut!', 'Îți trimit două bilete pentru lumea muritoare.', 'Adu-o și pe ea aici ca admin.'],
    note: 'Demiurgul refuză ferm dezlegarea de nemurire (str. 75, 84).',
  },
  {
    id: 'c11',
    sender: 'Hyperion',
    responder: 'Demiurgul',
    contextTag: 'Parodie · Tabloul IV (str. 76–80)',
    incomingMsg: 'Dar oamenii par atât de drăguți și fericiți jos!',
    correctReply: 'Se nasc ca să moară și ridică idealuri în vânt; noi nu avem timp nici loc.',
    decoys: ['Ai dreptate, chiar mă mut printre ei.', 'Trimite-le și lor puțină nemurire.', 'Nu contează, iubirea durează pe veci la oameni.'],
    note: 'Demiurgul subliniază efemeritatea speciei umane față de ordinea eternă (str. 76–80).',
  },
  {
    id: 'c12',
    sender: 'Hyperion',
    responder: 'Demiurgul',
    contextTag: 'Parodie · Tabloul IV (str. 82–84)',
    incomingMsg: 'Chiar nu pot negocia nimic pentru o oră pe pământ?',
    correctReply: 'Îți dau glas orfic, imperii și flote întregi — doar moartea NU se poate.',
    decoys: ['Îți dau o oră de iubire ca bonus.', 'Poți merge mâine dimineață dacă plătești taxa.', 'Fă schimb de locuri cu Cătălin.'],
    note: 'Părintele îi oferă puterea, cântarea și gloria, dar refuză moartea (str. 82–84).',
  },
  {
    id: 'c13',
    sender: 'Demiurgul',
    responder: 'Hyperion',
    contextTag: 'Parodie · Tabloul IV (str. 85–86)',
    incomingMsg: 'Uită-te puțin spre pământ și spune-mi pentru cine vrei să mori!',
    correctReply: 'Mă întorc la locul meu din cer și privesc de sus.',
    decoys: ['Cobor din nou cu și mai mult foc!', 'Îi arunc o stâncă drept pedeapsă.', 'Le dau seen amândurora și îi blestem.'],
    note: 'Spre deosebire de basmul lui Kunisch, Hyperion se întoarce senin la locul său (str. 86).',
  },
  {
    id: 'c14',
    sender: 'Cătălin (sub tei)',
    responder: 'Cătălina',
    contextTag: 'Parodie · Tabloul V (str. 89–92)',
    incomingMsg: 'Lasă-mi capul pe pieptul tău, ești iubirea mea dintâi!',
    correctReply: 'Rămâi cu mine aici, sub florile de tei care cad peste noi!',
    decoys: ['Pleacă, nu suport vorbele dulci.', 'Mă duc imediat în palate de mărgean.', 'Aștept să coboare demonul cu aripi.'],
    note: 'Sub tei, cei doi se îmbrățișează cu dragoste pământeană deplină (str. 92–93).',
  },
  {
    id: 'c15',
    sender: 'Cătălina (îmbătată de amor)',
    responder: 'Luceafărul',
    contextTag: 'Parodie · Tabloul V (str. 95)',
    incomingMsg: 'Cobori puțin și luminează-mi... norocul!',
    correctReply: 'Ce-ți pasă ție dacă oi fi eu sau altul? Rămân nemuritor și rece.',
    decoys: ['Imediat cobor să vă cânt la tei!', 'Vai, ce drăguț, felicitări amândurora!', 'Șterg stelele și mă duc acasă.'],
    note: 'A treia chemare schimbă „viața-mi” în „norocu-mi”, iar astrul rămâne neclintit (str. 95–98).',
  },
  {
    id: 'c16',
    sender: 'Grupul „Curtea Împărătească”',
    responder: 'Naratorul (observație)',
    contextTag: 'Parodie · Tabloul III (str. 44–46)',
    incomingMsg: 'Cum îl descriem pe Cătălin în profilul grupului?',
    correctReply: 'Paj îndrăzneț, cu obraji ca bujorii, ce umple cupele cu vin.',
    decoys: ['Titan solemn cu toiag de trestii.', 'Voievod palid venit din mări.', 'Stăpânul atemporal al haosului.'],
    note: 'Portretul pământean și ștrengar al lui Cătălin apare în strofele 44–46.',
  },
  {
    id: 'c17',
    sender: 'Cătălin',
    responder: 'Cătălina (ziua)',
    contextTag: 'Parodie · Tabloul III (str. 62)',
    incomingMsg: 'De ce ești așa tristă în timpul zilei?',
    correctReply: 'Zilele îmi par pustii ca niște stepe, dar nopțile au farmec sfânt.',
    decoys: ['Pentru că nu am găsit cupele de vin.', 'Abia aștept să plouă mâine.', 'Nu mai vreau să mă uit pe fereastră deloc.'],
    note: 'Contrastele zi/noapte redau nostalgia fetei în strofa 62.',
  },
  {
    id: 'c18',
    sender: 'Hyperion (în zbor)',
    responder: 'Naratorul (observație)',
    contextTag: 'Parodie · Tabloul IV (str. 65–66)',
    incomingMsg: 'Status călătorie: câți kilometri faci până la Demiurg?',
    correctReply: 'Căi de mii de ani trec în tot atâtea clipe — ca un fulger!',
    decoys: ['Cam 20 de minute pe jos.', 'Oprire la un popas pe lună.', 'M-am întors că era traficul mare.'],
    note: 'Zborul cosmic comprimă mii de ani în clipe (str. 65–66).',
  },
  {
    id: 'c19',
    sender: 'Cătălina (întrebând)',
    responder: 'Luceafărul (întrupare 1)',
    contextTag: 'Parodie · Tabloul II (str. 19)',
    incomingMsg: 'Măi, dar tu din ce familie vii de fapt?',
    correctReply: 'Cerul este tatăl meu și mumă-mea e marea!',
    decoys: ['Sunt un băiat din flori și de pripas.', 'Tatăl meu e împărat la castel.', 'M-am născut lângă crângul cu tei.'],
    note: 'Prima întrupare își declină originea în cer și mare (str. 19).',
  },
  {
    id: 'c20',
    sender: 'Cătălina & Cătălin',
    responder: 'Hyperion',
    contextTag: 'Parodie · Tabloul V (str. 98)',
    incomingMsg: 'Mai vii la petrecerea de sub tei?',
    correctReply: 'Nu — rămâneți în cercul vostru strâmt; eu sunt nemuritor și rece.',
    decoys: ['Aduc eu paharele de vin!', 'Super, cobor în 5 minute.', 'Ne vedem la răsărit pe plajă!'],
    note: 'În ultima strofă, astrul își asumă senin condiția sa superioară (str. 98).',
  },
];

/* ---------------- GAME 6: Ghicitori cu vibe cosmic (20 ghicitori complicate) ---------------- */
export interface RiddleItem {
  id: string;
  clue1: string;
  clue2: string;
  answer: string;
  decoys: [string, string, string];
  explanation: string;
}

export const RIDDLE_BANK: RiddleItem[] = [
  {
    id: 'g1',
    clue1: 'Nu vorbesc și n-am viață, dar sunt pragul dintre două lumi și locul în care privește așteptarea.',
    clue2: 'De lângă mine fata urmărește corăbiile negre, iar în colțul meu astrul așteaptă.',
    answer: 'Fereastra',
    decoys: ['Oglinda', 'Toiagul', 'Teiul'],
    explanation: '„Lângă fereastră, unde-n colț / Luceafărul așteaptă.” (str. 3).',
  },
  {
    id: 'g2',
    clue1: 'Îți arăt chipul fără să te ating, însă într-o noapte devin poartă de lumină spre sufletul adormit.',
    clue2: 'Din mine se revarsă un „luminiș” peste trupul copilei și în mine astrul tremură adânc în vis.',
    answer: 'Oglinda',
    decoys: ['Fereastra', 'Luna', 'Marea'],
    explanation: 'Motivul oglinzii apare în strofele 10–11, mediind intrarea Luceafărului în vis.',
  },
  {
    id: 'g3',
    clue1: 'Sunt semnul puterii regale din adâncuri, purtat cu ușurință peste pragul odăii.',
    clue2: 'Mă ține în mână voievodul cu păr de aur moale, iar cununa mea este împletită din plante de baltă.',
    answer: 'Toiagul încununat cu trestii',
    decoys: ['Coroana de foc', 'Giulgiul negru', 'Cupa de vin'],
    explanation: 'Prima întrupare ține în mână „un toiag / Încununat cu trestii” (str. 16).',
  },
  {
    id: 'g4',
    clue1: 'Plutesc fără nume de rege, negre ca noaptea, peste drumuri fără praf ce se mișcă neîncetat.',
    clue2: 'Luceafărul le poartă pe „mișcătoarele cărări” când se ridică din zare peste mări.',
    answer: 'Corăbiile negre',
    decoys: ['Norii întunecați', 'Valurile mării', 'Stelele cu noroc'],
    explanation: '„Pe mișcătoarele cărări / Corăbii negre duce.” (str. 4).',
  },
  {
    id: 'g5',
    clue1: 'Nu sunt din piatră, ci din comoara roșie a adâncurilor; în mine nu există bătrânețe nici sfârșit.',
    clue2: 'Astrul îi făgăduiește fetei că o va duce aici „veacuri multe” ca toată lumea-n ocean s-asculte de ea.',
    answer: 'Palatele de mărgean',
    decoys: ['Castelul negru', 'Sfera lui Hyperion', 'Crângul cu tei'],
    explanation: '„Colo-n palate de mărgean / Te-oi duce veacuri multe” (str. 22).',
  },
  {
    id: 'g6',
    clue1: 'Mă țese lumina înghețată și totuși arzătoare, prinsă într-un oximoron ce coboară în odaie.',
    clue2: 'Mă împletesc „cu recile-i scântei” când astrul alunecă pe urma copilei.',
    answer: 'Mreaja de văpaie',
    decoys: ['Ploaia argintie', 'Focul de soare', 'Umbra de ceară'],
    explanation: '„Țesând cu recile-i scântei / O mreajă de văpaie.” (str. 8).',
  },
  {
    id: 'g7',
    clue1: 'Sunt o țesătură de culoarea cerului furtunos, înnodată strâns acolo unde începe goliciunea statuară.',
    clue2: 'Acopăr umerii goi ai tânărului voievod cu păr de aur moale la prima întrupare.',
    answer: 'Vânătul giulgi',
    decoys: ['Negru giulgi', 'Cununa de stele', 'Raza de lună'],
    explanation: '„Un vânăt giulgi se-ncheie nod / Pe umerele goale.” (str. 17).',
  },
  {
    id: 'g8',
    clue1: 'La început mă umplu mesenii cu licoare de ospăț; mai târziu sunt dovada că stăpânul meu aparține lumii simple.',
    clue2: 'Mă poartă „viclean copil de casă”, băiatul din flori și de pripas.',
    answer: 'Cupa de vin',
    decoys: ['Toiagul cu trestii', 'Coroana cerească', 'Fereastra'],
    explanation: 'Cătălin „umple cupele cu vin / Mesenilor la masă” (str. 44).',
  },
  {
    id: 'g9',
    clue1: 'Sub coroanele noastre nu încap veșnicia și jertfa, ci brațe tinere și șoapte de dor.',
    clue2: 'Florile noastre argintii cad ca o „dulce ploaie” peste doi copii cu plete bălaie.',
    answer: 'Teii',
    decoys: ['Munții cu păduri', 'Trestiile mării', 'Bolțile castelului'],
    explanation: '„Sub șirul lung de mândri tei / Ședeau doi tineri singuri” (str. 88, 93).',
  },
  {
    id: 'g10',
    clue1: 'Sunt un spațiu fără hotar, fără ochi care să mă cunoască și fără nașterea vremii.',
    clue2: 'Semăn cu „uitarea cea oarbă” și îl sorb pe Hyperion ca o sete în zborul lui.',
    answer: 'Haosul primordial (golurile)',
    decoys: ['Castelul negru', 'Pustietatea stepelor', 'Oceanul'],
    explanation: 'Haosul și adâncul neființei sunt evocate în strofele 67–70.',
  },
  {
    id: 'g11',
    clue1: 'Numele meu grecesc nu apare niciodată în odaia fetei — doar la poarta eternității sunt chemat astfel.',
    clue2: 'Înseamnă „cel care merge pe deasupra” și mă numește Părintele când îmi reamintește cine sunt.',
    answer: 'Hyperion',
    decoys: ['Cătălin', 'Demiurgul', 'Voievodul'],
    explanation: 'Demiurgul i se adresează direct cu „Hyperion” în strofele 75 și 81.',
  },
  {
    id: 'g12',
    clue1: 'În două cuvinte mă cuprinde toată răceala dezamăgirii, luând locul blestemului crud din vechiul basm.',
    clue2: 'Astfel o numește Luceafărul pe fata de sub tei când îi închide dialogul cu „Dac-oi fi eu sau altul?”.',
    answer: 'Chip de lut',
    decoys: ['Stea cu noroc', 'Oglindă aburită', 'Pământ rătăcitor'],
    explanation: '„— Ce-ți pasă ție, chip de lut, / Dac-oi fi eu sau altul?” (str. 97).',
  },
  {
    id: 'g13',
    clue1: 'Suntem măsura geometrică a unei lumi mici, pe care astrele o privesc fără invidie.',
    clue2: 'Aici „norocul vă petrece”, spre deosebire de lumea veșnică și rece a geniului.',
    answer: 'Cercul vostru strâmt',
    decoys: ['Palatul de mărgean', 'Cărările din crâng', 'Sfera cerească'],
    explanation: '„Trăind în cercul vostru strâmt / Norocul vă petrece” (str. 98).',
  },
  {
    id: 'g14',
    clue1: 'Nu sunt decât o clădire iluzorie pe care muritorii o înalță fără temelie solidă.',
    clue2: 'Demiurgul spune despre oameni că „durează-n vânt” acest lucru trecător.',
    answer: 'Deșerte idealuri',
    decoys: ['Palate de mărgean', 'Cununi de stele', 'Razele reci'],
    explanation: '„Ei numai doar durează-n vânt / Deșerte idealuri” (str. 77).',
  },
  {
    id: 'g15',
    clue1: 'Am fost odată un basm românesc dintr-un memorial tipărit la Berlin în 1861, apoi m-am preschimbat în poem.',
    clue2: 'M-a cules germanul Richard Kunisch și mă numeam altfel înainte de „Luceafărul”.',
    answer: 'Fata din grădina de aur',
    decoys: ['Legenda stelei', 'Zborul îngerului', 'Povestea teiului'],
    explanation: 'Sursa populară a poemului este basmul „Fata din grădina de aur” (culegerea lui R. Kunisch).',
  },
  {
    id: 'g16',
    clue1: 'Mă ceri ca să nu te mai doară timpul, însă eu sunt darul pe care nimeni din veșnicie nu îl poate face.',
    clue2: 'Demiurgul îi spune lui Hyperion că îi dă flote și împărății, dar „... nu se poate”.',
    answer: 'Moartea',
    decoys: ['Iubirea veșnică', 'Înțelepciunea', 'Cântarea orfică'],
    explanation: '„... Dar moartea nu se poate...” (str. 84).',
  },
  {
    id: 'g17',
    clue1: 'Un cuvânt filosofic de origine greacă ce explică de ce astrul nu se mai prăbușește în mări la final.',
    clue2: 'Înseamnă liniște sufletească deplină, detașare senină în fața incompatibilității dintre lumi.',
    answer: 'Ataraxia',
    decoys: ['Anamneza', 'Oximoronul', 'Sincretismul'],
    explanation: 'Finalul „Nemuritor și rece” exprimă ataraxia stoică a geniului.',
  },
  {
    id: 'g18',
    clue1: 'Mă schimb o singură dată într-un vers foarte scurt, și cu acea schimbare se surpă tot idealul tinerei.',
    clue2: 'La primele două chemări zice „Și viața-mi luminează!”, iar în codru mă pune în loc.',
    answer: 'Norocu-mi luminează!',
    decoys: ['Dragostea-mi luminează!', 'Palatu-mi luminează!', 'Oglinda-mi luminează!'],
    explanation: 'În strofa 95, chemarea trece de la „viața-mi” (str. 13, 27) la „Norocu-mi luminează!”.',
  },
  {
    id: 'g19',
    clue1: 'Nu am nume în primul tablou — abia în al treilea capăt un nume care sună ca al pajului.',
    clue2: 'Sunt „una la părinți”, comparată cu Fecioara între sfinți și cu luna între stele.',
    answer: 'Cătălina (fata de împărat)',
    decoys: ['Muza', 'Zâna', 'Sora soarelui'],
    explanation: 'Eroina apare anonim în Tabloul I–II și primește numele Cătălina în str. 46.',
  },
  {
    id: 'g20',
    clue1: 'Îți pot da cântare de să miște munții ori oștiri să străbați marea, dar eu nu mă nasc și nu mor.',
    clue2: 'Sunt Părintele ceresc căruia Hyperion îi cere dezlegarea de vecinicie.',
    answer: 'Demiurgul',
    decoys: ['Hyperion', 'Voievodul', 'Cătălin'],
    explanation: 'Părintele / Demiurgul este interlocutorul cosmic din Tabloul IV (str. 71–85).',
  },
];
