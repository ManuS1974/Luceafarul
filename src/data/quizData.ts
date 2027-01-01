import { PassageTarget } from '../types/navigation';

export type QuizCategory = 'versuri' | 'analiza';

export interface QuizOption {
  id: string;
  text: string;
  isCorrect: boolean;
  proof?: PassageTarget;
}

export interface QuizItem {
  id: string;
  category: QuizCategory;
  question: string;
  options: QuizOption[];
}

// Bancă de 44 de itemi (22 de lectură atentă a versurilor + 22 de structură, analiză și critică),
// cu câte 5 variante de răspuns (1 sau maximum 2 corecte).
// La fiecare deschidere sau reîmprospătare se generează aleatoriu un test de 18 itemi:
// 9 itemi (50%) din versuri și 9 itemi (50%) din analiză și structură.
export const QUIZ_ITEMS: QuizItem[] = [
  // =====================================================================
  // 22 ITEMI — LECTURĂ ATENTĂ A VERSURILOR (50% DIN TEST)
  // =====================================================================
  {
    id: 'qv1',
    category: 'versuri',
    question: 'Selectați catrenele care reproduc cu exactitate versuri din debutul poemului „Luceafărul” (strofele 1 și 3):',
    options: [
      {
        id: 'qv1-a',
        text: '„A fost odată ca-n poveşti, / A fost ca niciodată. / Din rude mari împărăteşti, / O prea frumoasă fată.”',
        isCorrect: true,
        proof: { section: 'poem', stanzaNumber: 1, label: 'Poem, str. 1' },
      },
      {
        id: 'qv1-b',
        text: '„Din umbra falnicelor bolţi / Ea pasul şi-l îndreaptă / Lângă fereastră, unde-n colţ / Luceafărul aşteaptă.”',
        isCorrect: true,
        proof: { section: 'poem', stanzaNumber: 3, label: 'Poem, str. 3' },
      },
      {
        id: 'qv1-c',
        text: '„A fost odată ca-n poveşti, / Într-un castel de piatră, / Din vechi neamuri împărăteşti, / O mândră preafrumoasă fată.”',
        isCorrect: false,
      },
      {
        id: 'qv1-d',
        text: '„Şi era singură la părinţi / Şi albă-n toate cele, / Cum e luna printre sfinţi / Şi soarele-ntre stele.”',
        isCorrect: false,
      },
      {
        id: 'qv1-e',
        text: '„Din umbra-naltelor bolţi / Privirea şi-o îndreaptă / Spre cerul plin de mii de sorţi / Unde astrul o aşteaptă.”',
        isCorrect: false,
      },
    ],
  },
  {
    id: 'qv2',
    category: 'versuri',
    question: 'În Tabloul I (strofele 2 și 4), ce comparații și ce imagine marină îi sunt asociate fetei de împărat?',
    options: [
      {
        id: 'qv2-a',
        text: 'Este comparată cu „Fecioara între sfinţi” și cu „luna între stele”.',
        isCorrect: true,
        proof: { section: 'poem', stanzaNumber: 2, label: 'Poem, str. 2' },
      },
      {
        id: 'qv2-b',
        text: 'Ea îl privește din umbră cum astrul răsare pe mări și duce „Corăbii negre” pe „mişcătoarele cărări”.',
        isCorrect: true,
        proof: { section: 'poem', stanzaNumber: 4, label: 'Poem, str. 4' },
      },
      {
        id: 'qv2-c',
        text: 'Este asemănată cu un înger coborât dintr-o „cunună de mărgean”.',
        isCorrect: false,
      },
      {
        id: 'qv2-d',
        text: 'Din fereastră vede corăbii albe intrând într-un golf luminat de soare.',
        isCorrect: false,
      },
      {
        id: 'qv2-e',
        text: 'Fata ascultă cântecul valurilor sub „şirul lung de mândri tei”.',
        isCorrect: false,
      },
    ],
  },
  {
    id: 'qv3',
    category: 'versuri',
    question: 'Cum este surprinsă, în strofele 5–7 ale Tabloului I, atracția reciprocă dintre fată și Luceafăr?',
    options: [
      {
        id: 'qv3-a',
        text: 'Fata își reazimă tâmplele pe coate visând, iar „De dorul lui şi inima / Şi sufletu-i se împle”.',
        isCorrect: true,
        proof: { section: 'poem', stanzaNumber: 6, label: 'Poem, str. 6' },
      },
      {
        id: 'qv3-b',
        text: 'Astrul o privește „de săptămâni”, îi cade dragă și se aprinde viu în fiecare seară „Spre umbra negrului castel”.',
        isCorrect: true,
        proof: { section: 'poem', stanzaNumber: 5, label: 'Poem, str. 5' },
      },
      {
        id: 'qv3-c',
        text: 'Cei doi schimbă în taină scrisori aduse de vânt la fereastră.',
        isCorrect: false,
      },
      {
        id: 'qv3-d',
        text: 'Fata îl cheamă încă din prima seară coborând în grădina castelului.',
        isCorrect: false,
      },
      {
        id: 'qv3-e',
        text: 'Luceafărul refuză să o privească și dispare îndată după asfințit.',
        isCorrect: false,
      },
    ],
  },
  {
    id: 'qv4',
    category: 'versuri',
    question: 'Care versuri descriu cu fidelitate pătrunderea Luceafărului în odaia fetei și în visul ei (strofele 8–11)?',
    options: [
      {
        id: 'qv4-a',
        text: 'Alunecă în odaie „Ţesând cu recile-i scântei / O mreajă de văpaie”, iar luminișul din oglindă i se revarsă pe trup.',
        isCorrect: true,
        proof: { section: 'poem', stanzaNumber: 8, label: 'Poem, str. 8' },
      },
      {
        id: 'qv4-b',
        text: '„Ea îl privea cu un surâs, / El tremura-n oglindă, / Căci o urma adânc în vis / De suflet să se prindă.”',
        isCorrect: true,
        proof: { section: 'poem', stanzaNumber: 11, label: 'Poem, str. 11' },
      },
      {
        id: 'qv4-c',
        text: 'Pătrunde pe ușă sub chip de cavaler în armură aurie și o trezește din somn.',
        isCorrect: false,
      },
      {
        id: 'qv4-d',
        text: 'Oglinda din odaie se sparge în mii de stele când fata rostește chemarea.',
        isCorrect: false,
      },
      {
        id: 'qv4-e',
        text: 'Fata plânge cu hohote și îi cere să nu îi mai tulbure odihna nopții.',
        isCorrect: false,
      },
    ],
  },
  {
    id: 'qv5',
    category: 'versuri',
    question: 'Identificați cele două variante exacte ale strofei-invocație rostite de fată în vis (Tabloul II) și, respectiv, în pădure alături de Cătălin (Tabloul V):',
    options: [
      {
        id: 'qv5-a',
        text: '„Cobori în jos, luceafăr blând, / Alunecând pe-o rază, / Pătrunde-n casă şi în gând / Şi viaţa-mi luminează!”',
        isCorrect: true,
        proof: { section: 'poem', stanzaNumber: 13, label: 'Poem, str. 13' },
      },
      {
        id: 'qv5-b',
        text: '„—Cobori în jos, luceafăr blând, / Alunecând pe-o rază, / Pătrunde-n codru şi în gând, / Norocu-mi luminează!”',
        isCorrect: true,
        proof: { section: 'poem', stanzaNumber: 95, label: 'Poem, str. 95' },
      },
      {
        id: 'qv5-c',
        text: '„Cobori din cer, luceafăr sfânt, / Păşind uşor pe-o rază, / Pătrunde-n suflet şi în gând / Şi visu-mi luminează!”',
        isCorrect: false,
      },
      {
        id: 'qv5-d',
        text: '„—Cobori în jos, luceafăr drag, / Venind pe-a lumii rază, / Rămâi cu mine peste prag / Şi noaptea-mi luminează!”',
        isCorrect: false,
      },
      {
        id: 'qv5-e',
        text: '„Cobori în codru şi-n cuvânt, / Luceafăr plin de pază, / Întoarce-n lume pasul sfânt / Şi soarta-mi luminează!”',
        isCorrect: false,
      },
    ],
  },
  {
    id: 'qv6',
    category: 'versuri',
    question: 'Ce detalii apar în versurile despre prima metamorfoză a Luceafărului, din adâncurile mării (strofele 14–17)?',
    options: [
      {
        id: 'qv6-a',
        text: 'Se aruncă fulgerător în mare, iar din apele care se rotesc în cercuri „Un mândru tânăr creşte”.',
        isCorrect: true,
        proof: { section: 'poem', stanzaNumber: 15, label: 'Poem, str. 15' },
      },
      {
        id: 'qv6-b',
        text: 'Trece pe marginea ferestrei ca un „tânăr voievod / Cu păr de aur moale”, cu un „vânăt giulgi” și „un toiag / Încununat cu trestii”.',
        isCorrect: true,
        proof: { section: 'poem', stanzaNumber: 16, label: 'Poem, str. 16' },
      },
      {
        id: 'qv6-c',
        text: 'Apare cu părul negru ca noaptea, purtând o coroană de foc și un mantou roșu.',
        isCorrect: false,
      },
      {
        id: 'qv6-d',
        text: 'Ține în mână o spadă de argint și un scut cu stele.',
        isCorrect: false,
      },
      {
        id: 'qv6-e',
        text: 'Pătrunde în odaie plutind pe un nor de tămâie și smirnă.',
        isCorrect: false,
      },
    ],
  },
  {
    id: 'qv7',
    category: 'versuri',
    question: 'Care dintre următoarele catrene redau cu exactitate portretul întrupării angelice (strofa 18) și al întrupării demonice (strofa 32) din Tabloul II?',
    options: [
      {
        id: 'qv7-a',
        text: '„Iar umbra feţei străvezii / E albă ca de ceară — / Un mort frumos cu ochii vii / Ce scânteie-n afară.”',
        isCorrect: true,
        proof: { section: 'poem', stanzaNumber: 18, label: 'Poem, str. 18' },
      },
      {
        id: 'qv7-b',
        text: '„Dar ochii mari şi minunaţi / Lucesc adânc himeric, / Ca două patimi fără saţ / Şi pline de-ntuneric.”',
        isCorrect: true,
        proof: { section: 'poem', stanzaNumber: 32, label: 'Poem, str. 32' },
      },
      {
        id: 'qv7-c',
        text: '„Părea un tânăr voievod / Cu păr negru ca noaptea, / Un alb giulgi se-ncheie nod / Pe braţele curate.”',
        isCorrect: false,
      },
      {
        id: 'qv7-d',
        text: '„Dar ochii blânzi şi luminoşi / Privesc adânc feeric, / Ca două stele fără soţ / Pierdute-n întuneric.”',
        isCorrect: false,
      },
      {
        id: 'qv7-e',
        text: '„Iar chipul feţei aurii / E rece ca de piatră — / Un înger trist cu ochii vii / Ce arde şi îngheaţă.”',
        isCorrect: false,
      },
    ],
  },
  {
    id: 'qv8',
    category: 'versuri',
    question: 'Ce îi mărturisește tânăra primei întrupări (născute din cer și mare) când refuză invitația în „palate de mărgean” (strofele 23–24)?',
    options: [
      {
        id: 'qv8-a',
        text: '„—O, eşti frumos, cum numa-n vis / Un înger se arată, / Dară pe calea ce-ai deschis / N-oi merge niciodată”.',
        isCorrect: true,
        proof: { section: 'poem', stanzaNumber: 23, label: 'Poem, str. 23' },
      },
      {
        id: 'qv8-b',
        text: '„Străin la vorbă şi la port, / Luceşti fără de viaţă, / Căci eu sunt vie, tu eşti mort, / Şi ochiul tău mă-ngheaţă.”',
        isCorrect: true,
        proof: { section: 'poem', stanzaNumber: 24, label: 'Poem, str. 24' },
      },
      {
        id: 'qv8-c',
        text: 'Îi reproșează că a întârziat prea mult și că s-a logodit deja cu Cătălin.',
        isCorrect: false,
      },
      {
        id: 'qv8-d',
        text: 'Îi cere să o aștepte până la răsăritul lunii următoare în crângul de tei.',
        isCorrect: false,
      },
      {
        id: 'qv8-e',
        text: 'Îi spune că se teme de părinții ei împărătești, care nu i-ar îngădui să plece pe mare.',
        isCorrect: false,
      },
    ],
  },
  {
    id: 'qv9',
    category: 'versuri',
    question: 'Cum se petrece a doua chemare și a doua întrupare a Luceafărului, din strofele 25–33?',
    options: [
      {
        id: 'qv9-a',
        text: 'După „o zi, trecură trei”, fata îl cheamă din nou în somn, iar în aer se întind „rumene văpăi” și din „a chaosului văi” se încheagă un mândru chip.',
        isCorrect: true,
        proof: { section: 'poem', stanzaNumber: 29, label: 'Poem, str. 29' },
      },
      {
        id: 'qv9-b',
        text: 'Are „negre viţele-i de păr”, o coroană care arde, „negru giulgi” și „Marmoreele braţe”, declarând: „soarele e tatăl meu, / Iar noaptea-mi este muma”.',
        isCorrect: true,
        proof: { section: 'poem', stanzaNumber: 31, label: 'Poem, str. 31' },
      },
      {
        id: 'qv9-c',
        text: 'Se naște din spuma mării a doua oară, îmbrăcat în aceleași haine vinete și cu toiag de trestii.',
        isCorrect: false,
      },
      {
        id: 'qv9-d',
        text: 'Are părul bălai, ochii albaștri și îi declară fetei că luna e tatăl lui și steaua e muma.',
        isCorrect: false,
      },
      {
        id: 'qv9-e',
        text: 'Coborârea are loc în plină amiază, pe o rază de curcubeu.',
        isCorrect: false,
      },
    ],
  },
  {
    id: 'qv10',
    category: 'versuri',
    question: 'Ce îi făgăduiește a doua întrupare (demonică) fetei și cum îi descrie ea impactul privirii (strofele 35–37)?',
    options: [
      {
        id: 'qv10-a',
        text: 'Îi promite: „în părul tău bălai / S-anin cununi de stele, / Pe-a mele ceruri să răsai / Mai mândră decât ele.”',
        isCorrect: true,
        proof: { section: 'poem', stanzaNumber: 35, label: 'Poem, str. 35' },
      },
      {
        id: 'qv10-b',
        text: 'Fata îl aseamănă cu un demon și mărturisește: „Mă dor de crudul tău amor / A pieptului meu coarde, / Şi ochii mari şi grei mă dor, / Privirea ta mă arde.”',
        isCorrect: true,
        proof: { section: 'poem', stanzaNumber: 37, label: 'Poem, str. 37' },
      },
      {
        id: 'qv10-c',
        text: 'Îi promite să o ducă într-un palat de cristal pe fundul oceanului.',
        isCorrect: false,
      },
      {
        id: 'qv10-d',
        text: 'Fata îi spune că privirea lui este blândă și că o răcorește ca briza mării.',
        isCorrect: false,
      },
      {
        id: 'qv10-e',
        text: 'Îi oferă în dar un palat împărătesc pe pământ cu oștiri și corăbii.',
        isCorrect: false,
      },
    ],
  },
  {
    id: 'qv11',
    category: 'versuri',
    question: 'Ce condiție îi pune fata Luceafărului la finalul Tabloului II (strofele 40–42) și ce hotărăște acesta?',
    options: [
      {
        id: 'qv11-a',
        text: 'Fata îi cere: „Tu te coboară pe pământ, / Fii muritor ca mine”, recunoscând că „Deşi vorbeşti pe înţeles, / Eu nu te pot pricepe”.',
        isCorrect: true,
        proof: { section: 'poem', stanzaNumber: 40, label: 'Poem, str. 40' },
      },
      {
        id: 'qv11-b',
        text: 'Astrul acceptă sacrificiul suprem: „Da, mă voi naşte din păcat, / Primind o altă lege; / Cu vecinicia sunt legat, / Ci voi să mă dezlege.”',
        isCorrect: true,
        proof: { section: 'poem', stanzaNumber: 42, label: 'Poem, str. 42' },
      },
      {
        id: 'qv11-c',
        text: 'Fata îi cere să îi aducă în zori o floare rară din grădina de aur.',
        isCorrect: false,
      },
      {
        id: 'qv11-d',
        text: 'Luceafărul refuză din capul locului să plece de pe cer și o părăsește definitiv în strofa 42.',
        isCorrect: false,
      },
      {
        id: 'qv11-e',
        text: 'Fata îi cere să rămână nemuritor și să o ia cu el imediat printre stele.',
        isCorrect: false,
      },
    ],
  },
  {
    id: 'qv12',
    category: 'versuri',
    question: 'Cum este portretizat pajul Cătălin la începutul Tabloului III (strofele 44–46)?',
    options: [
      {
        id: 'qv12-a',
        text: '„Viclean copil de casă, / Ce umple cupele cu vin / Mesenilor la masă” și „poartă pas cu pas / A-mpărătesii rochii”.',
        isCorrect: true,
        proof: { section: 'poem', stanzaNumber: 44, label: 'Poem, str. 44' },
      },
      {
        id: 'qv12-b',
        text: '„Băiat din flori şi de pripas, / Dar îndrăzneţ cu ochii, / Cu obrăjei ca doi bujori / De rumeni, bată-i vina”.',
        isCorrect: true,
        proof: { section: 'poem', stanzaNumber: 45, label: 'Poem, str. 45' },
      },
      {
        id: 'qv12-c',
        text: 'Un prinț străin venit de peste mări să ceară mâna Cătălinei.',
        isCorrect: false,
      },
      {
        id: 'qv12-d',
        text: 'Un bătrân sfetnic înțelept de la curtea împăratului, tăcut și retras.',
        isCorrect: false,
      },
      {
        id: 'qv12-e',
        text: 'Un tânăr palid ca de ceară, îmbrăcat în giulgi vânăt și cu păr de aur.',
        isCorrect: false,
      },
    ],
  },
  {
    id: 'qv13',
    category: 'versuri',
    question: 'Cum reacționează Cătălina la prima abordare a lui Cătălin și prin ce comparație își descrie pajul „meșteșugul” iubirii (strofele 48–52)?',
    options: [
      {
        id: 'qv13-a',
        text: 'Cătălina îl respinge inițial șăgalnic („— Da\' ce vrei, mări Cătălin? / Ia du-t\' de-ţi vezi de treabă”) și mărturisește că de luceafăr a prins-o „un dor de moarte”.',
        isCorrect: true,
        proof: { section: 'poem', stanzaNumber: 48, label: 'Poem, str. 48' },
      },
      {
        id: 'qv13-b',
        text: 'Cătălin îi arată „Din bob în bob amorul” asemănându-se cu vânătorul care „ntinde-n crâng / La păsărele laţul”.',
        isCorrect: true,
        proof: { section: 'poem', stanzaNumber: 52, label: 'Poem, str. 52' },
      },
      {
        id: 'qv13-c',
        text: 'Cătălina acceptă pe loc fără să scoată niciun cuvânt despre Luceafăr.',
        isCorrect: false,
      },
      {
        id: 'qv13-d',
        text: 'Cătălin compară iubirea cu o călătorie printre aștri și cu zborul spre haos.',
        isCorrect: false,
      },
      {
        id: 'qv13-e',
        text: 'Cătălina părăsește sala ospățului și îl denunță pe paj în fața împăratului.',
        isCorrect: false,
      },
    ],
  },
  {
    id: 'qv14',
    category: 'versuri',
    question: 'Ce îi mărturisește Cătălina lui Cătălin în strofele 57–62 despre firea lor și despre neputința de a ajunge la Luceafăr?',
    options: [
      {
        id: 'qv14-a',
        text: 'Recunoaște că „guraliv şi de nimic, / Te-ai potrivi cu mine...”, deși luceafărul „se înalţă tot mai sus, / Ca să nu-l pot ajunge”.',
        isCorrect: true,
        proof: { section: 'poem', stanzaNumber: 57, label: 'Poem, str. 57' },
      },
      {
        id: 'qv14-b',
        text: 'Își rezumă sfâșierea interioară prin antiteza: „De-aceea zilele îmi sunt / Pustii ca nişte stepe, / Dar nopţile-s de-un farmec sfânt / Ce nu-l mai pot pricepe.”',
        isCorrect: true,
        proof: { section: 'poem', stanzaNumber: 62, label: 'Poem, str. 62' },
      },
      {
        id: 'qv14-c',
        text: 'Îi declară că l-a uitat complet pe Luceafăr încă din prima noapte.',
        isCorrect: false,
      },
      {
        id: 'qv14-d',
        text: 'Spune că nopțile îi sunt pustii și reci, iar zilele îi aduc alinare deplină.',
        isCorrect: false,
      },
      {
        id: 'qv14-e',
        text: 'Îi cere lui Cătălin să îi aducă vești de la Hyperion.',
        isCorrect: false,
      },
    ],
  },
  {
    id: 'qv15',
    category: 'versuri',
    question: 'Cu ce promisiune o convinge Cătălin pe Cătălina să fugă împreună în lume, la finalul Tabloului III (strofele 63–64)?',
    options: [
      {
        id: 'qv15-a',
        text: '„Hai ş-om fugi în lume, / Doar ni s-or pierde urmele / Şi nu ne-or şti de nume” și „Vei pierde dorul de părinţi / Şi visul de luceferi.”',
        isCorrect: true,
        proof: { section: 'poem', stanzaNumber: 63, label: 'Poem, str. 63' },
      },
      {
        id: 'qv15-b',
        text: 'Îi promite că îi va construi un castel mai măreț decât cel al tatălui ei împărat.',
        isCorrect: false,
      },
      {
        id: 'qv15-c',
        text: 'Îi spune că vor călători pe mare cu corăbii negre până la capătul cerului.',
        isCorrect: false,
      },
      {
        id: 'qv15-d',
        text: 'Îi propune să îi ceară binecuvântarea Demiurgului înainte de plecare.',
        isCorrect: false,
      },
      {
        id: 'qv15-e',
        text: 'Îi făgăduiește că Luceafărul le va dărui amândurora nemurirea.',
        isCorrect: false,
      },
    ],
  },
  {
    id: 'qv16',
    category: 'versuri',
    question: 'Identificați strofele exacte din Tabloul IV care descriu zborul cosmic al Luceafărului și contrastul dintre muritori și nemuritori:',
    options: [
      {
        id: 'qv16-a',
        text: '„Porni luceafărul. Creşteau / În cer a lui aripe, / Şi căi de mii de ani treceau / În tot atâtea clipe.”',
        isCorrect: true,
        proof: { section: 'poem', stanzaNumber: 65, label: 'Poem, str. 65' },
      },
      {
        id: 'qv16-b',
        text: '„Ei doar au stele cu noroc / Şi prigoniri de soarte, / Noi nu avem nici timp, nici loc / Şi nu cunoaştem moarte.”',
        isCorrect: true,
        proof: { section: 'poem', stanzaNumber: 78, label: 'Poem, str. 78' },
      },
      {
        id: 'qv16-c',
        text: '„Zbură luceafărul mereu / Spre-a haosului clipe, / Şi mii de veacuri călătoreau / Sub albele-i aripe.”',
        isCorrect: false,
      },
      {
        id: 'qv16-d',
        text: '„Ei au doar gânduri cu noroc / Şi bucurii deşarte, / Noi stăm în ceruri la un loc / Şi nu căutăm moarte.”',
        isCorrect: false,
      },
      {
        id: 'qv16-e',
        text: '„Ei numai doar durează-n vânt / Eterne idealuri — / Când stele află un mormânt, / Se nasc în ceruri valuri.”',
        isCorrect: false,
      },
    ],
  },
  {
    id: 'qv17',
    category: 'versuri',
    question: 'Cum este descris spațiul primordial pe care îl străbate Luceafărul în zborul spre Demiurg (strofele 66–70)?',
    options: [
      {
        id: 'qv17-a',
        text: '„Un cer de stele dedesubt, / Deasupra-i cer de stele - / Părea un fulger ne-ntrerupt / Rătăcitor prin ele”, văzând cum din „a chaosului văi” izvorăsc lumine.',
        isCorrect: true,
        proof: { section: 'poem', stanzaNumber: 66, label: 'Poem, str. 66' },
      },
      {
        id: 'qv17-b',
        text: 'Ajunge unde „nu-i hotar, / Nici ochi spre a cunoaşte”, „vremea-ncearcă în zadar / Din goluri a se naşte”, iar adâncul e „asemene / Uitării celei oarbe”.',
        isCorrect: true,
        proof: { section: 'poem', stanzaNumber: 69, label: 'Poem, str. 69' },
      },
      {
        id: 'qv17-c',
        text: 'Zboară deasupra unei păduri întunecate și a unui lac cu nuferi albi.',
        isCorrect: false,
      },
      {
        id: 'qv17-d',
        text: 'Străbate nouă ceruri despărțite de porți de aur păzite de îngeri.',
        isCorrect: false,
      },
      {
        id: 'qv17-e',
        text: 'Își oprește zborul la marginea lunii, neputând trece dincolo de stele.',
        isCorrect: false,
      },
    ],
  },
  {
    id: 'qv18',
    category: 'versuri',
    question: 'Ce îi cere explicit Luceafărul Părintelui în rugămintea sa din Tabloul IV (strofele 71–74)?',
    options: [
      {
        id: 'qv18-a',
        text: '„De greul negrei vecinicii, / Părinte, mă dezleagă” și „Reia-mi al nemuririi nimb / Şi focul din privire, / Şi pentru toate dă-mi în schimb / O oră de iubire...”.',
        isCorrect: true,
        proof: { section: 'poem', stanzaNumber: 71, label: 'Poem, str. 71' },
      },
      {
        id: 'qv18-b',
        text: 'Mărturisește că „Din chaos, Doamne-am apărut / Şi m-aş întoarce-n chaos... / Şi din repaos m-am născut, / Mi-e sete de repaos.”',
        isCorrect: true,
        proof: { section: 'poem', stanzaNumber: 74, label: 'Poem, str. 74' },
      },
      {
        id: 'qv18-c',
        text: 'Îi cere Demiurgului să o facă pe Cătălina nemuritoare și să o urce în cer.',
        isCorrect: false,
      },
      {
        id: 'qv18-d',
        text: 'Solicită să fie preschimbat într-un simplu paj cu obrăjei rumeni.',
        isCorrect: false,
      },
      {
        id: 'qv18-e',
        text: 'Îi cere să îl pedepsească pe Cătălin pentru îndrăzneala lui.',
        isCorrect: false,
      },
    ],
  },
  {
    id: 'qv19',
    category: 'versuri',
    question: 'Cum ilustrează Demiurgul zădărnicia și ciclicitatea vieții omenești în strofele 76–80?',
    options: [
      {
        id: 'qv19-a',
        text: '„Dar piară oamenii cu toţi, / S-ar naşte iarăşi oameni”, iar „Ei numai doar durează-n vânt / Deşerte idealuri - / Când valuri află un mormânt, / Răsar în urmă valuri”.',
        isCorrect: true,
        proof: { section: 'poem', stanzaNumber: 76, label: 'Poem, str. 76' },
      },
      {
        id: 'qv19-b',
        text: 'Conchide asupra condiției efemere a muritorilor: „Căci toţi se nasc spre a muri / Şi mor spre a se naşte.”',
        isCorrect: true,
        proof: { section: 'poem', stanzaNumber: 80, label: 'Poem, str. 80' },
      },
      {
        id: 'qv19-c',
        text: 'Susține că fiecare om își poate dobândi nemurirea dacă iubește sincer.',
        isCorrect: false,
      },
      {
        id: 'qv19-d',
        text: 'Afirmă că oamenii sunt mai statornici decât astrele și mai puternici decât soarele.',
        isCorrect: false,
      },
      {
        id: 'qv19-e',
        text: 'Spune că moartea pune capăt pentru totdeauna oricărei generații omenești.',
        isCorrect: false,
      },
    ],
  },
  {
    id: 'qv20',
    category: 'versuri',
    question: 'Ce daruri compensatorii îi propune Demiurgul lui Hyperion înainte de a-l trimite să privească spre pământ (strofele 81–85)?',
    options: [
      {
        id: 'qv20-a',
        text: 'Îi oferă „cuvântul meu dintâi” (înțelepciune), o cântare orfică după care „Să se ia munţii cu păduri / Şi insulele-n mare”, precum și „pământul în bucăţi / Să-l faci împărăţie”.',
        isCorrect: true,
        proof: { section: 'poem', stanzaNumber: 81, label: 'Poem, str. 81' },
      },
      {
        id: 'qv20-b',
        text: 'Îi promite „catarg lângă catarg, / Oştiri spre a străbate / Pământu-n lung şi marea-n larg”, dar refuză categoric cererea: „Dar moartea nu se poate...”.',
        isCorrect: true,
        proof: { section: 'poem', stanzaNumber: 84, label: 'Poem, str. 84' },
      },
      {
        id: 'qv20-c',
        text: 'Îi propune să își aleagă o altă stea care să coboare pe pământ în locul lui.',
        isCorrect: false,
      },
      {
        id: 'qv20-d',
        text: 'Îi oferă o singură noapte pământeană cu condiția să revină în zori.',
        isCorrect: false,
      },
      {
        id: 'qv20-e',
        text: 'Îi dăruiește o corabie de aur și bogățiile oceanului.',
        isCorrect: false,
      },
    ],
  },
  {
    id: 'qv21',
    category: 'versuri',
    question: 'Ce imagini și cuvinte definesc scena idilică dintre Cătălin și Cătălina în Tabloul V (strofele 88–93)?',
    options: [
      {
        id: 'qv21-a',
        text: '„Sub şirul lung de mândri tei / Şedeau doi tineri singuri”, iar peste „doi copii / Cu plete lungi, bălaie” cad ca „o dulce ploaie” „florile-argintii”.',
        isCorrect: true,
        proof: { section: 'poem', stanzaNumber: 88, label: 'Poem, str. 88' },
      },
      {
        id: 'qv21-b',
        text: 'Cătălin rostește cu solemnitate: „Cu farmecul luminii reci / Gândirile străbate-mi, / Revarsă linişte de veci / Pe noaptea mea de patimi” și „Căci eşti iubirea mea dintâi / Şi visul meu din urmă.”',
        isCorrect: true,
        proof: { section: 'poem', stanzaNumber: 90, label: 'Poem, str. 90' },
      },
      {
        id: 'qv21-c',
        text: 'Cei doi tineri se află pe o corabie neagră în largul mării.',
        isCorrect: false,
      },
      {
        id: 'qv21-d',
        text: 'Cătălin o ia în râs pe Cătălina, amintindu-i de lațul de prins păsărele.',
        isCorrect: false,
      },
      {
        id: 'qv21-e',
        text: 'Fata plânge și se desparte de Cătălin când răsare luna.',
        isCorrect: false,
      },
    ],
  },
  {
    id: 'qv22',
    category: 'versuri',
    question: 'Care variantă reproduce cu exactitate ultimele două strofe ale poemului „Luceafărul” (strofele 97–98)?',
    options: [
      {
        id: 'qv22-a',
        text: '„Dar nu mai cade ca-n trecut / În mări din tot înaltul: / —Ce-ţi pasă ţie, chip de lut, / Dac-oi fi eu sau altul? // Trăind în cercul vostru strâmt / Norocul vă petrece, / Ci eu în lumea mea mă simt / Nemuritor şi rece.”',
        isCorrect: true,
        proof: { section: 'poem', stanzaNumber: 97, label: 'Poem, str. 97' },
      },
      {
        id: 'qv22-b',
        text: '„Dar nu mai cade ca-n trecut / Din cerul plin de stele: / —Ce-ţi pasă ţie, chip de lut, / De dorurile mele? // Trăind în cercul vostru strâmt / Norocul vă petrece, / Dar eu în lumea mea mă simt / Nemuritor şi rece.”',
        isCorrect: false,
      },
      {
        id: 'qv22-c',
        text: '„Şi nu mai cade ca-n trecut / În valuri din înaltul: / —Ce-ţi pasă ţie, chip pierdut, / Dac-oi fi eu sau altul? // Rămâneţi în al vostru strâmt / Noroc ce vă petrece, / Căci eu în sfera mea mă simt / Nemuritor şi rece.”',
        isCorrect: false,
      },
      {
        id: 'qv22-d',
        text: '„Dar nu mai cade ca-n trecut / În mări din tot înaltul: / —Ce-ţi pasă ţie, vis pierdut, / De cerul meu şi altul? // Trăind în locul vostru strâmt / Iubirea vă petrece, / Ci eu în lumea mea rămân / Nemuritor şi rece.”',
        isCorrect: false,
      },
      {
        id: 'qv22-e',
        text: '„Dar nu se-aruncă ca-n trecut / În mări din tot înaltul: / —Ce-ţi pasă ţie, om de lut, / Dac-oi fi eu sau altul? // Trăind în cercul vostru strâmt / Durerea vă petrece, / Iar eu pe cerul meu mă simt / Nemuritor şi rece.”',
        isCorrect: false,
      },
    ],
  },

  // =====================================================================
  // 22 ITEMI — STRUCTURĂ, ANALIZĂ LITERARĂ ȘI CRITICĂ (50% DIN TEST)
  // =====================================================================
  {
    id: 'qa1',
    category: 'analiza',
    question: 'În ce an și în ce publicații a apărut inițial poemul „Luceafărul” în forma sa definitivă?',
    options: [
      { id: 'qa1-a', text: 'În 1883, în Almanahul „România Jună” (Viena) și reprodus în „Convorbiri literare” (Iași).', isCorrect: true, proof: { section: 'analiza', topicId: 'introducere', anchorId: 'analiza-introducere-p3', label: 'Introducere' } },
      { id: 'qa1-b', text: 'În 1870, în revista „Familia” de la Oradea, sub îngrijirea lui Iosif Vulcan.', isCorrect: false },
      { id: 'qa1-c', text: 'În 1889, postum, într-o ediție îngrijită de Garabet Ibrăileanu.', isCorrect: false },
      { id: 'qa1-d', text: 'În 1861, la Berlin, în revista de memorialistică a lui Richard Kunisch.', isCorrect: false },
      { id: 'qa1-e', text: 'În 1875, în ziarul „Timpul” din București.', isCorrect: false },
    ],
  },
  {
    id: 'qa2',
    category: 'analiza',
    question: 'Care este sursa populară de inspirație a poemului „Luceafărul” și cum se intitulează basmul cult intermediar scris de Mihai Eminescu?',
    options: [
      { id: 'qa2-a', text: 'Basmul popular românesc „Fata din grădina de aur”, cules de germanul Richard Kunisch (1861).', isCorrect: true, proof: { section: 'analiza', topicId: 'geneza-variante', genezaSubTab: 'variante-trei', anchorId: 'analiza-geneza-surse', label: 'Geneză & variante' } },
      { id: 'qa2-b', text: 'Basmul cult în versuri „Fata-n grădina de aur”, prelucrare intermediară realizată de Eminescu.', isCorrect: true, proof: { section: 'analiza', topicId: 'geneza-variante', genezaSubTab: 'variante-trei', anchorId: 'analiza-geneza-surse', label: 'Geneză & variante' } },
      { id: 'qa2-c', text: 'Legenda populară „Zburătorul”, publicată de Ion Heliade-Rădulescu.', isCorrect: false },
      { id: 'qa2-d', text: 'Basmul „Tinerețe fără bătrânețe și viață fără de moarte”, cules de Petre Ispirescu.', isCorrect: false },
      { id: 'qa2-e', text: 'Balada populară „Miorița”, culeasă de Vasile Alecsandri.', isCorrect: false },
    ],
  },
  {
    id: 'qa3',
    category: 'analiza',
    question: 'Ce deosebire esențială apare în finalul poemului „Luceafărul” față de textul cules de R. Kunisch și față de „Fata-n grădina de aur”?',
    options: [
      { id: 'qa3-a', text: 'Dispare atât răzbunarea fizică (stânca prăvălită), cât și blestemul amar, fiind înlocuite cu detașarea senină și ataraxia („Nemuritor și rece”).', isCorrect: true, proof: { section: 'analiza', topicId: 'geneza-variante', genezaSubTab: 'variante-trei', anchorId: 'analiza-geneza-varianta-2', label: 'Geneză & variante' } },
      { id: 'qa3-b', text: 'Luceafărul aruncă asupra îndrăgostiților blestemul „Un chin s-aveți: de-a nu muri deodată!”.', isCorrect: false },
      { id: 'qa3-c', text: 'Demiurgul îl transformă pe Hyperion în muritor pentru o oră de iubire pământeană.', isCorrect: false },
      { id: 'qa3-d', text: 'Pajul Cătălin este pedepsit de către împărat pentru îndrăzneala sa.', isCorrect: false },
      { id: 'qa3-e', text: 'Fata de împărat se aruncă în mare pentru a-l urma pe tânărul voievod în palatele de mărgean.', isCorrect: false },
    ],
  },
  {
    id: 'qa4',
    category: 'analiza',
    question: 'Cum a fost stabilit textul canonic de 98 de catrene al poemului „Luceafărul” față de intervenția lui Titu Maiorescu?',
    options: [
      { id: 'qa4-a', text: 'În ediția princeps „Poesii” (dec. 1883), Titu Maiorescu a redus poemul la 94 de strofe, eliminând ofertele Demiurgului (strofele 82–84) și rescriind două versuri.', isCorrect: true, proof: { section: 'analiza', topicId: 'geneza-variante', genezaSubTab: 'maiorescu', anchorId: 'analiza-maiorescu-step-1', label: 'Ediția T. Maiorescu' } },
      { id: 'qa4-b', text: 'În ediția academică „Opere”, Perpessicius a restabilit cele 98 de catrene din Almanahul „România Jună” aplicând principiul ultimei voințe a autorului.', isCorrect: true, proof: { section: 'analiza', topicId: 'geneza-variante', genezaSubTab: 'maiorescu', anchorId: 'analiza-maiorescu-step-2', label: 'Restabilirea Perpessicius' } },
      { id: 'qa4-c', text: 'Titu Maiorescu a adăugat 17 strofe noi la sfârșitul Tabloului V.', isCorrect: false },
      { id: 'qa4-d', text: 'Perpessicius a eliminat integral Tabloul III din ediția academică.', isCorrect: false },
      { id: 'qa4-e', text: 'Forma de 94 de strofe a fost redactată inițial de Eminescu pentru revista „Convorbiri literare”.', isCorrect: false },
    ],
  },
  {
    id: 'qa5',
    category: 'analiza',
    question: 'Care dintre următoarele trăsături definesc creatorul romantic și cadrul natural în teoria romantismului?',
    options: [
      { id: 'qa5-a', text: 'Vocația absolutului, hipersensibilitatea, melancolia și aspirația spre depășirea destinului prestabilit.', isCorrect: true, proof: { section: 'analiza', topicId: 'curent-teorie', anchorId: 'analiza-curent-teorie-0', label: 'Romantism-teorie' } },
      { id: 'qa5-b', text: 'Natura umanizată, deseori nocturnă, aflată în consonanță afectivă cu eul poetic (stare dionisiacă sau apolinică).', isCorrect: true, proof: { section: 'analiza', topicId: 'curent-teorie', anchorId: 'analiza-curent-teorie-2', label: 'Romantism-teorie' } },
      { id: 'qa5-c', text: 'Respectarea strictă a regulii celor trei unități (timp, loc, acțiune) și refuzul fantasticului.', isCorrect: false },
      { id: 'qa5-d', text: 'Prezentarea obiectivă, impersonală a unei naturi exclusiv statice și diurne.', isCorrect: false },
      { id: 'qa5-e', text: 'Respingerea completă a fondului mitic și a dimensiunii folclorice.', isCorrect: false },
    ],
  },
  {
    id: 'qa6',
    category: 'analiza',
    question: 'Care argumente susțin încadrarea poemului „Luceafărul” în curentul romantic?',
    options: [
      { id: 'qa6-a', text: 'Atitudinea estetică romantică — nemulțumirea cu datele funciare și dorința rolurilor lirice de a-și transcende condiția.', isCorrect: true, proof: { section: 'analiza', topicId: 'argumente-romantism', anchorId: 'analiza-argumente-romantism-0', label: 'Încadrarea în romantism' } },
      { id: 'qa6-b', text: 'Articularea universului poetic prin procedeul antitezei și al relațiilor de opoziție multiple (cosmic vs. teluric, eternitate vs. efemeritate).', isCorrect: true, proof: { section: 'analiza', topicId: 'argumente-romantism', anchorId: 'analiza-argumente-romantism-1', label: 'Încadrarea în romantism' } },
      { id: 'qa6-c', text: 'Utilizarea exclusivă a stilului administrativ și absența figurilor de stil antinomice.', isCorrect: false },
      { id: 'qa6-d', text: 'Structurarea poemului în acte dramatice clasice cu prolog și epilog moralizator.', isCorrect: false },
      { id: 'qa6-e', text: 'Prezentarea realistă a moravurilor burgheze din Bucureștiul sfârșitului de secol XIX.', isCorrect: false },
    ],
  },
  {
    id: 'qa7',
    category: 'analiza',
    question: 'Potrivit mărturisirii autorului și analizei titlului, care afirmații privind tema și titlul poemului sunt adevărate?',
    options: [
      { id: 'qa7-a', text: 'Tema este condiția nefericită a geniului solitar („El n-are moarte, dar n-are nici noroc”), corelată cu aspirația spre absolut a omului obișnuit.', isCorrect: true, proof: { section: 'analiza', topicId: 'tema-idei', anchorId: 'analiza-tema-box', label: 'Tema' } },
      { id: 'qa7-b', text: 'Titlul „Luceafărul” desemnează denotativ planeta Venus și conotativ alegoria omului de geniu, sugerând și răzvrătirea titanică fără judecată religioasă negativă.', isCorrect: true, proof: { section: 'analiza', topicId: 'titlul', anchorId: 'analiza-titlul-2', label: 'Titlul' } },
      { id: 'qa7-c', text: 'Poetul a ales titlul pentru a descrie o cronică istorică a voievozilor medievali.', isCorrect: false },
      { id: 'qa7-d', text: '„Hyperion” reprezintă denumirea populară românească a constelației Orion.', isCorrect: false },
      { id: 'qa7-e', text: 'Tema principală o constituie critica satirică a instituțiilor politice ale vremii.', isCorrect: false },
    ],
  },
  {
    id: 'qa8',
    category: 'analiza',
    question: 'Cum caracterizează criticii Tudor Vianu și Nicolae Manolescu natura lirică a poemului „Luceafărul”?',
    options: [
      { id: 'qa8-a', text: 'Un lirism predominant obiectiv, realizat prin „lirismul de măști” / „vocile lirice” ale aceluiași Eu poetic scindat în patru ipostaze.', isCorrect: true, proof: { section: 'analiza', topicId: 'lirismul', anchorId: 'analiza-lirismul-explicatie', label: 'Lirismul' } },
      { id: 'qa8-b', text: 'O creație pur epică, în versuri albe, lipsită de orice implicare a eului liric.', isCorrect: false },
      { id: 'qa8-c', text: 'O tragedie în cinci acte destinată exclusiv reprezentării scenice.', isCorrect: false },
      { id: 'qa8-d', text: 'Un poem satiric în care naratorul intervine ironic la persoana I plural.', isCorrect: false },
      { id: 'qa8-e', text: 'O scriere în care doar Demiurgul este voce lirică, celelalte roluri lirice fiind reale istoric.', isCorrect: false },
    ],
  },
  {
    id: 'qa9',
    category: 'analiza',
    question: 'Ce particularități prozodice și compoziționale caracterizează arhitectura poemului „Luceafărul”?',
    options: [
      { id: 'qa9-a', text: 'Este alcătuit din 98 de catrene iambice scurte (7–8 silabe), cu rimă încrucișată, grupate în cinci tablouri.', isCorrect: true, proof: { section: 'structura', tablouId: 1, anchorId: 'struct-intro', label: 'Structură' } },
      { id: 'qa9-b', text: 'Tabloul III (planul terestru) și Tabloul IV (planul astral) se desfășoară simultan în timp.', isCorrect: true, proof: { section: 'structura', tablouId: 3, anchorId: 'struct-tablou-3', label: 'Tabloul III' } },
      { id: 'qa9-c', text: 'Este scris în distihuri alexandrine cu rimă împerecheată și refren popular.', isCorrect: false },
      { id: 'qa9-e', text: 'Tabloul I conține 36 de strofe, iar Tabloul II doar 7 strofe.', isCorrect: false },
      { id: 'qa9-d', text: 'Toate cele cinci tablouri se desfășoară exclusiv în planul terestru al curții împărătești.', isCorrect: false },
    ],
  },
  {
    id: 'qa10',
    category: 'analiza',
    question: 'Ce semnificație are numele „Hyperion” rostit de Demiurg în Tabloul IV?',
    options: [
      { id: 'qa10-a', text: 'Provine din grecescul „hyper-eon” („cel care merge pe deasupra”) și evocă titanul revoltat din mitologie.', isCorrect: true, proof: { section: 'structura', tablouId: 4, anchorId: 'struct-t4-synth-2', label: 'Tabloul IV' } },
      { id: 'qa10-b', text: 'Are rolul unei anamneze prin care Părintele îi reamintește astrului identitatea sa eternă și superioritatea ontologică.', isCorrect: true, proof: { section: 'structura', tablouId: 4, anchorId: 'struct-t4-para-0', label: 'Tabloul IV' } },
      { id: 'qa10-c', text: 'Este numele pământean pe care i-l dă Cătălina după întruparea din mare.', isCorrect: false },
      { id: 'qa10-d', text: 'Semnifică renunțarea definitivă la nemurire și acceptarea condiției de muritor.', isCorrect: false },
      { id: 'qa10-e', text: 'Reprezintă denumirea unui demon minor din basmul popular cules de Kunisch.', isCorrect: false },
    ],
  },
  {
    id: 'qa11',
    category: 'analiza',
    question: 'Cum evoluează relația de opoziție și simetrie dintre Tabloul I și Tabloul V (final)?',
    options: [
      { id: 'qa11-a', text: 'În Tabloul V, Cătălina modifică strofa-refren cerând doar luminarea norocului („Norocu-mi luminează!”), iar astrul adoptă ataraxia, neîntrupându-se.', isCorrect: true, proof: { section: 'analiza', topicId: 'opozitie-simetrie', anchorId: 'analiza-opozitie-3', label: 'Opoziție & simetrie' } },
      { id: 'qa11-b', text: 'Ambele secvențe se plasează în cadrul înserării și conțin apariția astrului și chemarea fetei (simetrie parțială).', isCorrect: true, proof: { section: 'analiza', topicId: 'opozitie-simetrie', anchorId: 'analiza-opozitie-2', label: 'Opoziție & simetrie' } },
      { id: 'qa11-c', text: 'În final, Luceafărul coboară din nou în mare și o duce pe Cătălina în palatele de mărgean.', isCorrect: false },
      { id: 'qa11-d', text: 'Cătălin păstrează în Tabloul V același limbaj șăgalnic și minor din Tabloul III, fără a se înnobila.', isCorrect: false },
      { id: 'qa11-e', text: 'Tabloul V se desfășoară în haosul primordial, continuând dialogul cu Demiurgul.', isCorrect: false },
    ],
  },
  {
    id: 'qa12',
    category: 'analiza',
    question: 'Cum se transformă rolurile lirice Cătălin și Cătălina în Tabloul V față de aparițiile lor anterioare?',
    options: [
      { id: 'qa12-a', text: 'Cătălina își pierde aura de unicitate din debut și devine o ființă înseriabilă, consolată cu iubirea pământeană.', isCorrect: true, proof: { section: 'structura', tablouId: 5, anchorId: 'struct-t5-synth-2', label: 'Tabloul V' } },
      { id: 'qa12-b', text: 'Cătălin își leapădă registrul șăgalnic și preia solemnitatea rostirii astronomice, înnobilat de o iubire sinceră.', isCorrect: true, proof: { section: 'structura', tablouId: 5, anchorId: 'struct-t5-synth-1', label: 'Tabloul V' } },
      { id: 'qa12-c', text: 'Cătălina îl părăsește pe Cătălin pentru a se retrage definitiv în castel.', isCorrect: false },
      { id: 'qa12-d', text: 'Cătălin devine un simplu slujitor temător și tăcut, incapabil de idealizare.', isCorrect: false },
      { id: 'qa12-e', text: 'Ambii pământeni primesc darul nemuririi din partea lui Hyperion.', isCorrect: false },
    ],
  },
  {
    id: 'qa13',
    category: 'analiza',
    question: 'Care dintre următoarele versuri ilustrează figura de stil a oximoronului în poemul „Luceafărul”?',
    options: [
      { id: 'qa13-a', text: '„Un mort frumos cu ochii vii” și „recile-i scântei”.', isCorrect: true, proof: { section: 'analiza', topicId: 'figuri-stil', anchorId: 'analiza-figuri-1', label: 'Figuri de stil' } },
      { id: 'qa13-b', text: '„Cum e Fecioara între sfinți / Și luna între stele”.', isCorrect: false },
      { id: 'qa13-c', text: '„Din rude mari împărăteşti, / O prea frumoasă fată.”', isCorrect: false },
      { id: 'qa13-d', text: '„Cu obrăjei ca doi bujori”.', isCorrect: false },
      { id: 'qa13-e', text: '„A fost odată ca-n povești, / A fost ca niciodată.”', isCorrect: false },
    ],
  },
  {
    id: 'qa14',
    category: 'analiza',
    question: 'Asociați corect figurile de stil (comparație și hiperbolă) cu exemplele corespunzătoare din text:',
    options: [
      { id: 'qa14-a', text: 'Comparație: „Pustii ca nişte stepe” și „Iar umbra feţei străvezii / E albă ca de ceară”.', isCorrect: true, proof: { section: 'analiza', topicId: 'figuri-stil', anchorId: 'analiza-figuri-4', label: 'Figuri de stil' } },
      { id: 'qa14-b', text: 'Hiperbolă: „Şi căi de mii de ani treceau / În tot atâtea clipe.” și „Să se ia munţii cu păduri / Şi insulele-n mare”.', isCorrect: true, proof: { section: 'analiza', topicId: 'figuri-stil', anchorId: 'analiza-figuri-6', label: 'Figuri de stil' } },
      { id: 'qa14-c', text: 'Hiperbolă: „Cu obrăjei ca doi bujori”.', isCorrect: false },
      { id: 'qa14-d', text: 'Comparație: „Şi ochii mari şi grei mă dor”.', isCorrect: false },
      { id: 'qa14-e', text: 'Oximoron: „Şi era una la părinţi / Şi mândră-n toate cele”.', isCorrect: false },
    ],
  },
  {
    id: 'qa15',
    category: 'analiza',
    question: 'Asociați corect motivele literare din „Luceafărul” cu citatele exemplificatoare corespunzătoare:',
    options: [
      { id: 'qa15-a', text: 'Motivul ferestrei (asociat cu al stelei): „Lângă fereastră, unde-n colț / Luceafărul așteaptă.”', isCorrect: true, proof: { section: 'analiza', topicId: 'motive-literare', anchorId: 'analiza-motiv-0', label: 'Motive literare' } },
      { id: 'qa15-b', text: 'Motivul deșertăciunii (vanitas vanitatum): „Ei numai doar durează-n vânt / Deșerte idealuri”.', isCorrect: true, proof: { section: 'analiza', topicId: 'motive-literare', anchorId: 'analiza-motiv-6', label: 'Motive literare' } },
      { id: 'qa15-c', text: 'Motivul oglinzii: „Sub şirul lung de mândri tei / Şedeau doi tineri singuri”.', isCorrect: false },
      { id: 'qa15-d', text: 'Motivul hazardului (al norocului): „Porni luceafărul. Creșteau / În cer a lui aripe”.', isCorrect: false },
      { id: 'qa15-e', text: 'Motivul florilor de tei: „Corăbii negre duce”.', isCorrect: false },
    ],
  },
  {
    id: 'qa16',
    category: 'analiza',
    question: 'Care afirmații surprind cel mai fidel viziunea filosofică (stoicismul și influența schopenhaueriană) din încheierea poemului?',
    options: [
      { id: 'qa16-a', text: 'Detașarea stoică a astrului („Nemuritor și rece”) corespunde anihilării voinței de a fi propuse de Arthur Schopenhauer.', isCorrect: true, proof: { section: 'analiza', topicId: 'incheiere-viziune', anchorId: 'analiza-incheiere-filosofica', label: 'Valoare & viziune' } },
      { id: 'qa16-b', text: 'Geniul se eliberează prin contemplație impersonală și non-participare în fața unei lumi efemere, guvernate de întâmplare.', isCorrect: true, proof: { section: 'analiza', topicId: 'incheiere-viziune', anchorId: 'analiza-incheiere-mesaj', label: 'Valoare & viziune' } },
      { id: 'qa16-c', text: 'Poemul promovează optimismul utilitarist și încrederea în progresul social imediat.', isCorrect: false },
      { id: 'qa16-d', text: 'Finalul demonstrează că iubirea pământeană este veșnică și superioară cunoașterii absolute.', isCorrect: false },
      { id: 'qa16-e', text: 'Astrul își găsește fericirea prin răzbunarea asupra cuplului de muritori.', isCorrect: false },
    ],
  },
  {
    id: 'qa17',
    category: 'analiza',
    question: 'Care afirmații privind traducerile în limbi străine ale poemului „Luceafărul” sunt adevărate?',
    options: [
      { id: 'qa17-a', text: 'Prima traducere străină a fost realizată în limba germană de Mite Kremnitz chiar în 1883 („Der Abendstern”).', isCorrect: true, proof: { section: 'analiza', topicId: 'traduceri', anchorId: 'analiza-traduceri-0', label: 'Traduceri' } },
      { id: 'qa17-b', text: 'În limba engleză, Corneliu M. Popescu a realizat o traducere celebră („Lucifer”), iar prima ediție engleză în volum a fost semnată de Sylvia Pankhurst și I. O. Ștefanovici (1930).', isCorrect: true, proof: { section: 'analiza', topicId: 'traduceri', anchorId: 'analiza-traduceri-1', label: 'Traduceri' } },
      { id: 'qa17-c', text: 'Poemul a fost tradus doar în germană și franceză, nefiind transpus în alte limbi europene.', isCorrect: false },
      { id: 'qa17-d', text: 'Titu Maiorescu a realizat prima traducere integrală a poemului în limba spaniolă.', isCorrect: false },
      { id: 'qa17-e', text: 'Textul a fost tradus exclusiv în proză, fără a se încerca reproducerea versificației.', isCorrect: false },
    ],
  },
  {
    id: 'qa18',
    category: 'analiza',
    question: 'Ce dificultăți întâmpină traducerea poemului „Luceafărul” și în ce alte limbi de circulație a fost transpus cu succes?',
    options: [
      { id: 'qa18-a', text: 'Dificultatea provine din sincretismul registrelor lexicale, din termeni intraductibili ca „dor” și din ritmul iambic scurt de 7–8 silabe.', isCorrect: true, proof: { section: 'analiza', topicId: 'traduceri', anchorId: 'analiza-traduceri-dificultati', label: 'Traduceri' } },
      { id: 'qa18-b', text: 'A fost tradus în peste 60 de limbi — între altele de Rafael Alberti și María Teresa León în spaniolă („El Lucero”) și de Alain Guillermou în franceză.', isCorrect: true, proof: { section: 'analiza', topicId: 'traduceri', anchorId: 'analiza-traduceri-4', label: 'Traduceri' } },
      { id: 'qa18-c', text: 'A fost interzisă traducerea poemului în limbile asiatice până la sfârșitul secolului XX.', isCorrect: false },
      { id: 'qa18-d', text: 'Traducătorii au evitat rimarea deoarece originalul este scris în vers alb.', isCorrect: false },
      { id: 'qa18-e', text: 'Prima traducere engleză a apărut abia în anul 2008.', isCorrect: false },
    ],
  },
  {
    id: 'qa19',
    category: 'analiza',
    question: 'Cum interpretează George Călinescu și Tudor Vianu capodopera eminesciană „Luceafărul”?',
    options: [
      { id: 'qa19-a', text: 'Tudor Vianu îl numește „cea mai înaltă expresie a poeziei românești” și „poemul contrariilor reunite sub semnul universalității”.', isCorrect: true, proof: { section: 'analiza', topicId: 'opinii-critice', anchorId: 'analiza-opinii-vechi-2', label: 'Tudor Vianu' } },
      { id: 'qa19-b', text: 'George Călinescu vede o grandioasă alegorie simfonică a geniului solitar, în care mitul Zburătorului se împletește cu filosofia schopenhaueriană.', isCorrect: true, proof: { section: 'analiza', topicId: 'opinii-critice', anchorId: 'analiza-opinii-vechi-3', label: 'George Călinescu' } },
      { id: 'qa19-c', text: 'Ambii critici consideră „Luceafărul” o operă minoră în raport cu idilele rustice ale poetului.', isCorrect: false },
      { id: 'qa19-d', text: 'George Călinescu susține că poemul este o simplă cronică rimată a vieții de la curtea domnească.', isCorrect: false },
      { id: 'qa19-e', text: 'Tudor Vianu afirmă că rolurile lirice nu au nicio legătură simbolică cu eul liric al autorului.', isCorrect: false },
    ],
  },
  {
    id: 'qa20',
    category: 'analiza',
    question: 'Ce evidențiază criticii clasici Titu Maiorescu, Garabet Ibrăileanu și Dumitru Caracostea despre „Luceafărul”?',
    options: [
      { id: 'qa20-a', text: 'Titu Maiorescu remarcă „seninătatea abstractă” a contemplației poetice, iar Garabet Ibrăileanu analizează muzicalitatea și perfecțiunea prozodică a versului.', isCorrect: true, proof: { section: 'analiza', topicId: 'opinii-critice', anchorId: 'analiza-opinii-vechi-0', label: 'Titu Maiorescu' } },
      { id: 'qa20-b', text: 'Dumitru Caracostea urmărește în manuscrise purificarea treptată a schemei epice din basmul lui Kunisch până la alegoria filosofică.', isCorrect: true, proof: { section: 'analiza', topicId: 'opinii-critice', anchorId: 'analiza-opinii-vechi-4', label: 'Dumitru Caracostea' } },
      { id: 'qa20-c', text: 'Titu Maiorescu respinge poemul considerând că forma lui de catren este nepotrivită pentru lirica filosofică.', isCorrect: false },
      { id: 'qa20-d', text: 'Garabet Ibrăileanu susține că ritmul iambic lipsește din strofele Tabloului IV.', isCorrect: false },
      { id: 'qa20-e', text: 'Dumitru Caracostea afirmă că Eminescu a scris textul definitiv într-o singură noapte, fără variante intermediare.', isCorrect: false },
    ],
  },
  {
    id: 'qa21',
    category: 'analiza',
    question: 'Ce perspectivă propun criticii moderni și străini (precum Rosa del Conte și Ioana Em. Petrescu) asupra poemului „Luceafărul”?',
    options: [
      { id: 'qa21-a', text: 'Rosa del Conte interpretează poemul ca drama unei duble aspirații (a pământescului spre divin și a divinului spre pământesc).', isCorrect: true, proof: { section: 'analiza', topicId: 'opinii-critice', anchorId: 'analiza-opinii-moderne-0', label: 'Rosa del Conte' } },
      { id: 'qa21-b', text: 'Ioana Em. Petrescu analizează „Luceafărul” prin prisma modelelor cosmologice și a opoziției dintre două tipuri ontologice de cunoaștere.', isCorrect: true, proof: { section: 'analiza', topicId: 'opinii-critice', anchorId: 'analiza-opinii-moderne-1', label: 'Ioana Em. Petrescu' } },
      { id: 'qa21-c', text: 'Ambele autoare reduc sensul poemului exclusiv la o anecdotă biografică fără dimensiune metafizică.', isCorrect: false },
      { id: 'qa21-d', text: 'Ioana Em. Petrescu contestă apartenența poemului la literatura romantică.', isCorrect: false },
      { id: 'qa21-e', text: 'Rosa del Conte susține că Demiurgul este un rol liric secundar lipsit de rol ontologic.', isCorrect: false },
    ],
  },
  {
    id: 'qa22',
    category: 'analiza',
    question: 'Care este contribuția filologică a lui Petru Creția la cercetarea și editarea poemului „Luceafărul”?',
    options: [
      { id: 'qa22-a', text: 'A recuperat din manuscrise o variantă maximală a discursului Demiurgului (24 de strofe) și a validat statutul canonic al textului de 98 de catrene.', isCorrect: true, proof: { section: 'analiza', topicId: 'opinii-critice', anchorId: 'analiza-opinii-moderne-3', label: 'Petru Creția' } },
      { id: 'qa22-b', text: 'A tradus pentru prima dată poemul în limba germană în anul 1883.', isCorrect: false },
      { id: 'qa22-c', text: 'A propus eliminarea Tabloului I din edițiile școlare contemporane.', isCorrect: false },
      { id: 'qa22-d', text: 'A descoperit că basmul „Fata din grădina de aur” a fost scris de Titu Maiorescu.', isCorrect: false },
      { id: 'qa22-e', text: 'A impus definitiv versiunea scurtată de 94 de strofe în manualele moderne.', isCorrect: false },
    ],
  },
];
