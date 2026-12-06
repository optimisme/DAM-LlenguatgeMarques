# Exercici 14 — Avisos que es poden tancar "Safata d'avisos" (HTML + CSS, sense JavaScript)

## Context

Aquest exercici serveix per practicar el **RA3: Accedeix i manipula documents web utilitzant llenguatges de guions de client**.

La manipulació del document s'ha de fer **sense JavaScript**, utilitzant únicament **HTML i CSS**, mitjançant:

- controls de formulari ocults (caselles de selecció) dins d'un formulari
- selectors i pseudo-classes d'estat (`:has()`, `:checked` i `:not()`)
- un botó de tipus `reset` per restaurar l'estat inicial

---

## Punt de partida

Se't proporciona la pàgina **ja maquetada**, amb un avís d'exemple, i un fitxer amb les dades:

```text
Entrenament/RA3/14-Avisos/
├── assets
│   ├── resultat.mp4
│   └── resultat.png
├── avisos.json
└── web
    ├── index.html
    └── styles.css
```

Si obres `index.html` veuràs una safata amb un únic avís d'exemple, **Nova tasca**, amb una creu (✕) que **no fa res**. Sota l'avís es veuen **sempre** el missatge «No tens cap avís pendent» i el botó «Torna a mostrar els avisos». Tot plegat és dins d'un `<form>`.

El fitxer `avisos.json` conté els quatre avisos. **NO** s'ha de llegir automàticament: les dades s'han de **copiar manualment** a l'HTML, seguint l'avís d'exemple. El tipus de cada avís (`info`, `exit` o `alerta`) es converteix en la classe `avis-<tipus>`.

A la carpeta `assets` (al costat d'aquest enunciat) hi tens una captura i un vídeo de com ha de quedar la pàgina un cop resolta. No formen part de la web: són només de consulta.

---

## Objectiu

Convertir la pàgina en una **safata d'avisos**: cada avís es pot tancar amb la seva creu, quan no en queda cap es mostra un missatge d'agraïment i un botó permet tornar a veure'ls tots.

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

1. La creu **✕** de cada avís és clicable i tanca **només aquell avís**. En carregar la pàgina es veuen els **4 avisos**. No ha de veure's cap control de formulari.
2. Hi ha **4 avisos** amb les dades de `avisos.json`, en el mateix ordre, i cadascun té, a més de la classe `avis`, la classe **`avis-<tipus>`** corresponent (`avis-info`, `avis-exit` o `avis-alerta`), amb l'estructura de l'exemple.
3. Un avís tancat **desapareix del tot**: els avisos que queden pugen i no deixen cap forat.
4. El missatge **«No tens cap avís pendent»** només es veu quan **tots** els avisos són tancats.
5. El botó **«↺ Torna a mostrar els avisos»** fa que tornin a veure's **tots** els avisos (sense JavaScript) i només es veu quan hi ha **almenys un** avís tancat.

Tot l'estat de la pàgina s'ha de controlar **només amb CSS**.

---

## Emojis i símbols

La pàgina acabada fa servir aquests emojis i símbols (els pots copiar d'aquí):

✕  🎉  ↺

Tots ja són a `index.html`: no n'has d'afegir cap de nou.

---

## Comprovacions

Quan acabis, comprova que es compleix tot:

- [ ] En obrir la pàgina es veuen quatre avisos i cap casella; cada creu només tanca el seu avís.
- [ ] Els avisos surten en l'ordre del JSON amb els colors del seu tipus (blau, verd, ambre, blau).
- [ ] En tancar un avís, els altres pugen i no queda cap espai buit.
- [ ] El missatge de safata buida no es veu fins que he tancat els quatre avisos.
- [ ] El botó de restaurar no es veu amb tots els avisos oberts; quan hi ha algun tancat apareix i, en prémer-lo, els recupera tots.

---

## Pistes

- Mira els apunts d'Interactivitat CSS: una casella de selecció (`checkbox`) dins d'un `label` guarda un estat independent per a cada avís, i `:has(:checked)` permet estilar-ne el contenidor.
- Un `<button type="reset">` dins d'un `<form>` retorna tots els controls del formulari al seu estat inicial **sense JavaScript**: pensa com aprofitar-ho per restaurar els avisos.
- Per saber si **tots** els avisos són tancats, combina `:not()` amb `:has()`: busca un contenidor que **no tingui** cap casella sense marcar.
- Per al botó de restaurar, la condició contrària és més senzilla: el contenidor **té** alguna casella marcada.
