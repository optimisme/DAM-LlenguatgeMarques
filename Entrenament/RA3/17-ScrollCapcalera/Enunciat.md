# Exercici 17 — Scroll "La capçalera que s'encongeix" (HTML + CSS, sense JavaScript)

## Context

Aquest exercici serveix per practicar el **RA3: Accedeix i manipula documents web utilitzant llenguatges de guions de client**.

La manipulació del document s'ha de fer **sense JavaScript**, utilitzant únicament **HTML i CSS**, mitjançant:

- `@keyframes`
- `animation-timeline: scroll()`
- `animation-range` amb valors en píxels
- `scroll-behavior` i `@supports` per a un avís de navegador no compatible

---

## Punt de partida

Se't proporciona la pàgina **ja maquetada**, amb tot el contingut de la pàgina i un estil complet:

```text
Entrenament/RA3/17-ScrollCapcalera/
├── assets
│   ├── resultat.mp4
│   └── resultat.png
└── web
    ├── index.html
    └── styles.css
```

Si obres `index.html` veuràs la web d'un forn de pa amb una capçalera groga i alta fixada a dalt de tot, cinc seccions de text que et fan baixar força i un botó rodó «↑ Dalt» que és **sempre visible** a la cantonada de baix a la dreta. A baix a l'esquerra hi ha un avís groc. De moment, quan fas scroll, **la capçalera no canvia** i el botó no es mou.

A la carpeta `assets` (al costat d'aquest enunciat) hi tens una captura i un vídeo de com ha de quedar la pàgina un cop resolta. No formen part de la web: són només de consulta.

---

## Objectiu

Fer que la capçalera es faci **més petita i canviï de color** a mesura que baixes pels primers píxels de la pàgina, que el botó «↑ Dalt» **aparegui** només quan ja has baixat una mica i que, en prémer-lo, la pàgina torni a dalt **suaument**.

Només has de modificar `styles.css`: el fitxer `index.html` **no** s'ha de tocar. No cal canviar els estils que ja hi ha: només has d'**afegir** el que falta.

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

---

## Requisits

1. A mesura que es fa scroll, la capçalera `.capcalera` ha de passar d'**alçada `120px` a `60px`**, el nom `.nom` de **`40px` a `22px`** de mida de lletra, i els colors de la capçalera de fons `#fef3c7` i text `#451a03` a fons **`#92400e`** i text **`white`**.
2. Aquest canvi només passa durant els **primers 300px** de scroll (`animation-range` en píxels): més avall la capçalera es queda petita i, en tornar a dalt de tot, torna a ser gran.
3. El botó `.amunt` («↑ Dalt») ha de ser **invisible** a dalt de tot i **aparèixer** (opacitat i desplaçament) entre els **300px i els 500px** de scroll; mentre és invisible **no s'ha de poder clicar**.
4. En clicar «↑ Dalt» la pàgina ha de tornar a dalt amb un desplaçament **suau**, no amb un salt.
5. L'avís `.avis` només s'ha de veure en navegadors que **no** suporten `animation-timeline`; en un navegador compatible no s'ha de veure.

Tot l'estat de la pàgina s'ha de controlar **només amb CSS**.

---

## Emojis i símbols

La pàgina acabada fa servir aquests emojis i símbols (els pots copiar d'aquí):

🥐  ↑

Tots ja són a `index.html`: no n'has d'afegir cap de nou.

---

## Comprovacions

Quan acabis, comprova que es compleix tot:

- [ ] La capçalera s'encongeix i es torna marró fosc amb el nom en blanc i més petit.
- [ ] Passats uns 300px la capçalera ja no canvia més, i a dalt de tot torna a ser gran i groga.
- [ ] El botó «↑ Dalt» no es veu a dalt de tot i apareix pujant una mica entre els 300px i els 500px.
- [ ] En clicar «↑ Dalt» la pàgina puja de manera suau.
- [ ] No veig l'avís groc al meu navegador.

---

## Pistes

- Repassa l'apartat «Animacions i Scroll» dels apunts d'Animacions CSS: `animation-timeline: scroll()` lliga l'animació al desplaçament de la pàgina.
- `animation-timeline` s'ha d'escriure **després** de la drecera `animation`, perquè aquesta la reinicia. Aquestes animacions són `linear` i **no** porten durada.
- `animation-range` no només accepta paraules clau: també accepta **longituds** com `0px 300px`. I una propietat com `visibility` també es pot posar dins d'un `@keyframes`.
- Per al desplaçament suau, busca la propietat `scroll-behavior` i pensa en quin element s'ha de posar. Per a l'avís, combina una regla que l'amagui amb `@supports not (...)`.
