# Exercici 06 — Targetes giratòries "Animals del bosc" (HTML + CSS, sense JavaScript)

## Context

Aquest exercici serveix per practicar el **RA3: Accedeix i manipula documents web utilitzant llenguatges de guions de client**.

La manipulació del document s'ha de fer **sense JavaScript**, utilitzant únicament **HTML i CSS**, mitjançant:

- controls de formulari ocults (`checkbox`) i `<label>`
- pseudo-classes d'estat (`:has(:checked)`)
- transformacions 3D (`perspective`, `rotateY`, `backface-visibility`)
- transicions CSS

---

## Punt de partida

Se't proporciona la pàgina **ja maquetada**, amb una targeta d'exemple, un fitxer amb les dades i les imatges dels animals:

```text
Entrenament/RA3/06-TargetesGiratories/
├── assets
│   ├── resultat.mp4
│   └── resultat.png
├── animals.json
└── web
    ├── index.html
    ├── styles.css
    └── assets
        ├── guineu.svg
        ├── conill.svg
        ├── mussol.svg
        └── esquirol.svg
```

Si obres `index.html` veuràs la targeta de la **Guineu** amb les seves dues cares (la frontal i la posterior) **una sota l'altra**, i no es pot fer res amb ella.

El fitxer `animals.json` conté la informació de quatre animals, incloent-hi el camp `arxiu` amb la ruta de la seva imatge (les imatges són a `web/assets/`). **NO** s'ha de llegir automàticament: les dades s'han de **copiar manualment** a l'HTML, seguint la targeta d'exemple (la cara frontal és un `<img>` amb la imatge de l'animal).

A la carpeta `assets` (al costat d'aquest enunciat) hi tens una captura i un vídeo de com ha de quedar la pàgina un cop resolta. No formen part de la web: són només de consulta.

---

## Objectiu

Convertir la pàgina en un conjunt de **targetes giratòries**: cada targeta mostra la seva cara frontal i, en fer-hi clic, gira en 3D per ensenyar la cara posterior. Cada targeta ha de funcionar de manera independent de les altres.

Pots modificar `index.html` i `styles.css`. No cal canviar els estils que ja hi ha: només has d'**afegir** el que falta.

### Resultat esperat

![Resultat esperat](assets/resultat.png)

🎬 Vídeo del funcionament: [assets/resultat.mp4](assets/resultat.mp4)

<video src="assets/resultat.mp4" controls muted loop width="640"></video>

---

## Restriccions obligatòries

- ✅ HTML5 + CSS3
- ✅ CSS al fitxer extern `styles.css`
- ❌ JavaScript
- ❌ frameworks CSS
- ❌ CSS inline
- ❌ lectura automàtica del JSON

---

## Requisits

1. Les quatre targetes han de ser clicables i **independents**: un clic la fa girar i un segon clic la fa tornar enrere. En obrir la pàgina només ha d'estar girada la targeta del **Mussol**. A la pàgina no s'ha de veure cap control de formulari.
2. Hi ha d'haver una targeta per a cada animal d'`animals.json`, amb la mateixa estructura que la targeta d'exemple.
3. Les dues cares de cada targeta han d'ocupar **el mateix lloc** (**260px** d'alçada) i només se n'ha de veure una alhora.
4. El gir ha de ser un moviment **3D** al voltant de l'eix **vertical**, amb **perspectiva**, i ha de durar entre **0,5 i 1 segon**.
5. Quan una targeta torna a la cara frontal ha de fer-ho amb **la mateixa animació en sentit invers**, sense salts instantanis.

Tot l'estat de la pàgina s'ha de controlar **només amb CSS**.

---

## Comprovacions

Quan acabis, comprova que es compleix tot:

- [ ] Puc girar i desgirar cada targeta per separat, el Mussol comença girat i no es veu cap casella.
- [ ] Hi ha quatre targetes amb les dades correctes d'`animals.json`.
- [ ] Mai veig les dues cares alhora i totes les targetes fan la mateixa alçada.
- [ ] El gir és en 3D, amb perspectiva, i dura entre mig segon i un segon.
- [ ] En tornar a la cara frontal hi ha animació, no un canvi sec.

---

## Pistes

- Mira als apunts d'Interactivitat CSS com es fa un control de formulari ocult dins d'un `<label>` i com es consulta el seu estat des d'un element contenidor.
- Per apilar les dues cares has de treure-les del flux normal; per amagar la cara que mira cap enrere, busca la propietat `backface-visibility`.
- Perquè el gir es vegi en 3D, el contenidor ha de tenir `perspective` i l'element que gira ha de conservar el 3D dels seus fills (`transform-style`).
- Una `transition` posada a l'estat base s'aplica tant a l'anada com a la tornada.
