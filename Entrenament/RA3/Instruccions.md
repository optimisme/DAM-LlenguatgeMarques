# Exercicis de pràctica — RA3

Dinou exercicis per practicar el **RA3: Accedeix i manipula documents web utilitzant llenguatges de guions de client**, tots amb **HTML i CSS, sense JavaScript**.

Cada exercici té la seva carpeta, amb un `Enunciat.md` i una carpeta `web` amb la pàgina **ja maquetada**. També hi ha una carpeta `assets` amb una captura (`resultat.png`) i un vídeo (`resultat.mp4`) de com ha de quedar la pàgina un cop resolta. Quan l'exercici fa servir imatges (fons, personatges, objectes), ja les tens a `web/assets/` o `web/imatges/`: no n'has de buscar cap. La teva feina és afegir-hi el comportament que demana l'enunciat.

## Com treballar

1. Obre la carpeta de l'exercici i llegeix `Enunciat.md`.
2. Obre `web/index.html` al navegador per veure el punt de partida.
3. Afegeix el que falta a `index.html` i a `styles.css` (el teu CSS va al final del fitxer, on ho indica el comentari).
4. Repassa la llista de **Comprovacions** del final de l'enunciat.

Temps orientatiu: entre 30 i 40 minuts per exercici.

## Normes

- No es permet JavaScript en cap exercici.
- No es permeten frameworks CSS ni CSS inline.
- Pots consultar els apunts de l'assignatura.

## Exercicis

### Mostrar i amagar contingut

Components habituals de qualsevol web, fets amb controls de formulari ocults i `:checked`.

| Núm. | Carpeta | Exercici |
|---|---|---|
| 01 | `01-MenuDesplegable` | Menú desplegable "Biblioteca municipal" |
| 02 | `02-Assistent` | Assistent per passos "Inscripció a la cursa" |
| 03 | `03-LlegeixMes` | Targetes "Llegeix més" de les notícies de l'institut |
| 04 | `04-MenuLateral` | Menú lateral "Refugi de la Vall" |
| 05 | `05-Filtre` | Filtre "El rebost" |
| 13 | `13-FinestraModal` | Finestra modal "Reserva de pista" |
| 14 | `14-Avisos` | Avisos que es poden tancar "Safata d'avisos" |
| 19 | `19-LlistaDetall` | Llista i detall "Rutes de la Vall" |

### Activar i aturar animacions, i definir recorreguts

Animacions amb `@keyframes` i `transition` que s'engeguen, s'aturen o canvien segons l'estat d'un control.

| Núm. | Carpeta | Exercici |
|---|---|---|
| 06 | `06-TargetesGiratories` | Targetes giratòries "Animals del bosc" |
| 07 | `07-Circuit` | Recorregut "El circuit rectangular" |
| 08 | `08-Aquari` | Escena "L'aquari" |
| 09 | `09-Abella` | Recorregut "L'abella i les flors" |
| 10 | `10-Ascensor` | Moviment "L'ascensor" |
| 15 | `15-Semafor` | Seqüència "El semàfor" |
| 16 | `16-SistemaSolar` | Òrbites "El sistema solar" |

### Animacions lligades al desplaçament de la pàgina

Animacions que avancen amb el scroll (`animation-timeline`), sense cap control.

| Núm. | Carpeta | Exercici |
|---|---|---|
| 11 | `11-ScrollSol` | Scroll "El viatge del sol" |
| 12 | `12-ScrollRuta` | Scroll "La ruta dels llacs" |
| 17 | `17-ScrollCapcalera` | Scroll "La capçalera que s'encongeix" |
| 18 | `18-ScrollParallax` | Scroll "Paral·laxi a la muntanya" |

> Els exercicis 11, 12, 17 i 18 necessiten un navegador que suporti `animation-timeline` (Chrome o Edge actualitzats). El mateix exercici t'ensenya a avisar quan no és així.
