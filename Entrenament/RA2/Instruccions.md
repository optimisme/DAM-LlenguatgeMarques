# Exercicis de pràctica — RA2

Setze exercicis per practicar el **RA2: Utilitza llenguatges de marques per a la transmissió i presentació d'informació a través del web**, amb **HTML5 i CSS3, sense JavaScript**.

Cada exercici té la seva carpeta, amb un `Enunciat.md`, un fitxer JSON amb les dades, una carpeta `web` amb les imatges (`web/imatges/`) i una carpeta `assets` amb captures de com ha de quedar la web en escriptori i en mòbil. Les pàgines HTML i el `styles.css` els has de crear tu dins de `web`.

## Com treballar

1. Obre la carpeta de l'exercici i llegeix `Enunciat.md`.
2. Mira el JSON i decideix quines dades van a cada pàgina.
3. Crea les pàgines i el full d'estils dins de `web`.
4. Prova la web en una finestra estreta (mòbil) i en una d'ampla (escriptori).
5. Repassa la llista de **Comprovacions** del final de l'enunciat.

Temps orientatiu: uns 25 minuts els d'una sola pàgina i uns 50 minuts la resta.

## Normes

- No es permet JavaScript.
- No es permeten frameworks CSS, CSS inline ni etiquetes `<style>`.
- Les dades es copien a mà del JSON: no es llegeix automàticament.
- Pots consultar els apunts de l'assignatura.

## Exercicis

### Llista d'exercicis

Cada exercici té un objectiu de maquetació diferent. Els de dues o tres pàgines segueixen el mateix format: un menú comú, un peu comú i una pàgina per a cada grup de dades.

| Núm. | Carpeta | Tema | Què es practica |
|---|---|---|---|
| 01 | `01-Bolets` | Bolets | Targetes repartides amb `flex-wrap` |
| 02 | `02-FarsDeLaCosta` | Fars de la costa | Fitxes horitzontals: imatge a sobre o al costat del text |
| 03 | `03-PontsFamosos` | Ponts famosos | Capçalera amb nom i menú als extrems (`justify-content: space-between`) i targetes repartides amb Flexbox |
| 04 | `04-Trens` | Trens | Portada centrada en horitzontal i vertical (`justify-content` + `align-items` en columna); menú fix (`sticky`) i `:hover` |
| 05 | `05-Volcans` | Volcans | Targetes i fitxes horitzontals (format bàsic de dues pàgines) |
| 06 | `06-Formatges` | Formatges | Peu enganxat a baix (`min-height: 100vh` + `flex: 1`), menú repartit i peu amb extrems (`space-around`, `space-between`); menú fix (`sticky`) i `:hover` |
| 07 | `07-Castells` | Castells | Fitxes amb la imatge a la dreta sense tocar l'HTML |
| 08 | `08-Invents` | Invents | Quatre targetes exactes per fila i fitxes alternades |
| 09 | `09-Dinosaures` | Dinosaures | Targetes de la mateixa alçada amb l'última línia a baix (`flex: 1` en columna) i capçalera de targeta amb `space-between` |
| 10 | `10-PedresMinerals` | Pedres i minerals | CSS Grid amb tres amplades i fitxes horitzontals |
| 11 | `11-Vaixells` | Vaixells | Contingut i barra lateral amb proporcions 2/3 i 1/3, que passen a una sota l'altra en mòbil (`flex: 2` i `flex: 1`) |
| 12 | `12-DansesDelMon` | Danses del món | CSS Grid a les dues pàgines, amb una targeta destacada |
| 13 | `13-MitjansDeTransport` | Mitjans de transport | Menú que canvia de forma: en mòbil, enllaços un sota l'altre i centrats; en escriptori, nom a l'esquerra i enllaços en fila a la dreta, alineats al centre |
| 14 | `14-Pintors` | Pintors | Canviar l'ordre visual sense tocar l'HTML: imatge sobre el text en mòbil (`column-reverse`) i imatge a la dreta de la fitxa en escriptori (`row-reverse`) |
| 15 | `15-PlatsDelMon` | Plats del món | Repàs de Flexbox: capçalera amb nom i menú, peu sempre a baix, targetes amb l'última dada alineada a baix i text centrat vertical a les fitxes |
| 16 | `16-Ocells` | Ocells (repàs complet) | Repàs del format bàsic amb 12 elements, menú fix i tres amplades |
