export interface Stanza {
  number: number;
  lines: [string, string, string, string];
  tablou: 1 | 2 | 3 | 4 | 5;
  isBold?: boolean;
  separatorAfter?: {
    label?: string;
    isMidSectionDivider?: boolean;
  };
}

export const POEM_HEADER = {
  title: '„Luceafărul” de M. Eminescu',
  subtitle: '- poezie romantică, per. junimistă: 1883 -',
};

export const STANZAS: Stanza[] = [
  {
    number: 1,
    tablou: 1,
    lines: [
      'A fost odată ca-n poveşti,',
      'A fost ca niciodată.',
      'Din rude mari împărăteşti,',
      'O prea frumoasă fată.',
    ],
  },
  {
    number: 2,
    tablou: 1,
    lines: [
      'Şi era una la părinţi',
      'Şi mândră-n toate cele,',
      'Cum e Fecioara între sfinţi',
      'Şi luna între stele.',
    ],
  },
  {
    number: 3,
    tablou: 1,
    lines: [
      'Din umbra falnicelor bolţi',
      'Ea pasul şi-l îndreaptă',
      'Lângă fereastră, unde-n colţ',
      'Luceafărul aşteaptă.',
    ],
  },
  {
    number: 4,
    tablou: 1,
    lines: [
      'Privea în zare cum pe mări',
      'Răsare şi străluce,',
      'Pe mişcătoarele cărări',
      'Corăbii negre duce.',
    ],
  },
  {
    number: 5,
    tablou: 1,
    lines: [
      'Îl vede azi, îl vede mâini,',
      'Astfel dorinţa-i gata;',
      'El iar, privind de săptămâni,',
      'Îi cade draga fată.',
    ],
  },
  {
    number: 6,
    tablou: 1,
    lines: [
      'Cum ea pe coate-şi răzima',
      'Visând ale ei tâmple,',
      'De dorul lui şi inima',
      'Şi sufletu-i se împle.',
    ],
  },
  {
    number: 7,
    tablou: 1,
    lines: [
      'Şi cât de viu s-aprinde el',
      'În orişicare sară,',
      'Spre umbra negrului castel',
      'Când ea o să-i apară.',
    ],
    separatorAfter: { label: 'I' },
  },
  {
    number: 8,
    tablou: 2,
    lines: [
      'Şi pas cu pas pe urma ei',
      'Alunecă-n odaie,',
      'Ţesând cu recile-i scântei',
      'O mreajă de văpaie.',
    ],
  },
  {
    number: 9,
    tablou: 2,
    lines: [
      'Şi când în pat se-ntinde drept',
      'Copila să se culce,',
      'I-atinge mâinile pe piept,',
      'I-nchide geana dulce;',
    ],
  },
  {
    number: 10,
    tablou: 2,
    lines: [
      'Şi din oglindă luminiş',
      'Pe trupu-i se revarsă,',
      'Pe ochii mari, bătând închişi',
      'Pe faţa ei întoarsă.',
    ],
  },
  {
    number: 11,
    tablou: 2,
    lines: [
      'Ea îl privea cu un surâs,',
      'El tremura-n oglindă,',
      'Căci o urma adânc în vis',
      'De suflet să se prindă.',
    ],
  },
  {
    number: 12,
    tablou: 2,
    lines: [
      'Iar ea vorbind cu el în somn,',
      'Oftând din greu suspină:',
      '- O, dulce-al nopţii mele domn,',
      'De ce nu vii tu? Vină!',
    ],
  },
  {
    number: 13,
    tablou: 2,
    isBold: true,
    lines: [
      'Cobori în jos, luceafăr blând,',
      'Alunecând pe-o rază,',
      'Pătrunde-n casă şi în gând',
      'Şi viaţa-mi luminează!',
    ],
  },
  {
    number: 14,
    tablou: 2,
    lines: [
      'El asculta tremurător,',
      'Se aprindea mai tare',
      'Şi s-arunca fulgerător,',
      'Se cufunda în mare;',
    ],
  },
  {
    number: 15,
    tablou: 2,
    lines: [
      'Şi apa unde-au fost căzut',
      'În cercuri se roteşte,',
      'Şi din adânc necunoscut',
      'Un mândru tânăr creşte.',
    ],
  },
  {
    number: 16,
    tablou: 2,
    lines: [
      'Uşor el trece ca pe prag',
      'Pe marginea ferestei',
      'Şi ţine-n mână un toiag',
      'Încununat cu trestii.',
    ],
  },
  {
    number: 17,
    tablou: 2,
    lines: [
      'Părea un tânăr voievod',
      'Cu păr de aur moale,',
      'Un vânăt giulgi se-ncheie nod',
      'Pe umerele goale.',
    ],
  },
  {
    number: 18,
    tablou: 2,
    lines: [
      'Iar umbra feţei străvezii',
      'E albă ca de ceară —',
      'Un mort frumos cu ochii vii',
      'Ce scânteie-n afară.',
    ],
  },
  {
    number: 19,
    tablou: 2,
    lines: [
      '—Din sfera mea venii cu greu',
      'Ca să-ţi urmez chemarea,',
      'Iar cerul este tatăl meu',
      'Şi mumă-mea e marea.',
    ],
  },
  {
    number: 20,
    tablou: 2,
    lines: [
      'Ca în cămara ta să vin,',
      'Să te privesc de-aproape,',
      'Am coborât cu-al meu senin',
      'Şi m-am născut din ape.',
    ],
  },
  {
    number: 21,
    tablou: 2,
    lines: [
      "—O, vin'! odorul meu nespus,",
      'Şi lumea ta o lasă;',
      'Eu sunt luceafărul de sus,',
      'Iar tu să-mi fii mireasă.',
    ],
  },
  {
    number: 22,
    tablou: 2,
    lines: [
      'Colo-n palate de mărgean',
      'Te-oi duce veacuri multe,',
      'Şi toată lumea-n ocean',
      'De tine o s-asculte.',
    ],
  },
  {
    number: 23,
    tablou: 2,
    lines: [
      '—O, eşti frumos, cum numa-n vis',
      'Un înger se arată,',
      'Dară pe calea ce-ai deschis',
      'N-oi merge niciodată;',
    ],
  },
  {
    number: 24,
    tablou: 2,
    lines: [
      'Străin la vorbă şi la port,',
      'Luceşti fără de viaţă,',
      'Căci eu sunt vie, tu eşti mort,',
      'Şi ochiul tău mă-ngheaţă.',
    ],
    separatorAfter: { isMidSectionDivider: true },
  },
  {
    number: 25,
    tablou: 2,
    lines: [
      'Trecu o zi, trecură trei',
      'Şi iarăşi, noaptea, vine',
      'Luceafărul deasupra ei',
      'Cu razele-i senine.',
    ],
  },
  {
    number: 26,
    tablou: 2,
    lines: [
      'Ea trebui de el în somn',
      'Aminte să-şi aducă',
      'Şi dor de-al valurilor domn',
      'De inim-o apucă:',
    ],
  },
  {
    number: 27,
    tablou: 2,
    isBold: true,
    lines: [
      '- Cobori în jos, luceafăr blând,',
      'Alunecând pe-o rază,',
      'Pătrunde-n casă şi în gând',
      'Şi viaţa-mi luminează!',
    ],
  },
  {
    number: 28,
    tablou: 2,
    lines: [
      'Cum el din cer o auzi,',
      'Se stinse cu durere,',
      'Iar ceru-ncepe a roti',
      'În locul unde piere;',
    ],
  },
  {
    number: 29,
    tablou: 2,
    lines: [
      'În aer rumene văpăi',
      'Se-ntind pe lumea-ntreagă,',
      'Şi din a chaosului văi',
      'Un mândru chip se-ncheagă;',
    ],
  },
  {
    number: 30,
    tablou: 2,
    lines: [
      'Pe negre viţele-i de păr',
      'Coroana-i arde pare,',
      'Venea plutind în adevăr',
      'Scăldat în foc de soare.',
    ],
  },
  {
    number: 31,
    tablou: 2,
    lines: [
      'Din negru giulgi se desfăşor',
      'Marmoreele braţe,',
      'El vine trist şi gânditor',
      'Şi palid e la faţă;',
    ],
  },
  {
    number: 32,
    tablou: 2,
    lines: [
      'Dar ochii mari şi minunaţi',
      'Lucesc adânc himeric,',
      'Ca două patimi fără saţ',
      'Şi pline de-ntuneric.',
    ],
  },
  {
    number: 33,
    tablou: 2,
    lines: [
      '—Din sfera mea venii cu greu',
      'Ca să te-ascult ş-acuma,',
      'Şi soarele e tatăl meu,',
      'Iar noaptea-mi este muma;',
    ],
  },
  {
    number: 34,
    tablou: 2,
    lines: [
      "O, vin', odorul meu nespus,",
      'Şi lumea ta o lasă;',
      'Eu sunt luceafărul de sus,',
      'Iar tu să-mi fii mireasă.',
    ],
  },
  {
    number: 35,
    tablou: 2,
    lines: [
      'O, vin’, în părul tău bălai',
      'S-anin cununi de stele,',
      'Pe-a mele ceruri să răsai',
      'Mai mândră decât ele.',
    ],
  },
  {
    number: 36,
    tablou: 2,
    lines: [
      '—O, eşti frumos cum numa-n vis',
      'Un demon se arată,',
      'Dară pe calea ce-ai deschis',
      'N-oi merge niciodată!',
    ],
  },
  {
    number: 37,
    tablou: 2,
    lines: [
      'Mă dor de crudul tău amor',
      'A pieptului meu coarde,',
      'Şi ochii mari şi grei mă dor,',
      'Privirea ta mă arde.',
    ],
  },
  {
    number: 38,
    tablou: 2,
    lines: [
      '—Dar cum ai vrea să mă cobor?',
      'Au nu-nţelegi tu oare,',
      'Cum că eu sunt nemuritor,',
      'Şi tu eşti muritoare?',
    ],
  },
  {
    number: 39,
    tablou: 2,
    lines: [
      '—Nu caut vorbe pe ales,',
      'Nici ştiu cum aş începe -',
      'Deşi vorbeşti pe înţeles,',
      'Eu nu te pot pricepe;',
    ],
  },
  {
    number: 40,
    tablou: 2,
    lines: [
      'Dar dacă vrei cu crezământ',
      'Să te-ndrăgesc pe tine,',
      'Tu te coboară pe pământ,',
      'Fii muritor ca mine.',
    ],
  },
  {
    number: 41,
    tablou: 2,
    lines: [
      '—Tu-mi ceri chiar nemurirea mea',
      'În schimb pe-o sărutare,',
      'Dar voi să ştii asemenea',
      'Cât te iubesc de tare.',
    ],
  },
  {
    number: 42,
    tablou: 2,
    lines: [
      'Da, mă voi naşte din păcat,',
      'Primind o altă lege;',
      'Cu vecinicia sunt legat,',
      'Ci voi să mă dezlege.',
    ],
  },
  {
    number: 43,
    tablou: 2,
    lines: [
      'Şi se tot duce... S-a tot dus.',
      'De dragu-unei copile,',
      'S-a rupt din locul lui de sus,',
      'Pierind mai multe zile.',
    ],
    separatorAfter: { label: 'II' },
  },
  {
    number: 44,
    tablou: 3,
    lines: [
      'În vremea asta Cătălin,',
      'Viclean copil de casă,',
      'Ce umple cupele cu vin',
      'Mesenilor la masă,',
    ],
  },
  {
    number: 45,
    tablou: 3,
    lines: [
      'Un paj ce poartă pas cu pas',
      'A-mpărătesii rochii,',
      'Băiat din flori şi de pripas,',
      'Dar îndrăzneţ cu ochii,',
    ],
  },
  {
    number: 46,
    tablou: 3,
    lines: [
      'Cu obrăjei ca doi bujori',
      'De rumeni, bată-i vina,',
      'Se furişează pânditor',
      'Privind la Cătălina.',
    ],
  },
  {
    number: 47,
    tablou: 3,
    lines: [
      'Dar ce frumoasă se făcu',
      'Şi mândră, arz-o focul;',
      'Ei, Cătălin, acu-i acu',
      'Ca să-ţi încerci norocul.',
    ],
  },
  {
    number: 48,
    tablou: 3,
    lines: [
      'Şi-n treacăt o cuprinse lin',
      'Într-un ungher degrabă.',
      "- Da' ce vrei, mări Cătălin?",
      "Ia du-t' de-ţi vezi de treabă.",
    ],
  },
  {
    number: 49,
    tablou: 3,
    lines: [
      '—Ce voi? Aş vrea să nu mai stai',
      'Pe gânduri totdeauna,',
      'Să râzi mai bine şi să-mi dai',
      'O gură, numai una.',
    ],
  },
  {
    number: 50,
    tablou: 3,
    lines: [
      '—Dar nici nu ştiu măcar ce-mi ceri,',
      'Dă-mi pace, fugi departe -',
      'O, de luceafărul din cer',
      'M-a prins un dor de moarte.',
    ],
  },
  {
    number: 51,
    tablou: 3,
    lines: [
      '—Dacă nu ştii, ţi-aş arăta',
      'Din bob în bob amorul,',
      'Ci numai nu te mânia,',
      'Ci stai cu binişorul.',
    ],
  },
  {
    number: 52,
    tablou: 3,
    lines: [
      'Cum vânătoru-ntinde-n crâng',
      'La păsărele laţul,',
      'Când ţi-oi întinde braţul stâng',
      'Să mă cuprinzi cu braţul;',
    ],
  },
  {
    number: 53,
    tablou: 3,
    lines: [
      'Şi ochii tăi nemişcători',
      'Sub ochii mei rămâie...',
      'De te înalţ de subsuori',
      'Te-nalţă din călcâie;',
    ],
  },
  {
    number: 54,
    tablou: 3,
    lines: [
      'Când faţa mea se pleacă-n jos,',
      'În sus rămâi cu faţa,',
      'Să ne privim nesăţios',
      'Şi dulce toată viaţa;',
    ],
  },
  {
    number: 55,
    tablou: 3,
    lines: [
      'Şi ca să-ţi fie pe deplin',
      'Iubirea cunoscută,',
      'Când sărutându-te mă-nclin,',
      'Tu iarăşi mă sărută.',
    ],
  },
  {
    number: 56,
    tablou: 3,
    lines: [
      'Ea-l asculta pe copilaş',
      'Uimită şi distrasă,',
      'Şi ruşinos şi drăgălaş,',
      'Mai nu vrea, mai se lasă,',
    ],
  },
  {
    number: 57,
    tablou: 3,
    lines: [
      'Şi-i zice-ncet: —Încă de mic',
      'Te cunoşteam pe tine,',
      'Şi guraliv şi de nimic,',
      'Te-ai potrivi cu mine...',
    ],
  },
  {
    number: 58,
    tablou: 3,
    lines: [
      'Dar un luceafăr, răsărit',
      'Din liniştea uitării,',
      'Dă orizon nemărginit',
      'Singurătăţii mării;',
    ],
  },
  {
    number: 59,
    tablou: 3,
    lines: [
      'Şi tainic genele le plec,',
      'Căci mi le umple plânsul',
      'Când ale apei valuri trec',
      'Călătorind spre dânsul;',
    ],
  },
  {
    number: 60,
    tablou: 3,
    lines: [
      'Luceşte c-un amor nespus,',
      'Durerea să-mi alunge,',
      'Dar se înalţă tot mai sus,',
      'Ca să nu-l pot ajunge.',
    ],
  },
  {
    number: 61,
    tablou: 3,
    lines: [
      'Pătrunde trist cu raze reci',
      'Din lumea ce-l desparte...',
      'În veci îl voi iubi şi-n veci',
      'Va rămânea departe...',
    ],
  },
  {
    number: 62,
    tablou: 3,
    lines: [
      'De-aceea zilele îmi sunt',
      'Pustii ca nişte stepe,',
      'Dar nopţile-s de-un farmec sfânt',
      'Ce nu-l mai pot pricepe.',
    ],
  },
  {
    number: 63,
    tablou: 3,
    lines: [
      '—Tu eşti copilă, asta e...',
      'Hai ş-om fugi în lume,',
      'Doar ni s-or pierde urmele',
      'Şi nu ne-or şti de nume,',
    ],
  },
  {
    number: 64,
    tablou: 3,
    lines: [
      'Căci amândoi vom fi cuminţi,',
      'Vom fi voioşi şi teferi,',
      'Vei pierde dorul de părinţi',
      'Şi visul de luceferi.',
    ],
    separatorAfter: { label: 'III' },
  },
  {
    number: 65,
    tablou: 4,
    lines: [
      'Porni luceafărul. Creşteau',
      'În cer a lui aripe,',
      'Şi căi de mii de ani treceau',
      'În tot atâtea clipe.',
    ],
  },
  {
    number: 66,
    tablou: 4,
    lines: [
      'Un cer de stele dedesubt,',
      'Deasupra-i cer de stele -',
      'Părea un fulger ne-ntrerupt',
      'Rătăcitor prin ele.',
    ],
  },
  {
    number: 67,
    tablou: 4,
    lines: [
      'Şi din a chaosului văi,',
      'Jur împrejur de sine,',
      'Vedea, ca-n ziua cea dintâi,',
      'Cum izvorau lumine;',
    ],
  },
  {
    number: 68,
    tablou: 4,
    lines: [
      'Cum izvorând îl înconjor',
      'Ca nişte mări, de-a-notul...',
      'El zboară, gând purtat de dor,',
      "Pân' piere totul, totul;",
    ],
  },
  {
    number: 69,
    tablou: 4,
    lines: [
      'Căci unde-ajunge nu-i hotar,',
      'Nici ochi spre a cunoaşte,',
      'Şi vremea-ncearcă în zadar',
      'Din goluri a se naşte.',
    ],
  },
  {
    number: 70,
    tablou: 4,
    lines: [
      'Nu e nimic şi totuşi e',
      'O sete care-l soarbe,',
      'E un adânc asemene',
      'Uitării celei oarbe.',
    ],
  },
  {
    number: 71,
    tablou: 4,
    lines: [
      '—De greul negrei vecinicii,',
      'Părinte, mă dezleagă',
      'Şi lăudat pe veci să fii',
      'Pe-a lumii scară-ntreagă;',
    ],
  },
  {
    number: 72,
    tablou: 4,
    lines: [
      'O, cere-mi, Doamne, orice preţ',
      'Dar dă-mi o altă soarte,',
      'Căci tu izvor eşti de vieţi',
      'Şi dătător de moarte;',
    ],
  },
  {
    number: 73,
    tablou: 4,
    lines: [
      'Reia-mi al nemuririi nimb',
      'Şi focul din privire,',
      'Şi pentru toate dă-mi în schimb',
      'O oră de iubire...',
    ],
  },
  {
    number: 74,
    tablou: 4,
    lines: [
      'Din chaos, Doamne-am apărut',
      'Şi m-aş întoarce-n chaos...',
      'Şi din repaos m-am născut,',
      'Mi-e sete de repaos.',
    ],
  },
  {
    number: 75,
    tablou: 4,
    lines: [
      '—Hyperion, ce din genuni',
      'Răsai c-o-ntreagă lume,',
      'Nu cere semne şi minuni',
      'Care n-au chip şi nume;',
    ],
  },
  {
    number: 76,
    tablou: 4,
    lines: [
      'Tu vrei un om să te socoţi',
      'Cu ei să te asameni?',
      'Dar piară oamenii cu toţi,',
      'S-ar naşte iarăşi oameni.',
    ],
  },
  {
    number: 77,
    tablou: 4,
    lines: [
      'Ei numai doar durează-n vânt',
      'Deşerte idealuri -',
      'Când valuri află un mormânt,',
      'Răsar în urmă valuri;',
    ],
  },
  {
    number: 78,
    tablou: 4,
    lines: [
      'Ei doar au stele cu noroc',
      'Şi prigoniri de soarte,',
      'Noi nu avem nici timp, nici loc',
      'Şi nu cunoaştem moarte.',
    ],
  },
  {
    number: 79,
    tablou: 4,
    lines: [
      'Din sânul vecinicului ieri',
      'Trăieşte azi ce moare,',
      'Un soare de s-ar stinge-n cer',
      'S-aprinde iarăşi soare;',
    ],
  },
  {
    number: 80,
    tablou: 4,
    lines: [
      'Părând pe veci a răsări,',
      'Din urmă moartea-l paşte,',
      'Căci toţi se nasc spre a muri',
      'Şi mor spre a se naşte.',
    ],
  },
  {
    number: 81,
    tablou: 4,
    lines: [
      'Iar tu, Hyperion, rămâi',
      'Oriunde ai apune...',
      'Cere-mi cuvântul meu dintâi -',
      'Să-ţi dau înţelepciune?',
    ],
  },
  {
    number: 82,
    tablou: 4,
    lines: [
      'Vrei să dau glas acelei guri,',
      'Ca dup-a ei cântare',
      'Să se ia munţii cu păduri',
      'Şi insulele-n mare?',
    ],
  },
  {
    number: 83,
    tablou: 4,
    lines: [
      'Vrei poate-n faptă să arăţi',
      'Dreptate şi tărie?',
      'Ţi-aş da pământul în bucăţi',
      'Să-l faci împărăţie.',
    ],
  },
  {
    number: 84,
    tablou: 4,
    lines: [
      'Îţi dau catarg lângă catarg,',
      'Oştiri spre a străbate',
      'Pământu-n lung şi marea-n larg,',
      'Dar moartea nu se poate...',
    ],
  },
  {
    number: 85,
    tablou: 4,
    lines: [
      'Şi pentru cine vrei să mori?',
      'Întoarce-te, te-ndreaptă',
      'Spre-acel pământ rătăcitor',
      'Şi vezi ce te aşteaptă.',
    ],
    separatorAfter: { label: 'IV' },
  },
  {
    number: 86,
    tablou: 5,
    lines: [
      'În locul lui menit din cer',
      'Hyperion se-ntoarse',
      'Şi, ca şi-n ziua cea de ieri,',
      'Lumina şi-o revarsă.',
    ],
  },
  {
    number: 87,
    tablou: 5,
    lines: [
      'Căci este sara-n asfinţit',
      'Şi noaptea o să-nceapă;',
      'Răsare luna liniştit',
      'Şi tremurând din apă',
    ],
  },
  {
    number: 88,
    tablou: 5,
    lines: [
      'Şi umple cu-ale ei scântei',
      'Cărările din crânguri.',
      'Sub şirul lung de mândri tei',
      'Şedeau doi tineri singuri:',
    ],
  },
  {
    number: 89,
    tablou: 5,
    lines: [
      '—O, lasă-mi capul meu pe sân,',
      'Iubito, să se culce',
      'Sub raza ochiului senin',
      'Şi negrăit de dulce;',
    ],
  },
  {
    number: 90,
    tablou: 5,
    lines: [
      'Cu farmecul luminii reci',
      'Gândirile străbate-mi,',
      'Revarsă linişte de veci',
      'Pe noaptea mea de patimi.',
    ],
  },
  {
    number: 91,
    tablou: 5,
    lines: [
      'Şi de asupra mea rămâi',
      'Durerea mea de-o curmă,',
      'Căci eşti iubirea mea dintâi',
      'Şi visul meu din urmă.',
    ],
  },
  {
    number: 92,
    tablou: 5,
    lines: [
      'Hyperion vedea de sus',
      'Uimirea-n a lor faţă:',
      'Abia un braţ pe gât i-a pus',
      'Şi ea l-a prins în braţe...',
    ],
  },
  {
    number: 93,
    tablou: 5,
    lines: [
      'Miroase florile-argintii',
      'Şi cad, o dulce ploaie,',
      'Pe creştetele-a doi copii',
      'Cu plete lungi, bălaie.',
    ],
  },
  {
    number: 94,
    tablou: 5,
    lines: [
      'Ea, îmbătată de amor,',
      'Ridică ochii. Vede',
      'Luceafărul. Şi-ncetişor',
      'Dorinţele-i încrede:',
    ],
  },
  {
    number: 95,
    tablou: 5,
    isBold: true,
    lines: [
      '—Cobori în jos, luceafăr blând,',
      'Alunecând pe-o rază,',
      'Pătrunde-n codru şi în gând,',
      'Norocu-mi luminează!',
    ],
  },
  {
    number: 96,
    tablou: 5,
    lines: [
      'El tremură ca alte dăţi',
      'În codri şi pe dealuri,',
      'Călăuzind singurătăţi',
      'De mişcătoare valuri;',
    ],
  },
  {
    number: 97,
    tablou: 5,
    lines: [
      'Dar nu mai cade ca-n trecut',
      'În mări din tot înaltul:',
      '—Ce-ţi pasă ţie, chip de lut,',
      'Dac-oi fi eu sau altul?',
    ],
  },
  {
    number: 98,
    tablou: 5,
    lines: [
      'Trăind în cercul vostru strâmt',
      'Norocul vă petrece,',
      'Ci eu în lumea mea mă simt',
      'Nemuritor şi rece.',
    ],
    separatorAfter: { label: 'V' },
  },
];

// Exact 4-column ranges matching the two pages of Luceaf_rul.text_str_dc78d237.pdf
export const PDF_PAGE_1_COLUMNS: [number, number][] = [
  [1, 14],
  [15, 28],
  [29, 42],
  [43, 56],
];

export const PDF_PAGE_2_COLUMNS: [number, number][] = [
  [57, 64],
  [65, 77],
  [78, 88],
  [89, 98],
];
