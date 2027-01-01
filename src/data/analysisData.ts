export interface AnalysisTopic {
  id: string;
  shortTitle: string;
  fullTitle: string;
  subtitle: string;
}

export const ANALYSIS_TOPICS: AnalysisTopic[] = [
  {
    id: 'introducere',
    shortTitle: 'Introducere',
    fullTitle: 'Introducere și încadrare istorico-literară',
    subtitle: 'Epoca marilor clasici · Cenaclul Junimea · Ediția princeps (1883)',
  },
  {
    id: 'geneza-variante',
    shortTitle: 'Geneză / var.',
    fullTitle: 'Geneza, variantele și stabilirea textului (98 de catrene)',
    subtitle: 'De la basmul lui Kunisch la ediția Perpessicius · Intervenția lui Titu Maiorescu',
  },
  {
    id: 'curent-teorie',
    shortTitle: 'Romantism-teorie',
    fullTitle: 'Curentul literar: Romantismul — date generale',
    subtitle: 'Creatorul romantic · Categorii estetice · Cadrul natural · Arii tematice',
  },
  {
    id: 'argumente-romantism',
    shortTitle: 'Încadrarea în crt. lit.',
    fullTitle: 'Motive ale includerii în romantism a poeziei „Luceafărul”',
    subtitle: 'Două argumente specifice operei, susținute prin citate comentate',
  },
  {
    id: 'tema-idei',
    shortTitle: 'Tema',
    fullTitle: 'Tema literară și evidențierea ei prin două idei poetice',
    subtitle: 'Alegoria condiției geniului solitar · Notația marginală a autorului',
  },
  {
    id: 'titlul',
    shortTitle: 'Titlul',
    fullTitle: 'Titlul operei — semnificații și opțiune lexicală',
    subtitle: 'Sens denotativ · Sens conotativ · Aluzia fonetică la Lucifer vs. Hyperion',
  },
  {
    id: 'lirismul',
    shortTitle: 'Lirismul',
    fullTitle: 'Lirismul — „lirica măștilor” și vocile eului poetic',
    subtitle: 'Tudor Vianu · Nicolae Manolescu · Raportul cu epicul și dramaticul',
  },
  {
    id: 'figuri-stil',
    shortTitle: 'Figuri de stil',
    fullTitle: 'Figuri de stil semnificative și expresivitatea poetică',
    subtitle: 'Antiteza · Oximoronul · Metafora · Alegoria · Comparația · Epitetul · Hiperbola',
  },
  {
    id: 'motive-literare',
    shortTitle: 'Motive lit.',
    fullTitle: 'Motivele literare și exemplificarea acestora prin citate',
    subtitle: 'Fereastra · Oglinda · Oniricul · Elemente terestre și celeste · Zborul cosmic',
  },
  {
    id: 'opozitie-simetrie',
    shortTitle: 'Rel. opoz., simetrie',
    fullTitle: 'Relațiile de opoziție și simetrie compozițională',
    subtitle: 'Simetria tabloului II · Opoziții între tablouri · Tabloul I vs. V (Ataraxia)',
  },
  {
    id: 'incheiere-viziune',
    shortTitle: 'Valoare, viziune',
    fullTitle: 'Încheiere: valoarea operei, viziunea filosofică și mesajul',
    subtitle: 'Stoicismul · Influența schopenhaueriană · Mesajul de adâncime',
  },
  {
    id: 'traduceri',
    shortTitle: 'Traduceri',
    fullTitle: 'Traducerile de care a beneficiat poemul „Luceafărul”',
    subtitle: 'Circulația universală · Versiuni celebre în germană, engleză, franceză, italiană, spaniolă și alte limbi',
  },
  {
    id: 'opinii-critice',
    shortTitle: 'Opinii critice',
    fullTitle: 'Opinii critice',
    subtitle: 'De la Titu Maiorescu, G. Călinescu și Tudor Vianu la Ioana Em. Petrescu, Rosa del Conte și Nicolae Manolescu',
  },
];

export const GENEZA_DATA = {
  sursaInspiratie: {
    label: 'Sursa de inspirație',
    text: 'Punctul de pornire îl constituie basmul popular românesc „Fata din grădina de aur”, cules de germanul Richard Kunisch în călătoria sa prin Oltenia și publicat la Berlin, în 1861, într-un memorial de călătorie.',
  },
  textIntermediar: {
    label: 'Textul intermediar',
    text: 'Prelucrând această creație epică, Mihai Eminescu a scris mai întâi basmul cult în versuri „Fata-n grădina de aur”.',
  },
  treiVariante: [
    {
      title: 'Textul cules de R. Kunisch',
      detail:
        'Zmeul — rolul liric nemuritor, corespondentul viitorului Luceafăr — cere demiurgului dezlegarea de nemurire din dragoste pentru frumoasa fată de împărat; decepționat de eșec, el se răzbună fizic, prăvălind o stâncă peste cei doi muritori îndrăgostiți.',
    },
    {
      title: 'Basmul cult eminescian: „Fata-n grădina de aur”',
      detail:
        'Răzbunarea zmeului capătă o detașare superioară; pedeapsa fizică este abandonată, fiind înlocuită cu un blestem aruncat asupra celor doi pământeni fericiți: „Un chin s-aveți: a nu muri deodată!”',
    },
    {
      title: 'Varianta definitivă: „Luceafărul” (ediția Titu Maiorescu / Almanah)',
      detail:
        'Dispare blestemul final, ecoul său sublimat rămânând doar în replica nemiloasă „chip de lut”, lăsând loc unei atitudini lirice de acceptare a condiției prestabilite, în pofida suferinței astrului și a dezamăgirii provocate de firea umană mărginită și schimbătoare. În plus, textul final nu modifică doar numele rolurilor lirice, ci aduce o exprimare artistică superioară și o viziune filosofică inexistentă în variantele anterioare.',
    },
  ],
  perpessiciusVariante: {
    intro:
      'Perpessicius delimitează o etapă premergătoare și 5 variante autonome (1873–1883, însumând peste 600 de strofe lucrate în manuscrise):',
    preliminara:
      'Preliminară (1873–1875): basmul versificat „Fata în grădina de aur” (după legenda culeasă din zona Olteniei de către R. Kunisch, un călător german în trecere pe meleagurile românești).',
    cinciVariante: [
      { period: '1880–1881', desc: 'Redactare incipientă, fragmentară.' },
      { period: '1881', desc: 'Prima formă integrală (115 strofe), cu celebra notă a poetului despre alegoria geniului.' },
      { period: 'aprilie 1882', desc: '„Legenda Luceafărului” (105 strofe), citită la „Junimea”.' },
      { period: 'octombrie 1882', desc: 'Versiune de tranziție, „șlefuită” după lecturile de la „Junimea”.' },
      {
        period: 'Definitiva — aprilie 1883',
        desc: '98 de catrene / 392 de versuri, publicată în Almanahul Societății Academice Social-Literare „România Jună” (Viena) și reprodusă în „Convorbiri literare” (august 1883).',
      },
    ],
    alteAparitii:
      'Alte două apariții din 1883 nu sunt redactări noi ale poetului: traducerea germană a lui Mite Kremnitz (93 de strofe) și ediția princeps a lui Titu Maiorescu (94). Ulterior, Petru Creția a recuperat din manuscrise o variantă maximală a discursului Demiurgului, numărând 24 de strofe.',
  },
  diferenteCantitative: [
    'Trecerea de la 61 de octave (488 versuri, în „Fata în grădina de aur”) la catrenul iambic scurt (7–8 silabe, rimă încrucișată).',
    'Comprimare progresivă (număr de strofe): 115 (B) → 105 (C) → 98 (Almanah) → 94 (Maiorescu).',
    'Discursul Demiurgului (tabloul IV / fragmentul cosmic) se reduce de la 24 de strofe (manuscrise) la 11 (Almanah) și 7 (Maiorescu).',
  ],
  diferenteIdeatice: [
    {
      label: 'De la basm la alegorie filozofică',
      text: 'Schema folclorică devine o meditație romantică (schopenhauerian-kantiană) asupra condiției tragice a geniului și a incomunicabilității (Tudor Vianu, George Călinescu, Dumitru Caracostea).',
    },
    {
      label: 'Metamorfoza finalului',
      text: 'Răzbunarea crudă din basmul lui Kunisch devine în „Fata în grădina de aur” un blestem amar („Un chin s-aveți: de-a nu muri deodată!”), iar în „Luceafărul” se purifică în ataraxie și detașare rece („Nemuritor și rece”).',
    },
    {
      label: 'Epurarea doctrinară',
      text: 'Variantele A și B conțineau trimiteri explicite la Brahma, Buddha, Plato și panteism; varianta finală le elimină, ridicând conflictul la o ontologie universală (timp vs. eternitate).',
    },
    {
      label: 'Efectul tăieturii lui Maiorescu',
      text: 'Suprimând 4 strofe din discursul Demiurgului (cele 3 oferte făcute lui Hyperion: cântarea orfică, conducerea împărățiilor, gloria militară) și rescriind 2 versuri, Maiorescu a estompat dimensiunea activă și creatoare a geniului.',
    },
  ],
  stabilireaVariantei: {
    steps: [
      {
        title: '1. Voința autorului (aprilie 1883)',
        text: 'Mihai Eminescu însuși a definitivat forma de 98 de catrene și a trimis-o spre tipar la Viena, înainte de declanșarea bolii.',
      },
      {
        title: '2. Intervenția lui Titu Maiorescu (decembrie 1883)',
        text: 'În ediția princeps „Poesii”, criticul a redus poemul la 94 de strofe din rațiuni de concizie clasicistă. Timp de peste 50 de ani, această versiune a dominat circulația (susținută, de ex., de G. Ibrăileanu, dar contestată de Ion Scurtu și G. Bogdan-Duică).',
      },
      {
        title: '3. Decizia filologică a lui Perpessicius (1939–1943)',
        text: 'În ediția academică „Opere”, Perpessicius a aplicat principiul ultimei voințe a autorului, a respins amputarea maioresciană și a restabilit textul integral din Almanah și Convorbiri literare (98 de catrene). Această soluție, confirmată de D. Murărașu, D. Vatamaniuc și Petru Creția, a devenit norma științifică și didactică actuală.',
      },
    ],
    originalStanza: [
      'Iar tu Hyperion rămâi',
      'Oriunde ai apune...',
      'Cere-mi cuvântul meu dentâi –',
      'Să-ți dau înțelepciune?',
    ],
    maiorescuStanza: [
      'Iar tu, Hyperion, remâi',
      'Ori unde ai apune,',
      'Tu ești din forma cea d’intăi,',
      'Ești vecinică minune.',
    ],
    schimbariConcrete: [
      {
        title: '1. Substituția poetică',
        text: 'Maiorescu a eliminat versurile 3–4 ale lui Mihai Eminescu (prima ofertă a Demiurgului: „cuvântul dintâi / înțelepciunea”) și a compus el însuși două stihuri noi („Tu ești din forma cea d’intăi,/ Ești vecinică minune.”) pentru a lega discursul după tăierea strofelor 82–84. Acestea nu există în niciun manuscris eminescian.',
      },
      {
        title: '2. Schimbarea de sens și punctuație',
        text: 'A încadrat numele Hyperion între virgule (în Almanah lipseau, unde apelativul avea valoare predicativă/atributivă: „tu rămâi Hyperion”, nu vocativă). De asemenea, a înlocuit punctele de suspensie din versul 2 („apune...”) cu o virgulă („apune,”) și a transformat finalul strofei din interogație (?) în constatare afirmativă.',
      },
      {
        title: '3. Ruptura de legătură cu strofa 85',
        text: 'În ediția Maiorescu, după versul inventat „Ești vecinică minune.” urmează imediat strofa 85 („Și pentru cine vrei să mori?/ Întoarce-te, te-ndreaptă...”), dispărând astfel replica-pivot a lui Mihai Eminescu din finalul strofei 84 („Dar moartea nu se poate...”), care motiva direct întrebarea următoare.',
      },
    ],
  },
};

export const ROMANTISM_TEORIE = {
  definitie: 'Orientare literară dominantă în literatura română din secolul al XIX-lea.',
  aspecte: [
    {
      title: 'Creatorul romantic',
      text: 'Este marcat de vocația absolutului, de aspirația spre autenticitatea trăirilor, caracterelor și situațiilor, precum și de înclinația spre depășirea unui destin prestabilit, a condițiilor sociale ori a puterilor impuse. Poetul romantic se caracterizează prin hipersensibilitate, tensiune permanentă, melancolie iremediabilă, valorificarea fondului mitic (prin simbol și metaforă) și afirmarea individualului și a specificului național în raport cu valori universale.',
    },
    {
      title: 'Modalități și categorii estetice specifice',
      text: 'Scriitorii romantici preferă evadarea în copilărie, în vis/reverie sau călătoria imaginară în trecut, într-un decor exotic ori de basm. Fantasticul este categoria estetică predilectă, ilustrată prin eroi neobișnuiți, teme și procedee aparte.',
    },
    {
      title: 'Cadrul natural în poezia romantică',
      text: 'Natura nu mai apare statică, ci umanizată, deseori nocturnă, construind o consonanță (potrivire) afectivă cu eul poetic, oferind protecție, indicii ale stărilor interioare și dorul eternizării și sugerând fie o stare dionisiacă (tulbure, titanică), fie una apolinică (armonioasă, echilibrată emoțional).',
    },
    {
      title: 'Procedee și arii tematice',
      text: 'Sentimentele sunt intensificate prin antiteze uneori forțate. Printre temele și motivele literare privilegiate în romantismul poeziilor se numără: dragostea, natura, istoria/timpul, efemeritatea destinului uman, deșertăciunea (vanitas vanitatum), hazardul existenței comune, ruinele, geniul, aspirația spre absolut, singurătatea, meditația nocturnă, viața ca vis, lumea ca spectacol/teatru, contemplarea, dorul, nostalgia și refugiul într-un univers compensatoriu.',
    },
  ],
};

export const ARGUMENTE_ROMANTISM = [
  {
    number: 'Argumentul 1',
    title: 'Atitudinea estetică eminamente romantică — nemulțumirea cu datele funciare și dorința de a le transcende',
    items: [
      {
        actor: 'Luceafărul (simbol al genialității)',
        text: 'Își respinge propria condiție și încearcă să experimenteze statutul de muritor fericit („El tremura-n oglindă,/ Căci o urma adânc în vis/ De suflet să se prindă.”), ajungând la o revoltă dionisiacă, titanică, în care își cere umanizarea efemeră:',
        quote: '„Reia-mi al nemuririi nimb/ Și focul din privire,/ Și pentru toate dă-mi în schimb/ O oră de iubire...”',
      },
      {
        actor: 'Tânăra îndrăgostită (exponent al omului obișnuit)',
        text: 'Dorește să depășească realitatea accesibilă, chemând astrul în lumea ei:',
        quote: '„Cobori în jos, luceafăr blând,/ Alunecând pe-o rază,/ Pătrunde-n casă și în gând/ Și viața-mi luminează!”',
      },
      {
        actor: 'Pajul Cătălin',
        text: 'Are îndrăzneala, izvorâtă din dragoste, de a-și depăși statutul social modest, țintind spre fata de neam împărătesc:',
        quote: '„Cu obrăjei ca doi bujori/ De rumeni, bată-i vina,/ Se furișează pânditor/ Privind la Cătălina.”',
      },
    ],
  },
  {
    number: 'Argumentul 2',
    title: 'Articularea universului poetic prin procedeul antitezei și al relațiilor de opoziție multiple',
    items: [
      {
        actor: 'Opoziții lexicale, ipostaze contradictorii și planuri ontologice',
        text: 'Opozițiile nu vizează doar cuvinte sau sintagme („eu sunt vie, tu ești mort”; „Cum că eu sunt nemuritor,/ Și tu ești muritoare?”; „sfera mea” vs. „cămara ta”; „ochiul tău mă-ngheață” vs. „Privirea ta mă arde”), ci și ipostaze contradictorii ale astrului, cum ar fi cele două întrupări ale sale („Un înger se arată” vs. „Un demon se arată”) sau planuri ontologice și ideatice distincte: cosmic/celest vs. teluric/pământesc; realitate vs. visare; aproape vs. departe; ilimitat vs. limitat („cerul este tatăl meu/ Și mumă-mea e marea”; „căci unde-ajunge nu-i hotar” vs. „cercul vostru strâmt”); eternitate vs. efemeritate:',
        quote: '„Noi nu avem nici timp, nici loc/ Și nu cunoaștem moarte, Iar tu, Hyperion, rămâi/ Oriunde ai apune...” vs. „Ei doar au stele cu noroc/ Și prigoniri de soarte.”',
      },
      {
        actor: 'Oximoronul — intensificarea emoțiilor',
        text: 'Intensitatea emoțiilor este sporită și prin oximoron, figură ce îmbină sensuri antinomice:',
        quote: '„recile scântei”, „un mort frumos cu ochii vii”.',
      },
    ],
  },
];

export const TEMA_DATA = {
  marturisire:
    'Pornind și de la mărturisirea autorului din notațiile marginale, conform căreia poemul este o alegorie pe tema destinului uman: „dacă geniul nu cunoaște moarte, iar numele lui scapă de noaptea uitării, aici, pe pământ, el nu e capabil a fi fericit, nici a ferici pe cineva. El n-are moarte, dar n-are nici noroc”.',
  enuntTema:
    'Tema este condiția nefericită a omului de geniu solitar, lipsit de împlinire sufletească și predestinat să existe într-o societate incapabilă să-l înțeleagă, să-l accepte și să-i ofere fericirea prin iubire, în pofida atributelor sale de excepție (veșnicia și superioritatea), corelată cu aspirația spre absolut a omului obișnuit.',
  ideiPoetice: [
    {
      nr: 'Ideea poetică 1',
      context: 'În tabloul cosmogonic (dialogul cu Părintele)',
      text: 'Geniul dispune de șansa eternizării prin creația sa strălucită, prin numele cu care o realizează, și aparține unei sfere astrale, îndepărtate de lumea muritorilor limitați: „– Din sfera mea venii cu greu/ Ca să-ți urmez chemarea; Și soarele e tatăl meu,/ Iar noaptea-mi este muma.” Prin contrast, ființa omenească obișnuită are o existență limitată temporal, pieritoare, fiind supusă ciclului inexorabil al nașterii și al morții:',
      quote: '„Dar piară oamenii cu toți,/ S-ar naște iarăși oameni.” · „Căci toți se nasc spre a muri/ Și mor spre a se naște.”',
    },
    {
      nr: 'Ideea poetică 2',
      context: 'În secvența poetică finală',
      text: 'Întors în sfera sa cerească după conștientizarea propriei superiorități, Luceafărul își asumă statutul originar și contemplă senin, detașat, fără implicare sentimentală, fericirea perechii de muritori. Neîmplinit pe pământ în clipa trecătoare („ora de iubire”), geniul însingurat și neînțeles de ființele limitate se consolează cu natura sa eternă:',
      quote: '„Dar nu mai cade ca-n trecut/ În mări din tot înaltul :.../ Ci eu în lumea mea mă simt/ Nemuritor și rece.”',
    },
  ],
};

export const TITLUL_DATA = {
  intro:
    'Sintetic, titlul constituie pragul de intrare în universul imaginar al operei, deschizând orizontul de așteptare al cititorului. Gramatical, este un substantiv articulat hotărât: „Luceafărul”.',
  dimensiuni: [
    {
      title: 'Sensul denotativ / propriu',
      text: 'Desemnează numele popular al primei stele strălucitoare vizibile pe bolta cerească la momentul înserării (în popor, planeta Venus, sau orice astru luminos al serii): „Luceafărul așteaptă”, „Eu sunt luceafărul de sus”.',
    },
    {
      title: 'Sensul conotativ / figurat',
      text: 'Reprezintă alegoria mărturisită a omului de geniu, care strălucește prin sensibilitate și capacitate de înțelegere a lumii, dar rămâne izolat de lumea comună ca o stea, fiind eternizat prin numele său și prin moștenirea spirituală a creației.',
    },
    {
      title: 'Aluzia fonetică și opțiunea lexicală',
      text: 'Asemănarea fonetică cu Lucifer — îngerul căzut din tradiția creștină — susține conotativ tema răzvrătirii împotriva Creatorului divin, fără a implica însă o judecată religioasă negativă. Poetul a ales pentru titlu denumirea populară accesibilă („Luceafărul”) — mai potrivită pentru a sugera geniul și aspirațiile sale — și nu pe cea mitologică și solemnă („Hyperion”), rezervată discursului sobru, cvasifilosofic din dialogul cu Demiurgul.',
    },
  ],
};

export const LIRISMUL_DATA = {
  citatCritici:
    '„Deși se sprijină pe o schemă epică de basm și pe scene dialogate de factură dramatică, «Luceafărul» este, în esență, un text liric (un poem romantic bazat pe lirismul măștilor), în care «rolurile lirice» (Hyperion, Cătălina, Cătălin, Demiurgul) sunt, de fapt, instanțe simbolice/ voci ale eului poetic.”',
  explicatieCritici:
    'Așa cum au demonstrat criticii literari Tudor Vianu (cu conceptul de „lirism al măștilor”) și Nicolae Manolescu (vorbind despre „vocile lirice”), Hyperion, Cătălina, Cătălin și Demiurgul nu sunt persoane reale, independente, ci ipostaze sau măști ale aceluiași Eu liric. Poetul își scindează propriul suflet în mai multe voci care dialoghează între ele.',
  puncte: [
    {
      title: 'Tipul de lirism',
      text: 'Poezia se caracterizează printr-un lirism predominant obiectiv, realizat prin formula liricii măștilor.',
    },
    {
      title: 'Raportul cu epicul și dramaticul',
      text: 'Deși incipitul narativ și indicii temporali („în vremea asta”) păstrează urmele basmului și creează senzația de epic, iar dialogurile dintre rolurile lirice generează impresia de dramatic, textul își menține ferm coordonatele lirice.',
    },
    {
      title: 'Ipostazele eului liric — măștile',
      text: 'Eul poetic se proiectează în patru „voci/roluri lirice distincte”: Luceafărul/Hyperion, Părintele (numit și Demiurg exclusiv în analizele consacrate textului!), fata de împărat/Cătălina și pajul Cătălin.',
    },
    {
      title: 'Intensitatea / tensiunea lirică',
      text: 'Este amplificată de limbajul figurat, de abundența procedeelor stilistice variate și de viziunea filosofică ce impregnează versurile, detașând categoric capodopera de epicul minor al scrierilor narative anterioare înrudite.',
    },
  ],
};

export const OPOZITIE_SIMETRIE_DATA = {
  intro:
    'Întregul poem este construit pe relații de recurență, opoziție și simetrie între cele două universuri antagonice — al geniului (Luceafărul/Hyperion) și al muritorului obișnuit (fata de împărat/Cătălina și Cătălin) — opuse atât prin natura lor (eternă, autodeterminată și autosuficientă vs. finită, imprevizibilă și condiționată din exterior), cât și prin capacitatea de a iubi (sacrificiul absolut al astrului vs. inconstanța și mărginirea omului comun).',
  axe: [
    {
      title: 'Simetria internă a tabloului II',
      text: 'Se realizează prin recurența celor două invocații ale fetei (strofa-refren „Cobori în jos, luceafăr blând...”), urmate simetric de perechea de metamorfoze antitetice (angelică și demonică) și de refuzul aceleiași fete.',
    },
    {
      title: 'Opoziția între tablouri',
      text: 'Tabloul II vs. III: discursul înalt, filosofic și încercarea imposibilă a unirii cosmice sunt puse în contrast cu idila pământeană și registrul familiar al vorbirii. Tabloul III vs. IV: iubirea omenească imediată și concretă se opune zborului intersideral și meditației cosmogonice din planul astral.',
    },
    {
      title: 'Simetria parțială dintre tabloul I și tabloul V / final',
      text: 'Ambele secvențe se plasează în cadrul cosmic-terestru al înserării, surprind apariția astrului și conțin chemarea fetei.',
    },
    {
      title: 'Opoziția parțială dintre tabloul I și tabloul V / final (Ataraxia)',
      text: 'În secvența inițială, preafrumoasa fată are trăsături aproape sacre și aspiră spre idealul astral, iar Luceafărul privește cu pasiune și coboară spre ea; în tabloul final, Cătălina își pierde unicitatea și dorul de luceferi, devine o ființă înseriabilă (obișnuită) alături de Cătălin, modifică strofa-refren pentru a cere doar ocrotirea norocului pământesc, iar astrul nu mai cade în mări, adoptând ATARAXIA — indiferența senină în fața incompatibilității ireductibile a celor două lumi.',
    },
  ],
};

export const FIGURI_DE_STIL = [
  {
    figura: 'Antiteza',
    explicatie:
      'Procedeu compozițional și stilistic fundamental prin care se opun entități, trăiri, spații și lumi incompatibile, sporind tensiunea dramatică a imposibilității comunicării:',
    subpuncte: [
      'Opoziția existențială dintre cele două condiții: „Căci eu sunt vie, tu eşti mort, / Şi ochiul tău mă-ngheaţă.” (str. 24), respectiv „Cum că eu sunt nemuritor, / Şi tu eşti muritoare?” (str. 38).',
      'Antiteza reacțiilor afective ale fetei față de cele două întrupări: „ochiul tău mă-ngheaţă” (ipostaza angelică) vs. „privirea ta mă arde” (ipostaza demonică, str. 37).',
      'Opoziția dintre efemeritatea umană și eternitatea astrală în cuvintele Demiurgului: „Ei doar au stele cu noroc / Şi prigoniri de soarte, / Noi nu avem nici timp, nici loc / Şi nu cunoaştem moarte.” (str. 78) și „Căci toţi se nasc spre a muri / Şi mor spre a se naşte.” (str. 80).',
      'Contrastul dintre registrul terestru (zilele goale) și aspirația nocturnă: „De-aceea zilele îmi sunt / Pustii ca nişte stepe, / Dar nopţile-s de-un farmec sfânt / Ce nu-l mai pot pricepe.” (str. 62).',
      'Antiteza finală dintre planul mundan și lumea absolută a geniului: „Trăind în cercul vostru strâmt / Norocul vă petrece, / Ci eu în lumea mea mă simt / Nemuritor şi rece.” (str. 98).',
    ],
  },
  {
    figura: 'Oximoronul',
    explicatie:
      'Îmbină termeni cu sensuri contradictorii pentru a exprima intensitatea emoțională, caracterul straniu al întrupărilor și tensiunea dintre viață și moarte:',
    subpuncte: [
      '„Un mort frumos cu ochii vii / Ce scânteie-n afară.” (str. 18) — asociază paloarea mortuară a trupului plăsmuit din ape cu vitalitatea supranaturală a privirii.',
      '„Ţesând cu recile-i scântei / O mreajă de văpaie.” (str. 8) — îmbină răceala astrală („recile-i scântei”) cu ardoarea pasiunii („văpaie”).',
      '„Pe noaptea mea de patimi” vs. „Cu farmecul luminii reci” (str. 90) — alătură lumina și răceala contemplativă în contrast cu tumultul pasional.',
      '„Mă dor de crudul tău amor / A pieptului meu coarde” (str. 37) — asocierea paradoxală dintre cruzime și iubire.',
    ],
  },
  {
    figura: 'Metafora',
    explicatie:
      'Valorifică fondul mitic, transfigurează realitatea sensibilă și adâncește sensurile filosofice ale operei:',
    subpuncte: [
      'Structurile spațiale („cerul”, „marea”, str. 19) și temporale („soarele”, „noaptea”, str. 33) definesc originile astrale ale celor două întrupări.',
      'Întinderile marine și lumina cerească: „Pe mişcătoarele cărări” (marea, str. 4), „O mreajă de văpaie” (str. 8), „palate de mărgean” (str. 22), „a chaosului văi” (str. 29, 67).',
      'Discursul Demiurgului opune veșnicia vieții trecătoare: „Când valuri află un mormânt, / Răsar în urmă valuri” (str. 77), „Din sânul vecinicului ieri” (str. 79), „De greul negrei vecinicii” (str. 71).',
      'Idila terestră aduce figuri ale tandreței: „florile-argintii / Şi cad, o dulce ploaie” (str. 93), „visul meu din urmă” (str. 91 — idealizarea iubitei de către Cătălin).',
      'Expresia nemiloasă „chip de lut” (str. 97) și „cercul vostru strâmt” (str. 98) concentrează natura fragilă, pieritoare a omului și limitarea existenței comune, substituind vechiul blestem din basm.',
    ],
  },
  {
    figura: 'Alegoria',
    explicatie:
      'Concretizează idei abstracte și filosofice printr-o succesiune de imagini, roluri lirice și situații simbolice:',
    subpuncte: [
      'Întreaga scriere este o amplă alegorie a condiției nefericite a omului de geniu în lume (potrivit propriei explicații a poetului: „El n-are moarte, dar n-are nici noroc”).',
      'Răzvrătirea lui Hyperion/Lucifer în fața Părintelui („Reia-mi al nemuririi nimb / ... / Şi pentru toate dă-mi în schimb / O oră de iubire...”, str. 73) simbolizează nostalgia absolutului uman și revolta titanului împotriva propriei eternități solitare.',
      'Idila dintre Cătălin și Cătălina („Sub şirul lung de mândri tei / Şedeau doi tineri singuri”, str. 88) ilustrează alegoric iubirea pământeană, compatibilă și trecătoare, a oamenilor obișnuiți.',
    ],
  },
  {
    figura: 'Comparația',
    explicatie:
      'Subliniază contraste și analogii esențiale între portrete, stări sufletești și imensitatea spațiului:',
    subpuncte: [
      'Unicitatea și sacralitatea copilei în debut: „Cum e Fecioara între sfinţi / Şi luna între stele.” (str. 2).',
      'Paloarea spectrală a întrupării angelice: „Iar umbra feţei străvezii / E albă ca de ceară” (str. 18).',
      'Intensitatea tulburătoare a privirii demonice: „Dar ochii mari şi minunaţi / Lucesc adânc himeric, / Ca două patimi fără saţ” (str. 32).',
      'Întinderea haosului și a golului primordial: „Ca niște mări, de-a-notul...” (str. 68), „E un adânc asemene / Uitării celei oarbe.” (str. 70).',
      'Prospețimea pământeană și șiretlicul pajului: „Cu obrăjei ca doi bujori” (str. 46), „Cum vânătoru-ntinde-n crâng / La păsărele laţul” (str. 52).',
      'Golul sufletesc al tinerei în absența stelei: „De-aceea zilele îmi sunt / Pustii ca nişte stepe” (str. 62).',
    ],
  },
  {
    figura: 'Epitetul',
    explicatie:
      'Marchează evoluția viziunii asupra eroilor, cromaticii și atmosferei romantice — de la registrul fabulos din incipit la seninătatea detașată a finalului:',
    subpuncte: [
      'Determinări ornante și superlative din incipit: „prea frumoasă fată” (str. 1), „falnicelor bolţi” (str. 3), „Corăbii negre” (str. 4), „negrului castel” (str. 7).',
      'Atribute cromatice și plastice în portretele stelei: „păr de aur moale”, „vânăt giulgi” (str. 17), „negre viţele-i de păr”, „rumene văpăi” (str. 29–30), „Marmoreele braţe” (str. 31), „părul tău bălai” (str. 35).',
      'Trăsături ale atmosferei terestre și idilice: „mândri tei” (str. 88), „florile-argintii” (str. 93), „plete lungi, bălaie” (str. 93), „ochiului senin” (str. 89).',
      'Nuanțe cu valoare filosofică în final: „pământ rătăcitor” (str. 85), „luminii reci” (str. 90), „cercul vostru strâmt”, „Nemuritor şi rece” (str. 98).',
    ],
  },
  {
    figura: 'Hiperbola',
    explicatie:
      'Amplifică proporțiile temporale, spațiale și siderale dincolo de limitele experienței omenești:',
    subpuncte: [
      'Zborul fulgerător al Luceafărului spre Demiurg: „Şi căi de mii de ani treceau / În tot atâtea clipe.” (str. 65).',
      'Infinitatea bolților cerești străbătute: „Un cer de stele dedesubt, / Deasupra-i cer de stele - / Părea un fulger ne-ntrerupt / Rătăcitor prin ele.” (str. 66).',
      'Dimensiunea orfică și fabuloasă a darurilor oferite de Creator: „Ca dup-a ei cântare / Să se ia munţii cu păduri / Şi insulele-n mare?” (str. 82) și „Ţi-aş da pământul în bucăţi / Să-l faci împărăţie.” (str. 83).',
      'Nemărginirea duratei promise în palatele adâncurilor: „Te-oi duce veacuri multe, / Şi toată lumea-n ocean / De tine o s-asculte.” (str. 22).',
    ],
  },
  {
    figura: 'Personificarea',
    explicatie:
      'Atribuie însușiri, gesturi și trăiri sufletești stihiilor universului, duratei și naturii:',
    subpuncte: [
      'Timpul și devenirea universului: „Şi vremea-ncearcă în zadar / Din goluri a se naşte.” (str. 69).',
      'Natura participând la taina înserării: „Răsare luna liniştit / Şi tremurând din apă” (str. 87), „Părea un fulger ne-ntrerupt / Rătăcitor prin ele.” (str. 66).',
      'Astrul însuflețit de iubire și dezamăgire: „Luceafărul aşteaptă” (str. 3), „El asculta tremurător” (str. 14), „Se stinse cu durere” (str. 28).',
    ],
  },
  {
    figura: 'Invocația și interogația retorică',
    explicatie:
      'Accentuează caracterul dramatic al replicilor și frământarea lăuntrică a protagoniștilor:',
    subpuncte: [
      'Invocația-refren a tinerei (cu variația semantică din final): „Cobori în jos, luceafăr blând, / Alunecând pe-o rază, / Pătrunde-n casă şi în gând / Şi viaţa-mi luminează!” (str. 13, 27) vs. „Norocu-mi luminează!” (str. 95).',
      'Întrebările rostite de Părinte și de Hyperion: „Şi pentru cine vrei să mori?” (str. 85), „Dar cum ai vrea să mă cobor? / Au nu-nţelegi tu oare...” (str. 38), „—Ce-ţi pasă ţie, chip de lut, / Dac-oi fi eu sau altul?” (str. 97).',
    ],
  },
];

export const MOTIVE_LITERARE = [
  {
    motiv: 'Motivul ferestrei (asociat cu al stelei)',
    citat: '„Lângă fereastră, unde-n colț/ Luceafărul așteaptă.”',
    interpretare:
      'Fereastra funcționează ca un prag simbolic între lumea închisă, pământeană a castelului și nemărginirea bolții cerești. Prin ea se naște aspirația ființei comune spre idealul astral, ilustrând chiar mesajul poemului: atracția reciprocă, dar iremediabil limitată, dintre două existențe despărțite prin esență.',
  },
  {
    motiv: 'Motivul oglinzii',
    citat: '„Și din oglindă luminiș/ Pe trupu-i se revarsă”',
    interpretare:
      'Oglinda este spațiul magic de mediere în care astrul rece pătrunde în interioritatea muritoarei, pregătind întâlnirea din vis. Ea subliniază ideea potrivit căreia comunicarea dintre geniu și omul obișnuit se poate produce doar indirect, în planul imaginar și iluzoriu, nu în realitatea concretă.',
  },
  {
    motiv: 'Motivul oniric / visului',
    citat: '„Căci o urma adânc în vis/ De suflet să se prindă.”',
    interpretare:
      'Visul anulează temporar granițele fizice dintre etern și trecător, permițând cele două întrupări ale Luceafărului și dialogul lor patetic. Totodată, caracterul lui efemer confirmă viziunea pesimist-romantică a operei: împlinirea absolută prin iubire rămâne o reverie imposibil de transferat în planul diurn.',
  },
  {
    motiv: 'Motivul elementelor naturale terestre și celeste (teiul și florile de tei, cerul, luna — motivul selenar, noaptea/meditația nocturnă, apa, cosmosul)',
    citat:
      '„Sub șirul lung de mândri tei/ Ședeau doi tineri singuri”; „Miroase florile-argintii”; „Deasupra-i cer de stele”; „Privea în zare cum pe mări/ Răsare și străluce”; „Căci tu izvor ești de vieți”; „Să se ia munții cu păduri/ Și insulele-n mare?”; „Porni luceafărul. Creșteau/ În cer a lui aripe”; „Căci este sara-n asfințit/ Și noaptea o să-nceapă”',
    interpretare:
      'Natura terestră (teiul, florile argintii, crângul) ocrotește iubirea firească, caldă și accesibilă a cuplului Cătălin–Cătălina, în contrast direct cu elementele cosmice (cerul, marea, noaptea, stelele), care definesc măreția solitară a lui Hyperion. Această dublă geografie poetică adâncește mesajul antitezei ontologice dintre armonia pământeană limitată și absolutul astral.',
  },
  {
    motiv: 'Motivul dorului și al reveriei',
    citat: '„De dorul lui și inima/ Și sufletu-i se împle.”',
    interpretare:
      'Dorul traduce tensiunea interioară a ființei care presimte o lume mai înaltă decât cotidianul, dar se teme să își piardă condiția proprie. În economia mesajului operei, acest sentiment ambiguu pregătește trecerea fetei de la aspirația ideală spre acceptarea firească a iubirii omenești.',
  },
  {
    motiv: 'Motivul călătoriei interstelare (zborul cosmic)',
    citat: '„Porni luceafărul. Creșteau/ În cer a lui aripe,/ Și căi de mii de ani treceau/ În tot atâtea clipe.”',
    interpretare:
      'Zborul fulgerător dincolo de timp și spațiu evidențiază dimensiunea titanică și capacitatea de jertfă a geniului care dorește să cunoască „ora de iubire”. Călătoria spre Demiurg conduce însă la revelația sinelui și la conștientizarea faptului că ordinea eternă a universului nu poate fi răsturnată pentru o clipă pieritoare.',
  },
  {
    motiv: 'Motivul perisabilității / efemerității și al deșertăciunii (vanitas vanitatum)',
    citat: '„Ei numai doar durează-n vânt/ Deșerte idealuri”',
    interpretare:
      'Cuvântarea Demiurgului demontează iluzia durabilității omenești, arătând că generațiile se succed într-un ciclu repetitiv al nașterii și morții. Acest motiv susține mesajul filosofic de inspirație schopenhaueriană potrivit căruia sacrificarea eternității pentru efemeritatea mundană este lipsită de temei.',
  },
  {
    motiv: 'Motivul singurătății astrului / geniului',
    citat: '„Călăuzind singurătăți/ De mișcătoare valuri”',
    interpretare:
      'Solitudinea este prețul inevitabil al superiorității spirituale și al permanenței în lume: geniul luminează orizontul tuturor, dar nu poate împărtăși căldura existenței obișnuite. În mesajul poemului, această însingurare nu reprezintă o înfrângere, ci condiția demnă a spiritului nemuritor.',
  },
  {
    motiv: 'Motivul hazardului existenței comune (al norocului)',
    citat: '„Norocul vă petrece”',
    interpretare:
      'Norocul exprimă legea schimbătoare a lumii terestre, guvernată de întâmplare, pasiune trecătoare și „prigoniri de soarte”. Opoziția față de destinul necesar al astrului fixează concluzia operei: fericirea muritorilor depinde de clipă și de șansă, pe când geniul se sustrage acestora prin luciditate.',
  },
  {
    motiv: 'Motivul neimplicării sufletești (răcelii / contemplării)',
    citat: '„Ci eu în lumea mea mă simt/ Nemuritor și rece.”',
    interpretare:
      'Răceala finală nu traduce indiferență disprețuitoare, ci ataraxia stoică dobândită după o încercare dureroasă de apropiere de uman. Prin această retragere senină, poemul își pecetluiește mesajul de adâncime: spiritul ales își regăsește pacea doar asumându-și propria natură contemplativă și eternă.',
  },
];

export const INCHEIERE_DATA = {
  valoare:
    '„Luceafărul” reprezintă o capodoperă lirică a literaturii române și universale, un punct de referință absolut pentru romantismul secolului al XIX-lea. Interpretat ca un basm al ființei în expansiune sufletească și ca o conjugare poetică a verbului „a fi”, poemul impresionează prin îmbinarea desăvârșită a surselor populare și culte cu o profundă viziune filosofică.',
  viziuneFilosofica:
    'Stoicismul și influența schopenhaueriană: Soluția finală a astrului este detașarea stoică — aceeași pe care o propunea filosoful Arthur Schopenhauer ca mijloc de anihilare a voinței de a fi („o sete care-l soarbe”) și a suferinței existențiale. Geniul se definește prin capacitatea de abstragere din cotidian și de contemplare; el se eliberează din mrejele lumești (nu fără suferință interioară) prin apatie (absența pasiunii și a implicării sufletești), spre a evita deziluzia, sustrăgându-se atât durerii, cât și plăcerii care tulbură pacea spiritului și sublimându-și patosul într-o seninătate indiferentă.',
  mesajAdancime: [
    'Existența și universul terestru sunt supuse vremelniciei, fericirea mundană nu este decât masca unei clipe trecătoare, lumea e o scenă pe care se joacă mereu aceeași piesă cu roluri neschimbate și alți actori, măreția este lipsită de glorie, iar experiența în timp nu aduce adevăruri noi (trecutul și viitorul repetând același adevăr). De aceea, singura atitudine recomandabilă rămâne retragerea, regăsirea propriului sine, non-participarea și contemplarea vieții ca spectacol.',
    'În plan universal, poemul fixează aventura tragică a două ființe diferite care își iubesc, în chip iluzoriu, una în cealaltă ceea ce nu pot fi niciodată: un solitar nemuritor, ispitit de căldura omenească și gata de jertfă, dar incapabil să-și anuleze esența fără a-și pierde identitatea și limbajul propriu, față în față cu o ființă efemeră, tentată de absolut și dezmărginire, dar inconstantă și dezamăgitoare în aspirații. Aceste diferențe nu sunt însă calități sau defecte, ci date ontologice înnăscute, predestinate celor două realități ireductibil incompatibile, puse în contrast în dulcele stil romantic.',
  ],
};

export const TRADUCERI_DATA = {
  introducere:
    'Datorită profunzimii filosofice și muzicalității prozodice (catrenul iambic cu rimă încrucișată, alternând terminațiile masculine cu cele feminine), „Luceafărul” este socotit una dintre cele mai anevoioase creații din literatura universală sub aspectul transpunerii. Cu toate acestea, capodopera a cunoscut o circulație internațională remarcabilă, apărând în peste 60 de graiuri de pe toate continentele.',
  dificultati:
    'Provocarea esențială a tălmăcirii constă în echivalarea sincretismului dintre registrele lexicale (formula populară de basm, vorbirea familiară și discursul cosmogonic abstract), a cuvintelor intraductibile ca „dor” și a ritmului iambic scurt de 7–8 silabe, fără a altera sensurile ontologice.',
  limbi: [
    {
      limba: 'Limba germană',
      detalii:
        'Chiar în anul apariției (1883), Mite Kremnitz — cumnata lui Titu Maiorescu — a realizat prima versiune străină a poemului, sub titlul „Der Abendstern” (93 de strofe, pornind de la manuscrisul pregătit pentru volumul maiorescian). Ulterior, au apărut ediții semnate de Konrad Richter, Viktor Orendi-Hommenau, Alfred Margul-Sperber și Zoltán Franyó.',
    },
    {
      limba: 'Limba engleză',
      detalii:
        'Întâia ediție apărută în Marea Britanie (1930, editura Kegan Paul, cu prefață de Nicolae Iorga și scrisoare de apreciere din partea lui George Bernard Shaw) aparține Sylviei Pankhurst și lui I. O. Ștefanovici („The Evening Star”). Au urmat tălmăcirile semnate de Petre Grimm, Leon Levițchi împreună cu Andrei Bantaș, Dimitrie Cuclin, Brenda Walker și Horia Florian, Adrian George Sahlean, dar mai ales celebrul volum al tânărului Corneliu M. Popescu (1978, „Lucifer”), prețuit unanim pentru acuratețea muzicală și ritmică — în memoria căruia The Poetry Society din Londra a instituit „Corneliu M. Popescu Prize for European Poetry in Translation”.',
    },
    {
      limba: 'Limba franceză',
      detalii:
        'Poemul a fost transpus în franceză („Hypérion” / „L’Astre” / „Lucifer”) de cărturari și universitari ca Marguerite Miller-Verghy, Michel Steriade, Alain Guillermou („La genèse intérieure des poésies d’Eminescu” și studiul critic aferent), Mihail I. Popescu ori Jean-Louis Courriol.',
    },
    {
      limba: 'Limba italiană',
      detalii:
        'Spațiul cultural italian a receptat capodopera prin versiunile lui Ramiro Ortiz, Umberto Cianciolo, Mario Ruffini și prin exegeza celebrei eminescologe Rosa del Conte („Espero” / „Lucifero”).',
    },
    {
      limba: 'Spaniolă și portugheză',
      detalii:
        'În spațiul hispanic, opera a beneficiat de tălmăcirea poetică de referință realizată de Rafael Alberti și María Teresa León („El Lucero”), alături de încercările semnate de Valeriu Georgiadi și Omar Lara; în portugheză, a fost transpusă de Victor Buescu și Luciano Maia.',
    },
    {
      limba: 'Alte idiomuri europene și orientale',
      detalii:
        'Capodopera circulă în maghiară (Áprily Lajos, Jékely Zoltán), rusă (Iuri Kojevnikov, Anna Ahmatova — antologii din lirica românească), polonă (Emil Zegadłowicz), greacă (Rita Boumi-Pappa), bulgară, sârbă, latină (Traian Lăzărescu), ba chiar și în japoneză, chineză, arabă, hindi ori esperanto, confirmând statutul scrierii de bun al patrimoniului universal.',
    },
  ],
};

export const OPINII_CRITICE_DATA = {
  introducere:
    'De la apariția sa în 1883 și până astăzi, „Luceafărul” a suscitat cele mai ample și mai rafinate interpretări din istoria exegezei autohtone și străine, evoluând de la lectura biografic-clasicistă la cercetarea cosmologică, mitologică și naratologică actuală.',
  criticiVechi: [
    {
      autor: 'Titu Maiorescu',
      opera: '„Eminescu și poeziile lui” (1889)',
      perspectiva: 'Direcția clasică junimistă',
      comentariu:
        'Întemeietorul esteticii literare românești îl consacră pe autor drept creatorul ce a ridicat graiul național la cea mai înaltă treaptă de expresie („poezia lui este o culminare a literaturii noastre”). Despre „Luceafărul”, mentorul Junimii subliniază acea „seninătate abstractă” și impasibilitate superioară a contemplației, arătând totodată că, în substratul intim, textul transfigurează o „mare durere” sufletească într-o rigoare clasică desăvârșită.',
    },
    {
      autor: 'Garabet Ibrăileanu',
      opera: '„Eminescu. Note asupra versului”',
      perspectiva: 'Abordare psihologică și estetico-stilistică',
      comentariu:
        'Analistul ieșean evidențiază muzicalitatea inegalabilă a ritmului iambic scurt, alternanța rimelor și simplitatea aparentă a lexicului popular, demonstrând cum perfecțiunea prozodică a capodoperei produce o impresie de solemnitate cosmică unică în literatura autohtonă.',
    },
    {
      autor: 'Tudor Vianu',
      opera: '„Poezia lui Eminescu” (1930)',
      perspectiva: 'Estetică și stilistică filosofică',
      comentariu:
        'Esteticianul definește „Luceafărul” drept „cea mai înaltă expresie a poeziei românești” și o „sinteză a categoriilor lirice” („poemul contrariilor reunite sub semnul universalității”). Tot el formulează conceptul esențial de „lirism de măști”, arătând că rolurile lirice reprezintă voci ale eului poetic și afirmând că, dacă întreaga operă s-ar pierde și ar rămâne doar această capodoperă, am păstra întreaga imagine a geniului creator.',
    },
    {
      autor: 'George Călinescu',
      opera: '„Opera lui Mihai Eminescu” (1934–1936)',
      perspectiva: 'Istorie literară totală și mitocritică',
      comentariu:
        'Pentru marele istoric literar, poetul este „omul deplin al culturii românești”, iar „Luceafărul” depășește condiția unui simplu basm versificat spre a deveni o grandioasă alegorie simfonică a geniului solitar, în care mitul folcloric al Zburătorului se contopește cu filosofia schopenhaueriană despre incompatibilitatea dintre spiritul ales și „cercul strâmt” al vieții comune.',
    },
    {
      autor: 'Dumitru Caracostea',
      opera: '„Creativitatea eminesciană” (1943)',
      perspectiva: 'Cercetare genetică și expresivă',
      comentariu:
        'Urmărind procesul elaborării din manuscrise, cercetătorul arată felul în care schema epică inițială din culegerea lui Kunisch este purificată treptat prin eliminarea elementelor contingente, până la atingerea formei supreme de alegorie filosofică și expresivitate fonetică.',
    },
  ],
  criticiModerne: [
    {
      autor: 'Rosa del Conte',
      opera: '„Mihai Eminescu o dell’Assoluto” (1962)',
      perspectiva: 'Exegeză ontologică și spiritualistă europeană',
      comentariu:
        'Cercetătoarea italiană îl așază pe creator în constelația marilor poeți europeni ai absolutului, citind „Luceafărul” ca pe drama unei duble aspirații tragice: năzuința ființei pământești către divin/etern și dorința contrară a divinului spre experiența limitată a umanului, încheiată prin retragerea astrului în propria nemurire statuară.',
    },
    {
      autor: 'Ioana Em. Petrescu',
      opera: '„Eminescu. Modele cosmologice și viziune poetică” (1978)',
      perspectiva: 'Hermeneutică cosmologică și poetică',
      comentariu:
        'Autoarea propune o lectură fundamentală asupra modelelor cosmologice din creația eminesciană: în „Luceafărul”, zborul lui Hyperion spre Demiurg configurează o geografie sacrală a universului, iar drama astrului exprimă conflictul ireductibil dintre două regimuri ontologice și două moduri de cunoaștere — atemporalitatea absolutului și temporalitatea finită a omului.',
    },
    {
      autor: 'Nicolae Manolescu',
      opera: '„Teme” / „Istoria critică a literaturii române” (2008)',
      perspectiva: 'Interpretare naratologică și polifonică contemporană',
      comentariu:
        'Teoreticianul reinterpretează scrierea prin „vocile lirice”, subliniind că autorul nu se identifică exclusiv cu Hyperion, ci își distribuie conștiința în toate cele patru instanțe simbolice (Luceafărul, Demiurgul, Cătălina, Cătălin). Prin această polifonie dramatică, poemul depășește romantismul declarativ, devenind o meditație actuală asupra condiției umane.',
    },
    {
      autor: 'Petru Creția',
      opera: '„Constelația Luceafărului” / ediții științifice',
      perspectiva: 'Filologie și hermeneutică textuală',
      comentariu:
        'Editor de referință al caietelor de atelier, Petru Creția reconstituie laboratorul intim al scrierii (recuperând inclusiv varianta maximală a discursului Demiurgului de 24 de strofe) și validează definitiv statutul canonic al textului de 98 de catrene ca expresie a ultimei voințe creatoare.',
    },
    {
      autor: 'Eugen Simion',
      opera: '„Dimineața poeților” / eseuri literare',
      perspectiva: 'Perspectivă tematică și a imaginarului',
      comentariu:
        'Eseistul privește „Luceafărul” drept mitul fondator al liricii autohtone moderne, o sinteză în care imaginarul nocturn, reveria erotică și conștiința tragică a artistului își găsesc echilibrul într-o construcție de transparență clasică și adâncime metafizică nepieritoare.',
    },
  ],
};
