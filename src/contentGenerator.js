const CATEGORY_CONFIG = {
  root: {
    label: 'cjelovit poslovni informacijski sustav',
    organization: 'srednje veliko proizvodno i trgovačko poduzeće',
    actor: 'uprava i voditelji poslovnih funkcija',
    purpose: 'povezivanje poslovnih funkcija u jedinstven tok podataka',
    data: 'usklađeni podaci iz prodaje, nabave, proizvodnje, financija i ljudskih resursa',
    metric: 'vrijeme potrebno da se od poslovnog događaja dobije pouzdan upravljački izvještaj',
    risk: 'odluke se donose iz nepovezanih tablica i zastarjelih informacija',
    integration: 'ERP jezgra, skladište podataka i upravljačke nadzorne ploče',
    apps: ['SAP S/4HANA', 'Microsoft Dynamics 365', 'Oracle Fusion Cloud', 'Odoo Enterprise'],
  },
  analytics: {
    label: 'analitika i planiranje',
    organization: 'regionalni lanac maloprodaje',
    actor: 'kontroling i poslovni analitičari',
    purpose: 'pretvaranje operativnih podataka u pokazatelje za odlučivanje',
    data: 'povijesne transakcije, planovi, troškovi, prihodi i operativni pokazatelji',
    metric: 'točnost predviđanja i brzina reakcije na odstupanja od plana',
    risk: 'menadžment kasno prepoznaje odstupanja i reagira tek nakon nastanka štete',
    integration: 'BI platforma, skladište podataka i izvorni ERP moduli',
    apps: ['Microsoft Power BI', 'Tableau', 'Qlik Sense', 'IBM Planning Analytics'],
  },
  procurement: {
    label: 'nabava i dobavljači',
    organization: 'bolnička ustanova s centraliziranom nabavom',
    actor: 'služba nabave',
    purpose: 'osiguravanje pravodobne, kontrolirane i ekonomski opravdane nabave',
    data: 'zahtjevi za nabavu, dobavljači, ponude, narudžbe, rokovi i ulazni računi',
    metric: 'ušteda po nabavnoj kategoriji i udio narudžbi isporučenih na vrijeme',
    risk: 'neusklađene narudžbe, preplaćivanje i kašnjenje ključnih potrošnih dobara',
    integration: 'e-nabava, ERP financije, registar dobavljača i sustav odobravanja',
    apps: ['SAP Ariba', 'Coupa', 'Oracle Procurement Cloud', 'Jaggaer'],
  },
  logistics: {
    label: 'zalihe, skladište i logistika',
    organization: 'distributer prehrambenih proizvoda',
    actor: 'voditelj skladišta i logistike',
    purpose: 'praćenje kretanja robe i optimizacija zaliha, skladišta i transporta',
    data: 'stanje zaliha, lokacije artikala, isporuke, dokumentacija i transportni događaji',
    metric: 'točnost zaliha, obrtaj zaliha i vrijeme obrade isporuke',
    risk: 'robe nema kada je potrebna ili se nepotrebno veže kapital u zalihama',
    integration: 'WMS, TMS, bar-kod/RFID skeniranje i ERP zalihe',
    apps: ['Infor WMS', 'Blue Yonder', 'SAP Extended Warehouse Management', 'Manhattan Active'],
  },
  production: {
    label: 'proizvodnja',
    organization: 'tvornica metalnih komponenti',
    actor: 'voditelj proizvodnje',
    purpose: 'planiranje, praćenje i usklađivanje proizvodnih aktivnosti',
    data: 'radni nalozi, kapaciteti strojeva, materijali, zastoji, kvaliteta i gotovi proizvodi',
    metric: 'iskorištenost kapaciteta, vrijeme ciklusa i udio škarta',
    risk: 'proizvodnja kasni jer plan, materijali i stvarni kapacitet nisu usklađeni',
    integration: 'MES, MRP II, ERP proizvodnja i sustavi kontrole kvalitete',
    apps: ['Siemens Opcenter', 'SAP Digital Manufacturing', 'Plex MES', 'Epicor Kinetic'],
  },
  sales: {
    label: 'prodaja i odnosi s kupcima',
    organization: 'B2B dobavljač profesionalne opreme',
    actor: 'prodajni tim i voditelj ključnih kupaca',
    purpose: 'vođenje prodajnog procesa od upita do ugovora, isporuke i postprodaje',
    data: 'kupci, upiti, ponude, narudžbe, ugovori, reklamacije i isporuke',
    metric: 'stopa konverzije, vrijeme odgovora kupcu i marža po ugovoru',
    risk: 'kupci dobivaju spore ili netočne odgovore pa prodajne prilike prelaze konkurenciji',
    integration: 'CRM, CPQ, ERP prodaja, ugovori i servisni sustav',
    apps: ['Salesforce Sales Cloud', 'HubSpot CRM', 'Microsoft Dynamics 365 Sales', 'Zoho CRM'],
  },
  finance: {
    label: 'računovodstvo i financije',
    organization: 'grupa povezanih društava',
    actor: 'računovodstvo, kontroling i financijski direktor',
    purpose: 'točna evidencija poslovnih događaja i pouzdano financijsko izvještavanje',
    data: 'knjigovodstvene isprave, konta, kupci, dobavljači, imovina, zalihe, plaće i izvještaji',
    metric: 'broj korekcija nakon knjiženja i vrijeme zatvaranja obračunskog razdoblja',
    risk: 'financijski izvještaji postaju nepouzdani, a kontrole i zakonska usklađenost slabe',
    integration: 'ERP financije, glavna knjiga, analitičke evidencije i izvještavanje',
    apps: ['SAP S/4HANA Finance', 'Oracle Fusion Cloud ERP', 'Microsoft Dynamics 365 Finance', 'NetSuite'],
  },
  hrm: {
    label: 'ljudski resursi',
    organization: 'brzorastuća IT uslužna tvrtka',
    actor: 'HR odjel i voditelji timova',
    purpose: 'upravljanje zaposlenicima, radnim procesima, talentima i razvojem kompetencija',
    data: 'matični podaci zaposlenika, radno vrijeme, učinak, edukacije, karijerni planovi i plaće',
    metric: 'vrijeme popunjavanja radnog mjesta, fluktuacija i ostvarenje razvojnih ciljeva',
    risk: 'organizacija gubi ključne ljude jer nema pravodobne podatke o učinku, razvoju i opterećenju',
    integration: 'HRIS, obračun plaća, evidencija vremena i sustav za učenje',
    apps: ['Workday HCM', 'SAP SuccessFactors', 'BambooHR', 'Cornerstone OnDemand'],
  },
  assets: {
    label: 'trajna poslovna imovina',
    organization: 'hotelska grupa s više objekata',
    actor: 'tehnička služba i financije',
    purpose: 'upravljanje životnim ciklusom dugotrajne imovine od nabave do deaktiviranja',
    data: 'registar imovine, nabavna vrijednost, održavanje, dobavljači, lokacije i status opreme',
    metric: 'raspoloživost imovine, trošak održavanja i točnost registra imovine',
    risk: 'imovina se ne održava na vrijeme, troškovi rastu, a knjigovodstveno stanje ne odgovara stvarnosti',
    integration: 'EAM, ERP imovina, nabava, održavanje i knjiga inventara',
    apps: ['IBM Maximo', 'SAP Enterprise Asset Management', 'Infor EAM', 'Fiix CMMS'],
  },
  compliance: {
    label: 'kontrola i usklađenost',
    organization: 'regulirana financijska institucija',
    actor: 'služba kontrole, revizije i usklađenosti',
    purpose: 'dokazivanje da su procesi provedeni pravilno, odobreno i u skladu s pravilima',
    data: 'odobrenja, kontrole, iznimke, revizijski tragovi, dokumenti i izvještaji',
    metric: 'broj otvorenih nepravilnosti i vrijeme zatvaranja kontrolnog nalaza',
    risk: 'greške ostaju neotkrivene, a organizacija ne može dokazati odgovornost i usklađenost',
    integration: 'GRC sustav, ERP kontrole, dokumentacijski sustav i revizijski trag',
    apps: ['SAP GRC', 'AuditBoard', 'MetricStream', 'ServiceNow GRC'],
  },
};

const VARIANTS = [
  { period: 'prvog kvartala', improvement: 'smanjio ručnu obradu za 35%', cadence: 'tjedni pregled odstupanja' },
  { period: 'pilot-projekta u jednom odjelu', improvement: 'skratio vrijeme obrade za dva radna dana', cadence: 'dnevnu listu prioriteta' },
  { period: 'sezonskog vršnog opterećenja', improvement: 'povećao točnost podataka za 28%', cadence: 'automatska upozorenja za iznimke' },
  { period: 'pripreme godišnjeg plana', improvement: 'smanjio broj naknadnih korekcija za 40%', cadence: 'mjesečnu kontrolnu ploču' },
  { period: 'uvođenja novog poslovnog pravila', improvement: 'ubrzao odobravanje za 45%', cadence: 'standardizirani tijek odobravanja' },
  { period: 'spajanja dva odjela', improvement: 'uklonio dvostruke evidencije', cadence: 'jedinstveni registar odgovornih osoba' },
  { period: 'revizije procesa', improvement: 'otkrio ponavljajući uzrok kašnjenja', cadence: 'izvještaj o uzrocima odstupanja' },
];

const getNodeName = (nodeOrName) => (
  typeof nodeOrName === 'string' ? nodeOrName : nodeOrName?.name || ''
);

const hashName = (name) => (
  Array.from(name).reduce((sum, char, index) => sum + char.charCodeAt(0) * (index + 1), 0)
);

const includesAny = (text, words) => words.some((word) => text.includes(word));

const classify = (name) => {
  const keyword = name.toLowerCase();

  if (keyword === 'poslovni informacijski sustav') return 'root';
  if (includesAny(keyword, ['tpi', 'imovin', 'inventar', 'održavan', 'modernizacije', 'deaktivir'])) return 'assets';
  if (includesAny(keyword, ['ljudsk', 'zaposlen', 'talent', 'karijer', 'učenje', 'uvježbavanje', 'kompenzacij', 'radnim vremenom', 'plaća', 'plać'])) return 'hrm';
  if (includesAny(keyword, ['računov', 'knjigov', 'glavne knjige', 'saldakont', 'faktur', 'financij', 'budžet', 'troškov', 'profitabil', 'plaćanja'])) return 'finance';
  if (includesAny(keyword, ['kontrol', 'usklađivanje', 'standard', 'regulativ', 'revizij'])) return 'compliance';
  if (includesAny(keyword, ['nabav', 'dobavljač', 'narudžb', 'potrošn', 'ulaznih računa'])) return 'procurement';
  if (includesAny(keyword, ['zaliha', 'skladiš', 'logistik', 'transport', 'isporuk', 'dostav', 'ambalaž', 'prihvat', 'izlaz dobara'])) return 'logistics';
  if (includesAny(keyword, ['proizvod', 'kvalitet', 'škart', 'materijal', 'sirovina'])) return 'production';
  if (includesAny(keyword, ['prodaj', 'kupac', 'klijent', 'ponud', 'ugovor', 'aukcij', 'reklamacij', 'postprodaj', 'savjet', 'korisnik'])) return 'sales';
  if (includesAny(keyword, ['analitik', 'planir', 'predviđ', 'strateš', 'ulaganja', 'investicij'])) return 'analytics';

  return 'analytics';
};

const getAction = (name) => {
  const keyword = name.toLowerCase();

  if (keyword.includes('izvješt')) return 'standardizira izvještavanje i ubrzava tumačenje rezultata';
  if (keyword.includes('planir')) return 'pretvara procjene u izvediv plan s odgovornim osobama';
  if (keyword.includes('analitik')) return 'otkriva uzorke u podacima i pretvara ih u preporuke';
  if (keyword.includes('kontrol')) return 'uspoređuje stvarno stanje s pravilima i bilježi odstupanja';
  if (keyword.includes('evidenc')) return 'osigurava potpunu i ažurnu evidenciju poslovnih događaja';
  if (keyword.includes('upravlj')) return 'povezuje odluke, resurse i izvršenje procesa';
  if (keyword.includes('obrada')) return 'smanjuje ručni rad i ubrzava obradu zaprimljenih podataka';
  if (keyword.includes('priprema')) return 'priprema podatke i dokumente prije formalnog pokretanja procesa';
  if (keyword.includes('praćen')) return 'kontinuirano prati status i upozorava na odstupanja';
  if (keyword.includes('organizacija')) return 'koordinira sudionike, rokove i potrebne dokumente';
  if (keyword.includes('razvoj')) return 'pretvara ideje i potrebe tržišta u provjerljiv razvojni postupak';
  if (keyword.includes('potpora')) return 'daje operativnu podršku procesu i smanjuje ovisnost o pojedincima';

  return 'povezuje podatke, odgovornosti i odluke u jedinstven informacijski tok';
};

const getDescription = (name, config) => (
  `Ovaj dio sustava podržava ${config.label}: ${getAction(name)}. Cilj je da ${config.actor} imaju pouzdane podatke, jasne odgovornosti i mjerljive pokazatelje za proces "${name}".`
);

const getCaseStudy = (name, config) => {
  const variant = VARIANTS[hashName(name) % VARIANTS.length];

  return {
    title: `Primjer: ${name}`,
    description: `${config.organization} uvelo je rješenje za "${name}" tijekom ${variant.period}. ${config.actor} dobili su ${variant.cadence}, a sustav je povezao ${config.data}. Rezultat je ${variant.improvement}, dok je ključni pokazatelj postao ${config.metric}.`,
  };
};

const makeQuestion = (q, correct, distractors) => {
  const options = [correct, ...distractors];
  const offset = hashName(q) % options.length;
  const rotated = [...options.slice(offset), ...options.slice(0, offset)];

  return {
    q,
    options: rotated,
    a: rotated.indexOf(correct),
  };
};

const getQuiz = (name, config) => ([
  makeQuestion(
    `Koja je najvažnija svrha dijela sustava "${name}"?`,
    config.purpose,
    [
      'zamijeniti sve poslovne odluke automatskim pravilima bez provjere',
      'pohraniti dokumente bez povezivanja s poslovnim procesom',
      'smanjiti količinu podataka tako da se dio događaja više ne evidentira',
    ],
  ),
  makeQuestion(
    `Koja vrsta podataka je najvažnija za kvalitetno funkcioniranje područja "${name}"?`,
    config.data,
    [
      'isključivo završni godišnji izvještaj bez operativnih detalja',
      'neprovjereni komentari korisnika izvan službenog procesa',
      'podaci koji se ručno prepisuju tek nakon završetka razdoblja',
    ],
  ),
  makeQuestion(
    `Koji pokazatelj bi najbolje pokazao uspješnost za "${name}"?`,
    config.metric,
    [
      'broj otvorenih prozora u aplikaciji',
      'količina poslanih e-mailova bez provjere ishoda',
      'broj različitih boja korištenih u izvještaju',
    ],
  ),
  makeQuestion(
    `Koji je najveći rizik ako "${name}" nije dobro podržan informacijskim sustavom?`,
    config.risk,
    [
      'sustav bi imao premalo dekorativnih grafičkih elemenata',
      'korisnici bi morali češće mijenjati lozinke bez razloga',
      'organizacija bi imala previše dosljedno definirane podatke',
    ],
  ),
  makeQuestion(
    `S čime se "${name}" najčešće treba povezati u cjelovitom PIS-u?`,
    config.integration,
    [
      's nepovezanom osobnom tablicom koja nema vlasnika podataka',
      's arhivom starih dokumenata koja se ne ažurira',
      's izoliranom aplikacijom bez razmjene podataka',
    ],
  ),
]);

export const generateContent = (nodeOrName) => {
  const name = getNodeName(nodeOrName).trim();
  const category = classify(name);
  const config = CATEGORY_CONFIG[category];

  return {
    description: getDescription(name, config),
    apps: config.apps,
    caseStudy: getCaseStudy(name, config),
    quiz: getQuiz(name, config),
  };
};
