# M109r-3D-Render-Tuning-App

**Suzuki Intruder M1800R / Boulevard M109R · Bagger SE** — configurator 3D în română și engleză pentru motocicleta personalizată a proprietarului.

[Aplicația publicată](https://intruder-bagger-360-a82b26.courageouspivot32.chatgpt.site/) · [Ghid de dezvoltare și predare](AGENTS.md) · [Istoric complet](#istoricul-surselor)

![Imaginea de partajare a aplicației](dist/intruder-360.jpg)

## Pornire locală

Din rădăcina copiei Git, cu Python 3 instalat, rulează

```sh
python3 -m http.server 8080 --bind 127.0.0.1 --directory dist
```

Deschide [localhost:8080](http://127.0.0.1:8080/). Pe Windows poți înlocui `python3` cu `py -3`. Folosește HTTP pentru încărcarea texturilor. Aplicația este statică, cu Three.js r160 inclus local. Nu cere build, backend, chei API sau cont ChatGPT. **Fișierele din dist sunt chiar sursele editabile.**

La prima deschidere ai motocicleta reală, negrul cu fulgi aurii, garajul de seară, rotirea 360° și engleza. Trage pentru a roti, apropie cu rotița sau două degete și folosește 0 pentru revenire. În Setup / Echipare alegi între motocicleta reală și proiect, apoi din șase finisaje, șase roți față, trei parbrize și accesorii. Motocicleta reală are două rezervoare: Standard, cel din filmări, și Long range, cel mărit. Meniul de decor schimbă între studio, Route 66 și garaj.

## Publicare pe alt server

Copiază conținutul directorului `dist/` cu aceeași structură. Păstrează denumirile și majusculele. Publică numai acest director. Înainte de migrare actualizează adresele absolute pentru partajare din `dist/index.html`, inclusiv `intruder-360.jpg`. Verifică tipurile MIME pentru JS, WebP și JPEG și invalidează cache-ul după modificări. Acest import nu sincronizează automat GitHub cu site-ul publicat.

## Verificări

- `node tools/check.cjs` verifică sintaxa celor trei scripturi, Three.js, lista resurselor, comenzile pentru vopsea, butoanele celor două motociclete și ale celor două rezervoare, valorile roților. Node 20+ este suficient. Avertismentul despre versiunea clasică Three.js provine din biblioteca inclusă.
- `sha256sum -c history/v34.sha256` compară fișierele cu versiunea originală importată. Diferențele sunt normale după modificări intenționate.
- Pentru testul opțional de interfață, într-un mediu Python separat, rulează comenzile de mai jos. Poți seta variabila CHROMIUM la un executabil existent în locul instalării browserului.

```sh
python -m pip install playwright
python -m playwright install chromium
python tools/smoke.py
```

Testul deschide un server local temporar și încearcă două dimensiuni de fereastră. Trece prin finisaje, roți, parbrize, ambele motociclete, ambele rezervoare, decoruri și limbi. Ultima rulare, cu Chromium 159 și WebGL software, a trecut pe ambele dimensiuni. Verifică separat pe telefoane reale.

## Istoricul surselor

Instantaneul importat este `474c21864b3293aa5000ddcb6dc0e68c566fdc9f`. Cele 40 de commituri originale sunt păstrate ca Git bundle împărțit în 14 segmente binare în `history/`. Pentru dezvoltarea curentă folosește direct ramura main. Pentru a compara cu o versiune veche, cu Python 3 și Git 2.23+ rulează

```sh
python3 tools/restore_history.py ../m109r-original
git -C ../m109r-original log --oneline
git -C ../m109r-original diff --stat 23fa851 474c218
```

Alege o destinație inexistentă. Scriptul verifică SHA-256, reconstruiește istoricul într-un repo separat, elimină legătura temporară și rulează git fsck. Fișierele originale de găzduire din istoric aparțin proiectului vechi. Nu reutiliza identificatorul pentru un alt site.

Arhiva păstrează sursele versionate și resursele aplicației. Fotografiile și filmările private de referință, conversațiile și fișierele temporare de lucru nu sunt incluse. Modelul este procedural. Nu există un fișier Blender sau GLB separat în sursele recuperate.

## Atribuire

Three.js r160 este distribuit sub MIT. Vezi [notificările](THIRD_PARTY.md). Păstrează creditele din cod. Proprietarul nu a ales o licență publică pentru aplicație sau pentru grafica personalizată.
