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
    'Poemul este alcătuit din 98 de strofe (catrene iambice scurte, 7–8 silabe, cu rimă încrucișată), grupate în cinci tablouri ale meditației lirice.',
  compositionProse:
    'Arhitectura creației se distinge prin simetrii interne, articulate pe numeroase relații de opoziție ce poartă amprenta esteticii romantice.',
};

export const TABLOURI_STRUCTURE: TablouStructure[] = [
  {
    id: 1,
    roman: 'I',
    title: 'Înfiriparea sentimentului și deschiderea spre cosmic',
    stanzaRange: 'Strofele 1–7',
    stanzaCount: 7,
    plan: 'Plan cosmic-terestru (uvertura mitică)',
    synthesisPoints: [
      'Prezintă nașterea atracției dintre astru și tânăra de neam împărătesc prin mijlocirea privirii, schițând sumar primele două măști lirice.',
      'Începutul deschide o perspectivă mitică, atemporală, prin formula de basm: „A fost odată ca-n povești,/ A fost ca niciodată”, introducând cititorul într-un cadru supranatural, fantastic.',
      'Fata, înzestrată cu atributele unicității („era una la părinți”) și sacralității („Cum e Fecioara între sfinți”), își trăiește izolarea și reveria la fereastră, urmărind seară de seară steaua ce călăuzește corăbiile pe mare, până când dorul îi umple sufletul.',
      'La rândul său, Luceafărul o contemplă în oglindă și în somn; copila îl cheamă în vis: „– O, dulce-al nopții mele domn,/ De ce nu vii tu? Vină!”, pregătind metamorfozele episodului următor.',
    ],
    detailedParagraphs: [
      'Primul episod, compus din șapte catrene, surprinde apariția legăturii afective dintre corp ceresc și vlăstarul împărătesc, schițând sumar cele două ipostaze inițiale ale eului creator. Debutul propune un timp primordial, voit imprecis și miraculos, specific narațiunii folclorice: „A fost odată ca-n poveşti,/ A fost ca niciodată/ Din rude mari, împărăteşti,/ O prea frumoasă fată”.',
      'Atmosfera în care apare eroina rămâne profund romantică: odată cu lectura versurilor inaugurale, pășim într-o lume miraculoasă unde se poate închipui o dragoste neobișnuită între o muritoare și o făptură astrală. Singurătatea protagonistei îi sporește înclinația spre visare, iar aspirația spre înalt prinde contur prin motivul ferestrei asociat cu steaua călăuzitoare: „Din umbra falnicelor bolţi/ Ea pasul şi-l îndreaptă/ Lângă fereastră, unde-n colţ/ Luceafărul aşteaptă”.',
      'Tânăra poartă semnele excepționalului („și era una la părinți”) și chiar ale sfințeniei („Cum e Fecioara între sfinți”); prin chemarea din somn, ea va declanșa întrupările zeiești zămislite din stihiile spațiului și ale duratei vaste („cer”, „mare”, „soare”, „noapte”), dezvoltate în secvența a doua.',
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
      'Alcătuit din 36 de strofe, dezvăluie dezacordul și incompatibilitatea dintre cele două lumi, culminând cu hotărârea eroului celest de a se jertfi pentru a deveni muritor nu doar ca înfățișare, ci și ca esență.',
      'După fiecare invocație rostită de copilă, lumina serii se întrupează oniric (în vis) sub chipuri antagonice ce îi vădesc atotputernicia: mai întâi ca înger (ivindu-se din cer și mare, cu aspect de „tânăr voievod/ Cu păr de aur moale”, înfășurat într-un vânăt giulgi, palid ca de ceară, „Un mort frumos cu ochii vii”, invitând-o în palatele de mărgean ale adâncurilor); apoi ca demon (provenind din soare și noapte, purtând cununi de stele în pletele bălaie, făgăduindu-i stăpânirea bolților).',
      'Pământeana respinge însă ambele oferte, simțind acut nefirescul aparițiilor, prăpastia dintre firile lor și neputința comunicării reale („Deși vorbești pe înțeles,/ Eu nu te pot pricepe”), cerându-i să renunțe la veșnicie: „Tu te coboară pe pământ,/ Fii muritor ca mine.”',
      'Înțelegând că unirea pretinde dezlegarea de fatalitate, fiul nemuritor acceptă coborârea sub zodia norocului omenesc („Da, mă voi naște din păcat.../ Cu vecinicia sunt legat,/ Ci voi să mă dezlege.”) și pornește spre Creator: „Și se tot duce... S-a tot dus.”',
    ],
    detailedParagraphs: [
      'După această uvertură, următoarele 36 de catrene — a doua mare secvență a creației — adâncesc prin repetate antiteze opoziția dintre sfere, urmată de decizia sacrificiului suprem, prin care spiritul înalt voiește să-și preschimbe ființa însăși, nu doar chipul exterior. Coordonatele asociate celor două veniri sunt „cerul” și „marea” — repere spațiale nelimitate pentru ipostaza angelică —, respectiv „soarele” și „noaptea” — dimensiuni temporale simbolice pentru arătarea demonică. Succesiunea contrastantă demonstrează puterea geniului de a-și modela forma în numele pasiunii pentru o muritoare.',
      'Deși chemările fetei („Cobori în jos…”) atrag coborârea în vis a solitarului ceresc, dialogul eșuează dramatic: tânăra dorește să-și depășească limitele („a transcende” condiția comună), dar intuiește prăpastia ontologică și se teme de privirea neomenească. Refuzul ei („Dară pe calea ce-ai deschis/ N-oi merge niciodată”) se sprijină pe antiteze senzoriale puternice — „ochiul tău mă-ngheață” versus „privirea ta mă arde” — culminând cu rugămintea ca steaua vie să coboare în lumea trecătoare.',
      'Abia acum cel chemat pricepe că împlinirea cuplului pretinde ruperea destinului impus, printr-o nouă ivire sub legea păcatului și a perisabilității. Ulterior, în capitolul al patrulea, același protagonist va apărea în postura de titan răzvrătit împotriva propriei eternități resimțite ca robie copleșitoare; această răzvrătire luminează și aluzia fonetică spre numele „Lucifer”, fără conotații moral-religioase, ci păstrând exclusiv semnificația revoltei eroice.',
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
      'Mută acțiunea la curtea împărătească și desfășoară, într-un registru familiar („Ia du-t’ de-ți vezi de treabă”), idila concretă dintre doi pământeni.',
      'Fata primește acum un nume ce o individualizează uman și îi arată potrivirea de fire cu slujitorul de la curte („băiat din flori și de pripas,/ Dar îndrăzneț cu ochii”), pierzându-și treptat aura de unicitate din debut.',
      'Vicleanul tânăr o inițiază într-un joc șăgalnic și senzual al seducției (vânarea păsărelelor, sărutul). Deși la început mărturisește dorul de cer („O, de luceafărul din cer/ M-a prins un dor de moarte”), eroina cedează farmecului teluric și uită „dorul de părinți/ Și visul de luceferi”.',
    ],
    detailedParagraphs: [
      'A treia parte, concentrată pe pământ, dezvoltă într-un limbaj colocvial („obrăjei ca doi bujori”; „du-t’ de-ți vezi de treabă”), aflat în contrast flagrant cu rostirea grav-filosofică din episodul precedent, o dragoste firească între doi muritori asemănători până și ca rezonanță onomastică. Din făptură aproape sacră, tânăra de neam mare devine treptat o ființă înseriabilă, perechea unui copil de casă („Un paj ce poartă pas cu pas/ A-mpărătesii rochii”), supusă sorții comune a celor conduși de „stele cu noroc”.',
      'Întâmplarea reia ideea centrală prin antiteza romantică dintre spiritul superior și omul obișnuit, întruchipat de băiatul fără obârșie limpede („băiat din flori și de pripas”), atras de clipa imediată și hotărât să-și întreacă rangul prin iubire: „te-ai potrivi cu mine”. Jocul lui direct și voluptuos o cucerește pe fată, risipindu-i aspirația astrală: „Să râzi mai bine şi să-mi dai/ O gură, numai una.”',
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
      'Se desfășoară simultan cu idila terestră și în continuarea secvenței secunde, mutând perspectiva în planul celest.',
      'Înfățișează ascensiunea fulgerătoare dincolo de marginile timpului și ale spațiului, până în neantul dinaintea facerii lumii („O sete care-l soarbe”), unde solitarul îl roagă pe Tatăl ceresc să îl elibereze de veșnicia devenită povară: „Părinte, mă dezleagă”, „Mi-e sete de repaos”.',
      'Creatorul îi trezește amintirea identității uitate, rostind numele solemn de Hyperion (titanul răsculat împotriva lui Zeus; din grecescul hyper-eon — „cel care merge pe deasupra”), și pune în lumină superioritatea absolută față de deșertele năzuințe omenești.',
      'În chip părintesc, îi oferă daruri compensatorii — înțelepciunea, cântarea orfică ce mișcă munții și insulele, stăpânirea oștirilor și a mărilor —, dar refuză categoric cererea de mortalitate („Dar moarte nu se poate...”), dezvăluindu-i condiția ontologică imuabilă. În final, îl îndeamnă să privească spre pământ.',
    ],
    detailedParagraphs: [
      'Partea a patra, simultană cu jocul erotic de la curte, leagă motivul călătoriei interstelare spre originea universului — la Demiurg (concept preluat din Platon pentru arhitectul lumii fizice) — de tema vremelniciei omenești. Răzvrătirea îndrăgostită a stelei, aprinsă de porunca fetei („Fii muritor ca mine”), se izbește de limitele firii sale eterne: nici stăpânul suprem nu îi poate șterge nemurirea, ci îi provoacă o anamneză prin invocarea numelui străvechi uitat, opunând veșniciei astrale efemeritatea muritorilor: „Dar piară oamenii cu toţi/ S-ar naşte iarăşi oameni”.',
      'Apelativul mitologic — desemnând pe titanul ridicat împotriva zeității supreme — amintește și de gestul dionisiac, de rebeliune, prin care cel ales cere schimbarea destinului său atemporal pentru „o oră de iubire”. Rostindu-i numele știut doar de el, Creatorul îi reamintește statutul cosmic pe care dorul de o pământeană îl umbrise temporar.',
      'Pentru a-i alina suferința, Tatăl îi propune privilegii care îl despart și mai mult de condiția umană („Să-ți dau înțelepciune?”; „Îți dau catarg lângă catarg”). Dacă solitarul nu își recunoaște pe deplin măreția și primejdia renunțării la sine („Iar tu Hyperion rămâi/ Oriunde ai apune”), glasul divin formulează verdictul impersonal al imposibilității absolute: „Dar moarte nu se poate”; „Noi nu avem nici timp, nici loc/ Şi nu cunoaştem moarte.”',
      'Întreg schimbul de replici statornicește contrastul esențial dintre repetarea ciclică a speciei muritoare și identitatea neclintită a geniului. Oamenii obișnuiți își trăiesc existența finită ca pe un drum deschis spre pieire încă din clipa nașterii („Căci toți se nasc spre a muri...”), fiind supuși hazardului exterior, pe când stâlpii universului rămân definitoriu autodeterminați și autosuficienți, condamnați la o veșnicie solitară ce nu poate fi anulată nici prin rugă („dar dă-mi o altă soarte”).',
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
      'Trezit din letargia îndrăgostirii și întors la demnitatea originară de Hiper-eon, astrul reapare pe firmament în amurg, purtând pecetea deziluziei și preschimbând patima în contemplație rece, impersonală (ataraxie ori „seninătatea abstractă”, în formula lui Titu Maiorescu).',
      'Sub lumina lui, într-un decor nocturn familiar idilelor eminesciene (cu tei înmiresmați), Cătălin își părăsește tonul șăgalnic și împrumută gravitatea rostirii înalte, înnobilat de un sentiment sincer ce șterge deosebirile sociale: „Căci ești iubirea mea dintâi/ Și visul meu din urmă.”',
      'Fata rostește din nou fosta invocație-refren, modificată însă hotărâtor: nu mai cere coborârea în casă și în viață, ci doar ocrotirea norocului („Pătrunde-n codru și în gând,/ Norocu-mi luminează!”), împăcată cu soarta pământeană.',
      'Spiritul superior își redobândește detașarea: nu se mai prăbușește în valuri, măsoară cu amărăciune fragilitatea mundană („– Ce-ți pasă ție, chip de lut,/ Dac-oi fi eu sau altul?”) și încheie creația printr-o sentință stoică asupra singurătății sale: „Trăind în cercul vostru strâmt/ Norocul vă petrece...”',
    ],
    detailedParagraphs: [
      'Ultimul capitol se așază într-o relație parțială de simetrie și contrast cu debutul. Luminat de cuvintele Creatorului asupra incompatibilității de esență, revenit din vraja amăgitoare a pasiunii la condiția de ființă eternă, Luceafărul strălucește iarăși pe boltă, însă deziluzionat față de fericirea trecătoare a pământenilor: „Dar nu mai cade ca-n trecut/ În mări din tot înaltul.” Astfel, focul sentimental de odinioară se stinge în ataraxie, acel calm obiectiv al cunoașterii pure.',
      'Totodată, finalul propune o nouă punere în oglindă a planului cosmic cu cel terestru, sub semnul înserării când contururile se topesc în umbră. Locul mării vaste de la început este luat de crângul liniștit cu flori argintii de tei. Rostirea fostului paj părăsește gluma ușoară din episodul seducției și atinge o solemnitate neașteptată sub raza stelei, sugerând că până și omul comun se poate înălța lăuntric prin devotamentul adevărat: „O, lasă-mi capul meu pe sân,/ Iubito, să se culce/ Sub raza ochiului senin/ Şi negrăit de dulce;// Cu farmecul luminii reci/ Gândirile străbate-mi,/ Revarsă linişte de veci/ Pe noaptea mea de patimi.// Şi de asupra mea rămâi/ Durerea mea de-o curmă,/ Căci eşti iubirea mea dintâi/ Şi visul meu din urmă”. Idealizarea iubitei („visul din urmă”) împlinește aspirațiile tinerei pe măsura firii sale muritoare: „Miroase florile-argintii/ Şi cad, o dulce ploaie,/ Pe creştetele-a doi copii/ Cu plete lungi, bălaie”.',
      '„Norocul” efemer al perechii fericite poartă frumusețea melancolică a unei bucurii de o clipă. Ultima chemare a Cătălinei modifică esențial vechiul refren, cerând binecuvântarea șansei pământești, semn al acceptării propriei perisabilități: „– Cobori în jos, luceafăr blând,/ Alunecând pe-o rază,/ Pătrunde-n codru şi în gând,/ Norocu-mi luminează!”',
      'Încheierea consfințește prăpastia preexistentă dintre veșnicie și vremelnicie, subliniind poziția detașată a creatorului de excepție, care, așa cum nota poetul însuși, „nu are moarte, dar n-are nici noroc”: „El tremură ca alte dăţi/ În codri şi pe dealuri,/ Călăuzind singurătăţi/ De mişcătoare valuri;/ Dar nu mai cade ca-n trecut/ În mări din tot înaltul:/ —Ce-ţi pasă ţie, chip de lut,/ Dac-oi fi eu sau altul?”',
      'Această luciditate regăsită sugerează că omul comun rămâne pururea supus capriciilor sorții, având drept unică mângâiere iubirea trecătoare. Catrenul final adună în sinteză întreaga filosofie a operei: dacă viața lumească trece ca o mască de o clipă, fără glorii durabile și fără adevăruri noi odată cu scurgerea anilor, atunci singura cale demnă a spiritului ales rămâne retragerea în propria sferă, neimplicarea și contemplarea spectacolului lumii din înaltul unei nemuriri reci: „Trăind în cercul vostru strâmt/ Norocul vă petrece,/ Ci eu în lumea mea mă simt/ Nemuritor şi rece.”',
    ],
  },
];
