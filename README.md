# Kviz povijesti – 6. razred (Put do 5)

Interaktivni kviz iz povijesti za 6. razred. Pitanja su napravljena prema udžbeniku **Povijest 6** izdavača **Alfa** (str. 50.–83.).
Čisti HTML, CSS i JavaScript, bez instalacije i bez build koraka.

**Autor:** app.bonic@gmail.com

## Naslovnica

Na naslovnici se biraju lekcije. Tu je i **ukupna ocjena**, prosjek ocjena svih odabira (x,5 se zaokružuje prema gore), prikazana kao **tron s peharom**:
zlatni pehar za 5, srebrni za 4, brončani za 3.

| Odabir | Boja | Lekcije |
|---|---|---|
| **1–2** | plava | „U novoj domovini” (str. 50.–54.), „Od kneževine do kraljevstva” (str. 55.–59.) |
| **3–4** | crveno-narančasta | „Kraljevstvo Hrvatske i Dalmacije” (str. 60.–65.), „U zajedničkoj državi s Ugarskom” (str. 66.–69.) |
| **5** | zelena | „Vrhunac hrvatskog srednjovjekovlja” (str. 70.–73.) |
| **6–7** | ljubičasta | „Ranosrednjovjekovno hrvatsko društvo” (str. 74.–79.), „Odnos hrvatskog plemstva i vladara” (str. 80.–83.) |

Svaki odabir ima svoje bodove, ocjenu i završni ispit.

## Razine u svakoj lekciji

1. **Odaberi točan odgovor**: 10 pitanja, četiri ponuđena odgovora
2. **Upiši uz pomoć**: 8 pitanja, vidi se prvo slovo i broj slova
3. **Upiši bez pomoći**: 8 pitanja, pomoć se može uzeti za pola bodova
4. **Dopuni tekst do kraja**: tri teksta s prazninama koje treba sve popuniti

Sljedeća razina otključava se s barem 60 % točnih odgovora (jedna zvjezdica). Kad su prijeđene sve razine odabira, otvara se **završni ispit**.
Bodovi podižu ocjenu od 1 do 4 (za dvije lekcije: 150, 450 i 850 bodova; za jednu lekciju upola manje), a petica se dobiva prolaskom završnog ispita.

## Ispiti

Na naslovnici je i kategorija **Ispiti**. Prvi je **2. pisana provjera** (`ispit.html`): svi zadatci iz pisane provjere, složeni redom kao na papiru (36 zadataka, 84 boda):

- **Činjenično znanje** (zadatci 1.–28., 42 boda): tvrdnje DA/NE, kratki odgovori, zaokruži dva ili jedan točan odgovor, tablice s popisom (jedan pojam je višak)
- **Konceptualno znanje** (zadatci 29.–36., 42 boda): crta vremena, povijesni tekst, pitanja uz sliku i zemljovid na kojem se dodirom zaokružuje, prekrižuje, podcrtava ili stavlja strelica

Pravila: netočni zadatci vraćaju se na kraju kruga dok ne budu točni (točni dijelovi ostaju upisani), a ispit je riješen tek kad je sve točno. Bodovi i okvirna ocjena računaju se iz prvog pokušaja (50 % = 2, 63 % = 3, 76 % = 4, 89 % = 5; ljestvica je u `GRADE_SCALE` u `ispit.js`).

Ispit se otvara **PIN-om**. PIN nije zapisan kao broj nego kao sažetak u `PIN_HASH` u `ispit.js`. Za novi PIN izračunaj sažetak u konzoli preglednika na stranici ispita (funkcija je ista kao `hashPin` u `ispit.js`) i upiši ga u `PIN_HASH`. PIN je zaštita za djecu, ne prava lozinka: tko zna čitati kod stranice, može ga zaobići.

## Datoteke

- `index.html`: stranica
- `style.css`: izgled za računalo i mobitel, s temom boja za svaki odabir
- `pitanja.js`: sva pitanja; ovdje se dodaju ili mijenjaju
- `script.js`: logika kviza, bodovanje i spremanje napretka (u pregledniku, `localStorage`)
- `ispit.html`, `ispit.css`, `ispit.js`: stranica ispita, njezin izgled i logika (PIN, krugovi ponavljanja)
- `ispit-pitanja.js`: zadatci ispita s rješenjima i koordinate mjesta na zemljovidu
- `img/`: zemljovid i slike za ispit

## Objava na GitHub Pages

Kviz je za drugi ispit i objavljuje se u repozitorij `POV-KVIZ-DRUGI-ISPIT-6r`,
na adresu https://app-bonic.github.io/POV-KVIZ-DRUGI-ISPIT-6r/.

U mapi iznad (`roko pov`) nalaze se `objavi-DRUGI-ISPIT.bat` i `objavi-kviz.ps1` (moraju biti u istoj mapi).
Dvoklik na `objavi-DRUGI-ISPIT.bat`: skripta spremi promjene, po potrebi napravi javni repozitorij, pošalje datoteke, uključi GitHub Pages i ispiše adresu kviza.
Nakon svake promjene pitanja ili izgleda dovoljno je ponovno pokrenuti istu skriptu.
Treba imati instalirane `git` i GitHub CLI (`gh`) i biti prijavljen na GitHub.
Za provjeru bez slanja: `powershell -ExecutionPolicy Bypass -File objavi-kviz.ps1 -Provjera`.
