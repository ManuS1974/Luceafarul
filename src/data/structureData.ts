export interface TablouStructure {
  id: 1 | 2 | 3 | 4 | 5;
  roman: string;
  title: string;
  stanzaRange: string;
  stanzaCount: number;
  plan: string;
  synthesisPoints: string[];
  detailedParagraphs: string[];
}

export const STRUCTURE_INTRO = {
  formalSummary:
    'Poemul este alcătuit din 98 de strofe (catrene iambice scurte, 7–8 silabe, cu rimă încrucișată), grupate în cinci tablouri (secvențe ale meditației poetice).',
  compositionProse:
    'Compoziția poeziei se distinge prin simetrii interne, construite pe numeroase relații de opoziție ce reprezintă amprenta estetică romantică.',
};

export const TABLOURI_STRUCTURE: TablouStructure[] = [
  {
    id: 1,
    roman: 'I',
    title: 'Înfiriparea iubirii și deschiderea spre cosmic',
    stanzaRange: 'Strofele 1–7',
    stanzaCount: 7,
    plan: 'Plan cosmic-terestru (uvertura mitică)',
    synthesisPoints: [
      'Prezintă înfiriparea iubirii dintre astru și fata de neam împărătesc prin intermediul privirii, schițând sumar cele două măști lirice.',
      'Începutul are perspectivă mitică, atemporală, prin formula de basm: „A fost odată ca-n povești,/ A fost ca niciodată”, ce introduce cititorul într-un cadru supranatural, fantastic.',
      'Fata, înzestrată cu atributele unicității („era una la părinți”) și sacralității („Cum e Fecioara între sfinți”), își trăiește izolarea și reveria la fereastră, urmărind seară de seară astrul ce călăuzește corăbiile pe mare, până când dorul de el îi umple sufletul.',
      'La rândul său, Luceafărul o urmărește în oglindă și în somn; fata îl cheamă în vis: „– O, dulce-al nopții mele domn,/ De ce nu vii tu? Vină!”, pregătind metamorfozele din secvența următoare.',
    ],
    detailedParagraphs: [
      'Primul tablou, compus din șapte catrene, prezintă înfiriparea iubirii dintre astru și tânăra de neam împărătesc, prin intermediul privirii, descriind sumar cele două măști lirice, Luceafărul și fata îndrăgostită. Secvența se deschide cu o perspectivă mitică, atemporală, prin formula folosită în incipit, specifică basmelor, și prin raportarea la timpul primordial, voit imprecis și miraculos: „A fost odată ca-n poveşti,/ A fost ca niciodată/ Din rude mari, împărăteşti,/ O prea frumoasă fată”.',
      'Cadrul în care apare nobila fată este specific romantic, întrucât, odată cu citirea versurilor inițiale, pășim în lumea supranaturală, fantastică, în care se poate imagina o neobișnuită poveste de dragoste între o muritoare și o stea, primele și esențialele „măști” ale eului liric. Izolarea și singurătatea protagonistei accentuează înclinația spre reverie, iar deschiderea spre cosmic este sugerată de motivul ferestrei, asociat cu al astrului: „Din umbra falnicelor bolţi/ Ea pasul şi-l îndreaptă/ Lângă fereastră, unde-n colţ/ Luceafărul aşteaptă”.',
      'Tânăra îndrăgostită are aici atributele unicității („și era una la părinți”), chiar ale sacralității („Cum e Fecioara între sfinți”) și va determina, în vis, metamorfoza astrului, ce se va naște din elementele spațiale și temporale primordiale vaste („cer”, „mare”, „soare”, „noapte”), pentru a-i împlini muritoarei visul de iubire, idei transpuse în tabloul secund.',
    ],
  },
  {
    id: 2,
    roman: 'II',
    title: 'Cele două metamorfoze și conflictul ontologic',
    stanzaRange: 'Strofele 8–43',
    stanzaCount: 36,
    plan: 'Plan oniric și dialog astral-uman',
    synthesisPoints: [
      'Alcătuit din 36 de strofe, dezvăluie conflictul și incompatibilitatea dintre cele două lumi, culminând cu decizia astrului de a se sacrifica pentru a deveni muritor nu doar ca aparență, ci și ca esență.',
      'După fiecare dintre cele două chemări ale fetei, astrul se întrupează oniric (în vis) în ipostaze antagonice ce îi dovedesc atotputernicia: mai întâi ca înger (născut din cer și mare, cu aspect de „tânăr voievod/ Cu păr de aur moale”, înfășurat într-un vânăt giulgi, palid ca de ceară, „Un mort frumos cu ochii vii”, invitând-o în palatele de mărgean ale adâncurilor); apoi ca demon (provenind din soare și noapte, cu cununi de stele în părul bălai, promițându-i stăpânirea cerurilor).',
      'Fata îi respinge însă ambele chemări, simțind acut nefirescul întrupărilor, distanța dintre esențele lor și incapacitatea de a comunica real („Deși vorbești pe înțeles,/ Eu nu te pot pricepe”), cerându-i să renunțe la nemurire: „Tu te coboară pe pământ,/ Fii muritor ca mine.”',
      'Înțelegând că unirea presupune anularea fatalității impuse, Luceafărul acceptă o nouă naștere sub zodia umanului și a norocului: „Da, mă voi naște din păcat.../ Cu vecinicia sunt legat,/ Ci voi să mă dezlege.” și pornește spre Creator: „Și se tot duce... S-a tot dus.”',
    ],
    detailedParagraphs: [
      'După această uvertură, cele 36 de strofe ulterioare – constituind a doua secvență poetică – dezvăluie prin repetate antiteze conflictul și incompatibilitatea dintre lumi, urmate de hotărârea sacrificiului, luată de Luceafăr, de a deveni integral un muritor, nu doar prin înfățișare. Metaforele asociate întrupărilor astrului sunt, așadar, „cerul” și „marea”, referințe spațiale ilimitate (care conturează apariția angelică), respectiv „soarele” și „noaptea”, coordonate temporale simbolice, ce dau naștere ipostazei demonice. Transfigurările succesive – în chip de înger, apoi de demon – sunt antagonice și ilustrează capacitatea geniului de a-și diversifica forma, atotputernic fiind, spre a șterge diferențele între uman și astral, pământesc și ceresc în virtutea dragostei pentru o „copilă”.',
      'Dacă invocațiile fetei („Cobori în jos…”) sunt urmate de metamorfoza onirică (exclusiv în vis) a Luceafărului, chemările lui sunt respinse, paradoxal și dramatic, de tânăra preafrumoasă ce l-a chemat, muritoarea care simte acut imposibilitatea astrului de a-și schimba esența, ființa, nu simplu aspectul exterior. Refuzul acesteia de a-l urma („Dară pe calea ce-ai deschis/ N-oi merge niciodată”) este exprimat prin alte antiteze: „ochiul tău mă-ngheață” – „privirea ta mă arde” sau „Deși vorbești pe înțeles/ Eu nu te pot pricepe”. Deși visează să transceadă condiția de pământeană, ea nu poate să-și părăsească lumea, resimțind nefirescul înfățișării stelei întrupate („ochii mari și grei mă dor”), conștientă de inferioritatea sa, cerând însă renunțarea la nemurire.',
      'Luceafărul înțelege abia acum că, pentru realizarea cuplului visat, e necesară o dezlegare de fatalitate, de un destin impus, printr-o nouă naștere, sub zodia umanului, a „norocului”: „Da, mă voi naște din păcat (...)/ Cu vecinicia sunt legat,/ Ci voi să mă dezlege.” Mai târziu, în al patrulea tablou poetic, astrul va apărea în ipostaza de erou-titan, revoltat împotriva sorții de nemuritor, resimțite ca o robie copleșitoare, ca o piedică în calea fericirii aduse de iubirea absolută. Această revoltă explică și numele de „luceafăr”, asemenea îngerului căzut care s-a împotrivit lui Dumnezeu, cu sublinierea obligatorie că în text nu există nicio aluzie la semnificația religioasă, păstrându-se contextual și exclusiv doar ideea de răzvrătire, de titanism.',
    ],
  },
  {
    id: 3,
    roman: 'III',
    title: 'Idila pământeană: Cătălin și Cătălina',
    stanzaRange: 'Strofele 44–64',
    stanzaCount: 21,
    plan: 'Plan terestru (simultan cu tabloul IV)',
    synthesisPoints: [
      'Mută acțiunea în plan terestru și dezvoltă, într-un limbaj familiar („Ia du-t’ de-ți vezi de treabă”), povestea de dragoste dintre doi pământeni: Cătălin și Cătălina.',
      'Fata primește acum un nume care o umanizează și îi atestă asemănarea de fire cu pajul de la curte („băiat din flori și de pripas,/ Dar îndrăzneț cu ochii”), pierzându-și treptat aura de unicitate din debut.',
      'Cătălin o inițiază naiv-inconștient într-un joc concret, șăgalnic și voluptuos al seducției (prinderea păsărelelor, sărutul). Deși fata îi mărturisește inițial dorul nespus de Luceafăr („O, de luceafărul din cer/ M-a prins un dor de moarte”), ea cedează farmecului pământesc și propunerii tânărului de a fugi împreună în lume, uitând astfel „dorul de părinți/ Și visul de luceferi”.',
    ],
    detailedParagraphs: [
      'A treia secvență, concentrată în plan terestru, dezvoltă, prin limbajul familiar („obrăjei ca doi bujori”; „du-t’ de-ți vezi de treabă”), aflat în antiteză cu discursul înalt filosofic al astrului-geniu din episodul anterior, aceeași temă romantică: iubirea dintre doi pământeni, Cătălin și Cătălina. Fata îndrăgostită de luceafăr dobândește acum o identitate individualizatoare, care o apropie mai clar de natura omenească și atestă, prin asemănarea onomastică, similitudinea de fire și compatibilitatea cu pajul de la curte. Ea își pierde treptat unicitatea subliniată în debut, devenind perechea unui slujitor („Un paj ce poartă pas cu pas/ A-mpărătesii rochii”), pentru ca, în finalul poeziei, să fie o ființă înseriabilă, cu nimic diferită de muritorii conduși de „stele cu noroc” și amenințați de „prigoniri de soarte”.',
      'Pasajul subliniază din nou tema operei prin procedeul antitezei romantice dintre omul de geniu și cel comun, simbolizat acum și de pajul cu origine imprecisă („băiat din flori și de pripas”), atras de concret și imediat, „îndrăzneț cu ochii”, perseverent în depășirea propriului statut social, prin iubirea pentru Cătălina, fată de neam împărătesc, pe care o inițiază naiv-inconștient în ritualul dragostei: „te-ai potrivi cu mine”. Planul său de seducție, direct și voluptuos, o cucerește pe tânăra care uită astfel visul ideal și „dorul de luceferi”: „Să râzi mai bine şi să-mi dai/ O gură, numai una.”',
    ],
  },
  {
    id: 4,
    roman: 'IV',
    title: 'Zborul cosmic și dialogul cu Demiurgul',
    stanzaRange: 'Strofele 65–85',
    stanzaCount: 21,
    plan: 'Plan astral / haosul primordial',
    synthesisPoints: [
      'Se desfășoară simultan cu idila pământeană și în continuarea tabloului secund, plasându-se în plan astral.',
      'Cuprinde zborul cosmic vertiginos al Luceafărului dincolo de limitele spațiului și timpului, până în haosul primordial dinaintea genezei („O sete care-l soarbe”), unde îl imploră pe Părinte (Demiurgul) să îl dezlege de veșnicia resimțită ca povară: „Părinte, mă dezleagă”, „Mi-e sete de repaos”.',
      'Demiurgul îi trezește conștiința identității uitate, adresându-i-se cu numele solemn de Hyperion (titanul revoltat împotriva lui Zeus; din grecescul hyper-eon – cel care merge pe deasupra) și îi arată superioritatea netă față de oameni și deșertele lor idealuri.',
      'Ca un tată adevărat, îi propune daruri compensatorii – înțelepciunea, cântecul ce mișcă munții și insulele, împărăția pământului cu oștiri și catarge – dar refuză categoric cererea de mortalitate („Dar moarte nu se poate...”), revelându-i natura ontologică imuabilă, caracterizată prin autodeterminare și autosuficiență, spre deosebire de oamenii supuși întâmplării și morții. În final, îl îndeamnă să privească spre pământ pentru a vedea ce îl așteaptă.',
    ],
    detailedParagraphs: [
      'Tabloul al patrulea, ce trebuie perceput în desfășurare simultană cu idila pământeană din episodul precedent și în completarea secvenței secunde, asociază motivul călătoriei interstelare (prin zborul Luceafărului omnipotent către punctul de naștere a universului, la Părinte – „demiurg”, termen aparținând lui Platon, desemnând creatorul lumii fizice) cu tema perisabilității ființei umane și se situează, în opoziție cu scena anterioară, în planul astral. Revolta îndrăgostitei stele, declanșată de voința fetei („Fii muritor ca mine”), este tragică prin eșecul ei total. „Părintele”, considerat stăpân absolut al cosmosului, pare neputincios în fața stelei ce resimte propria eternitate ca povară („Părinte, mă dezleagă”), nu are capacitatea de a absolvi astrul de veșnicia-chin, ci doar încearcă să îi trezească adormita-i conștiință eternă (genialitatea definitorie), net superioară muritorilor, prin invocarea numelui aparent uitat, „Hyperion” (cuvânt derivat din „hyper-eon”: „cel care merge pe deasupra”), prin accentuarea avantajelor veșniciei și ale atotputerniciei, prin antiteza dintre realitățile supreme-cerești și oameni, cu zadarnicele („deșertele”) lor idealuri, ce nu rezistă probei timpului: „Dar piară oamenii cu toţi/ S-ar naşte iarăşi oameni”.',
      'Deloc întâmplător, Luceafărul e numit acum Hyperion – nume al titanului ridicat, potrivit mitologiei grecești, împotriva divinității supreme, Zeus. El nu este doar cel care „merge pe deasupra”, ci și cel care are inițiativa de a porni spre Tatăl lui, pentru a cere să-i anuleze natura atemporală („mi-e sete de repaos”) și să-i dăruiască o existență în Timp, specifică oamenilor: „o oră de iubire”. Dorința lui puternică, insuflată de „copilă”, în speranța unirii lor pe Pământ, poate fi asimilată unui gest dionisiac, de nemulțumire și de rebeliune, ce indică reminiscența titanică străveche. Adresându-i-se pe numele doar de el știut (Hyperion), Părintele realizează o anamneză, pare să-i amintească o stare pe care nu o conștientiza permanent sau pe care iubirea față de o pământeană i-o pusese temporar în umbră.',
      'Se intenționează astfel o rememorare consolidată și de ceea ce Demiurgul spune mai departe, în șirul de metafore ale existenței eterne, opuse metaforelor vieții temporale, deci efemere. Ca un veritabil Tată, el îi oferă sau extinde, în schimbul visului imposibil, alte avantaje consolatoare, ce-l îndepărtează și mai mult de condiția umană cerută: „Să-ți dau înțelepciune?”; „Îți dau catarg lângă catarg”. Dacă nu e apt să realizeze imposibilitatea și imprudența renunțării la eternitate și la identitatea cu sine („Iar tu Hyperion rămâi/ Oriunde ai apune”), iar în plan alegoric la statutul de geniu nemuritor prin creație, atunci Părintele implorat îi revelează natura sa ontologică imuabilă (neschimbată), idee subliniată de folosirea verbului impersonal: „Dar moarte nu se poate”; „Noi nu avem nici timp, nici loc/ Şi nu cunoaştem moarte.”',
      'Acest pasaj al dialogului dintre Hyperion și Părinte marchează, ca laitmotiv al creației, relația de opoziție dintre veșnica repetare a aceleiași esențe, sub alte învelișuri (natura umană obișnuită) și eterna identitate cu sine, anume natura veșnică a Luceafărului, a geniului. Oamenii comuni au o viață finită, imprevizibilă și condiționată din afară, sunt descriși complet diferit de Demiurg și Luceafăr, stâlpii și garanții existenței lumii, ambii caracterizați prin autodeterminare și autosuficiență, la care însă, oricât și-ar dori, ei nu pot renunța, rămânând captivi într-o eternitate solitară. Firea umană își definește existența ca un drum către moarte, deschis imediat după naștere („Căci toți se nasc spre a muri...”), deci nu poate fi decât temporară. Atemporalitatea lui Hyperion, chiar devenită supliciu, nu se poate anula nici de către Părintele rugat („dar dă-mi o altă soarte”).',
    ],
  },
  {
    id: 5,
    roman: 'V',
    title: 'Ataraxia geniului și reconcilierea terestră',
    stanzaRange: 'Strofele 86–98',
    stanzaCount: 13,
    plan: 'Plan cosmic-terestru (simetrie cu tabloul I)',
    synthesisPoints: [
      'Trezit din letargia îndrăgostirii și revenit la statutul originar de Hiper-eon, astrul reapare pe bolta cerului la înserare, dar poartă urmele deziluziei și își transformă pasiunea în contemplație rece și impersonală (ataraxie / seninătatea abstractă, în termenii lui Titu Maiorescu).',
      'Sub raza lui, într-un decor nocturn familiar idilelor eminesciene (cu tei înmiresmați), Cătălin își leapădă tonul șăgalnic și preia solemnitatea rostirii astronomice, înnobilat de o iubire sinceră ce anulează barierele sociale, idealizându-și iubita: „Căci ești iubirea mea dintâi/ Și visul meu din urmă.”',
      'Fata repetă fosta strofă-refren, însă modificată semnificativ: nu își mai dorește coborârea astrului în viața și gândul ei, ci doar iluminarea norocului („Pătrunde-n codru și în gând,/ Norocu-mi luminează!”), devenind conștientă de propria perisabilitate și consolată cu iubirea pământeană.',
      'Astrul își recuperează obiectivarea: nu mai cade în mări, privește cu amărăciune fragilitatea umană („– Ce-ți pasă ție, chip de lut,/ Dac-oi fi eu sau altul?”) și încheie poemul cu o strofă-concluzie stoică despre singurătatea superioară a geniului în fața lumii mărginite: „Trăind în cercul vostru strâmt/ Norocul vă petrece...”',
    ],
    detailedParagraphs: [
      'Ultimul tablou este plasat într-o parțială relație de simetrie și de opoziție cu secvența inițială. Realizând, prin cuvintele tatălui său spiritual, imposibilitatea anulării incompatibilității, trezit din letargia îndrăgostirii, din iluzia desprinderii de un destin propriu, Luceafărul reapare pe firmament în ipostaza de „Hiper-eon”, revenit la statutul originar, de geniu. Spre deosebire de ipostaza de început, steaua înserării poartă acum urmele unei deziluzii, observându-i pe muritorii fericiți: „Dar nu mai cade ca-n trecut/ În mări din tot înaltul.” De aceea, el schimbă prin ataraxie (detașarea stoică) pasiunea mistuitoare de altădată în contemplație rece, în „seninătatea abstractă” și impersonală a cunoașterii obiective, cum spunea Titu Maiorescu în studiul său critic „Eminescu și poeziile lui”.',
      'În plus, secvența finală propune un nou dialog cosmic–terestru. Cadrul ales acum este cel al înserării, când obiectele își tremură conturul la apariția aștrilor. În locul mării întinse, sub raza Luceafărului apare, ca motiv de tip romantic, crângul familiar cu tei înmiresmați, prezent în alte idile eminesciene. Cuvintele pajului Cătălin, care părăsesc registrul șăgalnic, minor (din tabloul al treilea, al cuceririi Cătălinei) și preiau solemnitatea rostirii Luceafărului chiar sub razele sale, ar putea sugera ideea că până și omul obișnuit, vegheat de stelele eterne, se transfigurează, se înnobilează prin iubirea sinceră, care anulează barierele sociale: „O, lasă-mi capul meu pe sân,/ Iubito, să se culce/ Sub raza ochiului senin/ Şi negrăit de dulce;// Cu farmecul luminii reci/ Gândirile străbate-mi,/ Revarsă linişte de veci/ Pe noaptea mea de patimi.// Şi de asupra mea rămâi/ Durerea mea de-o curmă,/ Căci eşti iubirea mea dintâi/ Şi visul meu din urmă”. De această dată, el aspiră să rămână „sub raza ochiului senin” al iubitei, invocă o stea călăuzitoare deasupra „nopții de patimi”. Imaginea idealizată a iubitei este redată de Cătălin prin metafora „visul din urmă”. De fapt, aici putem recunoaște aspirațiile inițiale ale Cătălinei, atribuite perechii sale muritoare: „Miroase florile-argintii/ Şi cad, o dulce ploaie,/ Pe creştetele-a doi copii/ Cu plete lungi, bălaie”.',
      '„Norocul” trecător al cuplului fericit pe pământ capătă frumusețea dureroasă a adevărului că statornicia sentimentului este... de o clipă. Ultima chemare a fetei (odinioară îndrăgostite de astru), din ceea ce a fost strofa-refren, este modificată substanțial în tabloul final, fiindcă acum Cătălina invocă protecția norocului (pentru dragostea obișnuită cu care s-a consolat), nicidecum a vieții, ca altădată. Ființa omenească a devenit, probabil, mai conștientă de propria perisabilitate: „– Cobori în jos, luceafăr blând,/ Alunecând pe-o rază,/ Pătrunde-n codru şi în gând,/ Norocu-mi luminează!”',
      'Secvența finală atestă, așadar, revenirea la condițiile opuse preexistente (etern-astral vs. efemer-pământesc) și accentuează poziția plină de superioritate a geniului, care, abstras și impasibil, contemplă doar, fără a participa, iubirea umană împlinită, întrucât, așa cum a scris poetul însuși, geniul „nu are moarte, dar n-are nici noroc”: „El tremură ca alte dăţi/ În codri şi pe dealuri,/ Călăuzind singurătăţi/ De mişcătoare valuri;/ Dar nu mai cade ca-n trecut/ În mări din tot înaltul:/ —Ce-ţi pasă ţie, chip de lut,/ Dac-oi fi eu sau altul?”',
      'Obiectivarea recuperată de astrul nemuritor sugerează și ideea că omul comun va fi întotdeauna supus unei sorți capricioase, singura lui șansă la fericirea trecătoare fiind iubirea. Textul eminescian se închide cu o strofă-concluzie, în care se varsă sensurile celorlalte: dacă existența pământeană este supusă vremelniciei, iar bucuria mundană nu e decât masca unei clipe (ea însăși înșelătoare, pieritoare), dacă totul pare o scenă pe care se joacă aceeași piesă, cu roluri neschimbate și doar actorii diferă, dacă orice măreție e lipsită de glorie (fiind obținută nu de cei merituoși, ci de mișei) și dacă experiența în timp nu revelează adevăruri noi, atunci recomandabile rămân retragerea pentru a nu mai suferi, regăsirea propriului sine, non-participarea, contemplarea vieții ca spectacol: „Trăind în cercul vostru strâmt/ Norocul vă petrece,/ Ci eu în lumea mea mă simt/ Nemuritor şi rece.”',
    ],
  },
];
