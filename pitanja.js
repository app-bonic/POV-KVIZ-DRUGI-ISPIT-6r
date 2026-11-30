/*
  Pitanja za kviz „Put do 5”.
  Izvor: udžbenik povijesti.
  - skup 1–2: „U novoj domovini” (str. 50.–54.) i „Od kneževine do kraljevstva” (str. 55.–59.)
  - skup 3–4: „Kraljevstvo Hrvatske i Dalmacije” (str. 60.–65.) i „U zajedničkoj državi s Ugarskom” (str. 66.–69.)
  - skup 5:   „Vrhunac hrvatskog srednjovjekovlja” (str. 70.–73.)
  - skup 6–7: „Ranosrednjovjekovno hrvatsko društvo” (str. 74.–79.) i „Odnos hrvatskog plemstva i vladara” (str. 80.–83.)
  Svaka lekcija ima oznaku skupa (set: '12', '34', '5' ili '67') koja određuje gumb u zaglavlju.
  Novi skup dodaje se i u SETS u script.js, gumbom u index.html i temom boja u style.css.

  Kako dodati ili promijeniti pitanje:
  - mc   (razina I):  { q: 'pitanje', a: 'točan odgovor', w: ['krivi', 'krivi', 'krivi'], e: 'objašnjenje' }
  - hint (razina II): { q: 'pitanje', a: ['oblik koji se prikazuje kao pomoć', 'drugi prihvaćeni oblik', ...], e: '...' }
  - free (razina III): isto kao hint, ali bez pomoći
  - cloze (razina IV): { title: 'naslov', text: 'tekst s {odgovor|drugi oblik} prazninama' }
    Praznine koje smiju zamijeniti mjesta dobivaju istu oznaku grupe: {Split#gradovi} i {Dubrovnik#gradovi}
*/
window.KVIZ = {
  lessons: [
    {
      id: 'l1',
      set: '12',
      title: 'U novoj domovini',
      pages: 'Udžbenik, str. 50.–54.',

      mc: [
        {
          q: 'Koji je bizantski car opisao doseljenje Hrvata u djelu „O upravljanju carstvom”?',
          a: 'Konstantin VII. Porfirogenet',
          w: ['Heraklije', 'Karlo Veliki', 'Justinijan'],
          e: 'Konstantin VII. Porfirogenet vladao je 945.–959. i pisao je u 10. stoljeću.'
        },
        {
          q: 'Gdje su Hrvati, prema Porfirogenetu, živjeli prije doseljenja?',
          a: 'U Bijeloj Hrvatskoj',
          w: ['U Donjoj Panoniji', 'Na Siciliji', 'U Carigradu'],
          e: 'Bijela Hrvatska vjerojatno se nalazila u južnoj Poljskoj, u okolici Krakova.'
        },
        {
          q: 'Koji je bizantski car, prema Porfirogenetu, pozvao Hrvate da protjeraju Avare iz Dalmacije?',
          a: 'Heraklije',
          w: ['Konstantin VII. Porfirogenet', 'Justinijan', 'Karlo Veliki'],
          e: 'Heraklije je vladao 610.–641., pa bi prema tom izvoru Hrvati došli u 7. stoljeću.'
        },
        {
          q: 'Koga su Hrvati, prema Porfirogenetu, zatekli i pobijedili u Dalmaciji?',
          a: 'Avare',
          w: ['Franke', 'Mađare', 'Mlečane'],
          e: 'Hrvati su nadjačali Avare: jedne su pobili, a ostale prisilili da im se pokore.'
        },
        {
          q: 'Dio povjesničara smatra da su Hrvati došli tek krajem 8. stoljeća. S kojim vladarom povezuju taj dolazak?',
          a: 'S franačkim carom Karlom Velikim',
          w: ['S bizantskim carem Heraklijem', 'S papom Ivanom VIII.', 'S kraljem Tomislavom'],
          e: 'Karlo Veliki je naseljavanjem vjernih saveznika htio osigurati jugoistočne granice svojega carstva.'
        },
        {
          q: 'Zašto je važna urna iz Kašića kraj Zadra (7. st.)?',
          a: 'Pokazuje novi običaj spaljivanja pokojnika, znak dolaska novog stanovništva',
          w: ['Na njoj je prvi put zapisano hrvatsko ime', 'U njoj je čuvana Trpimirova darovnica', 'Dokazuje da je Zadar bio glavni grad Donje Panonije'],
          e: 'Pepeo pokojnika spremao se u keramičku urnu. Taj se novi pogrebni običaj smatra dokazom dolaska Hrvata.'
        },
        {
          q: 'Tko su bili starosjedioci koje su Slaveni i Hrvati zatekli u novoj domovini?',
          a: 'Romanizirano domaće stanovništvo',
          w: ['Franački vojnici', 'Mađarski konjanici', 'Mletački trgovci'],
          e: 'Starosjedioci su nastanjivali Dalmaciju još u vrijeme Rimskog Carstva.'
        },
        {
          q: 'Koje su nove gradove na obali osnovale romanske izbjeglice?',
          a: 'Split i Dubrovnik',
          w: ['Zadar i Trogir', 'Sisak i Knin', 'Nin i Klis'],
          e: 'Zadar, Trogir i Rab postojali su i prije, a Split i Dubrovnik osnovale su izbjeglice.'
        },
        {
          q: 'Što su Hrvati preuzeli od starosjedilaca?',
          a: 'Antičku kulturnu baštinu, običaje i kršćanstvo',
          w: ['Mađarski jezik i oružje', 'Franačku vojsku', 'Mletačke trgovačke lađe'],
          e: 'Doticaji sa starosjediocima bili su ključni za oblikovanje srednjovjekovne hrvatske kulture.'
        },
        {
          q: 'Koje dvije kneževine spominju franački izvori?',
          a: 'Hrvatsku i Donju Panoniju',
          w: ['Paganiju i Zahumlje', 'Duklju i Travunju', 'Bosnu i Rašku'],
          e: 'Hrvatska se prostirala između Jadranskog mora i Kupe, a Donja Panonija sjeverno od Kupe do Drave.'
        },
        {
          q: 'Koji je bio glavni grad Donje Panonije?',
          a: 'Sisak',
          w: ['Zadar', 'Nin', 'Knin'],
          e: 'Sisak je bio središte Ljudevitove vlasti.'
        },
        {
          q: 'Kako se još naziva Neretvanska kneževina?',
          a: 'Paganija',
          w: ['Slavonija', 'Dalmacija', 'Gacka'],
          e: 'Paganija se prostirala između rijeka Cetine i Neretve.'
        },
        {
          q: 'Što je određeno Mirom u Aachenu 812. godine?',
          a: 'Bizant zadržava dalmatinske gradove, a Hrvatska i Donja Panonija potpadaju pod franačku vlast',
          w: ['Hrvatska postaje kraljevstvo', 'Venecija dobiva cijelu Dalmaciju', 'Mađari dobivaju Donju Panoniju'],
          e: 'Tim je mirom završen bizantsko-franački rat.'
        },
        {
          q: 'Tko je bio knez Donje Panonije?',
          a: 'Ljudevit',
          w: ['Borna', 'Trpimir', 'Mislav'],
          e: 'Borna je početkom 9. stoljeća bio knez Hrvatske, a Ljudevit knez Donje Panonije.'
        },
        {
          q: 'Zašto je knez Ljudevit 819. podigao ustanak?',
          a: 'Zbog nasilnog ponašanja franačkih dužnosnika',
          w: ['Zbog napada Mađara', 'Jer je htio postati kralj', 'Zbog sukoba s Venecijom'],
          e: 'Franački dužnosnici ponašali su se nasilno i pokušali uvesti novo društveno uređenje.'
        },
        {
          q: 'Kako se knez Borna postavio prema Ljudevitovu ustanku?',
          a: 'Ostao je vjeran franačkom caru',
          w: ['Pridružio se ustanku', 'Pobjegao je u Bizant', 'Sklopio je savez s Avarima'],
          e: 'Borna je od cara očekivao pomoć u sporu s bizantskim gradovima u Dalmaciji.'
        },
        {
          q: 'Gdje se odigrala bitka između Ljudevita i Borne?',
          a: 'Kod rijeke Kupe',
          w: ['Kod Makarske', 'Kod Aachena', 'Kod Klisa'],
          e: 'Ljudevit je porazio Bornu, ali se morao povući uz velike gubitke.'
        },
        {
          q: 'Što znači riječ „anali”?',
          a: 'Godišnjaci, ljetopisi',
          w: ['Careva tjelesna straža', 'Područje kojem je na čelu knez', 'Kameni natpisi'],
          e: 'O sukobu Borne i Ljudevita pisali su službeni anali Franačkog Kraljevstva.'
        }
      ],

      hint: [
        { q: 'Bizantski car Konstantin VII. … napisao je djelo „O upravljanju carstvom”.', a: ['Porfirogenet', 'Porfirogeneta'], e: 'Konstantin VII. Porfirogenet vladao je 945.–959.' },
        { q: 'Prema Porfirogenetu, Hrvati su prije doseljenja živjeli u … Hrvatskoj.', a: ['Bijeloj', 'Bijela', 'Bijeloj Hrvatskoj', 'Bijela Hrvatska'], e: 'Bijela Hrvatska vjerojatno je bila u južnoj Poljskoj, kraj Krakova.' },
        { q: 'Koga su Hrvati, prema Porfirogenetu, protjerali iz Dalmacije?', a: ['Avare', 'Avari', 'Avarima'], e: 'Hrvati su nadjačali Avare i zavladali njihovom zemljom.' },
        { q: 'Kako se zvao bizantski car koji je, prema Porfirogenetu, pozvao Hrvate u Dalmaciju?', a: ['Heraklije', 'Heraklija', 'Heraklij'], e: 'Heraklije je vladao 610.–641.' },
        { q: 'Kako se zvao glavni grad Donje Panonije?', a: ['Sisak', 'Siska'], e: 'Sisak je bio središte kneza Ljudevita.' },
        { q: 'Kako se zvao knez Hrvatske koji je ostao vjeran franačkom caru?', a: ['Borna', 'Bornu', 'Borne'], e: 'Borna se nije htio priključiti Ljudevitovu ustanku.' },
        { q: 'Kako se zvao knez Donje Panonije koji je 819. podigao ustanak?', a: ['Ljudevit', 'Ljudevita'], e: 'Deset franačkih vojski pune je četiri godine pokušavalo ugušiti njegovu pobunu.' },
        { q: 'Kod koje je rijeke Ljudevit porazio Bornu?', a: ['Kupe', 'Kupa', 'Kupu', 'Kupi'], e: 'Bitka se odigrala kod rijeke Kupe.' },
        { q: 'Mir iz 812. godine sklopljen je u gradu …', a: ['Aachenu', 'Aachen', 'Ahenu', 'Ahen'], e: 'Mirom u Aachenu Bizant je zadržao dalmatinske gradove.' },
        { q: 'Kako se još naziva Neretvanska kneževina?', a: ['Paganija', 'Paganiju'], e: 'Paganija je bila između Cetine i Neretve.' },
        { q: 'Urna iz 7. stoljeća pronađena je kraj Zadra, u mjestu …', a: ['Kašić', 'Kašiću', 'Kašića'], e: 'Urna iz Kašića čuva se u Arheološkom muzeju Zadar.' },
        { q: 'Kako se zvao Bornin ujak koji je dao ubiti Ljudevita?', a: ['Ljudemisl', 'Ljudemisla'], e: 'Ljudevit je pobjegao u Dalmaciju, gdje ga je primio Ljudemisl.' },
        { q: 'Kako se zovu pripadnici careve tjelesne straže u antičkom Rimu?', a: ['pretorijanci', 'pretorijance', 'pretorijanac'], e: 'Bornini pretorijanci zaštitili su ga u bitki.' },
        { q: 'Od starosjedilaca Hrvati su upoznali novu vjeru. Koju?', a: ['kršćanstvo', 'kršćanstvom', 'kršćansku'], e: 'Hrvati su od starosjedilaca preuzeli i antičku kulturnu baštinu.' }
      ],

      free: [
        { q: 'Koje je godine izbio ustanak kneza Ljudevita u Donjoj Panoniji?', a: ['819.', '819'], e: 'Ustanak je izbio 819. godine.' },
        { q: 'Koje je godine sklopljen Mir u Aachenu?', a: ['812.', '812'], e: 'Mir u Aachenu sklopljen je 812. godine.' },
        { q: 'U kojem je stoljeću Konstantin VII. Porfirogenet napisao svoje djelo? Upiši broj.', a: ['10.', '10', 'X', 'deseto', 'desetom'], e: 'Vladao je 945.–959., dakle u 10. stoljeću.' },
        { q: 'Paganija se prostirala između rijeke Cetine i rijeke …', a: ['Neretve', 'Neretva'], e: 'Zato je zovemo i Neretvanska kneževina.' },
        { q: 'Do koje se rijeke na sjeveru prostirala Donja Panonija?', a: ['Drave', 'Drava', 'Dravu'], e: 'Donja Panonija bila je između Kupe i Drave.' },
        { q: 'Koji je franački car, prema dijelu povjesničara, naselio Hrvate krajem 8. stoljeća?', a: ['Karlo Veliki', 'Karla Velikog', 'Karla Velikoga', 'Karlo'], e: 'Tako je htio osigurati jugoistočne granice carstva.' },
        { q: 'Kraj kojeg se grada u južnoj Poljskoj vjerojatno nalazila Bijela Hrvatska?', a: ['Krakov', 'Krakova', 'Kraków'], e: 'I kasniji izvori spominju Hrvate na tom području.' },
        { q: 'Kako zovemo područje ili državu kojoj je na čelu knez?', a: ['kneževina', 'kneževinu'], e: 'To je pojam iz pojmovnika lekcije.' },
        { q: 'Na kojem je nalazištu kraj Gline pronađen grob bogato opremljenog pokojnika?', a: ['Bojna', 'Bojni', 'Bojne'], e: 'U grobu „kneza iz Bojne” nađeni su franačke ostruge, bizantski zlatnik i privjesak s gorskim kristalom.' },
        { q: 'Kako se zvao Ljudevitov svekar koji je poginuo u bitki kod Kupe?', a: ['Dragomuž', 'Dragomuža'], e: 'Dragomuž se na početku pobune pridružio Borni.' },
        { q: 'Uz Zadar i Trogir, koji je još stari obalni grad preživio razdoblje seobe naroda?', a: ['Rab'], e: 'Zadar, Trogir i Rab nastavili su svoj razvoj.' },
        { q: 'U kojem se stoljeću ime Hrvat prvi put javlja u izvorima? Upiši broj.', a: ['9.', '9', 'IX', 'deveto', 'devetom'], e: 'Ime Hrvat javlja se sredinom 9. stoljeća.' },
        { q: 'Čiju su vlast priznavali Split, Dubrovnik i ostali obalni gradovi?', a: ['bizantsku', 'Bizanta', 'Bizant', 'Bizantskog Carstva', 'bizantsku vlast'], e: 'Dalmatinski gradovi priznavali su bizantsku vlast.' },
        { q: 'Kako se zove slikar koji je naslikao „Dolazak Hrvata na Jadran”?', a: ['Oton Iveković', 'Iveković'], e: 'Slika Otona Ivekovića nalazi se u lekciji.' }
      ],

      cloze: [
        {
          title: 'Doseljenje Hrvata',
          text: 'Najviše o doseljenju Hrvata saznajemo od bizantskog cara Konstantina VII. {Porfirogeneta|Porfirogenet}. Prema njemu, Hrvati su prije doseljenja živjeli u {Bijeloj|Bijela} Hrvatskoj, vjerojatno u okolici grada {Krakova|Krakov}. Doseljenje stavlja u vrijeme bizantskog cara {Heraklija|Heraklije}, koji je pozvao Hrvate da iz Dalmacije protjeraju {Avare|Avari}. Dio povjesničara misli da su Hrvati stigli tek krajem {8.|8|osmog} stoljeća, kada je franački car Karlo {Veliki} htio osigurati granice svojega carstva.'
        },
        {
          title: 'Suživot sa starosjediocima',
          text: 'U novoj domovini Hrvati su zatekli {starosjedioce|starosjedioci|starosjedilce}, romanizirano domaće stanovništvo. Dio ih se sklonio u {brdska|brdsko} područja, a dio unutar bedema {dalmatinskih} gradova. Romanske izbjeglice osnovale su nove gradove {Split#novi} i {Dubrovnik#novi}, koji su priznavali {bizantsku} vlast. Odnosi su u početku bili puni {nepovjerenja|neprijateljstva}, ali su se postupno normalizirali. Od starosjedilaca Hrvati su preuzeli antičku kulturnu baštinu i upoznali se s {kršćanstvom}.'
        },
        {
          title: 'Prve kneževine i njihovi vladari',
          text: 'Početkom 9. stoljeća, pod {franačkim} utjecajem, nastale su prve hrvatske kneževine. Između Jadranskog mora i rijeke {Kupe|Kupa} prostirala se kneževina Hrvatska, a sjeverno od nje, sve do Drave, Donja {Panonija} s glavnim gradom {Siskom|Sisak}. Između Cetine i Neretve bila je {Paganija|Neretvanska kneževina}. Mirom u Aachenu {812.|812} Bizant je zadržao dalmatinske gradove. Godine 819. knez {Ljudevit} podigao je ustanak protiv Franaka, a knez {Borna} ostao je vjeran franačkom caru.'
        }
      ]
    },

    {
      id: 'l2',
      set: '12',
      title: 'Od kneževine do kraljevstva',
      pages: 'Udžbenik, str. 55.–59.',

      mc: [
        {
          q: 'Tko je naslijedio kneza Bornu nakon njegove smrti 821. godine?',
          a: 'Vladislav',
          w: ['Mislav', 'Trpimir', 'Ljudevit'],
          e: 'Vladislav, Bornin nećak ili unuk, došao je na vlast „na zahtjev naroda i suglasnost cara”.'
        },
        {
          q: 'Po kojem je knezu hrvatska vladarska dinastija dobila ime?',
          a: 'Po knezu Trpimiru',
          w: ['Po knezu Branimiru', 'Po kralju Tomislavu', 'Po knezu Mislavu'],
          e: 'Trpimir je vladao oko 840.–864., a dinastiju zovemo Trpimirovići.'
        },
        {
          q: 'Zašto je Trpimirova darovnica važna?',
          a: 'U njoj se hrvatsko ime prvi put spominje u nekom pisanom dokumentu',
          w: ['Njome je Tomislav okrunjen za kralja', 'To je pismo pape Ivana VIII.', 'Njome je završen rat s Venecijom'],
          e: 'Trpimir se u darovnici naziva „milošću Božjom knez Hrvata”.'
        },
        {
          q: 'Gdje se, prema pretpostavci, nalazio Trpimirov dvor?',
          a: 'U Klisu',
          w: ['U Sisku', 'U Dubrovniku', 'U Aachenu'],
          e: 'Na dvoru su Trpimiru služili župani i dvorjanici.'
        },
        {
          q: 'Gdje je bilo sjedište prve hrvatske biskupije?',
          a: 'U Ninu',
          w: ['U Kninu', 'U Sisku', 'U Klisu'],
          e: 'Biskupija je osnovana u Trpimirovo doba, kad je pokrštavanje Hrvata bilo na vrhuncu.'
        },
        {
          q: 'Koje je redovnike knez Trpimir doveo u Hrvatsku?',
          a: 'Benediktince',
          w: ['Franjevce', 'Isusovce', 'Pavline'],
          e: 'Benediktincima je podigao samostan u Rižinicama kod Klisa.'
        },
        {
          q: 'Gdje je Trpimir podigao samostan benediktincima?',
          a: 'U Rižinicama kod Klisa',
          w: ['U Šopotu kod Benkovca', 'U Kašiću kod Zadra', 'U Bojni kod Gline'],
          e: 'Ondje je pronađen i kameni natpis s imenom kneza Trpimira.'
        },
        {
          q: 'Koji je grad u 9. stoljeću postao vodeći trgovački posrednik između Istoka i Zapada?',
          a: 'Venecija',
          w: ['Dubrovnik', 'Sisak', 'Aachen'],
          e: 'Mletački brodovi plovili su duž istočne obale Jadrana.'
        },
        {
          q: 'Koje je godine zabilježen prvi sukob Hrvata i Venecije?',
          a: '839.',
          w: ['812.', '879.', '925.'],
          e: 'Bilo je to u vrijeme hrvatskog kneza Mislava i neretvanskog kneza Družaka.'
        },
        {
          q: 'Kojeg su kneza mletački pisci prozvali „najgori knez Slavena”?',
          a: 'Domagoja',
          w: ['Branimira', 'Mislava', 'Trpimira'],
          e: 'U vrijeme Domagoja (864.–876.) sukobi s Venecijom posebno su se zaoštrili.'
        },
        {
          q: 'Što se dogodilo u bitki kod Makarske 887. godine?',
          a: 'Poginuo je mletački dužd Petar Kandijan',
          w: ['Tomislav je okrunjen za kralja', 'Ljudevit je porazio Bornu', 'Bugari su porazili Hrvate'],
          e: 'Dužd se borio protiv Neretvana i poginuo.'
        },
        {
          q: 'Što znači riječ „dužd”?',
          a: 'Naslov poglavara Mletačke Republike',
          w: ['Hrvatski kralj', 'Onaj koji piše kronike', 'Bizantski vojskovođa'],
          e: 'Onaj koji piše kronike zove se kroničar.'
        },
        {
          q: 'Od koga je knez Branimir zatražio potvrdu svoje vlasti?',
          a: 'Od pape Ivana VIII.',
          w: ['Od bizantskog cara', 'Od franačkog cara', 'Od mletačkog dužda'],
          e: 'Papa je rado udovoljio molbi jer je htio učvrstiti utjecaj Rima na istočnoj obali Jadrana.'
        },
        {
          q: 'Što je značio papin blagoslov Branimiru i njegovu narodu 879. godine?',
          a: 'Posredno priznanje hrvatske samostalnosti',
          w: ['Početak rata s Bugarima', 'Krunidbu kralja Tomislava', 'Pripajanje Hrvatske Bizantu'],
          e: 'Zato kažemo da je Branimir osamostalio Hrvatsku.'
        },
        {
          q: 'Po čemu je poseban Branimirov natpis iz Šopota kod Benkovca?',
          a: 'Na njemu je prvi put hrvatsko ime zabilježeno na kamenom spomeniku',
          w: ['Na njemu piše ime kralja Tomislava', 'Na njemu je zapisan Mir u Aachenu', 'To je najstariji natpis o Ljudevitu'],
          e: 'Na tom je natpisu Branimir označen kao knez Hrvata.'
        },
        {
          q: 'Koji su narodi krajem 9. stoljeća postali opasnost za Hrvatsku?',
          a: 'Mađari i Bugari',
          w: ['Avari i Franci', 'Rimljani i Grci', 'Gačani i Neretvani'],
          e: 'Mađari su se naselili u Panonskoj nizini, a istočno od Hrvatske razvilo se Bugarsko Carstvo.'
        },
        {
          q: 'Čiju je vojsku Tomislav potukao 924. godine?',
          a: 'Bugarsku',
          w: ['Mađarsku', 'Mletačku', 'Franačku'],
          e: 'Bugari su napali Hrvatsku jer je pomagala Bizantu.'
        },
        {
          q: 'Što je Tomislav dobio od bizantskog cara kao nagradu za savezništvo?',
          a: 'Upravu nad dalmatinskim gradovima',
          w: ['Zlatnu krunu', 'Grad Veneciju', 'Bugarsko Carstvo'],
          e: 'Dalmatinski gradovi tako su se našli pod vlašću hrvatskog vladara.'
        },
        {
          q: 'Koji papa u pismu iz 925. godine Tomislava naziva kraljem?',
          a: 'Ivan X.',
          w: ['Ivan VIII.', 'Grgur VII.', 'Lav III.'],
          e: 'Pismo pape Ivana X. svjedoči o Tomislavovoj snazi i ugledu.'
        },
        {
          q: 'Što znače latinski nazivi dux i rex?',
          a: 'Dux je knez, a rex je kralj',
          w: ['Dux je kralj, a rex je knez', 'Dux je car, a rex je papa', 'Dux je dužd, a rex je biskup'],
          e: 'Trpimir i Branimir bili su knezovi (dux), a Tomislav kralj (rex).'
        }
      ],

      hint: [
        { q: 'Po kojem je knezu hrvatska dinastija dobila ime Trpimirovići?', a: ['Trpimir', 'Trpimiru', 'Trpimira'], e: 'Knez Trpimir vladao je oko 840.–864.' },
        { q: 'Kako se zove Trpimirova isprava u kojoj se hrvatsko ime prvi put spominje u pisanom dokumentu?', a: ['darovnica', 'darovnici', 'darovnicu'], e: 'U darovnici se Trpimir naziva „milošću Božjom knez Hrvata”.' },
        { q: 'U kojem se mjestu, prema pretpostavci, nalazio Trpimirov dvor?', a: ['Klis', 'Klisu'], e: 'Dvor u Klisu imao je župane i dvorjanike.' },
        { q: 'U kojem je gradu bilo sjedište prve hrvatske biskupije?', a: ['Nin', 'Ninu'], e: 'Biskupija u Ninu osnovana je u Trpimirovo doba.' },
        { q: 'Koje je redovnike Trpimir doveo u Hrvatsku?', a: ['benediktince', 'benediktinci', 'benediktinaca'], e: 'Podigao im je samostan u Rižinicama kod Klisa.' },
        { q: 'Kojeg su kneza mletački pisci prozvali „najgori knez Slavena”?', a: ['Domagoja', 'Domagoj'], e: 'Domagoj je vladao 864.–876.' },
        { q: 'Koji je knez osamostalio Hrvatsku i vladao od 879. do 892.?', a: ['Branimir', 'Branimira'], e: 'Papa Ivan VIII. blagoslovio je Branimira i njegov narod.' },
        { q: 'Kako se zvao prvi hrvatski kralj?', a: ['Tomislav', 'Tomislava'], e: 'Tomislav je vladao od prije 914. do oko 928.' },
        { q: 'Papa koji je 879. blagoslovio Branimira zvao se Ivan … Upiši rimski broj.', a: ['VIII', '8', 'osmi'], e: 'Bio je to papa Ivan VIII.' },
        { q: 'Kod kojeg je grada 887. poginuo mletački dužd?', a: ['Makarske', 'Makarska', 'Makarskoj'], e: 'U bitki kod Makarske poginuo je dužd Petar Kandijan.' },
        { q: 'Kako se zvao naslov poglavara Mletačke Republike?', a: ['dužd'], e: 'Venecijom je upravljao dužd.' },
        { q: 'Kako zovemo onoga koji piše kronike i ljetopise?', a: ['kroničar', 'kroničara'], e: 'Najpoznatiji mletački kroničar tog doba bio je Ivan Đakon.' },
        { q: 'Mletački kroničar koji je pisao o sukobima Hrvata i Mlečana zvao se Ivan …', a: ['Đakon', 'Djakon'], e: 'Ivan Đakon ostavio je najviše podataka o tim sukobima.' },
        { q: 'Koji se narod krajem 9. stoljeća naselio u Panonskoj nizini?', a: ['Mađari', 'Mađare', 'Madjari'], e: 'Mađari su opustošili Donju Panoniju.' }
      ],

      free: [
        { q: 'Koje je godine papa Ivan VIII. uputio pismo knezu Branimiru?', a: ['879.', '879'], e: 'Pismo je poslano 7. lipnja 879.' },
        { q: 'Koje je godine Tomislav potukao bugarsku vojsku?', a: ['924.', '924'], e: 'Bugarska je vojska krenula na Tomislava 924. godine.' },
        { q: 'Koje je godine u bitki kod Makarske poginuo mletački dužd?', a: ['887.', '887'], e: 'Sukobi s Venecijom trajali su sve do 887.' },
        { q: 'Kako se zvao knez koji je oko 835. naslijedio Vladislava?', a: ['Mislav', 'Mislava'], e: 'Ne znamo je li Mislav bio u rodu s Vladislavom.' },
        { q: 'Kako se zvao neretvanski knez u vrijeme prvog sukoba s Venecijom 839.?', a: ['Družak', 'Družaka', 'Drosaik'], e: 'Hrvatski knez tada je bio Mislav, a neretvanski Družak.' },
        { q: 'U kojem je mjestu kod Benkovca pronađen Branimirov natpis?', a: ['Šopot', 'Šopotu', 'Šopota'], e: 'Natpis iz Šopota prvi je spomen hrvatskog imena na kamenu.' },
        { q: 'Iz kojeg je mjesta kod Klisa natpis s imenom kneza Trpimira?', a: ['Rižinice', 'Rižinica', 'Rižinicama'], e: 'Ondje su nekoć bili crkva i benediktinski samostan.' },
        { q: 'Dopuni Trpimirov naslov iz darovnice: „milošću … knez Hrvata”.', a: ['Božjom'], e: 'Trpimir se naziva „milošću Božjom knez Hrvata”.' },
        { q: 'Koji je papa u pismu iz 925. Tomislava nazvao kraljem? Upiši ime i broj.', a: ['Ivan X.', 'Ivan X', 'Ivan 10', 'Ivan deseti', 'X', '10'], e: 'Bio je to papa Ivan X.' },
        { q: 'Kojem je carstvu Hrvatska pomagala, pa su je zbog toga napali Bugari?', a: ['Bizantu', 'Bizant', 'Bizantskom Carstvu', 'Bizantskom'], e: 'Kao nagradu za savezništvo Tomislav je dobio upravu nad dalmatinskim gradovima.' },
        { q: 'Kako se zvao mletački dužd koji je poginuo u bitki kod Makarske?', a: ['Petar Kandijan', 'Kandijan', 'Petar Candiano'], e: 'Petar Kandijan poginuo je 887.' },
        { q: 'Uz Mađare, koji je narod krajem 9. stoljeća ugrožavao Hrvatsku s istoka?', a: ['Bugari', 'Bugare'], e: 'Istočno od Hrvatske razvilo se snažno Bugarsko Carstvo.' },
        { q: 'Kod kojeg je zaseoka mletački dužd sklopio mir s knezom Mislavom?', a: ['sv. Martina', 'sv. Martin', 'Sveti Martin', 'Svetog Martina', 'Martina', 'Martin'], e: 'Ivan Đakon piše o zaseoku sv. Martina.' },
        { q: 'Kako glasi latinski naziv za kralja?', a: ['rex'], e: 'Knez je dux, a kralj rex.' },
        { q: 'Kako glasi latinski naziv za kneza?', a: ['dux'], e: 'Branimir je na natpisu iz Šopota označen kao knez (dux) Hrvata.' }
      ],

      cloze: [
        {
          title: 'Dinastija Trpimirovića',
          text: 'Bornu je naslijedio Vladislav, a oko 835. vlast je preuzeo knez {Mislav}. Njegov nasljednik, knez {Trpimir}, dao je ime hrvatskoj vladarskoj dinastiji {Trpimirovića|Trpimirovići}. U njegovoj {darovnici|darovnica} hrvatsko se ime prvi put spominje u nekom pisanom dokumentu. Dvor mu je bio u {Klisu|Klis}. U to je doba osnovana prva hrvatska biskupija sa sjedištem u {Ninu|Nin}, a u Hrvatsku su stigli redovnici {benediktinci|benediktince}.'
        },
        {
          title: 'Hrvati i Venecija',
          text: 'U 9. stoljeću vodeći trgovački posrednik između Istoka i Zapada postala je {Venecija|Mletačka Republika}. Hrvatski i neretvanski {gusari} napadali su njezine trgovačke brodove. Prvi sukob Hrvata i Venecije zabilježen je {839.|839} godine. Sukobi su se zaoštrili u vrijeme kneza {Domagoja|Domagoj}, kojeg su mletački pisci prozvali „najgori knez Slavena”. Godine {887.|887} u bitki kod {Makarske|Makarska} poginuo je mletački {dužd} Petar Kandijan.'
        },
        {
          title: 'Branimir i Tomislav',
          text: 'Knez {Branimir} zatražio je od pape Ivana VIII. potvrdu svoje vlasti. Papin blagoslov iz {879.|879} značio je posredno priznanje hrvatske {samostalnosti|samostalnost|neovisnosti}. Krajem 9. stoljeća u Panonskoj nizini naselili su se {Mađari|Madjari}, a istočno od Hrvatske razvilo se snažno {Bugarsko} Carstvo. {Tomislav} je odbio Mađare i proširio vlast na Donju Panoniju, pa su sjever i jug Hrvatske prvi put bili {sjedinjeni|ujedinjeni}. Papa Ivan X. u pismu iz 925. naziva ga {kraljem|kralj}.'
        }
      ]
    },

    /* ================= SKUP 3–4 ================= */

    {
      id: 'l3',
      set: '34',
      title: 'Kraljevstvo Hrvatske i Dalmacije',
      pages: 'Udžbenik, str. 60.–65.',

      mc: [
        {
          q: 'Što je uzrokovalo krizu i slabljenje Hrvatske nakon Tomislava?',
          a: 'Prijestolni sukobi',
          w: ['Provala Tatara', 'Mir u Aachenu', 'Napad Avara'],
          e: 'Različite osobe željele su se domoći vladarskog prijestolja.'
        },
        {
          q: 'Za vladavine kojeg je vladara (oko 969.–997.) počelo novo razdoblje uspona Hrvatske?',
          a: 'Stjepana Držislava',
          w: ['Petra Krešimira IV.', 'Dmitra Zvonimira', 'Stjepana II.'],
          e: 'Već sredinom 10. stoljeća stanje je ponovno postalo stabilno.'
        },
        {
          q: 'Uz koga je Držislav pristao u sukobu Bizanta i bugarskog cara Samuila?',
          a: 'Uz Bizant',
          w: ['Uz Bugare', 'Uz Veneciju', 'Ni uz koga'],
          e: 'Za vjerno savezništvo bizantski car dao mu je vlast nad dalmatinskim gradovima i poslao mu kraljevsku krunu.'
        },
        {
          q: 'Kako se Držislav, kao prvi od hrvatskih vladara, naziva u povijesnim izvorima?',
          a: 'Kralj Hrvatske i Dalmacije',
          w: ['Najgori knez Slavena', 'Knez Donje Panonije', 'Mletački dužd'],
          e: 'Tu je titulu dobio nakon što mu je bizantski car poslao kraljevsku krunu.'
        },
        {
          q: 'Koga je Držislav još za života postavio za suvladara i nasljednika?',
          a: 'Najstarijeg sina Svetoslava Suronju',
          w: ['Sina Gojslava', 'Bana Zvonimira', 'Velikaša Petra'],
          e: 'Htio je spriječiti sukobe među braćom nakon svoje smrti, ali nije uspio.'
        },
        {
          q: 'Što su učinila mlađa braća Krešimir i Gojslav?',
          a: 'Pobunili su se protiv Svetoslava i zbacili ga s prijestolja',
          w: ['Sklopili su savez s Tatarima', 'Osnovali su Biograd i Šibenik', 'Predali su krunu papi'],
          e: 'Taj unutarnji sukob trajao je od 997. do 1000. godine.'
        },
        {
          q: 'Što se dogodilo 1000. godine?',
          a: 'Svi dalmatinski gradovi prvi su put priznali mletačku vlast',
          w: ['Koloman je okrunjen u Biogradu', 'Tatari su provalili u Ugarsku', 'Zvonimir je okrunjen u Solinu'],
          e: 'Venecija je iskoristila sukob među Držislavovim sinovima.'
        },
        {
          q: 'Čija je vladavina (1058.–1074.) bila vrhunac razvoja i širenja države Trpimirovića?',
          a: 'Petra Krešimira IV.',
          w: ['Stjepana Držislava', 'Stjepana II.', 'Kolomana'],
          e: 'Krešimir je pisao da je „svemogući Bog proširio naše kraljevstvo na kopnu i moru”.'
        },
        {
          q: 'Kako se zvala jedinstvena država Hrvatske i dalmatinskih gradova za Petra Krešimira IV.?',
          a: 'Kraljevstvo Hrvatske i Dalmacije',
          w: ['Ugarsko-Hrvatsko Kraljevstvo', 'Mletačka Republika', 'Donja Panonija'],
          e: 'Krešimir je dalmatinske gradove sâm podvrgnuo svojoj vlasti.'
        },
        {
          q: 'Koja su jedina dva obalna grada osnovali Hrvati?',
          a: 'Biograd i Šibenik',
          w: ['Split i Dubrovnik', 'Zadar i Trogir', 'Rab i Krk'],
          e: 'Petar Krešimir IV. posebno je pomagao njihov razvoj.'
        },
        {
          q: 'Tko se Petru Krešimiru IV. uspio nametnuti za suvladara?',
          a: 'Zvonimir',
          w: ['Gojslav', 'Svetoslav', 'Petar Svačić'],
          e: 'Zvonimir je bio jedan od moćnih banova.'
        },
        {
          q: 'Gdje je 1076. okrunjen Zvonimir?',
          a: 'U Solinu',
          w: ['U Biogradu', 'U Ninu', 'U Zagrebu'],
          e: 'Krunidba je bila u salonitanskoj bazilici sv. Petra.'
        },
        {
          q: 'Tko je predvodio Zvonimirovu krunidbu?',
          a: 'Papin izaslanik opat Gebizon',
          w: ['Bizantski car', 'Mletački dužd', 'Ugarski kralj Ladislav'],
          e: 'Zvonimir je papi položio prisegu vjernosti, a Gebizon mu je predao znakove kraljevske časti.'
        },
        {
          q: 'Po čemu je posebna Bašćanska ploča?',
          a: 'Na njoj se hrvatsko ime i titula vladara prvi put spominju na hrvatskom jeziku',
          w: ['Na njoj je zapisan Mir u Aachenu', 'Na njoj piše ime kralja Tomislava', 'To je Kolomanova krunidbena isprava'],
          e: 'Na ploči piše: „Zvonimir, kralj hrvatski”.'
        },
        {
          q: 'Kojim je pismom pisana Bašćanska ploča?',
          a: 'Glagoljicom',
          w: ['Ćirilicom', 'Latinicom', 'Grčkim pismom'],
          e: 'Ploča bilježi Zvonimirovo darivanje samostana sv. Lucije u Baškoj.'
        },
        {
          q: 'Gdje se nalazio samostan sv. Lucije koji je darivao Zvonimir?',
          a: 'U Baškoj na otoku Krku',
          w: ['U Rižinicama kod Klisa', 'U Biogradu', 'U Splitu'],
          e: 'To darivanje zapisano je na Bašćanskoj ploči.'
        },
        {
          q: 'Kako je Zvonimir zapamćen u narodnoj predaji?',
          a: 'Kao pravedan vladar u čije je doba zemlja bila puna „dobrobiti i blagostanja”',
          w: ['Kao „najgori knez Slavena”', 'Kao vladar koji je izgubio sve ratove', 'Kao prvi ugarski kralj'],
          e: 'Bez mnogo ratova održao je Hrvatsku kao moćnu silu.'
        },
        {
          q: 'Tko je bio posljednji muški član dinastije Trpimirovića?',
          a: 'Stjepan II.',
          w: ['Dmitar Zvonimir', 'Petar Svačić', 'Koloman'],
          e: 'Stjepan II. vladao je kratko, 1089.–1091.'
        },
        {
          q: 'Tko je oko 1094. osnovao biskupiju u Zagrebu?',
          a: 'Ugarski kralj Ladislav',
          w: ['Kralj Zvonimir', 'Petar Krešimir IV.', 'Bela IV.'],
          e: 'Arpadovići su tako htjeli osvojenu Slavoniju što jače vezati uz Mađarsku.'
        },
        {
          q: 'Koga je Koloman porazio 1097. u bitki kod Gvozda?',
          a: 'Hrvatskog velikaša Petra',
          w: ['Kralja Zvonimira', 'Mletačkog dužda', 'Bizantskog cara'],
          e: 'Petar, kasnije poznat kao Petar Svačić, poginuo je u toj bitki.'
        },
        {
          q: 'Kako je Koloman 1102. postao hrvatski kralj?',
          a: 'Priznao je prava hrvatskog plemstva, a ono ga je izabralo za kralja',
          w: ['Osvojio je Hrvatsku u dugom ratu', 'Naslijedio je oca Zvonimira', 'Okrunio ga je papa u Rimu'],
          e: 'Poučen iskustvom, cilj je odlučio ostvariti mirnim putem.'
        },
        {
          q: 'Kako zovemo zajednicu dviju država koje povezuje samo osoba vladara?',
          a: 'Personalna unija',
          w: ['Kneževina', 'Biskupija', 'Republika'],
          e: 'Hrvatska je u zajednici s Ugarskom sačuvala unutarnju samostalnost.'
        }
      ],

      hint: [
        { q: 'Vladar (oko 969.–997.) za kojeg je počeo novi uspon Hrvatske zvao se Stjepan …', a: ['Držislav', 'Držislava'], e: 'Držislav je prvi nazvan „kraljem Hrvatske i Dalmacije”.' },
        { q: 'Bugarski car u čijem je sukobu s Bizantom Držislav pristao uz Bizant zvao se …', a: ['Samuil', 'Samuila'], e: 'Bizant je Držislava nagradio vlašću nad dalmatinskim gradovima.' },
        { q: 'Najstariji Držislavov sin i suvladar zvao se Svetoslav …', a: ['Suronja'], e: 'Mlađa braća zbacila su ga s prijestolja.' },
        { q: 'Čiju su vlast 1000. godine prvi put priznali svi dalmatinski gradovi?', a: ['mletačku', 'mletačka', 'Venecije', 'Venecija', 'Veneciju'], e: 'Venecija je iskoristila unutarnji sukob u Hrvatskoj.' },
        { q: 'Uz Biograd, koji su još obalni grad osnovali Hrvati?', a: ['Šibenik', 'Šibenika'], e: 'Biograd i Šibenik jedini su obalni gradovi koje su osnovali Hrvati.' },
        { q: 'U kojem je mjestu 1076. okrunjen Zvonimir?', a: ['Solin', 'Solinu'], e: 'Krunidba je bila u bazilici sv. Petra.' },
        { q: 'Papin izaslanik koji je okrunio Zvonimira bio je opat …', a: ['Gebizon', 'Gebizona'], e: 'Gebizon je Zvonimiru predao znakove kraljevske časti.' },
        { q: 'Kameni spomenik iz Baške na kojem piše „Zvonimir, kralj hrvatski” zove se … ploča.', a: ['Bašćanska', 'Bašćanska ploča'], e: 'Ploča je pisana glagoljicom.' },
        { q: 'Kojim je pismom pisana Bašćanska ploča?', a: ['glagoljica', 'glagoljicom'], e: 'Glagoljica je staro slavensko pismo.' },
        { q: 'Na kojem se otoku nalazi Baška?', a: ['Krk', 'Krku'], e: 'U Baškoj je bio samostan sv. Lucije.' },
        { q: 'Zvonimirova žena Jelena bila je iz mađarske dinastije …', a: ['Arpadovića', 'Arpadović', 'Arpadovići'], e: 'To će kasnije odrediti smjer hrvatske povijesti.' },
        { q: 'Ugarski kralj koji je 1102. postao i hrvatski kralj zvao se …', a: ['Koloman', 'Kolomana'], e: 'Koloman je okrunjen u Biogradu.' },
        { q: 'Hrvatski velikaš koji je poginuo 1097. kod Gvozda zove se Petar …', a: ['Svačić', 'Svačića'], e: 'Mjesto njegove pogibije u narodu se zove Petrova gora.' },
        { q: 'Zajednica država povezanih samo osobom vladara zove se personalna …', a: ['unija', 'unije'], e: 'Tako su bile povezane Hrvatska i Ugarska.' }
      ],

      free: [
        { q: 'Koje je godine okrunjen kralj Zvonimir?', a: ['1076.', '1076'], e: 'Zvonimir je okrunjen 1076. u Solinu.' },
        { q: 'Koje je godine Koloman okrunjen za hrvatskog kralja?', a: ['1102.', '1102'], e: 'Koloman je okrunjen 1102. u Biogradu.' },
        { q: 'Koje su godine svi dalmatinski gradovi prvi put priznali mletačku vlast?', a: ['1000.', '1000'], e: 'Mletački pohod 1000. godine potpuno je uspio.' },
        { q: 'Koje je godine bila bitka kod Gvozda?', a: ['1097.', '1097'], e: 'Koloman je tada porazio velikaša Petra.' },
        { q: 'Koje je godine Petar Krešimir IV. počeo vladati?', a: ['1058.', '1058'], e: 'Vladao je od 1058. do 1074.' },
        { q: 'Dopuni Krešimirove riječi o Jadranu: „naše dalmatinsko …”', a: ['more', 'morem'], e: 'Krešimir je htio ojačati svoj utjecaj na Jadranu.' },
        { q: 'Uz župane, tko su bili najmoćnije osobe u kraljevstvu Petra Krešimira IV.? Upiši u množini.', a: ['banovi', 'bani', 'banova'], e: 'Jedan od njih bio je Zvonimir.' },
        { q: 'Kako se zvao drugi Držislavov sin koji se s Krešimirom pobunio protiv Svetoslava?', a: ['Gojslav', 'Gojslava'], e: 'Krešimir i Gojslav zbacili su Svetoslava s prijestolja.' },
        { q: 'U zavjernici Zvonimir kaže: „Ja …, koji se zovem i Zvonimir”. Koje ime nedostaje?', a: ['Demetrije', 'Dmitar', 'Demetrija'], e: 'Zvonimir se zvao Dmitar (Demetrije), a prije krunidbe bio je ban.' },
        { q: 'Kojeg je papu Zvonimir spomenuo u svojoj zavjernici?', a: ['Grgura', 'Grgur', 'Grgur VII.'], e: 'Zvonimir je vlast dobio „od našega gospodina pape Grgura”.' },
        { q: 'Kojoj je svetici bio posvećen samostan u Baškoj?', a: ['sv. Luciji', 'Lucija', 'Luciji', 'Lucije', 'sveta Lucija'], e: 'Riječ je o samostanu sv. Lucije.' },
        { q: 'Što je nastupilo u Hrvatskoj kad se nakon Stjepana II. nije mogao izabrati novi kralj?', a: ['bezvlađe', 'bezvlađa', 'bezvlade'], e: 'Izbor novog kralja podijelio je velikaše.' },
        { q: 'Koji je ugarski kralj u prvom pohodu osvojio cijelu Slavoniju?', a: ['Ladislav', 'Ladislava', 'Ladislav Arpadović'], e: 'Njegov nasljednik bio je Koloman.' },
        { q: 'Kako se u narodu zove mjesto pogibije Petra Svačića?', a: ['Petrova gora', 'Petrovoj gori', 'Petrova'], e: 'Ondje se danas nalazi spomen-obilježje kralju Petru.' },
        { q: 'Koji je nadimak dobio Koloman zbog svoje obrazovanosti?', a: ['Učeni'], e: 'Poljski kroničar opisao ga je kao najvještijeg „u umijeću pisanja”.' }
      ],

      cloze: [
        {
          title: 'Držislav i njegovi sinovi',
          text: 'Nakon Tomislava Hrvatska je zapala u krizu zbog {prijestolnih} sukoba. Novi uspon počeo je za vladavine Stjepana {Držislava|Držislav}. U sukobu Bizanta i bugarskog cara Samuila Držislav je pristao uz {Bizant}, pa mu je car poslao kraljevsku {krunu|kruna}. Za suvladara je postavio najstarijeg sina {Svetoslava|Svetoslav}, no mlađa braća Krešimir i {Gojslav} zbacila su ga s prijestolja. To je iskoristila {Venecija|Mletačka Republika}, kojoj su {1000.|1000} godine svi dalmatinski gradovi prvi put priznali vlast.'
        },
        {
          title: 'Petar Krešimir IV. i Zvonimir',
          text: 'Vladavina Petra Krešimira {IV.|IV|4} bila je vrhunac razvoja države Trpimirovića. Dalmatinski gradovi prvi su put bili sjedinjeni s Hrvatskom u Kraljevstvo Hrvatske i {Dalmacije}. Kralj je pomagao {Biograd#grad} i {Šibenik#grad}, jedine obalne gradove koje su osnovali Hrvati. Godine 1076. u {Solinu|Solin} je okrunjen {Zvonimir|Dmitar Zvonimir}. Na {Bašćanskoj|Bašćanska} ploči, pisanoj {glagoljicom|glagoljica}, ime hrvatskog vladara prvi se put spominje na hrvatskom jeziku.'
        },
        {
          title: 'Dolazak Arpadovića',
          text: 'Stjepan II. bio je posljednji muški član dinastije {Trpimirovića|Trpimirović|Trpimirovići}. Nakon njegove smrti nastupilo je {bezvlađe|bezvlade}, a u borbu za prijestolje uključili su se mađarski {Arpadovići|Arpadović}. Ladislav je osvojio cijelu {Slavoniju|Slavonija}, a Koloman je 1097. kod {Gvozda|Gvozd} porazio velikaša Petra. Godine {1102.|1102} Koloman je priznao povlastice hrvatskog {plemstva|plemstvo}, koje ga je izabralo za kralja. Takva zajednica dviju država, povezanih samo osobom vladara, zove se {personalna} unija.'
        }
      ]
    },

    {
      id: 'l4',
      set: '34',
      title: 'U zajedničkoj državi s Ugarskom',
      pages: 'Udžbenik, str. 66.–69.',

      mc: [
        {
          q: 'Što je Koloman odlučio nakon što je postao hrvatski kralj?',
          a: 'Ponovno osvojiti dalmatinske gradove koje je zauzela Venecija',
          w: ['Preseliti prijestolnicu u Zagreb', 'Sklopiti savez s Tatarima', 'Odreći se Slavonije'],
          e: 'Do 1105. njegovu je vlast priznala većina dalmatinskih gradova.'
        },
        {
          q: 'Koje je godine većina dalmatinskih gradova priznala Kolomanovu vlast?',
          a: '1105.',
          w: ['1102.', '1241.', '1301.'],
          e: 'Te je godine Koloman boravio u Zadru.'
        },
        {
          q: 'Koji je grad bio dalmatinska prijestolnica u kojoj je Koloman boravio 1105.?',
          a: 'Zadar',
          w: ['Split', 'Šibenik', 'Zagreb'],
          e: 'Koloman je dao sagraditi zvonik crkve Sv. Marije u Zadru.'
        },
        {
          q: 'U čijim je rukama bila stvarna vlast u Hrvatskoj južno od Kupe?',
          a: 'U rukama domaćih velikaša',
          w: ['U rukama mletačkog dužda', 'U rukama bizantskog cara', 'U rukama Tatara'],
          e: 'Arpadovići ondje nisu ni prikupljali poreze.'
        },
        {
          q: 'Što su velikaši učinili sa županijama?',
          a: 'Pretvorili su ih u svoje nasljedne posjede',
          w: ['Predali su ih Veneciji', 'Spojili su ih sa Slavonijom', 'Ukinuli su ih'],
          e: 'Županijama su vladali gotovo samostalno.'
        },
        {
          q: 'Gdje se vlast Arpadovića najviše osjećala?',
          a: 'U Slavoniji',
          w: ['U Dalmaciji', 'U Hrvatskoj južno od Kupe', 'Na otoku Krku'],
          e: 'U Slavoniji su izgradili županijski sustav po uzoru na Mađarsku.'
        },
        {
          q: 'Kako se zvao kraljevski porez koji se ubirao u Slavoniji?',
          a: 'Kunovina',
          w: ['Darovnica', 'Desetina', 'Zlatnina'],
          e: 'Zahvaljujući županijskom sustavu, Arpadovići su ondje mogli ubirati porez.'
        },
        {
          q: 'Tko se od 13. stoljeća nalazi na čelu Slavonije?',
          a: 'Zaseban ban',
          w: ['Mletački dužd', 'Papin izaslanik', 'Bizantski car'],
          e: 'Slavonija se postupno oblikovala kao zasebna cjelina.'
        },
        {
          q: 'Kako se očitovao gospodarski napredak Slavonije?',
          a: 'Krčenjem šuma, razvojem gradova i doseljavanjem novog stanovništva',
          w: ['Gradnjom ratnih brodova', 'Osvajanjem Venecije', 'Kovanjem bizantskih zlatnika'],
          e: 'Slavonija je napredovala jer je ondje vlast bila čvrsta.'
        },
        {
          q: 'Kako je, prema Tomi Arhiđakonu, počelo Kolomanovo osvajanje dalmatinskih gradova?',
          a: 'Predajom Splita',
          w: ['Opsadom Šibenika', 'Osvajanjem Dubrovnika', 'Paljenjem Trogira'],
          e: 'Splićani su nakon pregovora prisegnuli na vjernost Kolomanu.'
        },
        {
          q: 'Zašto se Splićani u početku nisu htjeli predati Kolomanu?',
          a: 'Bojali su se vladavine strana i nepoznata roda',
          w: ['Koloman im je zapalio brodove', 'Bili su saveznici Tatara', 'Htjeli su sami izabrati kralja'],
          e: 'Kasnije su shvatili da su to kršćani i da kralj želi dobro postupati s njima.'
        },
        {
          q: 'Zašto je slabila kraljevska vlast Arpadovića?',
          a: 'Velikašima su davali sve veće povlastice',
          w: ['Izgubili su sve ratove s Bizantom', 'Napali su ih Avari', 'Nisu imali vojsku'],
          e: 'Tako je rasla moć plemstva.'
        },
        {
          q: 'Koji je kralj (1235.–1270.) pokušao suzbiti moć velikaša?',
          a: 'Bela IV.',
          w: ['Koloman', 'Andrija III.', 'Karlo I.'],
          e: 'Kažnjavao je neposlušne velikaše i oduzimao im nezakonito stečene posjede.'
        },
        {
          q: 'Koje su godine Tatari provalili u Ugarsku?',
          a: '1241.',
          w: ['1102.', '1301.', '1105.'],
          e: 'Bela IV. doživio je težak poraz i morao je bježati.'
        },
        {
          q: 'Gdje je Bela IV. našao utočište pred Tatarima?',
          a: 'U Splitu i Trogiru',
          w: ['U Sisku i Kninu', 'U Budimu', 'U Veneciji'],
          e: 'Preko Zagreba pobjegao je u Dalmaciju.'
        },
        {
          q: 'Zašto su se Tatari povukli?',
          a: 'Nisu osvojili utvrđene gradove i doznali su da im je vladar umro',
          w: ['Pobijedio ih je Bela IV.', 'Papa im je naredio da odu', 'Potopila ih je oluja na moru'],
          e: 'Dalmatinski gradovi imali su jake bedeme.'
        },
        {
          q: 'Što je Bela IV. pokrenuo nakon provale Tatara?',
          a: 'Gradnju mreže kamenih utvrda',
          w: ['Rat protiv Venecije', 'Osnivanje Zagrebačke biskupije', 'Krunidbu u Solinu'],
          e: 'Utvrde su trebale štititi zemlju od sličnih napada.'
        },
        {
          q: 'Što je bilo glavno oružje mongolskih ratnika?',
          a: 'Luk i strijela',
          w: ['Teški mač', 'Koplje i štit', 'Top'],
          e: 'Bili su lako naoružani, ali brzi i disciplinirani.'
        },
        {
          q: 'Tko je bio posljednji muški član dinastije Arpadovića?',
          a: 'Andrija III.',
          w: ['Bela IV.', 'Koloman', 'Karlo I. Anžuvinac'],
          e: 'Andrija III. postao je kralj krajem 13. stoljeća.'
        },
        {
          q: 'Koja se dinastija suprotstavila izboru Andrije III. za kralja?',
          a: 'Napuljski Anžuvinci',
          w: ['Trpimirovići', 'Bizantski carevi', 'Mletački duždevi'],
          e: 'Anžuvinci su bili u rodu s Arpadovićima i smatrali su da imaju veće pravo na krunu.'
        },
        {
          q: 'Koji je velikaš krajem 13. stoljeća bio najmoćniji u Hrvatskoj?',
          a: 'Pavao I. Šubić',
          w: ['Petar Svačić', 'Toma Arhiđakon', 'Svetoslav Suronja'],
          e: 'Na kraju se priklonio Anžuvincima.'
        },
        {
          q: 'Tko je nakon 1301. uz pomoć Šubića sjeo na prijestolje?',
          a: 'Karlo I. Anžuvinac',
          w: ['Andrija III.', 'Bela IV.', 'Koloman'],
          e: 'Iznenadna smrt Andrije III. 1301. prekinula je borbu za prijestolje.'
        },
        {
          q: 'Zašto je Andrija III. dobio nadimak Mlečanin?',
          a: 'Majka mu je bila mletačka plemkinja, a odrastao je u Veneciji',
          w: ['Osvojio je Veneciju', 'Bio je mletački dužd', 'Rođen je na mletačkom brodu'],
          e: 'Vladao je 1290.–1301.'
        }
      ],

      hint: [
        { q: 'Dalmatinska prijestolnica u kojoj je Koloman boravio 1105. bio je …', a: ['Zadar', 'Zadru'], e: 'U Zadru je Koloman dao sagraditi zvonik Sv. Marije.' },
        { q: 'Kako se zvao kraljevski porez koji se ubirao u Slavoniji?', a: ['kunovina', 'kunovinu'], e: 'Porez se mogao ubirati zahvaljujući županijskom sustavu.' },
        { q: 'U kojoj se pokrajini vlast Arpadovića najviše osjećala?', a: ['Slavonija', 'Slavoniji'], e: 'Od 13. stoljeća Slavonija ima zasebnog bana.' },
        { q: 'Splitski kroničar koji je pisao o Kolomanu i Tatarima zvao se Toma …', a: ['Arhiđakon', 'Arhidjakon'], e: 'Njegovo djelo zove se „Historia Salonitana”.' },
        { q: 'Kralj (1235.–1270.) koji je pokušao suzbiti moć velikaša zvao se Bela … Upiši rimski broj.', a: ['IV', '4', 'četvrti'], e: 'Bela IV. jedan je od najznačajnijih Arpadovića.' },
        { q: 'Koji je narod 1241. provalio u Ugarsku?', a: ['Tatari', 'Tatare', 'Mongoli'], e: 'Tatare nazivamo i Mongolima.' },
        { q: 'Uz Split, u kojem se gradu Bela IV. sklonio pred Tatarima?', a: ['Trogir', 'Trogiru'], e: 'Tatari nisu uspjeli osvojiti dobro utvrđene dalmatinske gradove.' },
        { q: 'Glavno oružje mongolskih ratnika bili su luk i …', a: ['strijela', 'strijele'], e: 'Mongoli su bili brzi i disciplinirani.' },
        { q: 'Posljednji muški Arpadović bio je Andrija … Upiši rimski broj.', a: ['III', '3', 'treći'], e: 'Andrija III. umro je 1301.' },
        { q: 'Koji je nadimak imao Andrija III.?', a: ['Mlečanin'], e: 'Odrastao je u Veneciji.' },
        { q: 'Napuljska dinastija koja se borila za ugarsko-hrvatsko prijestolje bili su …', a: ['Anžuvinci', 'Anžuvinaca'], e: 'Anžuvinci su bili u rodu s Arpadovićima.' },
        { q: 'Najmoćniji hrvatski velikaš krajem 13. stoljeća zvao se Pavao I. …', a: ['Šubić', 'Šubića'], e: 'Šubići su pomogli Karlu I. Anžuvincu.' },
        { q: 'Kralj koji je nakon 1301. sjeo na prijestolje zvao se Karlo I. …', a: ['Anžuvinac'], e: 'Na prijestolje je došao uz pomoć Šubića.' },
        { q: 'Kako se zvao splitski nadbiskup kojeg su Splićani poslali Kolomanu?', a: ['Krescencije', 'Krescencija'], e: 'Nadbiskup je od kralja zatražio mir.' }
      ],

      free: [
        { q: 'Koje je godine većina dalmatinskih gradova priznala Kolomanovu vlast?', a: ['1105.', '1105'], e: 'Te je godine Koloman boravio u Zadru.' },
        { q: 'Koje su godine Tatari provalili u Ugarsku?', a: ['1241.', '1241'], e: 'Bela IV. tada je pobjegao u Dalmaciju.' },
        { q: 'Koje je godine umro Andrija III.?', a: ['1301.', '1301'], e: 'Njegova smrt prekinula je borbu za prijestolje.' },
        { q: 'Od kojeg se stoljeća na čelu Slavonije nalazi zaseban ban? Upiši broj.', a: ['13.', '13', 'XIII', 'trinaestog', 'trinaesto'], e: 'Slavonija se tako oblikovala kao zasebna cjelina.' },
        { q: 'Južno od koje rijeke Arpadovići nisu uspjeli uspostaviti čvrstu vlast?', a: ['Kupe', 'Kupa'], e: 'Ondje su vladali domaći velikaši.' },
        { q: 'Što su velikaši pretvorili u svoje nasljedne posjede?', a: ['županije', 'županija'], e: 'Vladali su njima gotovo samostalno.' },
        { q: 'Po uzoru na koju su zemlju Arpadovići u Slavoniji izgradili županijski sustav?', a: ['Mađarsku', 'Mađarska', 'Ugarsku', 'Ugarska'], e: 'Zato su ondje mogli ubirati kunovinu.' },
        { q: 'Kroz koji je grad Bela IV. pobjegao prema Dalmaciji?', a: ['Zagreb', 'Zagreba'], e: 'Utočište je našao u Splitu i Trogiru.' },
        { q: 'Kojem su vladaru Splićani prisegnuli na vjernost?', a: ['Kolomanu', 'Koloman'], e: 'Zakleli su se da će zauvijek ostati vjerni Kolomanu i njegovim nasljednicima.' },
        { q: 'Što je Bela IV. oduzimao neposlušnim velikašima?', a: ['posjede', 'nezakonito stečene posjede', 'posjed', 'zemlju'], e: 'Tako je htio obnoviti kraljevsku vlast.' },
        { q: 'Kojoj su se dinastiji Šubići na kraju priklonili?', a: ['Anžuvincima', 'Anžuvinci', 'Anžuvinaca'], e: 'Uz pomoć Šubića Karlo I. Anžuvinac postao je kralj.' },
        { q: 'Tko je 1301. uz pomoć Šubića zasjeo na prijestolje? Upiši ime.', a: ['Karlo I. Anžuvinac', 'Karlo', 'Karlo I.', 'Karlo Anžuvinac'], e: 'Karlo I. bio je iz dinastije Anžuvinaca.' },
        { q: 'Tatarima su se oduprli samo gradovi s jakim …', a: ['bedemima', 'bedemi', 'zidinama', 'zidine'], e: 'Zato je Bela IV. dao graditi kamene utvrde.' },
        { q: 'U koju su zemlju Tatari provalili 1241.?', a: ['Ugarsku', 'Ugarska', 'Mađarsku', 'Mađarska'], e: 'Bela IV. pokušao ih je zaustaviti, ali je izgubio.' },
        { q: 'Koji je kralj dao sagraditi zvonik crkve Sv. Marije u Zadru?', a: ['Koloman', 'Kolomana'], e: 'Natpis na zvoniku spominje Kolomanov ulazak u Zadar 1105.' }
      ],

      cloze: [
        {
          title: 'Arpadovići u hrvatskim zemljama',
          text: 'Koloman je odlučio ponovno osvojiti dalmatinske gradove koje je zauzela {Venecija|Mletačka Republika}. Do {1105.|1105} njegovu je vlast priznala većina gradova, a sâm je boravio u {Zadru|Zadar}. U Hrvatskoj južno od {Kupe|Kupa} stvarnu su vlast imali domaći {velikaši|velikaša}, koji su županije pretvorili u nasljedne {posjede|posjed}. Vlast Arpadovića bila je jaka samo u {Slavoniji|Slavonija}, gdje su ubirali porez zvan {kunovina|kunovinu}.'
        },
        {
          title: 'Bela IV. i Tatari',
          text: 'Arpadovići su velikašima davali sve veće {povlastice|povlastica}, pa je kraljevska vlast slabila. Kralj Bela {IV.|IV|4} pokušao je suzbiti moć velikaša. Godine {1241.|1241} u Ugarsku su provalili {Tatari|Mongoli}. Bela je preko Zagreba pobjegao u Dalmaciju i sklonio se u {Splitu|Split#utociste} i {Trogiru|Trogir#utociste}. Nakon provale pokrenuo je gradnju mreže kamenih {utvrda|utvrde}.'
        },
        {
          title: 'Promjena dinastije',
          text: 'Krajem 13. stoljeća kralj je postao Andrija {III.|III|3}, posljednji muški {Arpadović|Arpadovića}. Njegovu izboru suprotstavili su se napuljski {Anžuvinci|Anžuvinaca}. Obje su strane velikašima dijelile povlastice, pa je kraljevska vlast potpuno oslabila. Najmoćniji velikaš u Hrvatskoj bio je Pavao I. {Šubić}. Nakon smrti Andrije III. {1301.|1301} na prijestolje je uz pomoć Šubića zasjeo {Karlo} I. Anžuvinac.'
        }
      ]
    },

    /* ================= LEKCIJA 5 ================= */

    {
      id: 'l5',
      set: '5',
      title: 'Vrhunac hrvatskog srednjovjekovlja',
      pages: 'Udžbenik, str. 70.–73.',

      mc: [
        {
          q: 'Koliko je dugo Karlo I. lomio otpor ugarskih velikaša?',
          a: 'Punih dvadeset godina',
          w: ['Dvije godine', 'Sto godina', 'Pet mjeseci'],
          e: 'Strpljivo je lomio njihov otpor i na kraju pobijedio.'
        },
        {
          q: 'Zašto moćni ugarski velikaši isprva nisu htjeli priznati Karla I.?',
          a: 'Smatrali su da nakon izumrća Arpadovića oni trebaju izabrati novog kralja',
          w: ['Jer je bio iz Venecije', 'Jer ga papa nije priznao', 'Jer je bio maloljetan'],
          e: 'Karlu I. trebalo je dosta vremena da uvede mir u zemlji.'
        },
        {
          q: 'Što su učinile reforme Karla I.?',
          a: 'Obnovile su i uvelike ojačale kraljevsku vlast',
          w: ['Ukinule su kraljevstvo', 'Predale su Dalmaciju Veneciji', 'Vratile su Arpadoviće na prijestolje'],
          e: 'Reforme je provodio istodobno s borbom protiv velikaša.'
        },
        {
          q: 'Koja je zemlja ostala izvan dosega vlasti Karla I.?',
          a: 'Hrvatska, kojom su vladali Šubići',
          w: ['Slavonija', 'Ugarska', 'Napuljsko Kraljevstvo'],
          e: 'Karlov pokušaj da silom ovlada Hrvatskom nije uspio, iako je pobijedio Šubiće.'
        },
        {
          q: 'Tko je imao najviše koristi od neuspjeha Karla I. u Hrvatskoj?',
          a: 'Venecija, koja je ponovno ovladala dalmatinskim gradovima',
          w: ['Bizant', 'Tatari', 'Ugarski velikaši'],
          e: 'Dalmatinski gradovi ponovno su došli pod mletačku vlast.'
        },
        {
          q: 'Tko je Karla I. doveo iz južne Italije u Split, a zatim u Zagreb?',
          a: 'Hrvatski knezovi Šubići',
          w: ['Mletački dužd', 'Kralj Andrija III.', 'Bizantski car'],
          e: 'Šubići su ga predali odanim slavonskim i ugarskim velikašima.'
        },
        {
          q: 'Tko je obnovio kraljevsku vlast u Hrvatskoj?',
          a: 'Karlov sin Ludovik I.',
          w: ['Karlo I.', 'Žigmund', 'Ladislav Napuljski'],
          e: 'Pred Ludovikovom vojskom poklekli su najmoćniji hrvatski velikaši.'
        },
        {
          q: 'Zašto je Dalmacija bila važna Ludoviku I.?',
          a: 'Bila mu je veza s Napuljskim Kraljevstvom, kojim su također vladali Anžuvinci',
          w: ['Ondje se rodio', 'Ondje su bili rudnici zlata', 'Ondje je bila prijestolnica Ugarske'],
          e: 'Zato je sukob s Venecijom bio neizbježan.'
        },
        {
          q: 'Kako je Ludovik I. napokon pobijedio Veneciju?',
          a: 'Poslao je vojsku na samu Veneciju i nanio joj niz poraza',
          w: ['Osvojio je Zadar u prvom napadu', 'Kupio je Dalmaciju', 'Sklopio je savez s Tatarima'],
          e: 'Borbe oko Zadra isprva nisu uspijevale.'
        },
        {
          q: 'Što je Venecija morala učiniti Zadarskim mirom 1358.?',
          a: 'Odreći se čitave istočnojadranske obale',
          w: ['Predati Ludoviku svoju flotu', 'Platiti 100 000 dukata', 'Prepustiti Napulj Ugarskoj'],
          e: 'Obala je došla pod Ludovikovu vlast.'
        },
        {
          q: 'Koji je grad nakon Zadarskog mira prvi put priznao vlast ugarsko-hrvatskih kraljeva?',
          a: 'Dubrovnik',
          w: ['Zagreb', 'Sisak', 'Križevci'],
          e: 'Većina hrvatskih zemalja tada je bila sjedinjena pod vlašću jednog vladara.'
        },
        {
          q: 'Na kojem je području uspostavljena čvrsta vlast Anžuvinaca?',
          a: 'Od Panonije do Jadrana',
          w: ['Samo u Slavoniji', 'Samo na otocima', 'Od Venecije do Bizanta'],
          e: 'To je bio vrhunac hrvatskog srednjovjekovlja.'
        },
        {
          q: 'Tko je naslijedio Ludovika I., koji nije imao muškog nasljednika?',
          a: 'Njegova maloljetna kći Marija',
          w: ['Njegov sin Karlo', 'Ladislav Napuljski', 'Pavao Šubić'],
          e: 'Velikaši su iskoristili Ludovikovu smrt i podigli pobunu.'
        },
        {
          q: 'Što je bio protudvorski pokret?',
          a: 'Pobuna velikaša protiv dvora nakon Ludovikove smrti',
          w: ['Gradnja novih dvoraca', 'Seljačka buna protiv Venecije', 'Rat protiv Tatara'],
          e: 'Velikaši su bili nezadovoljni prevelikim jačanjem kraljeve vlasti.'
        },
        {
          q: 'Čemu su se velikaši nadali od protudvorskog pokreta?',
          a: 'Da će vratiti posjede i povlastice koje im je Ludovik oduzeo',
          w: ['Da će osvojiti Napulj', 'Da će otjerati Veneciju', 'Da će jedan od njih postati papa'],
          e: 'Pobuna je trajala dugo i više je puta ponovno planula.'
        },
        {
          q: 'Tko je bio Marijin suprug, okrunjen 1387. za ugarsko-hrvatskog kralja?',
          a: 'Žigmund',
          w: ['Ladislav Napuljski', 'Karlo I.', 'Ludovik I.'],
          e: 'Žigmund je nakratko ugušio pobunu.'
        },
        {
          q: 'Zašto se sabor u Križevcima 1397. zove Krvavi sabor križevački?',
          a: 'Na njemu su ubijeni vođe pobunjenika',
          w: ['Na njemu je okrunjen Žigmund', 'Ondje je bila bitka s Tatarima', 'Ondje je potpisan mir s Venecijom'],
          e: 'Iako im je Žigmund zajamčio sigurnost, ubijeni su nakon svađe s njegovim pristašama.'
        },
        {
          q: 'Kome je Ladislav Napuljski 1409. prodao svoja „prava” na Dalmaciju?',
          a: 'Veneciji',
          w: ['Ugarskoj', 'Bizantu', 'Dubrovniku'],
          e: 'Prodao ih je za 100 000 dukata.'
        },
        {
          q: 'Koliko je dugo jadranska obala nakon toga ostala u rukama Venecije?',
          a: 'Četiri stoljeća',
          w: ['Deset godina', 'Jedno stoljeće', 'Pedeset godina'],
          e: 'Hrvatske zemlje ostale su razdvojene pod različitim vladarima.'
        },
        {
          q: 'Gdje je 1403. okrunjen Ladislav Napuljski?',
          a: 'U Zadru',
          w: ['U Splitu', 'U Križevcima', 'U Zagrebu'],
          e: 'Okrunjen je starom hrvatskom krunom.'
        }
      ],

      hint: [
        { q: 'Prvi ugarsko-hrvatski kralj iz dinastije Anžuvinaca (1301.–1342.) zvao se …', a: ['Karlo', 'Karlo I.', 'Karlo Robert'], e: 'Karlo I. obnovio je kraljevsku vlast u Ugarskoj.' },
        { q: 'Hrvatski knezovi koji su vladali Hrvatskom u doba Karla I. bili su …', a: ['Šubići', 'Šubića', 'Šubić'], e: 'Šubići su Karla doveli iz južne Italije.' },
        { q: 'Karlov sin koji je obnovio kraljevsku vlast u Hrvatskoj zvao se …', a: ['Ludovik', 'Ludovika'], e: 'Ludovik I. vladao je 1342.–1382.' },
        { q: 'Dalmacija je Ludoviku bila veza s … Kraljevstvom.', a: ['Napuljskim', 'Napuljsko', 'Napuljskog'], e: 'I Napuljskim Kraljevstvom vladali su Anžuvinci.' },
        { q: 'Mir koji je Venecija potpisala 1358. zove se … mir.', a: ['Zadarski'], e: 'Venecija se njime odrekla istočnojadranske obale.' },
        { q: 'Koji je grad 1358. prvi put priznao vlast ugarsko-hrvatskih kraljeva?', a: ['Dubrovnik'], e: 'Tako je većina hrvatskih zemalja bila sjedinjena.' },
        { q: 'Ludovikova maloljetna kći i nasljednica zvala se …', a: ['Marija', 'Mariju'], e: 'Velikaši su nakon Ludovikove smrti podigli pobunu.' },
        { q: 'Marijin suprug, okrunjen 1387., zvao se …', a: ['Žigmund', 'Žigmunda', 'Sigismund'], e: 'Njegov portret naslikao je Albrecht Dürer.' },
        { q: 'Pobuna velikaša protiv dvora zove se … pokret.', a: ['protudvorski'], e: 'Velikaši su htjeli vratiti oduzete posjede.' },
        { q: 'U kojem je gradu 1397. održan Krvavi sabor?', a: ['Križevci', 'Križevcima'], e: 'Zato se zove Krvavi sabor križevački.' },
        { q: 'Kralj koji je prodao Dalmaciju Veneciji zvao se Ladislav …', a: ['Napuljski'], e: 'Ladislava su okrunili pobunjenici.' },
        { q: 'Dalmacija je prodana za 100 000 …', a: ['dukata', 'dukati'], e: 'Dukat je bio zlatni novac.' },
        { q: 'Nepoznati zadarski kroničar napisao je djelo „Opsada …”', a: ['Zadra'], e: 'U njemu je opisao Ludovikov pohod 1345.' },
        { q: 'Sliku „Krunidba Ladislava Napuljskog” naslikao je Celestin …', a: ['Medović'], e: 'Ladislav je okrunjen 1403. u Zadru.' }
      ],

      free: [
        { q: 'Koje je godine potpisan Zadarski mir?', a: ['1358.', '1358'], e: 'Venecija ga je potpisala u Zadru.' },
        { q: 'Koje je godine Dalmacija prodana Veneciji?', a: ['1409.', '1409'], e: 'Prodao ju je Ladislav Napuljski.' },
        { q: 'Koje je godine održan Krvavi sabor križevački?', a: ['1397.', '1397'], e: 'Sazvao ga je kralj Žigmund.' },
        { q: 'Koje je godine Žigmund okrunjen za ugarsko-hrvatskog kralja?', a: ['1387.', '1387'], e: 'Žigmund je bio Marijin suprug.' },
        { q: 'Koje je godine Ludovik I. postao kralj?', a: ['1342.', '1342'], e: 'Vladao je od 1342. do 1382.' },
        { q: 'Koje je godine umro Ludovik I.?', a: ['1382.', '1382'], e: 'Nakon njegove smrti počeo je protudvorski pokret.' },
        { q: 'Koje je godine, prema „Opsadi Zadra”, Ludovik skupio vojsku protiv nepokornih velikaša?', a: ['1345.', '1345'], e: 'Skupio je 20 000 oklopnika.' },
        { q: 'Kako se zove dinastija kojoj su pripadali Karlo I. i Ludovik I.?', a: ['Anžuvinci', 'Anžuvinaca', 'Anžuvinac'], e: 'Anžuvinci su vladali i Napuljskim Kraljevstvom.' },
        { q: 'Čvrsta vlast Anžuvinaca uspostavljena je od Panonije do …', a: ['Jadrana', 'Jadran', 'Jadranskog mora'], e: 'To je omogućio Zadarski mir.' },
        { q: 'Borbe dvora i pobunjenog plemstva trajale su punih … stoljeća.', a: ['četvrt'], e: 'Najviše koristi od njih imala je Venecija.' },
        { q: 'Koja je država postala „gospodarica Jadrana”?', a: ['Venecija', 'Mletačka Republika', 'Mletačka'], e: 'Venecija je u dva rata osvojila dalmatinske gradove i otoke.' },
        { q: 'Uz Zadar, Novigrad i Vranu, koje je još uporište Ladislav prodao Veneciji?', a: ['Pag', 'Paga'], e: 'Prodao je i sva svoja „prava” na Dalmaciju.' },
        { q: 'Koliko je oklopnika Ludovik skupio 1345.? Upiši broj.', a: ['20000', '20 000', '20.000', 'dvadeset tisuća'], e: 'Htio je da gradovi Dalmacije i Hrvatske padnu pod njegovu vlast.' },
        { q: 'Za koliko je dukata Ladislav Napuljski prodao Dalmaciju? Upiši broj.', a: ['100000', '100 000', '100.000', 'sto tisuća'], e: 'Prodaja je bila 1409. godine.' }
      ],

      cloze: [
        {
          title: 'Anžuvinci obnavljaju vlast',
          text: 'Novi ugarsko-hrvatski kralj {Karlo} I. borio se punih {dvadeset|20} godina da slomi otpor velikaša. Njegove {reforme} uvelike su ojačale kraljevsku vlast. Izvan njegova dosega ostala je Hrvatska kojom su vladali {Šubići|Šubić}. Kraljevsku vlast u Hrvatskoj obnovio je tek njegov sin {Ludovik} I., pred čijom su vojskom poklekli najmoćniji hrvatski {velikaši|velikaša}.'
        },
        {
          title: 'Zadarski mir',
          text: 'Dalmacija je Ludoviku bila veza s {Napuljskim|Napuljsko} Kraljevstvom. Zato je ratovao protiv {Venecije|Venecija}, koja je vladala dalmatinskim gradovima. Godine {1358.|1358} Venecija je u {Zadru|Zadar} potpisala mir i odrekla se čitave istočnojadranske {obale|obala}. Tada je prvi put vlast ugarsko-hrvatskih kraljeva priznao i {Dubrovnik}.'
        },
        {
          title: 'Nakon Ludovika',
          text: 'Ludovika je naslijedila maloljetna kći {Marija}. Nezadovoljni velikaši podigli su pobunu poznatu kao {protudvorski} pokret. Godine {1397.|1397} na saboru u {Križevcima|Križevci} ubijeni su vođe pobunjenika. Ladislav {Napuljski} prodao je 1409. svoja prava na Dalmaciju Veneciji za {100 000|100000|100.000} dukata. Jadranska obala ostala je u rukama Venecije četiri {stoljeća|stoljeće}.'
        }
      ]
    },

    /* ================= SKUP 6–7 ================= */

    {
      id: 'l6',
      set: '67',
      title: 'Ranosrednjovjekovno hrvatsko društvo',
      pages: 'Udžbenik, str. 74.–79.',

      mc: [
        {
          q: 'Koje su latinske titule hrvatski vladari najčešće nosili u 9. stoljeću?',
          a: 'Dux ili comes',
          w: ['Rex ili imperator', 'Papa ili episcopus', 'Dužd ili ban'],
          e: 'Te titule na hrvatski prevodimo riječju knez.'
        },
        {
          q: 'Koju titulu hrvatski vladari u pravilu nose od 10. stoljeća?',
          a: 'Rex, to jest kralj',
          w: ['Dux, to jest knez', 'Comes, to jest knez', 'Ban'],
          e: 'Prvi hrvatski kralj bio je Tomislav.'
        },
        {
          q: 'Tko je bio najmoćnija osoba u hrvatskoj državi iza kralja?',
          a: 'Ban',
          w: ['Župan', 'Opat', 'Dužd'],
          e: 'Ban je isprva upravljao Likom, Gackom i Krbavom.'
        },
        {
          q: 'Kojim je područjima ban isprva upravljao?',
          a: 'Likom, Gackom i Krbavom',
          w: ['Slavonijom i Srijemom', 'Dalmatinskim gradovima', 'Neretvom i Humom'],
          e: 'To piše i Konstantin VII. Porfirogenet.'
        },
        {
          q: 'Na koje je jedinice bila podijeljena hrvatska država?',
          a: 'Na županije',
          w: ['Na kneževine', 'Na biskupije', 'Na komune'],
          e: 'Županijama su upravljali župani.'
        },
        {
          q: 'Koliko je hrvatskih županija u 10. stoljeću zabilježio Konstantin VII. Porfirogenet?',
          a: 'Jedanaest',
          w: ['Tri', 'Dvadeset', 'Pet'],
          e: 'Među njima su Livanjska, Cetinska, Imotska, Bribirska, Kninska i Ninska.'
        },
        {
          q: 'Gdje su bile smještene županije i njihova sjedišta?',
          a: 'Duž važnih prometnih pravaca iz rimskog doba',
          w: ['Samo na otocima', 'Daleko od svih cesta', 'Samo uz granicu s Ugarskom'],
          e: 'Rimske ceste i dalje su bile važne.'
        },
        {
          q: 'Od koga vjerojatno potječu hrvatski velikaši?',
          a: 'Od poglavara lokalnih zajednica nastalih nakon doseljenja Hrvata',
          w: ['Od rimskih careva', 'Od franačkih vojnika', 'Od mletačkih trgovaca'],
          e: 'Velikaše susrećemo u izvorima već u 9. stoljeću.'
        },
        {
          q: 'Kako su velikaši nastojali podići svoj ugled u društvu?',
          a: 'Darivanjem crkvenih ustanova i gradnjom crkava',
          w: ['Pisanjem kronika', 'Gradnjom brodova za Veneciju', 'Odricanjem od posjeda'],
          e: 'O tome svjedoče različiti kameni natpisi.'
        },
        {
          q: 'Koju su povlasticu vladari davali velikašima?',
          a: 'Oslobađanje od plaćanja poreza',
          w: ['Pravo izbora pape', 'Pravo kovanja bizantskog novca', 'Besplatne lađe'],
          e: 'Uz to su im dijelili i sve veće posjede.'
        },
        {
          q: 'Kakva je bila posljedica vladarevih darivanja velikaša?',
          a: 'Kraljeva vlast je slabila, a velikaši su postali gotovo neovisni vladari svojih posjeda',
          w: ['Kraljeva vlast je jačala', 'Velikaši su postali seljaci', 'Nestali su župani'],
          e: 'Najmoćniji velikaši bili su ponekad gotovo ravnopravni s kraljem.'
        },
        {
          q: 'Koji je sloj činio ogromnu većinu stanovništva u ranom srednjem vijeku?',
          a: 'Seljaštvo',
          w: ['Velikaši', 'Svećenstvo', 'Vojnici'],
          e: 'Ipak, o seljacima izvori donose najmanje podataka.'
        },
        {
          q: 'Na koje dvije skupine dijelimo seosko stanovništvo?',
          a: 'Na slobodno i neslobodno',
          w: ['Na bogato i siromašno', 'Na gradsko i otočko', 'Na staro i mlado'],
          e: 'Neslobodni seljaci zvali su se servi ili robovi.'
        },
        {
          q: 'Kako su seljaci mogli izgubiti slobodu?',
          a: 'Zbog nemogućnosti otplate dugova',
          w: ['Zbog odlaska u grad', 'Zbog krštenja', 'Zbog ženidbe'],
          e: 'Neslobodni seljaci bili su na crkvenim i velikaškim posjedima.'
        },
        {
          q: 'Kako se zovu knjige u koje su samostani prepisivali darovnice?',
          a: 'Kartulari',
          w: ['Anali', 'Kronike', 'Evanđelistari'],
          e: 'Primjer je kartular opatije sv. Ivana Evanđelista kraj Biograda iz 11. stoljeća.'
        },
        {
          q: 'Što je, prema nadgrobnom natpisu, za života bila kraljica Jelena?',
          a: 'Majka siročadi i zaštitnica udovica',
          w: ['Zapovjednica vojske', 'Prva hrvatska banica', 'Mletačka plemkinja'],
          e: 'Natpis je iz 10. stoljeća i pokazuje da su žene visokog roda bile društveno aktivne.'
        },
        {
          q: 'Kamo je kneza Branimira na hodočašću pratila supruga Maruša?',
          a: 'U talijanski grad Čedad',
          w: ['U Rim', 'U Carigrad', 'U Aachen'],
          e: 'Izvori spominju samo žene visokog roda.'
        },
        {
          q: 'Čime su bili naoružani hrvatski ratnici?',
          a: 'Dugim mačem, kopljem, lukom i strjelicama',
          w: ['Puškama i topovima', 'Samo praćkama', 'Samo sjekirama'],
          e: 'Koristili su i mali okrugli štit i kacigu, a konjanici ostruge.'
        },
        {
          q: 'Što pokazuje to što je velik dio oružja izrađen u franačkim radionicama?',
          a: 'Velik utjecaj Franačke na razvoj hrvatske države',
          w: ['Da Hrvati nisu imali vojsku', 'Da je Hrvatska bila dio Venecije', 'Da je oružje bilo jeftino'],
          e: 'Neki su primjerci luksuzne izrade, pa su pripadali uglednicima.'
        },
        {
          q: 'Po čemu je jedinstven grob iz Ždrijca kod Nina?',
          a: 'To je jedini sačuvani obiteljski grob iz starohrvatskog razdoblja',
          w: ['U njemu je pokopan kralj Tomislav', 'U njemu je pronađena kruna', 'To je najstarija crkva'],
          e: 'U njemu su, uz ostalo, mač i ostruge karolinškog tipa te staklene posude.'
        },
        {
          q: 'Koje je vrste vojske, prema Porfirogenetu, imala Hrvatska?',
          a: 'Pješaštvo, konjaništvo i mornaricu',
          w: ['Samo konjaništvo', 'Samo mornaricu', 'Plaćenike iz Bizanta'],
          e: 'Brojke su pretjerane, ali pokazuju da je Hrvatska bila značajna vojna sila.'
        },
        {
          q: 'Kako se vjerojatno okupljala hrvatska vojska?',
          a: 'U vojne družine prema potrebi: svaki je velikaš doveo svoje vojnike',
          w: ['Kao stalna plaćena vojska', 'Kao dio mletačke mornarice', 'Samo od stanovnika gradova'],
          e: 'Vojnici velikaša zajedno su činili vladarevu vojsku.'
        }
      ],

      hint: [
        { q: 'Od 10. stoljeća hrvatski vladari nose latinsku titulu …, to jest kralj.', a: ['rex'], e: 'U 9. stoljeću nosili su titule dux ili comes.' },
        { q: 'Najmoćnija osoba u državi iza kralja bio je …', a: ['ban', 'bana'], e: 'Ban je isprva upravljao Likom, Gackom i Krbavom.' },
        { q: 'Županijama su upravljali …', a: ['župani', 'župan'], e: 'Porfirogenet je zabilježio jedanaest županija.' },
        { q: 'Ban je isprva upravljao Likom, Gackom i …', a: ['Krbavom', 'Krbava'], e: 'To je zabilježio Porfirogenet.' },
        { q: 'Veće lađe koje spominje Porfirogenet zvale su se …', a: ['sagene', 'sagena', 'sagenama'], e: 'Na sageni je bilo po 40 ljudi.' },
        { q: 'Manje lađe zvale su se …', a: ['kondure', 'kondura', 'kondurama'], e: 'Na kondurama je bilo po 20 ili po 10 ljudi.' },
        { q: 'Neslobodni seljaci zvali su se servi ili …', a: ['robovi', 'roba'], e: 'Bilježe ih samostanske isprave.' },
        { q: 'Knjige u koje su samostani prepisivali darovnice zovu se …', a: ['kartulari', 'kartular'], e: 'Tako je sadržaj darovnica bio sačuvan na jednom mjestu.' },
        { q: 'Kraljica iz 10. stoljeća, „majka siročadi i zaštitnica udovica”, zvala se …', a: ['Jelena', 'Jelene'], e: 'O tome svjedoči njezin nadgrobni natpis.' },
        { q: 'Branimirova supruga koja ga je pratila na hodočašću zvala se …', a: ['Maruša'], e: 'Hodočastili su u Čedad.' },
        { q: 'Talijanski grad u koji je Branimir hodočastio zove se …', a: ['Čedad', 'Čedadu'], e: 'Ondje je bilo važno hodočasničko mjesto.' },
        { q: 'Obiteljski grob iz starohrvatskog doba pronađen je kod Nina, u mjestu …', a: ['Ždrijac', 'Ždrijcu', 'Ždrijca'], e: 'To je jedini sačuvani obiteljski grob iz tog razdoblja.' },
        { q: 'Uz mali okrugli štit, glavu ratnika štitila je …', a: ['kaciga', 'kacigu'], e: 'Konjanici su nosili i ostruge.' },
        { q: 'Konjanici su na čizmama nosili …', a: ['ostruge', 'ostruga'], e: 'Najbogatije ukrašene ostruge pronađene su u Biskupiji kod Knina.' }
      ],

      free: [
        { q: 'Koliko je hrvatskih županija zabilježio Porfirogenet? Upiši broj.', a: ['11', 'jedanaest'], e: 'Županijama su upravljali župani.' },
        { q: 'U kojem je stoljeću Porfirogenet zabilježio imena hrvatskih županija? Upiši broj.', a: ['10.', '10', 'X', 'deseto', 'desetom'], e: 'Porfirogenet je pisao u 10. stoljeću.' },
        { q: 'Koliko je konjanika, prema Porfirogenetu, mogla imati Hrvatska? Upiši broj.', a: ['60000', '60 000', '60.000', 'šezdeset tisuća'], e: 'Brojke su vjerojatno pretjerane.' },
        { q: 'Koliko je pješaka, prema Porfirogenetu, mogla imati Hrvatska? Upiši broj.', a: ['100000', '100 000', '100.000', 'sto tisuća'], e: 'Hrvatska je bila značajna vojna sila.' },
        { q: 'Koliko je ljudi bilo na jednoj sageni? Upiši broj.', a: ['40', 'četrdeset'], e: 'Sagene su bile veće lađe.' },
        { q: 'Kojom hrvatskom riječju prevodimo latinske titule dux i comes?', a: ['knez', 'kneževi', 'kneza'], e: 'Od 10. stoljeća vladari se zovu kraljevi.' },
        { q: 'U radionicama koje zemlje je izrađen velik dio oružja hrvatskih ratnika?', a: ['Franačke', 'Franačka', 'Franačkoj', 'franačkim'], e: 'To svjedoči o velikom utjecaju Franačke.' },
        { q: 'Od plaćanja čega su vladari oslobađali velikaše?', a: ['poreza', 'porez'], e: 'Zbog takvih povlastica kraljeva je vlast slabila.' },
        { q: 'Koje isprave najviše govore o neslobodnim seljacima? Upiši pridjev.', a: ['samostanske', 'samostanska'], e: 'Te isprave opisuju samostanske posjede i imovinu.' },
        { q: 'U kojem su mjestu kod Knina pronađene najbogatije ukrašene starohrvatske ostruge?', a: ['Biskupija', 'Biskupiji', 'Biskupije'], e: 'Ostruge su bile u sarkofazima na groblju.' },
        { q: 'U kojem je mjestu kod Zadra pronađen reljef s likom hrvatskog ratnika?', a: ['Pridraga', 'Pridrage', 'Pridrazi'], e: 'Ratnik u desnoj ruci drži mač, a u lijevoj okrugli štit.' },
        { q: 'U kojem se stoljeću velikaši prvi put spominju u povijesnim izvorima? Upiši broj.', a: ['9.', '9', 'IX', 'deveto', 'devetom'], e: 'Potječu od poglavara lokalnih zajednica.' },
        { q: 'Koliko je perli imala ogrlica iz groba u Ždrijcu? Upiši broj.', a: ['80', 'osamdeset'], e: 'Perle su uglavnom tamnoplave boje.' },
        { q: 'Koja je vrsta stanovništva bila najbrojnija u ranom srednjem vijeku?', a: ['seljaštvo', 'seljaci', 'seljaka'], e: 'O seljacima ipak znamo najmanje.' }
      ],

      cloze: [
        {
          title: 'Ustroj vlasti',
          text: 'U 9. stoljeću hrvatski su vladari nosili latinske titule dux ili comes, koje prevodimo riječju {knez}. Od 10. stoljeća vladari nose titulu rex, to jest {kralj}. Iza kralja najmoćnija osoba bio je {ban}, koji je isprva upravljao Likom, Gackom i {Krbavom|Krbava}. Država je bila podijeljena na {županije|županija}, kojima su upravljali {župani|župan}. Porfirogenet je zabilježio imena {jedanaest|11} hrvatskih županija.'
        },
        {
          title: 'Velikaši i seljaci',
          text: 'Velikaši su vjerojatno potekli od {poglavara} lokalnih zajednica. Ugled su podizali darivanjem crkvenih ustanova i gradnjom {crkava|crkve}. Vladari su ih oslobađali plaćanja {poreza|porez}, pa su velikaši postali gotovo {neovisni|samostalni} vladari svojih posjeda. Ogromnu većinu stanovništva činilo je {seljaštvo|seljaci}, koje se dijelilo na slobodno i {neslobodno}. Slobodu su seljaci mogli izgubiti zbog nemogućnosti otplate {dugova|duga}.'
        },
        {
          title: 'Žene i ratnici',
          text: 'Kraljica {Jelena} bila je, prema nadgrobnom natpisu, majka siročadi i zaštitnica {udovica}. Hrvatski ratnici bili su naoružani dugim {mačem|mač}, kopljem, lukom i strjelicama, a konjanici su nosili i {ostruge|ostruga}. Velik dio oružja izrađen je u {franačkim|franačke} radionicama. Hrvatska je imala pješaštvo, konjaništvo i {mornaricu|mornarica}.'
        }
      ]
    },

    {
      id: 'l7',
      set: '67',
      title: 'Odnos hrvatskog plemstva i vladara',
      pages: 'Udžbenik, str. 80.–83.',

      mc: [
        {
          q: 'Kako su se od 14. stoljeća zvali knezovi bribirski?',
          a: 'Šubići',
          w: ['Frankapani', 'Babonići', 'Kurjakovići'],
          e: 'Sjedište im je bila utvrda Bribir.'
        },
        {
          q: 'Kako se zove obitelj krčkih knezova?',
          a: 'Frankapani',
          w: ['Šubići', 'Babonići', 'Gisingovci'],
          e: 'S otoka Krka prešli su na susjedno kopno.'
        },
        {
          q: 'Kako se zove obitelj goričkih knezova?',
          a: 'Babonići',
          w: ['Frankapani', 'Šubići', 'Trpimirovići'],
          e: 'Središte im je bilo u župi Gorici, na području današnje Banovine.'
        },
        {
          q: 'Gdje je bilo sjedište bribirskih knezova?',
          a: 'U utvrdi Bribir u zaleđu Šibenika',
          w: ['Na otoku Krku', 'U Zagrebu', 'U Budimu'],
          e: 'Šubići su ovladali gotovo svim dalmatinskim gradovima.'
        },
        {
          q: 'Kojim su područjem ovladali krčki knezovi (Frankapani)?',
          a: 'Najvećim dijelom Hrvatskog primorja',
          w: ['Cijelom Ugarskom', 'Venecijom', 'Cijelom Slavonijom'],
          e: 'Prije toga bili su na otoku Krku.'
        },
        {
          q: 'U što su velikaši u doba Arpadovića prerasli od kraljevih službenika?',
          a: 'U gotovo neovisne, nasljedne gospodare svojih županija',
          w: ['U seljake', 'U mletačke trgovce', 'U redovnike'],
          e: 'To je razdoblje jačanja velikaških rodova.'
        },
        {
          q: 'Gdje je jačanje hrvatskog plemstva bilo najvidljivije?',
          a: 'Južno od Kupe, gdje je utjecaj Arpadovića bio slabiji',
          w: ['U Slavoniji', 'U Ugarskoj', 'U Veneciji'],
          e: 'Osobito su se uzdigli bribirski i krčki knezovi.'
        },
        {
          q: 'Koja je obitelj ojačala u srednjovjekovnoj Slavoniji i više puta davala slavonske banove?',
          a: 'Babonići',
          w: ['Šubići', 'Frankapani', 'Kurjakovići'],
          e: 'Središte Babonića bila je župa Gorica.'
        },
        {
          q: 'Tko je bio glava Šubića krajem 13. i početkom 14. stoljeća?',
          a: 'Pavao I. Šubić',
          w: ['Mladen II. Šubić', 'Karlo I.', 'Ludovik I.'],
          e: 'Pavao I. obnašao je čast hrvatskog bana.'
        },
        {
          q: 'Koji dalmatinski grad Pavao I. Šubić nije podvrgnuo svojoj vlasti?',
          a: 'Zadar, koji je bio u mletačkim rukama',
          w: ['Split', 'Trogir', 'Šibenik'],
          e: 'Sve ostale hrvatske velikaše i dalmatinske gradove podvrgnuo je svojoj vlasti.'
        },
        {
          q: 'Kako se mogao nazvati Pavao I. Šubić?',
          a: '„Ban Hrvata i gospodar Bosne”',
          w: ['„Kralj Ugarske”', '„Dužd Venecije”', '„Car Bizanta”'],
          e: 'Vladao je sasvim neovisno o kraljevskoj vlasti.'
        },
        {
          q: 'Kojoj se dinastiji Pavao I. Šubić na kraju priklonio?',
          a: 'Anžuvincima',
          w: ['Arpadovićima', 'Trpimirovićima', 'Habsburgovcima'],
          e: 'Odigrao je ključnu ulogu u dovođenju Anžuvinaca na prijestolje.'
        },
        {
          q: 'Kojim je gradovima Pavao I. pomogao da postanu komune?',
          a: 'Šibeniku i Skradinu',
          w: ['Zadru i Veneciji', 'Splitu i Dubrovniku', 'Zagrebu i Sisku'],
          e: 'Komune su autonomne gradske općine.'
        },
        {
          q: 'Što je bio glavni cilj kralja Karla I.?',
          a: 'Slomiti moć plemstva i obnoviti kraljevsku vlast',
          w: ['Osvojiti Veneciju', 'Okruniti Šubiće', 'Prodati Dalmaciju'],
          e: 'U Ugarskoj i Slavoniji to mu je uspjelo.'
        },
        {
          q: 'Koga je kraljevska vojska porazila 1322. godine?',
          a: 'Mladena II. Šubića, sina Pavla Šubića',
          w: ['Pavla I. Šubića', 'Ludovika I.', 'Krčke knezove'],
          e: 'Kralju su pomogli hrvatski velikaši koji su se okrenuli protiv Šubića.'
        },
        {
          q: 'Što su hrvatski velikaši učinili kad se kraljevska vojska vratila u Ugarsku?',
          a: 'Protjerali su kraljevsku posadu iz Knina i sami zavladali zemljom',
          w: ['Predali su se kralju', 'Okrunili su Mladena II.', 'Preselili su se u Veneciju'],
          e: 'Nisu htjeli prevlast Šubića zamijeniti prevlašću kralja.'
        },
        {
          q: 'Tko je imao najviše koristi od pada Mladena II. Šubića?',
          a: 'Venecija',
          w: ['Ugarska', 'Bizant', 'Babonići'],
          e: 'Venecija je opet zavladala većinom dalmatinskih gradova.'
        },
        {
          q: 'Što se nalazi na grbu obitelji Šubić?',
          a: 'Crno orlovo krilo s perjem okrenutim prema dolje',
          w: ['Zlatni lav', 'Tri krune', 'Crveno-bijela šahovnica'],
          e: 'Grb se vidi na nadgrobnoj ploči iz Bribira.'
        }
      ],

      hint: [
        { q: 'Bribirski knezovi od 14. stoljeća zovu se …', a: ['Šubići', 'Šubića'], e: 'Njihovo sjedište bio je Bribir.' },
        { q: 'Krčki knezovi poznati su kao …', a: ['Frankapani', 'Frankopani', 'Frankapana'], e: 'Ovladali su najvećim dijelom Hrvatskog primorja.' },
        { q: 'Gorički knezovi zovu se …', a: ['Babonići', 'Babonića'], e: 'Njihovi članovi bili su slavonski banovi.' },
        { q: 'Utvrda u zaleđu Šibenika, sjedište Šubića, zove se …', a: ['Bribir', 'Bribiru'], e: 'Ondje je pronađena nadgrobna ploča s grbom Šubića.' },
        { q: 'Krčki knezovi na kopno su prešli s otoka …', a: ['Krka', 'Krk'], e: 'Zato ih zovemo krčkim knezovima.' },
        { q: 'Pavao I. Šubić nazivao se „ban Hrvata i gospodar …”', a: ['Bosne', 'Bosna'], e: 'Vlast je proširio i na Bosnu i dio Huma.' },
        { q: 'Jedini dalmatinski grad izvan vlasti Pavla I. bio je …', a: ['Zadar'], e: 'Zadar je tada bio u mletačkim rukama.' },
        { q: 'Grad kojem je Pavao I. kao svojoj prijestolnici 1304. dao građanske slobode zove se …', a: ['Skradin', 'Skradinu'], e: 'Građani su mu se zauzvrat obvezali plaćati godišnji iznos.' },
        { q: 'Sin Pavla Šubića poražen 1322. zvao se Mladen … Upiši rimski broj.', a: ['II', '2', 'drugi'], e: 'Njegov pad označio je slom prevlasti Šubića.' },
        { q: 'Iz kojeg su grada hrvatski velikaši protjerali kraljevsku posadu?', a: ['Knin', 'Knina'], e: 'Nakon toga sami su zavladali zemljom.' },
        { q: 'Samostalne gradske općine na obali zovu se …', a: ['komune', 'komuna'], e: 'Šibenik i Skradin postali su komune uz pomoć Pavla I.' },
        { q: 'Uz Bribir, još jedna utvrda bribirskih knezova bila je …', a: ['Ostrovica', 'Ostrovicu'], e: 'Šubići su imali niz utvrda.' },
        { q: 'Pavao I. Šubić obnašao je čast hrvatskog …', a: ['bana', 'ban'], e: 'Bio je „ban Hrvata i gospodar Bosne”.' }
      ],

      free: [
        { q: 'Koje je godine kraljevska vojska porazila Mladena II. Šubića?', a: ['1322.', '1322'], e: 'To je bio slom prevlasti Šubića.' },
        { q: 'Koje je godine Pavao I. Skradinu dodijelio građanske slobode?', a: ['1304.', '1304'], e: 'Skradin je bio njegova nova prijestolnica.' },
        { q: 'Koji je kralj htio slomiti moć plemstva i obnoviti kraljevsku vlast? Upiši ime.', a: ['Karlo I.', 'Karlo', 'Karlo I. Anžuvinac'], e: 'Karlo I. Anžuvinac vladao je 1301.–1342.' },
        { q: 'Uz obalni dio Neretvanske kneževine i Bosnu, Pavao I. osvojio je i dio …', a: ['Huma', 'Hum'], e: 'Tako je postao „ban Hrvata i gospodar Bosne”.' },
        { q: 'Kako se zvao sin Pavla Šubića kojeg je 1322. porazila kraljevska vojska?', a: ['Mladen', 'Mladen II.', 'Mladena'], e: 'Venecija je iskoristila njegov pad.' },
        { q: 'Koja je država iskoristila pad Mladena II. da opet zavlada dalmatinskim gradovima?', a: ['Venecija', 'Mletačka Republika', 'Mletačka'], e: 'Venecija je opet zavladala većinom dalmatinskih gradova.' },
        { q: 'Kako se zove plemićka obitelj iz Slavonije čiji su članovi bili slavonski banovi?', a: ['Babonići', 'Babonića'], e: 'Babonići su bili gorički knezovi.' },
        { q: 'Južno od koje je rijeke plemstvo najviše ojačalo?', a: ['Kupe', 'Kupa'], e: 'Ondje je utjecaj Arpadovića bio slabiji.' },
        { q: 'Kako se zove obitelj krčkih knezova?', a: ['Frankapani', 'Frankopani'], e: 'Frankapani su ovladali najvećim dijelom Hrvatskog primorja.' },
        { q: 'Na škrinji kojeg je sveca prikazan Pavao Šubić? Škrinja sv. …', a: ['Šimuna', 'Šimun'], e: 'Škrinja je iz 14. stoljeća.' },
        { q: 'Čije je krilo prikazano na grbu Šubića?', a: ['orlovo', 'orla', 'orao', 'orlovo krilo'], e: 'Crno orlovo krilo ima perje okrenuto prema dolje.' },
        { q: 'Samostanu redovnica koje svetice su se građani Skradina obvezali davati drvo? Sv. …', a: ['Elizabete', 'Elizabeta'], e: 'U samostanu je boravila Stanislava, sestra bana Pavla.' },
        { q: 'Koja je dinastija bila u sukobu s Arpadovićima, što je Pavao I. iskoristio za jačanje svoje moći?', a: ['Anžuvinci', 'Anžuvinaca', 'Anžuvincima'], e: 'Obje su strane Pavlu dodjeljivale sve veće povlastice.' }
      ],

      cloze: [
        {
          title: 'Hrvatski plemićki rodovi',
          text: 'U doba Arpadovića velikaši su od kraljevih službenika prerasli u gotovo neovisne, {nasljedne} gospodare svojih županija. To je bilo najvidljivije južno od {Kupe|Kupa}. Bribirski knezovi, kasnije nazvani {Šubići|Šubića}, imali su sjedište u utvrdi {Bribir}. Krčki knezovi, {Frankapani|Frankopani}, ovladali su najvećim dijelom Hrvatskog primorja, a u Slavoniji su ojačali {Babonići|Babonića}.'
        },
        {
          title: 'Pavao I. Šubić',
          text: 'Krajem 13. i početkom 14. stoljeća glava Šubića bio je {Pavao} I., hrvatski {ban}. Podvrgnuo je sve dalmatinske gradove osim {Zadra|Zadar}, koji je bio u mletačkim rukama. Vlast je proširio i na {Bosnu|Bosna} i dio Huma, pa se zvao „ban Hrvata i gospodar Bosne”. Priklonio se {Anžuvincima|Anžuvinci} i pomogao im doći na prijestolje. Svojoj prijestolnici {Skradinu|Skradin} dao je 1304. građanske slobode.'
        },
        {
          title: 'Slom prevlasti Šubića',
          text: 'Kralj {Karlo} I. htio je slomiti moć plemstva i obnoviti kraljevsku vlast. Uz pomoć hrvatskih velikaša kraljevska je vojska {1322.|1322} porazila Mladena {II.|II|2} Šubića. No velikaši su potom iz {Knina|Knin} protjerali kraljevsku posadu i sami zavladali zemljom. Najviše koristi imala je {Venecija|Mletačka Republika}, koja je opet zavladala dalmatinskim gradovima.'
        }
      ]
    }
  ]
};
