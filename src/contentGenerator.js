export const generateContent = (moduleName) => {
  const name = moduleName.trim();
  const keyword = moduleName.toLowerCase();
  
  // Quiz Bank for specific categories
  const quizBank = {
    analytics: [
      { q: "Što je primarni cilj analitike u poslovnim sustavima?", options: ["Skladištenje papira", "Pretvaranje sirovih podataka u korisne informacije", "Smanjenje broja zaposlenih", "Povećanje kompleksnosti sustava"], a: 1 },
      { q: "Koji od ovih pojmova označava ključni pokazatelj uspješnosti?", options: ["ERP", "KPI", "CRM", "SaaS"], a: 1 },
      { q: "Što omogućuje 'drill-down' funkcionalnost?", options: ["Brisanje podataka", "Analizu podataka od zbirnih prema detaljnima", "Isključivanje računala", "Ispis na pisač"], a: 1 },
      { q: "Koja je uloga 'prediktivne analitike'?", options: ["Opisivanje prošlosti", "Predviđanje budućih trendova na temelju povijesnih podataka", "Samoizmjena koda", "Slanje e-mailova"], a: 1 },
      { q: "Što je 'data silo'?", options: ["Vrsta baze podataka", "Izolirani skup podataka nedostupan ostatku organizacije", "Moderna pohrana u oblaku", "Rezervna kopija"], a: 1 }
    ],
    finance: [
      { q: "Što je osnovna svrha glavne knjige?", options: ["Evidencija svih financijskih transakcija", "Samo za marketing", "Popis zaposlenika", "Vođenje skladišta"], a: 0 },
      { q: "Što omogućuje modul saldakonti?", options: ["Samo ispis računa", "Praćenje obveza prema dobavljačima i potraživanja od kupaca", "Proizvodnju robe", "Upravljanje transportom"], a: 1 },
      { q: "Što je 'budžetiranje' u kontekstu PIS-a?", options: ["Trošenje novca bez plana", "Proces planiranja prihoda i rashoda za buduće razdoblje", "Slanje ponuda", "Samo izrada bilance"], a: 1 },
      { q: "Što znači kratica 'ROI'?", options: ["Return On Investment", "Revenue Office Income", "Risk Of Interest", "Record Of Items"], a: 0 },
      { q: "Koja je uloga revizijskog traga (Audit Trail)?", options: ["Smanjenje brzine sustava", "Povijest svih promjena radi kontrole i sigurnosti", "Automatsko brisanje starih podataka", "Samo za arhivu"], a: 1 }
    ],
    logistics: [
      { q: "Što je WMS (Warehouse Management System)?", options: ["Sustav za prodaju", "Sustav za upravljanje skladišnim poslovanjem", "Sustav za ljudske resurse", "Sustav za marketing"], a: 1 },
      { q: "Što je 'ABC analiza' zaliha?", options: ["Abecedni popis artikala", "Klasifikacija zaliha prema vrijednosti i važnosti", "Vrsta pakiranja", "Način dostave"], a: 1 },
      { q: "Što označava termin 'Just-in-Time' (JIT)?", options: ["Zalihe za cijelu godinu", "Isporuka točno kada je potrebna za proces", "Dostava s kašnjenjem", "Besplatna dostava"], a: 1 },
      { q: "Koja je uloga bar-kod sustava u logistici?", options: ["Estetski izgled", "Brza i točna identifikacija i praćenje robe", "Samo za cijene", "Smanjenje osvjetljenja"], a: 1 },
      { q: "Što je 'Cross-docking'?", options: ["Dugotrajno skladištenje", "Protok robe kroz skladište bez stavljanja na policu", "Povrat robe", "Pakiranje u kutije"], a: 1 }
    ],
    sales: [
      { q: "Što je CRM sustav?", options: ["Sustav za upravljanje proizvodnjom", "Sustav za upravljanje odnosima s klijentima", "Sustav za knjigovodstvo", "Operativni sustav"], a: 1 },
      { q: "Što je 'prodajni lijevak' (Sales Pipeline)?", options: ["Cijev u tvornici", "Vizualni prikaz faza prodajnog procesa", "Način isporuke", "Skladište gotovih proizvoda"], a: 1 },
      { q: "Što znači 'Cross-selling'?", options: ["Odustajanje kupca", "Prodaja dodatnih, povezanih proizvoda postojećem kupcu", "Prodaja konkurenciji", "Besplatno uzorkovanje"], a: 1 },
      { q: "Što je 'Lead' u prodaji?", options: ["Gotov kupac", "Potencijalni kupac koji je iskazao interes", "Proizvod na akciji", "Reklamacija"], a: 1 },
      { q: "Koja je svrha CPQ sustava?", options: ["Samo za crtanje", "Brza i točna izrada složenih ponuda i cijena", "Upravljanje zaposlenicima", "Rezervacija soba"], a: 1 }
    ],
    hrm: [
      { q: "Što je HRM (Human Resource Management)?", options: ["Upravljanje hardverom", "Upravljanje ljudskim potencijalima", "Marketing", "Računovodstvo"], a: 1 },
      { q: "Što je 'onboarding'?", options: ["Odlazak iz tvrtke", "Proces uvođenja novog zaposlenika u posao", "Sistematski pregled", "Godišnji odmor"], a: 1 },
      { q: "Što je 'fluktuacija kadrova'?", options: ["Povećanje plaća", "Učestalost promjene zaposlenika u poduzeću", "Edukacija zaposlenika", "Nagrada za rad"], a: 1 },
      { q: "Što obuhvaća 'upravljanje talentima'?", options: ["Samo zapošljavanje", "Identifikaciju, razvoj i zadržavanje ključnih ljudi", "Plaćanje poreza", "Organizaciju zabava"], a: 1 },
      { q: "Što je 360-stupnjeva povratna informacija?", options: ["Krug u uredu", "Ocjenjivanje zaposlenika od strane nadređenih, kolega i podređenih", "Samo ocjena šefa", "Povrat novca"], a: 1 }
    ],
    assets: [
      { q: "Što je TPI (Trajna poslovna imovina)?", options: ["Novac na računu", "Dugotrajna imovina poput zgrada, strojeva i vozila", "Potrošni materijal", "Zalihe robe"], a: 1 },
      { q: "Što je 'amortizacija'?", options: ["Popravak stroja", "Postupni otpis vrijednosti dugotrajne imovine tijekom vremena", "Kupnja nove opreme", "Prodaja imovine"], a: 1 },
      { q: "Što je preventivno održavanje?", options: ["Popravak nakon kvara", "Servisiranje opreme prije kvara radi sprječavanja zastoja", "Zamjena cijelog pogona", "Samo čišćenje"], a: 1 },
      { q: "Što je EAM sustav?", options: ["Enterprise Asset Management", "Electronic Accounting Method", "Employee Asset Management", "External Area Map"], a: 0 },
      { q: "Što označava 'životni ciklus imovine'?", options: ["Samo vrijeme kupnje", "Sve faze od planiranja i nabave do održavanja i deaktiviranja", "Samo vrijeme prodaje", "Garancijski rok"], a: 1 }
    ]
  };

  const library = {
    "analitika proizvodnje": {
      category: "analytics",
      title: "Princip: OEE (Overall Equipment Effectiveness)",
      desc: "U tvornici namještaja, analitika proizvodnje pokazala je da stroj za rezanje ploča radi s 60% kapaciteta. Analiza je otkrila da su zastoji uzrokovani lošom pripremom materijala. Reorganizacijom rada, OEE je skočio na 85%, što je omogućilo isporuku narudžbi 3 dana ranije.",
      apps: ["Siemens Opcenter", "SAP Digital Manufacturing", "Plex MES"]
    },
    "analitika zaliha i skladišnog poslovanja": {
      category: "logistics",
      title: "Princip: Optimizacija obrtaja zaliha",
      desc: "Veleprodaja lijekova analizirala je 'mrtve zalihe' artikala kojima istječe rok trajanja. Uvođenjem FEFO (First-Expired-First-Out) algoritma kroz ovaj modul, gubitci zbog otpisa smanjeni su za 40%, a obrtaj zaliha se ubrzao s 4 na 6 puta godišnje.",
      apps: ["NetSuite WMS", "Blue Yonder", "Infor WMS"]
    },
    "analitika transporta": {
      category: "logistics",
      title: "Princip: Smanjenje troška po isporučenom kilogramu",
      desc: "Distributer pića je pomoću analitike transporta uočio da su rute u urbanim centrima neefikasne zbog gužvi. Prebacivanjem na dostavu noću i optimizacijom utovara, trošak transporta po jedinici proizvoda pao je za 12%.",
      apps: ["Trimble Transportation", "SAP TM", "Descartes"]
    },
    "analitika prodaje": {
      category: "sales",
      title: "Princip: Analiza prodajne marže i doprinosa",
      desc: "Modni brend je kroz analitiku prodaje otkrio da određene boje odjeće imaju 50% više povrata od ostalih. Povlačenjem tih artikala i re-alociranjem budžeta na 'best-sellere', profitabilnost cijele kolekcije porasla je za 18%.",
      apps: ["Salesforce Tableau", "Microsoft Power BI", "Zoho Analytics"]
    },
    "analitika nabave": {
      category: "logistics",
      title: "Princip: Analiza potrošnje (Spend Analysis)",
      desc: "Sveučilišni centar je analizirao nabavu IT opreme u svim odjelima. Otkrili su da kupuju 15 različitih marki prijenosnika po različitim cijenama. Konsolidacijom na 2 brenda i jedan ugovor, postignuta je ušteda od 20% na ukupni godišnji budžet.",
      apps: ["SAP Ariba", "Coupa", "Oracle Procurement"]
    },
    "financijsko planiranje, budžetiranje i predviđanje": {
      category: "finance",
      title: "Princip: Rolling Forecast (Klizno predviđanje)",
      desc: "Zrakoplovna kompanija je zbog naglih promjena cijene goriva uvela klizno predviđanje. Umjesto statičnog godišnjeg budžeta, sustav svakih 30 dana ažurira planove, omogućujući trenutno rezanje troškova marketinga kako bi se pokrili povećani troškovi goriva.",
      apps: ["Anaplan", "Adaptive Planning", "IBM Planning Analytics"]
    },
    "modul obračuna plaća djelatnika": {
      category: "hrm",
      title: "Princip: Točnost i zakonska usklađenost (Payroll Integrity)",
      desc: "Tvrtka s 2000 zaposlenika prešla je na automatski obračun plaća. Sustav automatski povlači podatke o bolovanjima i regresu iz centralne baze, čime je eliminirana potreba za 3 dodatna administratora i smanjen broj prigovora radnika na greške u isplati za 95%.",
      apps: ["ADP Vantage", "Workday Payroll", "SAP SuccessFactors Employee Central Payroll"]
    },
    "modul upravljanja talentima i razvoj ljudskih potencijala": {
      category: "hrm",
      title: "Princip: Matrica devet kutija (9-Box Grid)",
      desc: "Tehnološka tvrtka koristi ovaj modul za identifikaciju 'skrivenih talenata'. Programer koji je imao prosječne rezultate, ali visok potencijal, prepoznat je i poslan na leadership trening. Danas on vodi tim od 50 ljudi, što potvrđuje povrat ulaganja u razvoj kadrova.",
      apps: ["Cornerstone OnDemand", "SAP SuccessFactors", "BambooHR"]
    },
    "modul tehničkog upravljanja i održavanja TPI-a": {
      category: "assets",
      title: "Princip: Preventivno vs. Korektivno održavanje",
      desc: "Uprava hotela koristi ovaj modul za praćenje stanja sustava klimatizacije. Umjesto popravka kad se pokvari usred sezone, sustav planira servise u 'mrtvoj sezoni' na temelju sati rada, čime su izbjegnuti penali zbog nezadovoljstva gostiju i skupi hitni popravci.",
      apps: ["IBM Maximo", "SAP Asset Manager", "Infor EAM"]
    },
    "upravljanje kupoprodajnim ugovorima": {
      category: "sales",
      title: "Princip: CLM (Contract Lifecycle Management)",
      desc: "Građevinska tvrtka uvela je praćenje ugovora s kooperantima. Sustav automatski upozorava pravnu službu 30 dana prije isteka bankovnih garancija. U jednom slučaju, to im je omogućilo da na vrijeme naplate 100.000 EUR jer radovi nisu bili dovršeni, a garancija je bila pred istekom.",
      apps: ["DocuSign CLM", "Icertis", "Ironclad"]
    },
    "podnošenje konkretnih ponuda": {
      category: "sales",
      title: "Princip: CPQ (Configure, Price, Quote)",
      desc: "Prodavač industrijskih dizala koristi ovaj modul za izradu ponuda na licu mjesta. Ranije je inženjeru trebalo 3 dana da izračuna cijenu; sada sustav automatski provjerava kompatibilnost dijelova i generira točnu ponudu s maržom u 10 minuta.",
      apps: ["Salesforce CPQ", "Oracle CPQ", "Conga"]
    },
    "obrada upita klijenata": {
      category: "sales",
      title: "Princip: Brzina reakcije (Lead Response Time)",
      desc: "Agencija za nekretnine primijetila je da gubi kupce jer agenti zovu tek nakon 24 sata. Uvođenjem ovog modula, upit se automatski dodjeljuje slobodnom agentu, a prvi kontakt se ostvaruje unutar 15 minuta. Postotak uspješnih prodaja porastao je za 30%.",
      apps: ["HubSpot CRM", "Salesforce Service Cloud", "Zendesk"]
    },
    "modul strateškog planiranja poslovanja": {
      category: "analytics",
      title: "Princip: Balanced Scorecard (Uravnotežena tablica ciljeva)",
      desc: "Uprava prehrambene industrije koristi ovaj modul za praćenje strateških ciljeva. Umjesto samo financijskih rezultata, prate i zadovoljstvo kupaca te inovacije. Kad je pao index inovacija, sustav je upozorio upravu da će to za 2 godine dovesti do pada tržišnog udjela.",
      apps: ["Cascade Strategy", "ClearPoint Strategy", "Envisio"]
    },
    "planiranje unutarnjih ulaganja (investicija)": {
      category: "finance",
      title: "Princip: ROI i razdoblje povrata (Payback Period)",
      desc: "Proizvođač pića analizirao je investiciju u novu punionicu. Modul je izračunao da bi investicija bila isplativa samo uz rad u 3 smjene. Na temelju te analize, uprava je odustala od kupnje i odlučila se za najam dodatnog kapaciteta, izbjegavši financijski rizik.",
      apps: ["Microsoft Project", "Primavera", "Oracle Cloud PPM"]
    }
  };

  const getQuiz = (cat) => {
    return quizBank[cat] || quizBank.analytics; // fallback to analytics questions
  };

  // Find exact match first
  if (library[name]) {
    const data = library[name];
    return {
      description: `Ovaj modul je ključan za ${name}, osiguravajući integritet podataka i podršku odlučivanju.`,
      apps: data.apps,
      caseStudy: { title: data.title, description: data.desc },
      quiz: getQuiz(data.category)
    };
  }

  // Fallback categorization using keywords
  let category = "analytics";
  if (keyword.includes("financij") || keyword.includes("računov") || keyword.includes("knjigov") || keyword.includes("plaćanj") || keyword.includes("saldakonti")) category = "finance";
  else if (keyword.includes("zaliha") || keyword.includes("skladišt") || keyword.includes("transport") || keyword.includes("logistik") || keyword.includes("nabav")) category = "logistics";
  else if (keyword.includes("prodaj") || keyword.includes("kupac") || keyword.includes("klijent") || keyword.includes("tržišt") || keyword.includes("ponuda")) category = "sales";
  else if (keyword.includes("ljudsk") || keyword.includes("kadrov") || keyword.includes("zaposlen") || keyword.includes("talent") || keyword.includes("plaća")) category = "hrm";
  else if (keyword.includes("imovina") || keyword.includes("tpi") || keyword.includes("sredstva") || keyword.includes("održavanje")) category = "assets";

  return {
    description: `Specifični modul za podršku procesima ${name}.`,
    apps: ["SAP ERP", "Oracle Cloud", "Microsoft Dynamics 365", "Odoo"],
    caseStudy: {
      title: `Princip: Digitalna transformacija procesa ${name}`,
      description: `Implementacijom rješenja za ${name}, organizacija je eliminirala informacijske silose i osigurala da su podaci dostupni onima kojima su potrebni u trenutku donošenja odluke. To je rezultiralo bržim protokom informacija i smanjenjem operativnih rizika.`
    },
    quiz: getQuiz(category)
  };
};
