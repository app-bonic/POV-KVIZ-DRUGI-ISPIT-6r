/* 2. pisana provjera (6. razred): svi zadatci iz ispita, redom kao na ispitu.
   Vrste zadataka:
     yn       tvrdnja, odgovor DA ili NE
     text     kratki upisani odgovor
     multi    zaokruži dva točna odgovora
     choice   zaokruži jedan točan odgovor
     match    tablica: uz svaki opis odaberi pojam s popisa (jedan je višak)
     timeline crta vremena: u pravokutnike upiši brojeve događaja (jedan je višak)
     source   povijesni tekst s pitanjima A–E
     picture  slika s pitanjima
     map      zemljovid s pitanjima
   Upisani odgovor je točan ako se poklapa s a ili s nečim iz acc (bez obzira na kvačice
   i malu pogrešku u pisanju) ili ako u njemu postoji kw (regularni izraz, bez kvačica, malim slovima). */
window.ISPIT = {
  key: 'ispit-pp2-v1',
  title: '2. pisana provjera',
  grade: '6. razred',
  scope: 'Gradivo lekcija 1–7, str. 50.–83.',
  parts: {
    c: { name: 'Činjenično znanje' },
    k: { name: 'Konceptualno znanje' }
  },
  tasks: [
    /* ---------- Činjenično znanje ---------- */
    { part: 'c', type: 'yn', instr: 'Pročitaj sljedeće rečenice. Ako je tvrdnja točna, zaokruži DA, a ako je netočna, zaokruži NE.',
      q: 'Gradove Šibenik i Biograd osnovali su Hrvati.', a: 'DA',
      e: 'Šibenik i Biograd najstariji su gradovi koje su osnovali Hrvati.' },
    { part: 'c', type: 'yn', instr: 'Pročitaj sljedeće rečenice. Ako je tvrdnja točna, zaokruži DA, a ako je netočna, zaokruži NE.',
      q: 'Kraljica Jelena iz 10. st. naziva se majkom siročadi i zaštitnicom udovica.', a: 'DA',
      e: 'Tako piše na nadgrobnom natpisu kraljice Jelene pronađenom u Solinu.' },
    { part: 'c', type: 'yn', instr: 'Pročitaj sljedeće rečenice. Ako je tvrdnja točna, zaokruži DA, a ako je netočna, zaokruži NE.',
      q: 'Dmitar Zvonimir okrunjen je u Solinu.', a: 'DA',
      e: 'Zvonimira je u Solinu okrunio papin izaslanik Gebizon.' },
    { part: 'c', type: 'yn', instr: 'Pročitaj sljedeće rečenice. Ako je tvrdnja točna, zaokruži DA, a ako je netočna, zaokruži NE.',
      q: 'Petar Krešimir IV. vladao je dalmatinskim gradovima.', a: 'DA',
      e: 'Za Petra Krešimira IV. dalmatinski gradovi bili su pod hrvatskom vlašću.' },
    { part: 'c', type: 'yn', instr: 'Pročitaj sljedeće rečenice. Ako je tvrdnja točna, zaokruži DA, a ako je netočna, zaokruži NE.',
      q: 'Tomislav je uspješno ratovao protiv Bizantinaca.', a: 'NE',
      e: 'Tomislav je uspješno ratovao protiv Mađara i Bugara, a s Bizantom je bio u savezu.' },
    { part: 'c', type: 'yn', instr: 'Pročitaj sljedeće rečenice. Ako je tvrdnja točna, zaokruži DA, a ako je netočna, zaokruži NE.',
      q: 'Gradove Trogir i Zadar osnovali su Hrvati.', a: 'NE',
      e: 'Trogir i Zadar stari su dalmatinski gradovi. Hrvati su osnovali Šibenik i Biograd.' },
    { part: 'c', type: 'yn', instr: 'Pročitaj sljedeće rečenice. Ako je tvrdnja točna, zaokruži DA, a ako je netočna, zaokruži NE.',
      q: 'Knez Borna začetnik je hrvatske narodne dinastije.', a: 'NE',
      e: 'Začetnik hrvatske narodne dinastije (Trpimirovića) je knez Trpimir.' },
    { part: 'c', type: 'yn', instr: 'Pročitaj sljedeće rečenice. Ako je tvrdnja točna, zaokruži DA, a ako je netočna, zaokruži NE.',
      q: 'Hrvatski su ratnici bili naoružani kratkim mačem i sabljom.', a: 'NE',
      e: 'Hrvatski ratnici nosili su dugi mač i koplje, a konjanici i ostruge.' },
    { part: 'c', type: 'yn', instr: 'Pročitaj sljedeće rečenice. Ako je tvrdnja točna, zaokruži DA, a ako je netočna, zaokruži NE.',
      q: 'Za vrijeme Ludovika I. Dubrovnik je priznao vlast ugarsko-hrvatskih kraljeva.', a: 'DA',
      e: 'Nakon Zadarskog mira 1358. Dubrovnik je priznao vlast Ludovika I.' },
    { part: 'c', type: 'yn', instr: 'Pročitaj sljedeće rečenice. Ako je tvrdnja točna, zaokruži DA, a ako je netočna, zaokruži NE.',
      q: 'Kunovina je vrsta poreza.', a: 'DA',
      e: 'Kunovina (marturina) je porez koji se plaćao kunovim krznom.' },

    { part: 'c', type: 'text', instr: 'Kratko odgovori na pitanja.',
      q: 'Koja je žena naslijedila Ludovika I. na prijestolju?', a: 'Marija', kw: '\\bmarij' },
    { part: 'c', type: 'text', instr: 'Kratko odgovori na pitanja.',
      q: 'Pod kojim je nazivom poznata pobuna protiv dvora poslije smrti Ludovika I.?', a: 'Protudvorski pokret', kw: 'protu ?dvor' },
    { part: 'c', type: 'text', instr: 'Kratko odgovori na pitanja.',
      q: 'Tko je bio najmoćnija osoba u ranosrednjovjekovnoj hrvatskoj državi pored kralja?', a: 'Ban', kw: '^(hrvatski )?ban$' },
    { part: 'c', type: 'text', instr: 'Kratko odgovori na pitanja.',
      q: 'Koji bizantski car donosi najstarije vijesti o doseljenju Hrvata?', a: 'Konstantin VII. Porfirogenet',
      kw: 'porfirogenet|konstantin (vii|7|sedmi)\\b' },
    { part: 'c', type: 'text', instr: 'Kratko odgovori na pitanja.',
      q: 'U vrijeme kojeg kneza je Hrvatska dobila prvo međunarodno priznanje?', a: 'Branimira', acc: ['Branimir'], kw: 'branimir' },
    { part: 'c', type: 'text', instr: 'Kratko odgovori na pitanja.',
      q: 'Kako se zvao sin i nasljednik Pavla Šubića?', a: 'Mladen', kw: '\\bmladen' },
    { part: 'c', type: 'text', instr: 'Kratko odgovori na pitanja.',
      q: 'U kojoj se današnjoj državi nalazila Bijela Hrvatska?', a: 'U Poljskoj', acc: ['Poljska'], kw: 'poljsk' },
    { part: 'c', type: 'text', instr: 'Kratko odgovori na pitanja.',
      q: 'Kako se zvala žena kralja Dmitra Zvonimira?', a: 'Jelena', kw: '\\bjelen' },

    { part: 'c', type: 'multi', points: 2, instr: 'Zaokruži slovo ispred dva točna odgovora.',
      q: 'Kneževina Donja Panonija prostirala se između rijeka:', opts: ['Kupe', 'Krke', 'Cetine', 'Drave'], a: [0, 3] },
    { part: 'c', type: 'multi', points: 2, instr: 'Zaokruži slovo ispred dva točna odgovora.',
      q: 'Kneževina Paganija prostirala se između rijeka:', opts: ['Neretve', 'Krke', 'Cetine', 'Save'], a: [0, 2] },

    { part: 'c', type: 'choice', instr: 'Zaokruži slovo ispred točnog odgovora.',
      q: 'Kako bi smirio stanje u zemlji, Žigmund Luksemburški je 1397. sazvao sabor u Križevcima kojeg još nazivamo:',
      opts: ['Kraljevski sabor Križevački', 'Crkveni sabor Križevački', 'Krvavi sabor Križevački', 'Tajni sabor Križevački'], a: 2 },
    { part: 'c', type: 'choice', instr: 'Zaokruži slovo ispred točnog odgovora.',
      q: 'Prema izvješću bizantskog cara Konstantina VII. Porfirogeneta razabiremo da Hrvatska posjeduje:',
      opts: ['konjaništvo i mornaricu', 'pješaštvo, konjaništvo i mornaricu', 'ništa od navedenog', 'pješaštvo i konjaništvo'], a: 1 },

    { part: 'c', type: 'match', instr: 'Uz svaki od navedenih događaja ili pojmova upiši ime jednog od navedenih vladara. JEDAN vladar je višak.',
      list: ['Ludovik I.', 'Dmitar Zvonimir', 'Pavao Šubić', 'Domagoj', 'Ladislav'],
      rows: [['najgori knez Slavena', 'Domagoj'], ['Bašćanska ploča', 'Dmitar Zvonimir'], ['prodaja Dalmacije', 'Ladislav'], ['„ban Hrvata i gospodar Bosne”', 'Pavao Šubić']] },
    { part: 'c', type: 'match', instr: 'Uz svaki od navedenih događaja ili pojmova upiši ime jednog od navedenih vladara. JEDAN vladar je višak.',
      list: ['Bela IV.', 'Trpimir', 'Karlo I.', 'Branimir', 'Žigmund'],
      rows: [['natpis iz Šopota', 'Branimir'], ['dolazak benediktinaca u Hrvatsku', 'Trpimir'], ['provala Tatara', 'Bela IV.'], ['Krvavi sabor križevački', 'Žigmund']] },
    { part: 'c', type: 'match', instr: 'Uz svaki od navedenih opisa upiši odgovarajuće mjesto s popisa. JEDNO je mjesto suvišno.',
      list: ['Sisak', 'Šopot', 'Krakov', 'Napulj'],
      rows: [['Bijela Hrvatska', 'Krakov'], ['mjesto nalaza natpisa s imenom kneza Branimira', 'Šopot'], ['od tamo su potjecali kraljevi dinastije Anžuvinaca', 'Napulj']] },
    { part: 'c', type: 'match', instr: 'Uz svaki od navedenih opisa upiši odgovarajuće ime s popisa. JEDNO je ime suvišno.',
      list: ['Petar Kandijan', 'Koloman', 'Gebizon', 'Ladislav'],
      rows: [['osnovao Zagrebačku biskupiju', 'Ladislav'], ['mletački dužd', 'Petar Kandijan'], ['papin izaslanik', 'Gebizon']] },
    { part: 'c', type: 'match', instr: 'Uz svaki od navedenih opisa upiši odgovarajući pojam s popisa. JEDAN je pojam suvišan.',
      list: ['ostruga', 'dukat', 'kondura'],
      rows: [['vrsta ratnog broda', 'kondura'], ['dio opreme ratnika', 'ostruga']] },
    { part: 'c', type: 'match', instr: 'Uz svaki od navedenih opisa upiši odgovarajući pojam s popisa. JEDAN je pojam suvišan.',
      list: ['sagena', 'dukat', 'ostruga'],
      rows: [['vrsta ratnog broda', 'sagena'], ['dio opreme ratnika', 'ostruga']] },

    /* ---------- Konceptualno znanje ---------- */
    { part: 'k', type: 'timeline', instr: 'Poredaj kronološki. Broj koji se nalazi pored događaja upiši na odgovarajuće mjesto u pravokutnik na crti vremena. Jedan događaj (broj) je višak.',
      events: [['vladavina Petra Krešimira IV.', '1058.'], ['sjedinjeni sjever i jug Hrvatske', '925.'], ['dolazak benediktinaca u Hrvatsku', 'oko 850.'],
        ['Koloman izabran za hrvatskog kralja', '1102.'], ['vladavina kneza Ljudevita', 'oko 819.'], ['vladavina Stjepana Držislava', '969.']],
      boxes: [[819, 5], [850, 3], [969, 6], [1058, 1], [1102, 4]] },
    { part: 'k', type: 'timeline', instr: 'Poredaj kronološki. Broj koji se nalazi pored događaja upiši na odgovarajuće mjesto u pravokutnik na crti vremena. Jedan događaj (broj) je višak.',
      events: [['vladavina kralja Dmitra Zvonimira', '1076.'], ['Tomislav postao kralj', '925.'], ['dalmatinski gradovi prvi put priznali mletačku vlast', '1000.'],
        ['ustanak u Donjoj Panoniji', '819.'], ['prvi Arpadović zavladao Hrvatskom', '1102.'], ['osnovana hrvatska biskupija u Ninu', 'oko 850.']],
      boxes: [[819, 4], [850, 6], [925, 2], [1076, 1], [1102, 5]] },

    { part: 'k', type: 'source', instr: 'Pročitaj povijesni tekst i odgovori na pitanja. Prisjeti se i koristi podatke iz udžbenika.',
      cite: 'Na stranici enciklopedija.hr nalazimo podatke o Zlatnoj buli Bele IV.',
      text: '„Zlatna bula Bele IV., kraljevski je privilegij hrvatsko-ugarskog kralja Bele IV. Arpadovića, zapisan 16. XI. 1242. u Virovitici, kojim je Gradec postao slobodni kraljevski grad. Izdana je nedugo nakon provale Tatara 1242. na područje Slavonije. Njome je Gradec bio izuzet iz banske i županijske vlasti te izravno podvrgnut kralju. Građanima Gradeca obećana je naknada štete ako bi bili napadnuti i opljačkani na području Ugarske, Dalmacije, Hrvatske i Slavonije. Ujedno su bili oslobođeni plaćanja daća unutar granica Hrvatsko-Ugarskoga Kraljevstva. Gradu je dana i znatna administrativno-upravna autonomija, prije svega slobodno pravo izbora gradskoga suca, kojega je Gradsko vijeće imalo pravo birati svake godine. Za gospodarski razvoj Gradeca osobito je bilo važno Zlatnom bulom stečeno pravo održavanja dnevnih i tjednih sajmova. Za uzvrat su građani bili obvezni davati kralju 10 potpuno naoružanih vojnika u slučaju njegova vojnog pohoda u Primorje, Korušku i Austriju. U slučaju kraljeva posjeta Gradecu, građani su trebali za njegov i objed njegove pratnje osigurati „12 volova, 1000 kruhova i 4 bačve vina”, a također su imali obvezu ugostiti hercega Slavonije (ako je član kraljevske obitelji) i bana (samo jednom tijekom njegova banovanja). Jedna od težih obveza građana bila je obveza utvrđivanja Gradeca i obnove gradskih zidina na vlastiti trošak.”',
      subs: [
        { l: 'A', q: 'Navedi dva prava koje je dobio Gradec ovim dokumentom.', pool: [
          { a: 'pravo izbora gradskoga suca', kw: 'suc|sudac|sudc' },
          { a: 'pravo održavanja dnevnih i tjednih sajmova', kw: 'sajm|sajam' },
          { a: 'oslobođeni plaćanja daća', kw: 'dac|oslobod' },
          { a: 'naknada štete', kw: 'naknad|stet' }] },
        { l: 'B', q: 'Koje je godine zapisan ovaj dokument?', a: '1242.', kw: '\\b1242\\b' },
        { l: 'C', q: 'Koju vrstu pića su građani trebali osigurati kralju i njegovoj pratnji?', a: 'vino', kw: '\\bvin' },
        { l: 'D', q: 'Navedi jednu težu obvezu građana Gradeca.', a: 'utvrđivanje Gradeca i obnova gradskih zidina', kw: 'utvrd|zidin|obnov' },
        { l: 'E', q: 'Ovim dokumentom Gradec je postao slobodni kraljevski grad.', yn: 'DA' }] },
    { part: 'k', type: 'source', instr: 'Pročitaj povijesni tekst i odgovori na pitanja. Prisjeti se i koristi podatke iz udžbenika.',
      cite: 'Rad Zavoda povij. znan. HAZU u Zadru, sv. 51/2009., str. 69–107. (M. Brković)',
      text: '„xxxxxxx mir i povratak Dalmacije u Hrvatsku, odnosno u Ugarsko-Hrvatsko Kraljevstvo, imali su velik odjek ne samo u Veneciji nego i u cijeloj Europi. To je za Veneciju bila katastrofa, što se najbolje može vidjeti iz spisa mletačkog senata od 12. siječnja 1358. Tada je usprkos statutarnom ograničenju mletačko vijeće bilo prošireno s pedeset osoba, jer se radilo o životnom pitanju Mlečana. Naime, moć i snaga Mletačke Republike ponajviše se temeljila na posjedima u Dalmaciji, za koju su se stoljećima uporno i strpljivo borili. Poznato nam je da su se za nju borili tijekom vladavine hrvatskih narodnih vladara, od stoljeća sedmog pa sve do nestanka narodnih hrvatskih vladara s političke pozornice krajem XI. stoljeća. Još uspješnije nastavljaju borbu u doba Unije Ugarske i Hrvatske, odnosno u doba Arpadovića, a potom i u doba Anžuvinaca. Međutim, ovi potonji sav svoj trud i stoljetnu borbu pretvaraju 1358. godine u poraz, koji je poljuljao i najupornije njihove borce.”',
      subs: [
        { l: 'A', q: 'Na čemu se temeljila moć i snaga Mletačke Republike?', a: 'na posjedima u Dalmaciji', kw: 'dalmacij' },
        { l: 'B', q: 'O kojem se miru govori u navedenom tekstu? (xxxxxxx)', a: 'o Zadarskom miru', kw: 'zadar' },
        { l: 'C', q: 'Između koje dvije strane je sklopljen taj mir?', pool: [
          { a: 'Ludovik I. (Ugarsko-Hrvatsko Kraljevstvo)', kw: 'ludovik|ugar|hrvat' },
          { a: 'Venecija (Mletačka Republika)', kw: 'venec|mlet|mlec' }] },
        { l: 'D', q: 'S koliko je članova bilo prošireno mletačko vijeće?', a: 's 50 članova', kw: '\\b50\\b|pedeset' },
        { l: 'E', q: 'Nakon ovoga mira vlast na istočnojadranskoj obali pripala je Karlu I. Anžuvincu.', yn: 'NE' }] },

    { part: 'k', type: 'picture', instr: 'Na sljedeća pitanja odgovori uz pomoć slike.',
      img: 'img/felicijanova-isprava.jpg', alt: 'Stara pisana isprava na pergameni', w: 419, h: 605,
      subs: [
        { l: 'A', q: 'Kako se zove dokument prikazan na slici?', a: 'Felicijanova isprava', kw: 'felicijan|felician' },
        { l: 'B', q: 'Dokument govori o osnutku jedne biskupije. O kojoj se biskupiji radi?', a: 'Zagrebačka biskupija', kw: 'zagreb' },
        { l: 'C', q: 'Koje je godine osnovana ta biskupija?', a: '1094.', kw: '\\b1094\\b' }] },
    { part: 'k', type: 'picture', instr: 'Na sljedeća pitanja odgovori uz pomoć slike.',
      img: 'img/smrt-petra-svacica.jpg', alt: 'Slika: mrtvi ratnik u crvenom leži među stijenama, oko njega gavrani', w: 568, h: 413,
      subs: [
        { l: 'A', q: 'Smrt kojeg vladara je prikazana na slici?', a: 'Petra Svačića', kw: 'svacic|snacic' },
        { l: 'B', q: 'Gdje se zbila bitka u kojoj je stradao?', a: 'kraj Gvozda (Petrova gora)', kw: 'gvozd|petrov' },
        { l: 'C', q: 'Koje se godine zbila ta bitka?', a: '1097.', kw: '\\b1097\\b' }] },

    { part: 'k', type: 'map', instr: 'Analiziraj zadani zemljovid i odgovori na postavljena pitanja. Prisjeti se i koristi podatke iz udžbenika.',
      subs: [
        { l: 'A', q: 'Kako se zove hrvatska kneževina označena brojem 2?', a: 'Neretvanska kneževina (Paganija)', kw: 'neretv|paganij' },
        { l: 'B', q: 'Zaokruži grad u kojem je sklopljen mir 1358.', mark: 'circle', pick: 'city', a: 'zadar' },
        { l: 'C', q: 'Prekriži grad koji je bio središte Donje Panonije.', mark: 'cross', pick: 'city', a: 'sisak' },
        { l: 'D', q: 'U odgovarajući pravokutnik upiši X gdje se zbila bitka između Hrvata (Tomislav) i Mađara.', mark: 'boxX', pick: 'box', a: 'sjever' },
        { l: 'E', q: 'Podcrtaj grad u kojem se Koloman okrunio za hrvatskog kralja.', mark: 'underline', pick: 'city', a: 'biograd' },
        { l: 'F', q: 'Uz grad koji je bio prvo središte Šubića stavi strelicu.', mark: 'arrow', pick: 'city', a: 'bribir' },
        { l: 'G', q: 'Zaokruži otok s kojeg potječu Frankapani.', mark: 'circle', pick: 'island', a: 'krk' }] },
    { part: 'k', type: 'map', instr: 'Analiziraj zadani zemljovid i odgovori na postavljena pitanja. Prisjeti se i koristi podatke iz udžbenika.',
      subs: [
        { l: 'A', q: 'Kako se zove hrvatska kneževina označena brojem 1?', a: 'Donja Panonija', kw: 'panon' },
        { l: 'B', q: 'Zaokruži grad u kojem je 1105. boravio Koloman.', mark: 'circle', pick: 'city', a: 'zadar' },
        { l: 'C', q: 'Prekriži grad pored kojeg se zbila bitka s Mlečanima 887.', mark: 'cross', pick: 'city', a: 'makarska' },
        { l: 'D', q: 'U odgovarajući pravokutnik upiši X gdje se zbila bitka između Hrvata (Tomislav) i Bugara.', mark: 'boxX', pick: 'box', a: 'istok' },
        { l: 'E', q: 'Podcrtaj grad u kojem je osnovana prva hrvatska biskupija.', mark: 'underline', pick: 'city', a: 'nin' },
        { l: 'F', q: 'Pored grada u kojem je održan sabor 1397. stavi strelicu.', mark: 'arrow', pick: 'city', a: 'krizevci' },
        { l: 'G', q: 'Zaokruži otok na kojem je pronađena Bašćanska ploča.', mark: 'circle', pick: 'island', a: 'krk' }] }
  ]
};

/* Zemljovid: koordinate u pikselima slike (1417 × 1200).
   dot = kružić grada, label = okvir natpisa [x1, y1, x2, y2]. */
window.ISPIT_MAP = {
  img: 'img/zemljovid.jpg', w: 1417, h: 1200,
  city: {
    krizevci: { name: 'Križevci', dot: [633, 158], label: [646, 144, 726, 170] },
    zagreb: { name: 'Zagreb', dot: [503, 226], label: [516, 212, 589, 238] },
    sisak: { name: 'Sisak', dot: [570, 315], label: [581, 296, 636, 320] },
    porec: { name: 'Poreč', dot: [48, 352], label: [60, 344, 118, 370] },
    pula: { name: 'Pula', dot: [87, 456], label: [93, 428, 138, 450] },
    osor: { name: 'Osor', dot: [188, 513], label: [133, 493, 182, 515] },
    rab: { name: 'Rab', dot: [258, 499], label: [217, 502, 256, 523] },
    nin: { name: 'Nin', dot: [334, 645], label: [344, 640, 380, 665] },
    zadar: { name: 'Zadar', dot: [341, 677], label: [351, 667, 412, 692] },
    biograd: { name: 'Biograd', dot: [373, 713], label: [386, 702, 465, 726] },
    knin: { name: 'Knin', dot: [531, 704], label: [539, 682, 586, 705] },
    bribir: { name: 'Bribir', dot: [443, 770], label: [458, 761, 518, 785] },
    trogir: { name: 'Trogir', dot: [531, 837], label: [468, 814, 529, 837] },
    split: { name: 'Split', dot: [568, 847], label: [578, 829, 626, 853] },
    makarska: { name: 'Makarska', dot: [673, 900], label: [691, 889, 789, 913] },
    ston: { name: 'Ston', dot: [818, 1037], label: [828, 1014, 875, 1038] },
    dubrovnik: { name: 'Dubrovnik', dot: [892, 1087], label: [786, 1091, 892, 1113] }
  },
  island: {
    krk: { name: 'Krk', c: [222, 410], r: [52, 54], rot: 0 },
    cres: { name: 'Cres', c: [172, 425], r: [30, 100], rot: -10 },
    rab: { name: 'Rab', c: [256, 503], r: [26, 30], rot: 0 },
    pag: { name: 'Pag', c: [300, 585], r: [24, 64], rot: -35 }
  },
  box: {
    sjever: { name: 'gornji (uz Savu)', rect: [798, 298, 880, 407] },
    sredina: { name: 'srednji (uz Unu)', rect: [619, 520, 703, 617] },
    istok: { name: 'desni (uz Drinu)', rect: [1057, 656, 1150, 753] }
  }
};
