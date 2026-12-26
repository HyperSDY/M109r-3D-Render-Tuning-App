# Ghid pentru următorul dezvoltator sau asistent AI

Lucrează din sursele aflate în `dist/`. Pornește proiectul conform README, rulează testul Node și fă o captură comparabilă înainte și după modificări. Proprietarul lucrează în română. Confirmă vizual modificările pe aceleași unghiuri și decoruri.

## Harta sursei v34

- `index.html` conține CSS, comenzile, etichetele de bază în română și metadatele pentru link. Încarcă întâi `three-r.js`, apoi `viewer34.js` prin defer. Viewerul este script clasic. Sufixele numerice din funcții sunt istorice. Nu schimbă ordinea execuției.
- `viewer34.js` construiește motocicleta în Three.js. Coordonate în mm, +X spre față, +Y în sus, +Z spre dreapta pilotului. Caută `curve`, `surface`, `loft`, `shell`, `tube` pentru profile, secțiuni și trasee. `fuel8` este rezervorul mărit, `saddle7` șaua, `rearRows` și `fender` aripa spate, `bagRows`, `bagSection12` și `bag` coburile. `body6` și `wing6` definesc batwingul. `grille` modelează difuzoarele.
- `build35(real)` construiește toată motocicleta și întoarce piesele comutabile, pozițiile și punctele de sprijin. `bike35` este cea afișată, `bikes35` le ține pe amândouă. Vezi secțiunea despre cele două motociclete.
- `batch27` combină geometria statică. Piesele cu materiale comutabile, UV proprii sau vizibilitate independentă trebuie să rămână accesibile. Verifică marcajele userData, listele de excepții și ordinea inițializării înainte de a muta codul.
- `frame`, `go`, `detail20`, `details7` și `orbit27` controlează camera. `setPanel` gestionează panourile suprapuse. Deschiderea unui meniu păstrează unghiul și centrul. Alegerea explicită a unui detaliu apropie camera.
- `setup22`, `draw21`, `apply19`, `sceneAssets27` și `open27` gestionează decorurile. Ordinea este 0 studio, 1 Route 66, 2 garaj. Păstrează paralaxa, contactul cu solul și umbrele. Decodarea imaginilor light*.jpg folosește valorile canalelor pentru iluminare. Recompresia poate schimba reflexiile. Păstrează perechile mobile -m și imaginile cpu1/2 pentru fallback.
- `fallback` este calea software separată. Un shader WebGL nou are nevoie și de o reprezentare acolo. Verifică invalidarea cache-ului, dirty, shadowMap21 și rezoluția adaptivă pentru rotație și repaus.
- `dict24`, `tr24` și `language24` controlează traducerile. Cheia localStorage este intruder.ui.lang. Păstrează EN implicit, RO la alegere, rotația activă și ziua, LED-urile și bordul pornite. Ordinea vizuală a parbrizelor diferă de identificatorii data-w. Scurt = 2, mediu = 0, înalt = 1.

## Motocicleta reală și proiectul

Aplicația are două motociclete. `ride35(0)` arată motocicleta reală, implicită la deschidere. `ride35(1)` arată proiectul, adică forma v34. A doua se construiește abia la prima alegere, apoi comutarea este imediată. Piesele celei ascunse ies din scenă. Roata, parbrizul, spătarul, difuzoarele, bordul, vopseaua și decorul trec de la una la alta.

- Geometria proiectului rămâne exact ca în v34, iar lumina și vopselele sunt comune. Pune orice formă nouă a motocicletei reale sub `if(real)` sau într-o valoare aleasă după `real`. O piesă cu material comutabil sau care se poate ascunde trebuie să rămână accesibilă în ambele.
- Motocicleta reală urmează fotografiile proprietarului și cotele de fabrică: ampatament 1.710 mm, unghi de direcție 31,25°, trail 124 mm, spate 240/40 R18 cu diametrul de 649,2 mm, disc spate de 275 mm. Proiectul are ampatament de 1.680 mm și furca la 26,1°.
- `at35(t,d,z)` așază piesele pe furca reală: t urcă pe tijă de la axul roții, d iese perpendicular spre față, z este lateral. Tijele sunt drepte, axul de direcție trece la 60 mm în spatele lor.
- Diferă acum furca, jugurile, distanțierele ghidonului, semnalizările, proiectoarele, gâtul cadrului și roata spate. Rezervorul, carenajul, coada, coburile, evacuarea, motorul și șaua sunt încă cele din proiect și urmează să fie refăcute după filmări și cote.
- `fit35` adună volumul ambelor motociclete pentru distanța camerei și pentru umbre. Apeleaz-o după orice construcție nouă.

## Roți și proporții

| ID | Jantă în inch | Anvelopă | Diametru nominal mm | Rake suplimentar |
|---|---|---|---:|---:|
| 0 | 18 × 3,5 | 130/70 R18 | 639,2 | 0° |
| 1 | 18 × 3,5 | 150/70 R18 Avon Cobra Chrome WhiteWall | 667,2 | 0° |
| 2 | 18 × 3,5 | 160/60 R18 | 649,2 | 0° |
| 3 | 18 × 5,5 | 180/55 R18 | 655,2 | 0° |
| 4 | 21 × 3,25 | 130/60 R21 | 689,4 | 0° |
| 5 | 21 × 5,5 | 180/50 R21 | 713,4 | +3° |

Diametru = inch × 25,4 + 2 × lățime în mm × profil / 100. `wheels10`, `buildWheel27`, `buildFender27`, `spec28` și `choose10` trebuie să corespundă butoanelor din HTML. Aripa urmează anvelopa. Păstrează furca și separă rotația de rake de înclinarea întregului șasiu în jurul axului spate. Reaplică transformările din `bike35.poses` pentru a evita acumularea erorilor. Cotele sunt repere nominale pentru vizualizare. Nu reprezintă omologare sau verificare mecanică.

## Vopsea

`finish30` schimbă materialele, `coat30` înregistrează piesele, `bind33` schimbă și restaurează UV, `syncTrim31` actualizează ornamentele. Verifică și aripile create după selectarea culorii. Finisajele se aplică pe ambele motociclete, prin `parts30`. Înregistrarea UV depinde de numărul de segmente din surface. Păstrează excepțiile de simplificare mobilă.

| ID | Finisaj | Sursă |
|---|---|---|
| 0 | Gloss black | paint |
| 1 | Irezumi | WebP fără prefix |
| 2 | Candy Ryū | candy-*.webp |
| 3 | Imperial Jade | jade-*.webp, sumi pentru koi opus, inlay32 pentru interior |
| 4 | B.O.S.S. Candy | pin33 și boss33, generare procedurală |
| 5 | Black, gold flake | gold35, implicit, vopseaua motocicletei reale |

Negrul cu fulgi aurii este calculat în shader, fără imagini. Fulgii sunt legați de piesă, în mm, și cresc treptat cu distanța ca să nu pâlpâie. `sun35` este puterea luminii directe pe fulgi și se alege în `syncTrim31` pentru fiecare decor. La 0, aceleași materiale redau celelalte culori. Nuanța este luată din fotografia la soare: de aproape se văd puncte aurii, de la distanță vopseaua rămâne neagră cu reflexie caldă. În fallback, `gold35` este un negru cald, fără fulgi.

`sun34` corectează umbra vopselei. Panourile carenei au normalele spre interior, iar fără corecție soarele nu ajungea deloc pe ele. Orice material nou de vopsea are nevoie de `plain34` sau de `sun34`. Soarele din studio stă sus și lateral, ca reflexia să nu ardă desenele de pe batwing.

Pentru 1–3, kabuto acoperă fața batwingului, tsubaki rezervorul, ryu aripa centrală, nami aripa față și capacele, koi coburile. Atlasul coburilor are îmbinarea la 405/920 din înălțime. Respectă orientarea și raportul fiecărei imagini. Pentru 4, roșul rubiniu perlat ocupă partea superioară, negrul perlat flancurile, cu benzi aurii și argintii. Este varianta inversată finală. Înainte de a adăuga opțiuni sincronizează HTML, evenimentele, aria-pressed, materialele, traducerile și testele.

## Repere vizuale și control final

- Proiectul are rezervor extins, coadă lungă și coburi late. Păstrează linia inferioară aproape dreaptă, evacuarea ascunsă lateral sub cobul drept și ieșirea aproape de vârful aripii. Verifică și dinspre sol.
- Batwingul depășește puțin lățimea spatelui. Interiorul este subțire, difuzoarele au grile permanente. Păstrează riserele separate de jugul superior, un singur paravânt la mâini, suportul Quad Lock și ursulețul. Evită intersecțiile la difuzoare și ghidon.
- Admisia pleacă dintre cilindri. Verifică scărițele, comenzile, cricul cromat și chin scoop. Păstrează aripa față fără romb și plăcuța personalizată pe două rânduri, M1800r și Bagger SE.
- Testează schimbarea rapidă a motocicletei, decorului și finisajului, toate roțile cu B.O.S.S. activ, revenirea la negru și rotirea în ambele sensuri. Verifică bordul din poziția pilotului, aripa și capacele de sus, îmbinările din profil, spațiul față de sol și umbrele. Verifică pe mobil tactil și desktop, WebGL și fallback. Nu presupune fidelitate dimensională măsurată unde lipsesc cote sau referințe.

## Repere în arhiva originală

După restaurare, 3b39f05 include WhiteWall, f883d88 Irezumi, c65ee65 Candy Ryū, 328b0c0 Imperial Jade, 23fa851 prima schemă B.O.S.S., 474c218 inversarea culorilor. Aceste hash-uri aparțin repo-ului restaurat. Păstrează arhiva ca referință. Dezvoltarea nouă se face în copia GitHub.
