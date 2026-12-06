/* "Reptes" topic: the student writes CSS to reproduce a target result; checks compare computed layouts, not source code. */

const CHAL_STORAGE_KEY = 'einacss-reptes';
const CHAL_TOLERANCE_PX = 0.5;
const CHAL_FOUR = suffix => ['top', 'right', 'bottom', 'left'].map(side => suffix.replace('{}', side));
const CHAL_CORNERS = ['top-left', 'top-right', 'bottom-right', 'bottom-left'].map(corner => `border-${corner}-radius`);

/* ---------- Challenge data ---------- */
const CHAL_DATA = [
    {
        id: 'titular', title: 'Titular', level: 1, height: 130,
        statement: 'Sense tocar l’HTML, mostra el titular en majúscules, centrat dins de l’ample disponible, amb les lletres separades 2px entre elles i de color #1d4ed8.',
        html: '<h1 class="titular">Aprèn CSS pas a pas</h1>',
        baseCss: '.titular {\n  margin: 0;\n  font-size: 24px;\n}\n',
        starterCss: '.titular {\n  \n}\n',
        solutionCss: '.titular { text-transform: uppercase; text-align: center; letter-spacing: 2px; color: #1d4ed8; }',
        hints: ['Hi ha una propietat que canvia les lletres a majúscules sense modificar el text escrit a l’HTML.', 'El centrat del text és una propietat de la caixa que el conté, no del text mateix. Els colors del text i l’espai entre lletres també tenen la seva propietat.', 'Fes servir text-transform, text-align, letter-spacing i color.'],
        checks: [
            { type: 'style', selector: '.titular', props: ['text-transform'], label: 'El text es mostra en majúscules' },
            { type: 'custom', test: (s, t) => chalTextBox(s, '.titular', t), label: 'El text queda centrat' },
            { type: 'style', selector: '.titular', props: ['letter-spacing'], label: 'Les lletres estan separades 2px' },
            { type: 'style', selector: '.titular', props: ['color'], label: 'El text és de color blau #1d4ed8' }
        ]
    },
    {
        id: 'targeta', title: 'Targeta', level: 1, height: 140,
        statement: 'Dona a la targeta 20px d’espai entre la vora i el text, una vora contínua d’1px de color #cbd5e1 i les cantonades arrodonides amb 12px.',
        html: '<div class="targeta">\n  <h3>Plantes d’interior</h3>\n  <p>Consells per cuidar-les a casa.</p>\n</div>',
        baseCss: '.targeta {\n  max-width: 280px;\n  background: #f8fafc;\n}\n.targeta h3 { margin: 0 0 6px; }\n.targeta p { margin: 0; }\n',
        starterCss: '.targeta {\n  \n}\n',
        solutionCss: '.targeta { padding: 20px; border: 1px solid #cbd5e1; border-radius: 12px; }',
        hints: ['Són tres detalls diferents de la caixa: l’espai interior, la línia que la ronda i la forma de les cantonades.', 'L’espai entre la vora i el contingut no és el mateix que l’espai entre caixes.', 'Fes servir padding, border (amplada, estil i color) i border-radius.'],
        checks: [
            { type: 'style', selector: '.targeta', props: CHAL_FOUR('padding-{}'), label: 'La targeta té 20px d’espai interior' },
            { type: 'style', selector: '.targeta', props: [...CHAL_FOUR('border-{}-width'), ...CHAL_FOUR('border-{}-style'), ...CHAL_FOUR('border-{}-color')], label: 'La vora és contínua, d’1px i de color gris blavós' },
            { type: 'style', selector: '.targeta', props: CHAL_CORNERS, label: 'Les cantonades estan arrodonides 12px' }
        ]
    },
    {
        id: 'boto', title: 'Botó píndola', level: 1, height: 90,
        statement: 'Fes que el botó tingui el fons #2563eb, el text blanc i cap vora. Ha de tenir 10px d’espai interior a dalt i a baix, 24px als costats, i els extrems completament arrodonits.',
        html: '<button class="boto" type="button">Subscriu-te</button>',
        baseCss: '.boto {\n  font: 600 14px system-ui, sans-serif;\n  cursor: pointer;\n}\n',
        starterCss: '.boto {\n  \n}\n',
        solutionCss: '.boto { background: #2563eb; color: #fff; border: none; padding: 10px 24px; border-radius: 999px; }',
        hints: ['Els botons porten una vora i un fons per defecte del navegador que cal substituir.', 'Perquè els extrems quedin com una píndola, el radi de les cantonades ha de ser com a mínim la meitat de l’alçada. Un valor molt gran també funciona.', 'Fes servir background, color, border, padding i border-radius.'],
        checks: [
            { type: 'style', selector: '.boto', props: ['background-color'], label: 'El fons és blau #2563eb' },
            { type: 'style', selector: '.boto', props: ['color'], label: 'El text és blanc' },
            { type: 'style', selector: '.boto', props: CHAL_FOUR('border-{}-width'), label: 'El botó no té vora' },
            { type: 'style', selector: '.boto', props: CHAL_FOUR('padding-{}'), label: 'L’espai interior és de 10px a dalt i a baix i de 24px als costats' },
            { type: 'custom', test: s => chalIsPill(s, '.boto'), label: 'Els extrems estan completament arrodonits' }
        ]
    },
    {
        id: 'mida', title: 'Mida exacta', level: 1, height: 110,
        statement: 'La caixa ja té 20px d’espai interior i una vora de 4px. Fes que, comptant-ho tot, ocupi exactament 240px d’ample.',
        html: '<div class="caixa">Mida exacta</div>',
        baseCss: '.caixa {\n  padding: 20px;\n  border: 4px solid #1d4ed8;\n  background: #dbeafe;\n  font-weight: 600;\n}\n',
        starterCss: '.caixa {\n  \n}\n',
        solutionCss: '.caixa { box-sizing: border-box; width: 240px; }',
        hints: ['Per defecte, l’amplada que indiques només compta el contingut: l’espai interior i la vora se sumen per fora.', 'Pots calcular quin ample de contingut dona 240px en total, o canviar què compta l’amplada.', 'Fes servir width amb box-sizing: border-box, o bé un width més petit.'],
        checks: [
            { type: 'rect', selector: '.caixa', edges: ['width'], tolerance: 1.5, label: 'La caixa mesura exactament 240px d’ample en total' }
        ]
    },
    {
        id: 'zebra', title: 'Llista zebrada', level: 2, height: 260,
        statement: 'Pinta les files parells de la llista amb el fons #e0f2fe. Les senars no s’han de tocar i no pots afegir cap classe a l’HTML.',
        html: '<ul class="llista">\n  <li>Poma</li>\n  <li>Pera</li>\n  <li>Taronja</li>\n  <li>Plàtan</li>\n  <li>Raïm</li>\n  <li>Maduixa</li>\n</ul>',
        baseCss: '.llista {\n  list-style: none;\n  margin: 0;\n  padding: 0;\n  border: 1px solid #cbd5e1;\n  border-radius: 8px;\n  overflow: hidden;\n}\n.llista li { padding: 10px 14px; }\n',
        starterCss: '.llista li {\n  \n}\n',
        solutionCss: '.llista li:nth-child(even) { background: #e0f2fe; }',
        hints: ['Com que no pots afegir classes, has de seleccionar les files segons la seva posició.', 'Hi ha una pseudoclasse que tria elements pel seu lloc entre germans, i accepta paraules clau com «odd» i «even» (senar i parell).', 'Fes servir li:nth-child(even) amb background.'],
        checks: [
            { type: 'style', selector: '.llista li:nth-child(even)', props: ['background-color'], label: 'Les files parells tenen el fons blau clar #e0f2fe' },
            { type: 'style', selector: '.llista li:nth-child(odd)', props: ['background-color'], label: 'Les files senars queden sense color de fons' }
        ]
    },
    {
        id: 'enllacos', title: 'Només els enllaços del menú', level: 2, height: 120,
        statement: 'Els enllaços de dins del menú han de perdre el subratllat i veure’s en negreta. L’enllaç del paràgraf de sota ha de conservar el subratllat i el gruix normal.',
        html: '<nav class="menu">\n  <a href="#">Inici</a>\n  <a href="#">Blog</a>\n  <a href="#">Contacte</a>\n</nav>\n<p>Més informació a la <a href="#">pàgina d’ajuda</a>.</p>',
        baseCss: '.menu {\n  display: flex;\n  gap: 16px;\n  padding: 10px 14px;\n  background: #f1f5f9;\n  border-radius: 8px;\n}\na { color: #1d4ed8; }\np { margin: 12px 0 0; }\n',
        starterCss: '/* Escriu aquí les teves regles */\n',
        solutionCss: 'nav a { text-decoration: none; font-weight: bold; }',
        hints: ['Si canvies tots els enllaços de la pàgina, també afectaràs el del paràgraf. Cal limitar la regla.', 'Un selector descendent (dos selectors separats per un espai) només afecta els elements que són dins d’un altre.', 'Fes servir nav a, amb text-decoration i font-weight.'],
        checks: [
            { type: 'style', selector: 'nav a', props: ['text-decoration-line'], label: 'Els enllaços del menú no estan subratllats' },
            { type: 'custom', test: s => chalAll(s, 'nav a', (a, w) => Number(w.getComputedStyle(a).fontWeight) >= 600), label: 'Els enllaços del menú es veuen en negreta' },
            { type: 'style', selector: 'p a', props: ['text-decoration-line', 'font-weight'], label: 'L’enllaç del paràgraf conserva el subratllat i el gruix normal' }
        ]
    },
    {
        id: 'centrar', title: 'Centra la caixa', level: 2, height: 232,
        statement: 'Col·loca la caixa blava exactament al centre del marc, tant en horitzontal com en vertical.',
        html: '<div class="marc">\n  <div class="caixa">Caixa</div>\n</div>',
        baseCss: '.marc {\n  height: 200px;\n  box-sizing: border-box;\n  border: 2px dashed #94a3b8;\n  border-radius: 8px;\n  background: #f8fafc;\n}\n.caixa {\n  width: 100px;\n  height: 60px;\n  line-height: 60px;\n  text-align: center;\n  font-weight: 600;\n  color: #fff;\n  background: #2563eb;\n  border-radius: 6px;\n}\n',
        starterCss: '.marc {\n  \n}\n',
        solutionCss: '.marc { display: flex; justify-content: center; align-items: center; }',
        hints: ['Centrar és una feina del contenidor: digues al marc com ha de repartir l’espai que li sobra al voltant del seu contingut.', 'Tant flexbox com grid permeten alinear en els dos eixos. N’hi ha un per a cada direcció.', 'Per exemple: display: flex amb justify-content i align-items, tots dos amb el valor center.'],
        checks: [
            { type: 'rect', selector: '.caixa', edges: ['left', 'width'], tolerance: 1.5, label: 'La caixa queda centrada en horitzontal' },
            { type: 'rect', selector: '.caixa', edges: ['top', 'height'], tolerance: 1.5, label: 'La caixa queda centrada en vertical' }
        ]
    },
    {
        id: 'columnes', title: 'Tres columnes iguals', level: 2, height: 100,
        statement: 'Col·loca les tres columnes una al costat de l’altra, que es repartissin l’ample per igual i amb 12px de separació entre elles.',
        html: '<div class="fila">\n  <div class="col">1</div>\n  <div class="col">2</div>\n  <div class="col">3</div>\n</div>',
        baseCss: '.col {\n  box-sizing: border-box;\n  padding: 16px 0;\n  text-align: center;\n  font-weight: 600;\n  background: #dbeafe;\n  border: 1px solid #93c5fd;\n  border-radius: 6px;\n}\n',
        starterCss: '.fila {\n  \n}\n',
        solutionCss: '.fila { display: flex; gap: 12px; }\n.col { flex: 1; }',
        hints: ['Ara les columnes s’apilen perquè són caixes de bloc. El contenidor ha de canviar la manera de col·locar els seus fills.', 'Hi ha una propietat per separar els fills d’un contenidor sense marges, i una manera de dir als fills que es repartissin l’espai lliure.', 'Amb flex: display: flex i gap al contenidor, i flex: 1 a les columnes. Amb grid: grid-template-columns amb repeat(3, 1fr).'],
        checks: [
            { type: 'rect', selector: '.col', edges: ['top', 'height'], tolerance: 1.5, label: 'Les tres columnes queden en una sola fila' },
            { type: 'rect', selector: '.col', edges: ['left', 'width'], tolerance: 1.5, label: 'Les columnes tenen la mateixa amplada, amb 12px entre elles' }
        ]
    },
    {
        id: 'pila', title: 'Pila centrada', level: 2, height: 210,
        statement: 'Apila els tres elements en vertical, deixant 10px entre ells, de manera que cadascun quedi centrat en horitzontal dins del marc.',
        html: '<div class="pila">\n  <div class="item">Primer</div>\n  <div class="item">Segon element</div>\n  <div class="item">Tercer</div>\n</div>',
        baseCss: '.pila {\n  padding: 12px;\n  border: 2px dashed #94a3b8;\n  border-radius: 8px;\n}\n.item {\n  padding: 10px 16px;\n  font-weight: 600;\n  background: #dbeafe;\n  border: 1px solid #93c5fd;\n  border-radius: 6px;\n}\n.item:nth-child(1) { width: 120px; }\n.item:nth-child(2) { width: 180px; }\n.item:nth-child(3) { width: 90px; }\n',
        starterCss: '.pila {\n  \n}\n',
        solutionCss: '.pila { display: flex; flex-direction: column; align-items: center; gap: 10px; }',
        hints: ['Els elements ja s’apilen, però queden enganxats a l’esquerra i sense separació.', 'Quan el contenidor és una columna, l’eix principal és el vertical i l’eix transversal és l’horitzontal. Cada eix té la seva propietat d’alineació.', 'Fes servir display: flex, flex-direction: column, align-items: center i gap.'],
        checks: [
            { type: 'rect', selector: '.item', edges: ['left', 'width'], tolerance: 1.5, label: 'Cada element queda centrat en horitzontal' },
            { type: 'rect', selector: '.item', edges: ['top', 'height'], tolerance: 1.5, label: 'Els elements estan apilats amb 10px entre ells' }
        ]
    },
    {
        id: 'etiqueta', title: 'Etiqueta a la cantonada', level: 3, height: 140,
        statement: 'Col·loca l’etiqueta «Nou» a 8px de la vora superior i a 8px de la vora dreta de la targeta, sense que la resta del contingut de la targeta es mogui.',
        html: '<div class="targeta">\n  <span class="etiqueta">Nou</span>\n  <h3 class="titol">Curs de CSS</h3>\n  <p>Aprèn a maquetar pàgines.</p>\n</div>',
        baseCss: '.targeta {\n  max-width: 300px;\n  box-sizing: border-box;\n  padding: 20px;\n  background: #fff;\n  border-radius: 12px;\n  box-shadow: 0 0 0 1px #cbd5e1;\n}\n.etiqueta {\n  padding: 2px 8px;\n  font-size: 12px;\n  font-weight: 700;\n  color: #fff;\n  background: #dc2626;\n  border-radius: 999px;\n}\n.titol { margin: 0 0 6px; font-size: 17px; }\n.targeta p { margin: 0; }\n',
        starterCss: '.targeta {\n  \n}\n\n.etiqueta {\n  \n}\n',
        solutionCss: '.targeta { position: relative; }\n.etiqueta { position: absolute; top: 8px; right: 8px; }',
        hints: ['Ara l’etiqueta empeny el títol cap avall perquè forma part del flux normal. Cal treure-la del flux.', 'Un element tret del flux es col·loca respecte del primer avantpassat que estigui posicionat. Pensa quin element ha de fer aquest paper.', 'La targeta necessita position: relative i l’etiqueta position: absolute amb top i right.'],
        checks: [
            { type: 'rect', selector: '.etiqueta', edges: ['left', 'top', 'width', 'height'], tolerance: 1.5, label: 'L’etiqueta queda a 8px de dalt i a 8px de la dreta de la targeta' },
            { type: 'rect', selector: '.titol, .targeta p', edges: ['left', 'top', 'width', 'height'], tolerance: 1.5, label: 'El títol i el text de la targeta no s’han mogut' }
        ]
    },
    {
        id: 'menu', title: 'Menú repartit', level: 3, height: 100,
        statement: 'Col·loca el logo a l’extrem esquerre de la barra i els tres enllaços junts a l’extrem dret, separats 16px entre ells. Tot ha de quedar centrat en vertical dins de la barra.',
        html: '<nav class="menu">\n  <strong class="logo">Marca</strong>\n  <div class="enllacos">\n    <a href="#">Inici</a>\n    <a href="#">Blog</a>\n    <a href="#">Contacte</a>\n  </div>\n</nav>',
        baseCss: '.menu {\n  box-sizing: border-box;\n  height: 64px;\n  padding: 0 16px;\n  color: #fff;\n  background: #17263c;\n  border-radius: 8px;\n}\n.logo { font-size: 18px; }\n.enllacos { display: flex; }\n.enllacos a { color: #e5edf8; text-decoration: none; }\n',
        starterCss: '.menu {\n  \n}\n\n.enllacos {\n  \n}\n',
        solutionCss: '.menu { display: flex; justify-content: space-between; align-items: center; }\n.enllacos { gap: 16px; }',
        hints: ['La barra té dos fills: el logo i el grup d’enllaços. Cal que es col·loquin en fila i que el sobrant quedi entremig.', 'Una propietat reparteix l’espai lliure entre els fills en l’eix principal, i una altra els alinea en l’eix transversal. Els enllaços ja estan en fila dins del seu grup: només cal separar-los.', 'Fes servir display: flex amb justify-content: space-between i align-items: center a la barra, i gap als enllaços.'],
        checks: [
            { type: 'rect', selector: '.logo', edges: ['left'], tolerance: 1.5, label: 'El logo queda a l’extrem esquerre' },
            { type: 'rect', selector: '.enllacos a', edges: ['left', 'width'], tolerance: 1.5, label: 'Els enllaços queden junts a l’extrem dret, separats 16px' },
            { type: 'rect', selector: '.logo, .enllacos a', edges: ['centerY'], tolerance: 1.5, label: 'Tot queda centrat en vertical dins de la barra' }
        ]
    },
    {
        id: 'peu', title: 'Peu a baix', level: 3, height: 290,
        statement: 'La pàgina fa 260px d’alt. Fes que el peu quedi enganxat a la vora inferior i que el contingut principal ocupi tot l’espai que queda entre la capçalera i el peu.',
        html: '<div class="pagina">\n  <header>Capçalera</header>\n  <main>Contingut principal</main>\n  <footer>Peu de pàgina</footer>\n</div>',
        baseCss: '.pagina {\n  box-sizing: border-box;\n  height: 260px;\n  border: 2px solid #17263c;\n  border-radius: 8px;\n}\nheader, footer {\n  padding: 12px 16px;\n  color: #fff;\n  background: #17263c;\n}\nmain {\n  padding: 12px 16px;\n  background: #e0f2fe;\n}\n',
        starterCss: '.pagina {\n  \n}\n\nmain {\n  \n}\n',
        solutionCss: '.pagina { display: flex; flex-direction: column; }\nmain { flex: 1; }',
        hints: ['La pàgina té una alçada fixa, però el seu contingut no l’omple. Ara mateix, qui hauria d’absorbir l’espai que sobra?', 'En un contenidor en columna, un fill pot rebre tot l’espai lliure en l’eix principal. Els altres fills mantenen la seva mida.', 'Fes servir display: flex i flex-direction: column a la pàgina, i flex: 1 al main (o grid-template-rows amb auto 1fr auto).'],
        checks: [
            { type: 'rect', selector: 'footer', edges: ['left', 'width', 'top', 'height'], tolerance: 1.5, label: 'El peu queda enganxat a la vora inferior de la pàgina' },
            { type: 'rect', selector: 'main', edges: ['left', 'width', 'top', 'height'], tolerance: 1.5, label: 'El contingut principal omple l’espai entre capçalera i peu' }
        ]
    },
    {
        id: 'fills', title: 'Només els fills directes', level: 1, height: 190,
        statement: 'Pinta de color #dc2626 i subratlla només els títols h2 que són fills directes del bloc amb identificador «base». L’h2 de dins de la secció i el del segon bloc han de quedar com estan.',
        html: '<div id="base">\n  <h2>Títol directe</h2>\n  <section>\n    <h2>Títol dins de la secció</h2>\n  </section>\n</div>\n<div class="altre">\n  <h2>Títol d’un altre bloc</h2>\n</div>',
        baseCss: 'h2 {\n  margin: 0 0 6px;\n  font-size: 16px;\n  color: #17263c;\n  text-decoration: none;\n}\nsection { margin-left: 16px; }\n.altre { margin-top: 8px; }\n',
        starterCss: '/* Escriu aquí les teves regles */\n',
        solutionCss: '#base > h2 { color: #dc2626; text-decoration: underline; }',
        hints: ['Cal un selector que identifiqui el bloc pel seu id i que arribi només als fills immediats, no als néts.', 'L’identificador s’escriu amb # davant del nom. El caràcter > entre dos selectors tria només els fills directes; amb un espai també hi entrarien els descendents més profunds.', 'Fes servir #base > h2 amb color i text-decoration.'],
        checks: [
            { type: 'style', selector: '#base > h2', props: ['color', 'text-decoration-line'], label: 'L’h2 fill directe de #base és vermell #dc2626 i subratllat' },
            { type: 'style', selector: 'section h2, .altre h2', props: ['color', 'text-decoration-line'], label: 'Els altres h2 no han canviat' }
        ]
    },
    {
        id: 'retall', title: 'Text retallat amb punts suspensius', level: 1, height: 90,
        statement: 'El títol és massa llarg per a la seva caixa de 240px. Fes que es mostri en una sola línia, que el que sobra quedi amagat i que al final aparegui «…».',
        html: '<p class="titol-llarg">Curs complet de CSS: de zero fins a dominar el disseny web modern</p>',
        baseCss: '.titol-llarg {\n  box-sizing: border-box;\n  width: 240px;\n  margin: 0;\n  padding: 4px 8px;\n  border: 1px solid #cbd5e1;\n  font-weight: 600;\n}\n',
        starterCss: '.titol-llarg {\n  \n}\n',
        solutionCss: '.titol-llarg { white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }',
        hints: ['Per defecte el text fa salts de línia quan no hi cap. Primer cal impedir-ho.', 'Són tres propietats que treballen juntes: una per no fer salts de línia, una per amagar el que sobrepassa la caixa i una per indicar com es marca el tall.', 'Fes servir white-space: nowrap, overflow: hidden i text-overflow: ellipsis.'],
        checks: [
            { type: 'style', selector: '.titol-llarg', props: ['white-space'], label: 'El text no fa salts de línia' },
            { type: 'style', selector: '.titol-llarg', props: ['overflow-x', 'overflow-y'], label: 'El que sobrepassa la caixa queda amagat' },
            { type: 'style', selector: '.titol-llarg', props: ['text-overflow'], label: 'El tall es marca amb punts suspensius' },
            { type: 'rect', selector: '.titol-llarg', edges: ['width', 'height'], tolerance: 1.5, label: 'La caixa es manté en una sola línia de 240px d’ample' }
        ]
    },
    {
        id: 'visibilitat', title: 'Etiquetes en línia i element amagat', level: 1, height: 150,
        statement: 'Les tres etiquetes han de mesurar 70px d’ample (vora inclosa) i seguir una al costat de l’altra. A més, el paràgraf «secret» ha de desaparèixer del tot, sense deixar-hi cap espai buit.',
        html: '<div class="etiquetes">\n  <span class="tag">HTML</span>\n  <span class="tag">CSS</span>\n  <span class="tag">JS</span>\n</div>\n<p class="secret">Aquest text s’ha d’amagar.</p>\n<p class="final">Aquest paràgraf ha de pujar.</p>',
        baseCss: '.tag {\n  box-sizing: border-box;\n  padding: 6px 0;\n  text-align: center;\n  font-weight: 600;\n  background: #dbeafe;\n  border: 1px solid #93c5fd;\n  border-radius: 6px;\n}\np { margin: 12px 0 0; }\n',
        starterCss: '.tag {\n  \n}\n\n.secret {\n  \n}\n',
        solutionCss: '.tag { display: inline-block; width: 70px; }\n.secret { display: none; }',
        hints: ['Els elements en línia (com span) ignoren l’amplada i l’alçada que els donis.', 'Hi ha un valor de display que es col·loca en línia però deixa definir mides, i un altre que treu l’element del flux perquè no ocupi espai.', 'Fes servir display: inline-block amb width: 70px a les etiquetes, i display: none al paràgraf secret.'],
        checks: [
            { type: 'rect', selector: '.tag', edges: ['left', 'top', 'width', 'height'], tolerance: 1.5, label: 'Les etiquetes mesuren 70px d’ample i van una al costat de l’altra' },
            { type: 'style', selector: '.secret', props: ['display'], label: 'El paràgraf secret està amagat' },
            { type: 'rect', selector: '.final', edges: ['top'], tolerance: 1.5, label: 'El paràgraf final puja a ocupar l’espai de l’amagat' }
        ]
    },
    {
        id: 'colors', title: 'Un blau, tres formats', level: 1, height: 90,
        statement: 'Pinta l’avís amb el blau pur (to 240, saturació 100% i lluminositat 50%) al text i a la vora esquerra. El fons ha de ser aquest mateix blau amb una opacitat del 10%.',
        html: '<div class="avis">La còpia de seguretat s’ha fet correctament.</div>',
        baseCss: '.avis {\n  padding: 12px 14px;\n  border-left: 4px solid;\n  border-radius: 6px;\n  font-weight: 600;\n}\n',
        starterCss: '.avis {\n  \n}\n',
        solutionCss: '.avis { color: hsl(240, 100%, 50%); border-left-color: hsl(240, 100%, 50%); background: hsla(240, 100%, 50%, 0.1); }',
        hints: ['El color dels tres llocs és el mateix, però el fons ha de ser transparent en part.', 'Pots escriure el blau pur en HSL, en RGB o en hexadecimal: el resultat és el mateix. Per a la transparència necessites un format amb canal alfa.', 'Per exemple: color i border-left-color amb hsl(240, 100%, 50%), i el fons amb rgba(0, 0, 255, 0.1).'],
        checks: [
            { type: 'style', selector: '.avis', props: ['color'], label: 'El text és blau pur' },
            { type: 'style', selector: '.avis', props: ['border-left-color'], label: 'La vora esquerra és del mateix blau' },
            { type: 'style', selector: '.avis', props: ['background-color'], label: 'El fons és el mateix blau amb un 10% d’opacitat' }
        ]
    },
    {
        id: 'autocentrat', title: 'Autocentrat', level: 2, height: 130,
        statement: 'Fes que el bloc no superi mai els 220px d’ample i que quedi centrat horitzontalment dins de la pàgina, sense fer servir flex ni grid.',
        html: '<main class="pagina">\n  <h2>Bloc de blog</h2>\n  <p>Text amb l’amplada limitada.</p>\n</main>',
        baseCss: '.pagina {\n  box-sizing: border-box;\n  padding: 10px 15px;\n  background: #e0f2fe;\n  border-radius: 8px;\n}\n.pagina h2 { margin: 0 0 6px; font-size: 17px; }\n.pagina p { margin: 0; }\n',
        starterCss: '.pagina {\n  \n}\n',
        solutionCss: '.pagina { max-width: 220px; margin: 0 auto; }',
        hints: ['Una caixa de bloc ocupa tot l’ample disponible. Primer cal limitar-li la mida.', 'Quan una caixa té una amplada definida, els marges laterals automàtics es reparteixen l’espai que sobra a banda i banda.', 'Fes servir max-width: 220px i margin: 0 auto (o margin: auto).'],
        checks: [
            { type: 'rect', selector: '.pagina', edges: ['width'], tolerance: 1.5, label: 'El bloc no passa de 220px d’ample' },
            { type: 'rect', selector: '.pagina', edges: ['left'], tolerance: 1.5, label: 'El bloc queda centrat en horitzontal' }
        ]
    },
    {
        id: 'variables', title: 'Una variable per al color', level: 2, height: 190,
        statement: 'Defineix dins de :root la variable --principal amb el valor #2563eb. Fes-la servir (amb var) com a fons del botó, com a color del títol i com a color de la vora de la caixa.',
        html: '<button class="btn" type="button">Desa</button>\n<h3 class="titol">Panell</h3>\n<div class="caixa">Contingut</div>',
        baseCss: '.btn {\n  padding: 8px 16px;\n  font: 600 14px system-ui, sans-serif;\n  color: #fff;\n  background: #94a3b8;\n  border: none;\n  border-radius: 6px;\n}\n.titol { margin: 14px 0 8px; font-size: 18px; color: #475569; }\n.caixa {\n  padding: 10px;\n  border: 2px solid #94a3b8;\n  border-radius: 6px;\n}\n',
        starterCss: ':root {\n  \n}\n',
        solutionCss: ':root { --principal: #2563eb; }\n.btn { background: var(--principal); }\n.titol { color: var(--principal); }\n.caixa { border-color: var(--principal); }',
        hints: ['Una variable CSS és un nom que comença amb dos guions i que guarda un valor perquè el puguis reutilitzar.', 'Es defineix dins de :root perquè sigui global i es llegeix amb la funció var() posant-hi el nom entre parèntesis.', 'Escriu --principal: #2563eb; dins de :root, i després background: var(--principal), color: var(--principal) i border-color: var(--principal).'],
        checks: [
            { type: 'custom', test: (s, t) => chalRootVar(s, '--principal') !== '' && chalRootVar(s, '--principal') === chalRootVar(t, '--principal'), label: 'La variable --principal està definida a :root amb el valor #2563eb' },
            { type: 'style', selector: '.btn', props: ['background-color'], label: 'El botó té el fons blau' },
            { type: 'style', selector: '.titol', props: ['color'], label: 'El títol és blau' },
            { type: 'style', selector: '.caixa', props: CHAL_FOUR('border-{}-color'), label: 'La vora de la caixa és blava' },
            { type: 'custom', test: s => chalUsesVar(s, '--principal', [['.btn', 'background-color'], ['.titol', 'color'], ['.caixa', 'border-top-color']]), label: 'Els tres elements fan servir la variable (si en canvies el valor, tots tres canvien)' }
        ]
    },
    {
        id: 'pseudoelement', title: 'Marca davant de cada tasca', level: 2, height: 150,
        statement: 'Sense tocar l’HTML, afegeix davant del text de cada tasca la marca «✔ » (el símbol i un espai), de color #16a34a i en negreta.',
        html: '<ul class="tasques">\n  <li>Comprar pa</li>\n  <li>Pagar la factura</li>\n  <li>Trucar a l’avi</li>\n</ul>',
        baseCss: '.tasques {\n  list-style: none;\n  margin: 0;\n  padding: 0;\n}\n.tasques li { padding: 5px 0; }\n',
        starterCss: '.tasques li {\n  \n}\n',
        solutionCss: '.tasques li::before { content: "✔ "; color: #16a34a; font-weight: bold; }',
        hints: ['El contingut que apareix sense estar escrit a l’HTML el crea un pseudoelement.', 'Hi ha un pseudoelement que s’insereix just abans del contingut d’un element, i només es veu si té la propietat content.', 'Fes servir li::before amb content: "✔ ", color i font-weight.'],
        checks: [
            { type: 'custom', test: (s, t) => chalPseudo(s, t, '.tasques li', '::before', ['content']), label: 'Cada tasca té la marca «✔ » davant del text' },
            { type: 'custom', test: (s, t) => chalPseudo(s, t, '.tasques li', '::before', ['color', 'font-weight']), label: 'La marca és verda i en negreta' }
        ]
    },
    {
        id: 'vintage', title: 'Foto estil vintage', level: 2, height: 210,
        statement: 'Dona a la foto un marc vintage: 16px d’espai interior, fons linear-gradient(-15deg, #faf7e3, #d7ca99), cantonades arrodonides amb 16px i una ombra box-shadow: 0 5px 15px 2px rgba(0, 0, 0, 0.2).',
        html: '<div class="foto">\n  <div class="imatge"></div>\n  <p>Platja, 1978</p>\n</div>',
        baseCss: '.foto {\n  box-sizing: border-box;\n  width: 200px;\n  margin: 8px;\n}\n.imatge {\n  height: 90px;\n  background: #94a3b8;\n}\n.foto p {\n  margin: 10px 0 0;\n  text-align: center;\n  font-weight: 600;\n}\n',
        starterCss: '.foto {\n  \n}\n',
        solutionCss: '.foto { padding: 16px; background: linear-gradient(-15deg, #faf7e3, #d7ca99); border-radius: 16px; box-shadow: 0 5px 15px 2px rgba(0, 0, 0, 0.2); }',
        hints: ['Són quatre detalls al contenidor de la foto: l’espai interior, el fons, la forma de les cantonades i l’ombra.', 'El fons degradat no és un color sinó una imatge de fons: es fa amb la funció linear-gradient(). L’ombra té desplaçament horitzontal, vertical, difuminat, extensió i color.', 'Fes servir padding, background amb linear-gradient, border-radius i box-shadow.'],
        checks: [
            { type: 'style', selector: '.foto', props: CHAL_FOUR('padding-{}'), label: 'El marc té 16px d’espai interior' },
            { type: 'custom', test: (s, t) => chalGradient(s, '.foto') === chalGradient(t, '.foto'), label: 'El fons és el degradat vintage' },
            { type: 'style', selector: '.foto', props: CHAL_CORNERS, label: 'Les cantonades estan arrodonides 16px' },
            { type: 'style', selector: '.foto', props: ['box-shadow'], label: 'El marc té l’ombra indicada' },
            { type: 'rect', selector: '.imatge, .foto p', edges: ['left', 'top', 'width', 'height'], tolerance: 1.5, label: 'La imatge i el peu de foto queden col·locats dins del marc' }
        ]
    },
    {
        id: 'capes', title: 'Capes i opacitat', level: 3, height: 170,
        statement: 'Les tres caixes se superposen. Fes que la B quedi per sobre de les altres, l’A al mig i la C a sota de tot, i que la C sigui semitransparent (opacity 0.5).',
        html: '<div class="escena">\n  <div class="capa a">A</div>\n  <div class="capa b">B</div>\n  <div class="capa c">C</div>\n</div>',
        baseCss: '.escena {\n  position: relative;\n  height: 150px;\n}\n.capa {\n  position: absolute;\n  box-sizing: border-box;\n  width: 100px;\n  height: 80px;\n  padding: 6px 10px;\n  font-weight: 700;\n  color: #fff;\n  border-radius: 6px;\n}\n.a { left: 0; top: 0; background: #2563eb; }\n.b { left: 60px; top: 30px; background: #dc2626; }\n.c { left: 0; top: 50px; background: #16a34a; }\n',
        starterCss: '.a {\n  \n}\n\n.b {\n  \n}\n\n.c {\n  \n}\n',
        solutionCss: '.a { z-index: 2; }\n.b { z-index: 3; }\n.c { z-index: 1; opacity: 0.5; }',
        hints: ['Per defecte, quan dues caixes posicionades es toquen, la que està escrita més tard a l’HTML es pinta per sobre.', 'La propietat que indica la profunditat d’una caixa posicionada és z-index: com més gran, més a sobre. La transparència té la seva pròpia propietat, amb valors entre 0 i 1.', 'Dona z-index: 3 a la B, 2 a l’A i 1 a la C, i opacity: 0.5 a la C.'],
        checks: [
            { type: 'custom', test: (s, t) => chalStackOrder(s, '.capa') !== '' && chalStackOrder(s, '.capa') === chalStackOrder(t, '.capa'), label: 'L’ordre de les capes és B a dalt, A al mig i C a baix' },
            { type: 'style', selector: '.c', props: ['opacity'], label: 'La caixa C és semitransparent' },
            { type: 'style', selector: '.a, .b', props: ['opacity'], label: 'Les caixes A i B continuen opaques' }
        ]
    },
    {
        id: 'maqueta', title: 'Maqueta de pàgina amb grid', level: 3, height: 250,
        statement: 'Maqueta la pàgina amb grid: dues columnes (el menú fa 100px d’ample i el contingut ocupa la resta), 8px de separació entre caixes, i la capçalera i el peu ocupant les dues columnes.',
        html: '<div class="pagina">\n  <header>Capçalera</header>\n  <nav>Menú</nav>\n  <main>Contingut</main>\n  <footer>Peu</footer>\n</div>',
        baseCss: 'header, nav, main, footer {\n  box-sizing: border-box;\n  padding: 12px;\n  border-radius: 6px;\n  font-weight: 600;\n}\nheader, footer { color: #fff; background: #17263c; }\nnav { background: #fde68a; }\nmain { min-height: 90px; background: #e0f2fe; }\n',
        starterCss: '.pagina {\n  \n}\n\nheader, footer {\n  \n}\n',
        solutionCss: '.pagina { display: grid; grid-template-columns: 100px 1fr; gap: 8px; }\nheader, footer { grid-column: 1 / -1; }',
        hints: ['Aquesta maqueta té files i columnes alhora, així que grid és l’eina més natural.', 'El contenidor defineix les columnes i la separació; després, els elements que han d’ocupar més d’una columna es col·loquen indicant de quina línia a quina línia van.', 'Fes servir display: grid, grid-template-columns: 100px 1fr i gap: 8px al contenidor, i grid-column: 1 / -1 a la capçalera i al peu.'],
        checks: [
            { type: 'rect', selector: 'header, footer', edges: ['left', 'top', 'width', 'height'], tolerance: 1.5, label: 'La capçalera i el peu ocupen les dues columnes' },
            { type: 'rect', selector: 'nav', edges: ['left', 'top', 'width', 'height'], tolerance: 1.5, label: 'El menú ocupa la columna esquerra de 100px' },
            { type: 'rect', selector: 'main', edges: ['left', 'top', 'width', 'height'], tolerance: 1.5, label: 'El contingut ocupa la resta de l’ample, amb 8px de separació' }
        ]
    },
    {
        id: 'taula', title: 'Taula de dades', level: 3, height: 190,
        statement: 'Dona estil a la taula. Les cel·les no han de tenir separació entre elles. La capçalera ha de tenir el fons #17263c, el text blanc i alineat a l’esquerra. Totes les cel·les, 8px a dalt i a baix i 12px als costats d’espai interior, i una línia inferior contínua d’1px de color #cbd5e1. Les files parells del cos tenen el fons #f1f5f9.',
        html: '<table class="dades">\n  <thead>\n    <tr><th>Mòdul</th><th>Hores</th></tr>\n  </thead>\n  <tbody>\n    <tr><td>Llenguatge de marques</td><td>96</td></tr>\n    <tr><td>Programació</td><td>224</td></tr>\n    <tr><td>Bases de dades</td><td>160</td></tr>\n    <tr><td>Entorns de desenvolupament</td><td>96</td></tr>\n  </tbody>\n</table>',
        baseCss: '.dades {\n  width: 100%;\n  font-size: 14px;\n}\n',
        starterCss: '.dades {\n  \n}\n',
        solutionCss: '.dades { border-collapse: collapse; }\n.dades th { background: #17263c; color: #fff; text-align: left; }\n.dades th, .dades td { padding: 8px 12px; border-bottom: 1px solid #cbd5e1; }\n.dades tbody tr:nth-child(even) { background: #f1f5f9; }',
        hints: ['Una taula té una separació per defecte entre cel·les i les capçaleres (th) es mostren centrades i en negreta. Cal revisar cada part: taula, capçalera, cel·les i files.', 'Per a les files parells fes servir la pseudoclasse que tria elements segons la seva posició, limitada al cos de la taula perquè no afecti la capçalera.', 'Fes servir border-collapse: collapse a la taula, background, color i text-align als th, padding i border-bottom als th i td, i tbody tr:nth-child(even) amb background.'],
        checks: [
            { type: 'style', selector: '.dades', props: ['border-collapse'], label: 'Les cel·les no tenen separació entre elles' },
            { type: 'style', selector: 'th', props: ['color'], label: 'El text de la capçalera és blanc' },
            { type: 'custom', test: (s, t) => chalTextBoxAll(s, 'th', t), label: 'El text de la capçalera està alineat a l’esquerra' },
            { type: 'style', selector: 'th, td', props: CHAL_FOUR('padding-{}'), label: 'Les cel·les tenen 8px 12px d’espai interior' },
            { type: 'style', selector: 'td', props: ['border-bottom-width', 'border-bottom-style', 'border-bottom-color'], label: 'Les cel·les tenen una línia inferior d’1px de color #cbd5e1' },
            { type: 'custom', test: (s, t) => chalPaintEqual(s, t, 'th, td'), label: 'Els fons són els indicats: capçalera fosca i files parells del cos clares' }
        ]
    },
    {
        id: 'fixa', title: 'Capçalera fixa', level: 3, height: 150,
        statement: 'Fixa la barra a la part superior de la finestra, de vora a vora (a 0px de dalt, de l’esquerra i de la dreta). El contingut ha de començar just a sota de la barra, a 60px de dalt, de manera que no quedi tapat.',
        html: '<header class="barra">Capçalera fixa</header>\n<main class="contingut">\n  <p class="text">Primer paràgraf del contingut.</p>\n  <p>Segon paràgraf del contingut.</p>\n  <p>Tercer paràgraf del contingut.</p>\n</main>',
        baseCss: '.barra {\n  box-sizing: border-box;\n  height: 48px;\n  padding: 0 16px;\n  line-height: 48px;\n  font-weight: 600;\n  color: #fff;\n  background: #17263c;\n}\n.contingut p { margin: 0 0 8px; }\n',
        starterCss: '.barra {\n  \n}\n\n.contingut {\n  \n}\n',
        solutionCss: '.barra { position: fixed; top: 0; left: 0; right: 0; z-index: 10; }\n.contingut { margin-top: 48px; }',
        hints: ['Una barra fixa es treu del flux de la pàgina: això vol dir que deixa de reservar espai i el contingut puja per sota seu.', 'El mode de posicionament que enganxa un element a la finestra és fixed, i es col·loca amb top, left i right. Després cal deixar al contingut l’espai que ocupava la barra.', 'Fes servir position: fixed amb top: 0, left: 0 i right: 0 a la barra (i un z-index perquè quedi a sobre), i un margin-top de 48px al contingut.'],
        checks: [
            { type: 'rect', selector: '.barra', edges: ['left', 'top', 'width', 'height'], tolerance: 1.5, label: 'La barra queda fixada a dalt de tot, de vora a vora' },
            { type: 'rect', selector: '.text', edges: ['top'], tolerance: 1.5, label: 'El contingut comença a 60px de dalt, sense quedar tapat' }
        ]
    },
    {
        id: 'tipografia', title: 'Tipografia del text', level: 1, height: 150,
        statement: 'Fes que el paràgraf es mostri amb una lletra monoespaiada (font-family: "Courier New", Courier, monospace), de 16px de mida i amb una alçada de línia d’1.6 vegades la mida de la lletra.',
        html: '<p class="text">Les plantes d’interior necessiten llum indirecta i un reg moderat. Un bon lloc és a prop d’una finestra.</p>',
        baseCss: '.text {\n  box-sizing: border-box;\n  width: 300px;\n  margin: 0;\n  padding: 8px 12px;\n  background: #f1f5f9;\n  border-radius: 6px;\n}\n',
        starterCss: '.text {\n  \n}\n',
        solutionCss: '.text { font-family: "Courier New", Courier, monospace; font-size: 16px; line-height: 1.6; }',
        hints: ['El text ara es veu amb la lletra per defecte de la pàgina. Són tres propietats de tipografia: la família, la mida i l’espai entre línies.', 'La família s’escriu com una llista separada per comes: primer les fonts que vols i, al final, una família genèrica per si cap no hi és. L’alçada de línia pot ser un número sense unitat, que es multiplica per la mida de la lletra.', 'Fes servir font-family: "Courier New", Courier, monospace, font-size: 16px i line-height: 1.6.'],
        checks: [
            { type: 'custom', test: s => chalFontFamilyEnds(s, '.text', 'monospace'), label: 'La lletra és monoespaiada (la llista de fonts acaba amb monospace)' },
            { type: 'style', selector: '.text', props: ['font-size'], label: 'La mida de la lletra és de 16px' },
            { type: 'style', selector: '.text', props: ['line-height'], label: 'L’alçada de línia és d’1.6 vegades la mida de la lletra' }
        ]
    },
    {
        id: 'relatives', title: 'Mides relatives', level: 1, height: 190,
        statement: 'Sense fer servir píxels: la caixa blava ha de mesurar el 50% de l’ample del marc, i el text gran ha de tenir una mida de 1.5rem i un espai interior de 0.5em. Si el marc o la mida base de la pàgina canvien, tot s’ha d’adaptar.',
        html: '<div class="marc">\n  <div class="meitat">La meitat del marc</div>\n  <p class="gran">Text gran</p>\n</div>',
        baseCss: '.marc {\n  width: 360px;\n  padding: 8px 0;\n  background: #f1f5f9;\n}\n.meitat {\n  box-sizing: border-box;\n  padding: 10px;\n  margin-bottom: 12px;\n  font-weight: 600;\n  background: #bfdbfe;\n}\n.gran {\n  margin: 0;\n  background: #fef3c7;\n}\n',
        starterCss: '.meitat {\n  \n}\n\n.gran {\n  \n}\n',
        solutionCss: '.meitat { width: 50%; }\n.gran { font-size: 1.5rem; padding: 0.5em; }',
        hints: ['Les unitats relatives no tenen un valor fix: depenen d’una altra mida. El percentatge depèn del contenidor i el rem depèn de la lletra de tota la pàgina.', 'L’em depèn de la mida de la lletra de l’element mateix. Per això un espai interior de 0.5em creix o es redueix amb el text.', 'Fes servir width: 50% a la caixa blava, i font-size: 1.5rem i padding: 0.5em al text gran.'],
        checks: [
            { type: 'rect', selector: '.meitat', edges: ['width'], tolerance: 1.5, label: 'La caixa blava ocupa la meitat de l’ample del marc' },
            { type: 'style', selector: '.gran', props: ['font-size'], label: 'El text gran fa 1.5rem (24px)' },
            { type: 'style', selector: '.gran', props: CHAL_FOUR('padding-{}'), label: 'El text gran té un espai interior de 0.5em' },
            { type: 'custom', test: s => chalRelativeSizes(s), label: 'Les mides són relatives: si el marc s’estreny o la lletra base creix, la caixa i el text s’hi adapten' }
        ]
    },
    {
        id: 'especificitat', title: 'La regla que guanya', level: 1, height: 100,
        statement: 'L’enllaç «Ofertes» té la classe destacat i ja hi ha una regla escrita per fer-lo vermell #dc2626 i subratllat, però no es veu. Corregeix-la perquè s’apliqui, sense fer servir !important. Els altres enllaços han de continuar grisos i sense subratllat.',
        html: '<nav id="menu">\n  <a href="#">Inici</a>\n  <a href="#" class="destacat">Ofertes</a>\n  <a href="#">Contacte</a>\n</nav>',
        baseCss: 'nav {\n  display: flex;\n  gap: 16px;\n  padding: 10px 14px;\n  background: #f1f5f9;\n  border-radius: 8px;\n}\n#menu a {\n  color: #64748b;\n  text-decoration: none;\n}\n',
        starterCss: '.destacat {\n  color: #dc2626;\n  text-decoration: underline;\n}\n',
        solutionCss: '#menu .destacat { color: #dc2626; text-decoration: underline; }',
        hints: ['Quan dues regles afecten el mateix element i la mateixa propietat, no guanya la que s’ha escrit més tard: guanya la que té el selector més específic.', 'Un selector d’id pesa més que un de classe, i un de classe pesa més que un d’etiqueta. La regla que ja hi ha al menú fa servir un id.', 'Fes que el teu selector sigui almenys tan específic com #menu a, per exemple #menu .destacat.'],
        checks: [
            { type: 'style', selector: '.destacat', props: ['color', 'text-decoration-line'], label: 'L’enllaç «Ofertes» és vermell #dc2626 i subratllat' },
            { type: 'style', selector: '#menu a:not(.destacat)', props: ['color', 'text-decoration-line'], label: 'Els altres enllaços continuen grisos i sense subratllat' },
            { type: 'custom', test: s => chalNoImportant(s), label: 'No has fet servir !important' }
        ]
    },
    {
        id: 'camp', title: 'Camp de formulari', level: 1, height: 170,
        statement: 'Dona estil als camps de text: 280px d’ample en total, 8px a dalt i a baix i 12px als costats d’espai interior, una vora contínua d’1px de color #94a3b8 i cantonades arrodonides de 6px. El camp desactivat ha de tenir el fons #e2e8f0; l’altre es manté blanc.',
        html: '<form class="formulari">\n  <label>Nom\n    <input class="camp" type="text" placeholder="El teu nom">\n  </label>\n  <label>Codi (no editable)\n    <input class="camp" type="text" value="AX-2045" disabled>\n  </label>\n</form>',
        baseCss: '.formulari label {\n  display: block;\n  margin-bottom: 12px;\n  font-weight: 600;\n}\n.camp {\n  display: block;\n  box-sizing: border-box;\n  margin-top: 4px;\n  font: 14px system-ui, sans-serif;\n  background: #fff;\n}\n',
        starterCss: '.camp {\n  \n}\n\n.camp:disabled {\n  \n}\n',
        solutionCss: '.camp { width: 280px; padding: 8px 12px; border: 1px solid #94a3b8; border-radius: 6px; }\n.camp:disabled { background: #e2e8f0; }',
        hints: ['Tots dos camps comparteixen la mateixa aparença, però el desactivat ha de tenir un fons diferent. Necessites una regla general i una per a l’estat desactivat.', 'Hi ha una pseudoclasse que selecciona només els camps desactivats (amb l’atribut disabled). El camp ja té box-sizing: border-box, així que l’ample comprèn l’espai interior i la vora.', 'Fes servir width, padding, border i border-radius a .camp, i .camp:disabled amb background.'],
        checks: [
            { type: 'rect', selector: '.camp', edges: ['width'], tolerance: 1.5, label: 'Els camps mesuren 280px d’ample' },
            { type: 'style', selector: '.camp', props: CHAL_FOUR('padding-{}'), label: 'L’espai interior és de 8px a dalt i a baix i de 12px als costats' },
            { type: 'style', selector: '.camp', props: [...CHAL_FOUR('border-{}-width'), ...CHAL_FOUR('border-{}-style'), ...CHAL_FOUR('border-{}-color')], label: 'La vora és contínua, d’1px i de color #94a3b8' },
            { type: 'style', selector: '.camp', props: CHAL_CORNERS, label: 'Les cantonades estan arrodonides 6px' },
            { type: 'style', selector: '.camp:disabled', props: ['background-color'], label: 'El camp desactivat té el fons #e2e8f0' },
            { type: 'style', selector: '.camp:enabled', props: ['background-color'], label: 'El camp actiu continua blanc' }
        ]
    },
    {
        id: 'targetes', title: 'Targetes que salten de línia', level: 2, height: 140,
        statement: 'El contenidor fa 360px d’ample. Col·loca les sis targetes en dues files de tres: cada targeta ha de mesurar 112px d’ample i hi ha d’haver 12px de separació entre targetes, tant en horitzontal com en vertical.',
        html: '<div class="llista">\n  <div class="targeta">Targeta 1</div>\n  <div class="targeta">Targeta 2</div>\n  <div class="targeta">Targeta 3</div>\n  <div class="targeta">Targeta 4</div>\n  <div class="targeta">Targeta 5</div>\n  <div class="targeta">Targeta 6</div>\n</div>',
        baseCss: '.llista {\n  width: 360px;\n}\n.targeta {\n  box-sizing: border-box;\n  padding: 12px 0;\n  text-align: center;\n  font-weight: 600;\n  background: #dbeafe;\n  border: 1px solid #93c5fd;\n  border-radius: 6px;\n}\n',
        starterCss: '.llista {\n  \n}\n\n.targeta {\n  \n}\n',
        solutionCss: '.llista { display: flex; flex-wrap: wrap; gap: 12px; }\n.targeta { width: 112px; }',
        hints: ['Perquè les targetes es col·loquin una al costat de l’altra, el contenidor ha de repartir-les en fila. Però sis targetes de 112px no hi caben totes en una sola fila.', 'Un contenidor flex no fa salts de línia si no li ho dius. Hi ha una propietat que permet que els fills passin a la fila següent quan no hi caben, i una altra que separa els fills en les dues direccions.', 'Fes servir display: flex, flex-wrap: wrap i gap: 12px al contenidor, i width: 112px a les targetes.'],
        checks: [
            { type: 'rect', selector: '.targeta', edges: ['top', 'height'], tolerance: 1.5, label: 'Les targetes queden en dues files de tres, separades 12px en vertical' },
            { type: 'rect', selector: '.targeta', edges: ['left', 'width'], tolerance: 1.5, label: 'Cada targeta fa 112px d’ample i hi ha 12px entre targetes en horitzontal' }
        ]
    },
    {
        id: 'fons', title: 'Imatge de fons', level: 2, height: 160,
        statement: 'El bàner té una imatge de fons que ara es repeteix en mosaic. Fes que la imatge ompli tota la caixa (retallant el que sobri), que quedi centrada i que no es repeteixi.',
        html: '<div class="banner"></div>',
        baseCss: '.banner {\n  width: 300px;\n  height: 120px;\n  border-radius: 8px;\n  background-image: url("data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 width=%27200%27 height=%27100%27%3E%3Crect width=%27200%27 height=%27100%27 fill=%27%2338bdf8%27/%3E%3Ccircle cx=%27100%27 cy=%2750%27 r=%2740%27 fill=%27%23f59e0b%27/%3E%3C/svg%3E");\n}\n',
        starterCss: '.banner {\n  \n}\n',
        solutionCss: '.banner { background-size: cover; background-position: center; background-repeat: no-repeat; }',
        hints: ['Ara la imatge es veu a la seva mida original i es repeteix per omplir la caixa. Tres propietats de fons controlen la mida, la posició i la repetició.', 'Hi ha un valor de mida que fa créixer la imatge fins que cobreix tota la caixa, sense deformar-la. La posició i la repetició tenen els seus propis valors, center i no-repeat.', 'Fes servir background-size: cover, background-position: center i background-repeat: no-repeat.'],
        checks: [
            { type: 'style', selector: '.banner', props: ['background-size'], label: 'La imatge ompli tota la caixa (cover)' },
            { type: 'style', selector: '.banner', props: ['background-position'], label: 'La imatge queda centrada' },
            { type: 'style', selector: '.banner', props: ['background-repeat'], label: 'La imatge no es repeteix' },
            { type: 'style', selector: '.banner', props: ['background-image'], label: 'La imatge de fons es manté' }
        ]
    },
    {
        id: 'transicio', title: 'Botó amb transició', level: 2, height: 90, interactive: true,
        statement: 'Quan el ratolí passa per sobre del botó (:hover), el fons ha de passar a #1e40af i el botó ha de pujar 2px (transform: translateY(-2px)). Aquest canvi ha de ser suau, d’una durada de 0.3s. En repòs el botó es veu com ara.',
        html: '<button class="boto" type="button">Envia</button>',
        baseCss: '.boto {\n  padding: 10px 24px;\n  font: 600 14px system-ui, sans-serif;\n  color: #fff;\n  background: #2563eb;\n  border: none;\n  border-radius: 6px;\n  cursor: pointer;\n}\n',
        starterCss: '.boto {\n  \n}\n\n.boto:hover {\n  \n}\n',
        solutionCss: '.boto { transition: all 0.3s; }\n.boto:hover { background: #1e40af; transform: translateY(-2px); }',
        hints: ['Són dues coses diferents: l’aspecte que té el botó quan hi ha el ratolí a sobre, i el fet que el canvi no sigui instantani.', 'L’aspecte del hover es defineix amb la pseudoclasse :hover. La transició es defineix a l’estat normal (no al hover), perquè funcioni en els dos sentits, i indica quines propietats canvien i quant temps triguen.', 'Fes servir .boto:hover amb background i transform, i a .boto una propietat transition amb una durada de 0.3s (per exemple transition: all 0.3s).'],
        checks: [
            { type: 'custom', test: (s, t) => chalStateEqual(s, t, '.boto', '.boto', ['background-color', 'transform']), label: 'Amb el ratolí a sobre, el fons és #1e40af i el botó puja 2px' },
            { type: 'style', selector: '.boto', props: ['background-color', 'transform'], label: 'En repòs, el botó conserva el fons blau i no es mou' },
            { type: 'custom', test: s => chalTransitionOk(s, '.boto', 0.3), label: 'La transició dura 0.3s i afecta el fons i el moviment' }
        ]
    },
    {
        id: 'interruptor', title: 'Interruptor amb checkbox', level: 2, height: 130, interactive: true,
        statement: 'Cada interruptor és un checkbox amagat amb una pista i un cercle. Quan el checkbox està marcat, la pista ha de tenir el fons #22c55e i el cercle s’ha de desplaçar fins a 22px de l’esquerra de la pista. Sense marcar, no ha de canviar res. El primer interruptor ja està marcat.',
        html: '<label class="interruptor">\n  <input type="checkbox" checked>\n  <span class="pista"></span>\n  Wi-Fi\n</label>\n<label class="interruptor">\n  <input type="checkbox">\n  <span class="pista"></span>\n  Bluetooth\n</label>',
        baseCss: '.interruptor {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  margin-bottom: 12px;\n  font-weight: 600;\n}\n.interruptor input {\n  display: none;\n}\n.pista {\n  position: relative;\n  width: 44px;\n  height: 24px;\n  background: #cbd5e1;\n  border-radius: 999px;\n}\n.pista::after {\n  content: "";\n  position: absolute;\n  top: 2px;\n  left: 2px;\n  width: 20px;\n  height: 20px;\n  background: #fff;\n  border-radius: 50%;\n}\n',
        starterCss: '/* Escriu aquí les teves regles */\n',
        solutionCss: '.interruptor:has(:checked) .pista { background: #22c55e; }\n.interruptor:has(:checked) .pista::after { left: 22px; }',
        hints: ['Cal que el CSS detecti quan el checkbox està marcat i canviï la pista i el cercle, que són altres elements.', 'La pseudoclasse :checked indica l’estat del checkbox. Com que el checkbox és dins del label, pots seleccionar el label que el conté amb :has(), o bé fer servir el germà següent amb el combinador +.', 'Per exemple: .interruptor:has(:checked) .pista amb background, i .interruptor:has(:checked) .pista::after amb left: 22px. També val input:checked + .pista.'],
        checks: [
            { type: 'style', selector: '.pista', props: ['background-color'], label: 'La pista és verda #22c55e quan està activat i grisa quan no' },
            { type: 'custom', test: (s, t) => chalKnobEqual(s, t, '.pista'), label: 'El cercle es desplaça fins a 22px només en l’interruptor marcat' }
        ]
    },
    {
        id: 'files-columnes', title: 'De files a columnes', level: 3, height: 210,
        widths: [900, 400], widthLabels: ['Escriptori', 'Mòbil'],
        statement: 'Els tres blocs han de repartir-se l’ample per igual, amb 16px de separació. En pantalles de 768px o més, han d’anar en fila; per sota de 768px, apilats en columna. Fes servir @media amb el punt de canvi de 768px.',
        html: '<div class="fila">\n  <div class="bloc">A</div>\n  <div class="bloc">B</div>\n  <div class="bloc">C</div>\n</div>',
        baseCss: '.bloc {\n  flex: 1 1 0;\n  padding: 16px;\n  text-align: center;\n  font-weight: 600;\n  background: #dbeafe;\n  border: 1px solid #93c5fd;\n  border-radius: 6px;\n}\n',
        starterCss: '.fila {\n  \n}\n',
        solutionCss: '.fila { display: flex; flex-direction: column; gap: 16px; }\n@media (min-width: 768px) {\n  .fila { flex-direction: row; }\n}',
        hints: ['Els blocs ja saben repartir-se l’espai (flex: 1 1 0), però cal un contenidor flex. El que ha de canviar segons la pantalla és la direcció en què es col·loquen.', 'Una direcció de columna apila els fills i una de fila els posa un al costat de l’altre. Amb @media pots canviar la direcció a partir d’una certa amplada de pantalla.', 'Per exemple: .fila amb display: flex, flex-direction: column i gap: 16px, i dins de @media (min-width: 768px) posa flex-direction: row.'],
        checks: [
            { type: 'rect', selector: '.bloc', edges: ['left', 'top', 'width', 'height'], tolerance: 1.5, label: 'En escriptori (900px), els tres blocs van en fila, amb el mateix ample i 16px entre ells' },
            { type: 'rect', selector: '.bloc', edges: ['left', 'top', 'width', 'height'], tolerance: 1.5, width: 400, label: 'En mòbil (400px), els tres blocs estan apilats en columna amb 16px entre ells' }
        ]
    },
    {
        id: 'menu-adaptable', title: 'Menú adaptable', level: 3, height: 90,
        widths: [900, 400], widthLabels: ['Escriptori', 'Mòbil'],
        statement: 'En escriptori només es veuen el logo i els enllaços, i la icona ☰ ha d’estar amagada. En pantalles de 768px o menys, els enllaços s’han d’amagar, la icona ☰ s’ha de veure i l’espai interior lateral de la barra ha de passar de 40px a 25px.',
        html: '<header class="barra">\n  <strong class="logo">Marca</strong>\n  <nav class="enllacos">\n    <a href="#">Inici</a>\n    <a href="#">Blog</a>\n    <a href="#">Contacte</a>\n  </nav>\n  <span class="hamburguesa">☰</span>\n</header>',
        baseCss: '.barra {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  box-sizing: border-box;\n  height: 56px;\n  padding: 0 40px;\n  color: #fff;\n  background: #17263c;\n  border-radius: 8px;\n}\n.enllacos { display: flex; gap: 16px; }\n.enllacos a { color: #e5edf8; text-decoration: none; }\n.hamburguesa { font-size: 24px; }\n',
        starterCss: '.hamburguesa {\n  \n}\n\n@media (max-width: 768px) {\n  \n}\n',
        solutionCss: '.hamburguesa { display: none; }\n@media (max-width: 768px) {\n  .barra { padding: 0 25px; }\n  .enllacos { display: none; }\n  .hamburguesa { display: block; }\n}',
        hints: ['La icona ☰ i els enllaços no han d’estar visibles alhora: en cada mida de pantalla un es veu i l’altre s’amaga. Hi ha un valor de display que fa desaparèixer un element.', 'Amaga la icona per defecte i, dins de @media (max-width: 768px), fes el contrari: amaga els enllaços i torna a mostrar la icona. En aquest bloc també pots canviar l’espai interior de la barra.', 'Fes servir .hamburguesa amb display: none, i dins de @media (max-width: 768px): .barra amb padding: 0 25px, .enllacos amb display: none i .hamburguesa amb display: block.'],
        checks: [
            { type: 'style', selector: '.hamburguesa', props: ['display'], label: 'En escriptori (900px), la icona ☰ està amagada' },
            { type: 'rect', selector: '.logo, .enllacos a', edges: ['left', 'top', 'width', 'height'], tolerance: 1.5, label: 'En escriptori (900px), el logo i els tres enllaços es veuen als extrems de la barra' },
            { type: 'style', selector: '.barra', props: ['padding-left', 'padding-right'], label: 'En escriptori (900px), l’espai interior lateral de la barra és de 40px' },
            { type: 'style', selector: '.enllacos', props: ['display'], width: 400, label: 'En mòbil (400px), els enllaços estan amagats' },
            { type: 'rect', selector: '.hamburguesa', edges: ['left', 'top', 'width', 'height'], tolerance: 1.5, width: 400, label: 'En mòbil (400px), la icona ☰ es veu a la dreta de la barra' },
            { type: 'rect', selector: '.logo', edges: ['left', 'top'], tolerance: 1.5, width: 400, label: 'En mòbil (400px), la barra té 25px d’espai interior als costats' }
        ]
    },
    {
        id: 'fotogrames', title: 'Animació amb fotogrames', level: 3, height: 150,
        statement: 'Fes que el cercle pulsi amb una animació definida amb @keyframes: al 0% i al 100%, transform: scale(1) i opacity: 1; al 50%, transform: scale(1.2) i opacity: 0.6. L’animació dura 2s, es repeteix sense parar (infinite) i va a ritme constant (linear).',
        html: '<div class="cercle"></div>',
        baseCss: '.cercle {\n  width: 80px;\n  height: 80px;\n  margin: 20px;\n  background: #2563eb;\n  border-radius: 50%;\n}\n',
        starterCss: '.cercle {\n  \n}\n',
        solutionCss: '@keyframes pulsar {\n  0% { transform: scale(1); opacity: 1; }\n  50% { transform: scale(1.2); opacity: 0.6; }\n  100% { transform: scale(1); opacity: 1; }\n}\n.cercle { animation: pulsar 2s linear infinite; }',
        hints: ['Una animació té dues parts: els fotogrames, que diuen com és l’element en cada moment, i la regla que els aplica a l’element amb una durada i unes repeticions.', 'Els fotogrames es defineixen amb @keyframes i un nom, amb passos en percentatge (0%, 50%, 100%). Després, la propietat animation indica el nom, la durada, el ritme i el nombre de repeticions.', 'Escriu @keyframes pulsar amb tres passos i aplica .cercle { animation: pulsar 2s linear infinite; }.'],
        checks: [
            { type: 'style', selector: '.cercle', props: ['animation-duration'], label: 'L’animació dura 2s' },
            { type: 'style', selector: '.cercle', props: ['animation-iteration-count'], label: 'L’animació es repeteix sense parar' },
            { type: 'style', selector: '.cercle', props: ['animation-timing-function'], label: 'L’animació va a ritme constant (linear)' },
            { type: 'custom', test: (s, t) => chalAnimationEqual(s, t, '.cercle', [0, 0.25, 0.5, 0.75, 1], ['transform']), label: 'El cercle creix de scale(1) a scale(1.2) a la meitat i torna a scale(1)' },
            { type: 'custom', test: (s, t) => chalAnimationEqual(s, t, '.cercle', [0, 0.25, 0.5, 0.75, 1], ['opacity']), label: 'L’opacitat baixa d’1 a 0.6 a la meitat i torna a 1' }
        ]
    },
    {
        id: 'targeta-reactiva', title: 'Targeta que reacciona', level: 3, height: 200, interactive: true,
        statement: 'Les dues targetes són opcions excloents: cada una conté un radio amagat del mateix grup, de manera que només n’hi pot haver una de triada. Quan la targeta conté el radio marcat, la seva vora ha de ser de color #2563eb, el fons #eff6ff i el títol de color #1d4ed8. La targeta sense marcar no canvia. La primera ja està marcada; fes clic a l’altra per comprovar que el canvi passa d’una a l’altra.',
        html: '<label class="targeta">\n  <input type="radio" name="pla" checked>\n  <span class="titol">Pla bàsic</span>\n  <span>5 GB d’emmagatzematge</span>\n</label>\n<label class="targeta">\n  <input type="radio" name="pla">\n  <span class="titol">Pla pro</span>\n  <span>100 GB d’emmagatzematge</span>\n</label>',
        baseCss: '.targeta {\n  display: block;\n  box-sizing: border-box;\n  width: 240px;\n  margin-bottom: 12px;\n  padding: 14px 16px;\n  background: #fff;\n  border: 2px solid #cbd5e1;\n  border-radius: 10px;\n  cursor: pointer;\n}\n.targeta input { display: none; }\n.titol {\n  display: block;\n  font-weight: 700;\n  color: #17263c;\n}\n',
        starterCss: '/* Escriu aquí les teves regles */\n',
        solutionCss: '.targeta:has(:checked) { border-color: #2563eb; background: #eff6ff; }\n.targeta:has(:checked) .titol { color: #1d4ed8; }',
        hints: ['Aquí l’element que canvia (la targeta) és el pare de l’element que té l’estat (el radio). Els selectors de germans no poden mirar cap amunt.', 'El selector :has() tria un element segons el que conté. Combinat amb :checked, permet seleccionar la targeta que conté un radio marcat. Per canviar el títol, afegeix-lo després com a descendent.', 'Fes servir .targeta:has(:checked) amb border-color i background, i .targeta:has(:checked) .titol amb color.'],
        checks: [
            { type: 'style', selector: '.targeta', props: CHAL_FOUR('border-{}-color'), label: 'La targeta marcada té la vora blava #2563eb i l’altra no canvia' },
            { type: 'style', selector: '.targeta', props: ['background-color'], label: 'La targeta marcada té el fons #eff6ff i l’altra continua blanca' },
            { type: 'style', selector: '.titol', props: ['color'], label: 'El títol de la targeta marcada és #1d4ed8 i l’altre no canvia' }
        ]
    }
];

/* ---------- Check helpers ---------- */
function chalAll(doc, selector, predicate) {
    const win = doc.defaultView;
    const elements = [...doc.querySelectorAll(selector)];
    return elements.length > 0 && elements.every(element => predicate(element, win));
}

function chalIsPill(doc, selector) {
    return chalAll(doc, selector, (element, win) => {
        const height = element.getBoundingClientRect().height;
        const style = win.getComputedStyle(element);
        return CHAL_CORNERS.every(property => {
            const value = style.getPropertyValue(property).trim().split(/\s+/).pop();
            const amount = parseFloat(value);
            if (Number.isNaN(amount)) return false;
            return (value.endsWith('%') ? height * amount / 100 : amount) >= height / 2 - CHAL_TOLERANCE_PX;
        });
    });
}

/* Bounding box of the rendered text itself, so any centring technique counts. */
function chalTextBox(studentDoc, selector, targetDoc) {
    const box = doc => {
        const element = doc.querySelector(selector);
        if (!element) return null;
        const range = doc.createRange();
        range.selectNodeContents(element);
        return range.getBoundingClientRect();
    };
    const student = box(studentDoc);
    const target = box(targetDoc);
    return Boolean(student && target) && Math.abs(student.left - target.left) <= 1.5 && Math.abs(student.width - target.width) <= 1.5;
}

/* Same as chalTextBox, but for every element matching the selector. */
function chalTextBoxAll(studentDoc, selector, targetDoc) {
    const boxes = doc => [...doc.querySelectorAll(selector)].map(element => {
        const range = doc.createRange();
        range.selectNodeContents(element);
        return range.getBoundingClientRect();
    });
    const student = boxes(studentDoc);
    const target = boxes(targetDoc);
    return target.length > 0 && student.length === target.length && target.every((box, index) => Math.abs(student[index].left - box.left) <= 1.5 && Math.abs(student[index].width - box.width) <= 1.5);
}

/* Computed value of a pseudo-element (::before, ::after...) on every matching element. */
function chalPseudo(studentDoc, targetDoc, selector, pseudo, props) {
    const read = doc => [...doc.querySelectorAll(selector)].map(element => {
        const style = doc.defaultView.getComputedStyle(element, pseudo);
        return props.map(prop => style.getPropertyValue(prop).trim());
    });
    const student = read(studentDoc);
    const target = read(targetDoc);
    return target.length > 0 && student.length === target.length && target.every((values, index) => values.every((value, i) => chalStyleEqual(student[index][i], value)));
}

/* Colour actually seen on an element: its own background or the nearest non-transparent ancestor. */
function chalPaint(element, win) {
    for (let node = element; node && node !== element.ownerDocument.body; node = node.parentElement) {
        const color = win.getComputedStyle(node).backgroundColor;
        if (color !== 'rgba(0, 0, 0, 0)' && color !== 'transparent') return color;
    }
    return 'none';
}

function chalPaintEqual(studentDoc, targetDoc, selector) {
    const read = doc => [...doc.querySelectorAll(selector)].map(element => chalPaint(element, doc.defaultView));
    const student = read(studentDoc);
    const target = read(targetDoc);
    return target.length > 0 && student.length === target.length && target.every((color, index) => color === student[index]);
}

/* Value of a custom property on :root (empty string if it is not defined). */
function chalRootVar(doc, name) {
    return doc.defaultView.getComputedStyle(doc.documentElement).getPropertyValue(name).trim().toLowerCase();
}

/* Overrides the variable on :root and checks that every [selector, property] pair follows it. */
function chalUsesVar(doc, name, pairs) {
    const root = doc.documentElement;
    const win = doc.defaultView;
    const probe = 'rgb(1, 2, 3)';
    root.style.setProperty(name, probe);
    try {
        return pairs.every(([selector, prop]) => {
            const element = doc.querySelector(selector);
            return Boolean(element) && win.getComputedStyle(element).getPropertyValue(prop).trim() === probe;
        });
    } finally {
        root.style.removeProperty(name);
    }
}

/* Painting order of positioned siblings: z-index first, then document order. Returns e.g. "c,a,b" (bottom to top). */
function chalStackOrder(doc, selector) {
    const win = doc.defaultView;
    return [...doc.querySelectorAll(selector)]
        .map((element, index) => {
            const style = win.getComputedStyle(element);
            const z = style.position === 'static' || style.zIndex === 'auto' ? 0 : Number(style.zIndex);
            return { name: element.className, z, index };
        })
        .sort((a, b) => a.z - b.z || a.index - b.index)
        .map(item => item.name)
        .join(',');
}

/* Computed background-image with angles reduced to 0-359deg, so -15deg and 345deg compare equal. */
function chalGradient(doc, selector) {
    const element = doc.querySelector(selector);
    if (!element) return '';
    return doc.defaultView.getComputedStyle(element).backgroundImage.replace(/(-?\d*\.?\d+)deg/g, (match, angle) => `${((parseFloat(angle) % 360) + 360) % 360}deg`);
}

/* True when the computed font-family list of the first match ends with the given generic family. */
function chalFontFamilyEnds(doc, selector, generic) {
    const element = doc.querySelector(selector);
    if (!element) return false;
    const list = doc.defaultView.getComputedStyle(element).fontFamily.split(',').map(name => name.trim().replace(/["']/g, '').toLowerCase());
    return list[list.length - 1] === generic;
}

/* Relative sizes: narrows the frame and enlarges the root font, then checks that the 50% box and the rem text follow. */
function chalRelativeSizes(doc) {
    const frame = doc.querySelector('.marc');
    const half = doc.querySelector('.meitat');
    const big = doc.querySelector('.gran');
    if (!frame || !half || !big) return false;
    const win = doc.defaultView;
    frame.style.width = '200px';
    doc.documentElement.style.fontSize = '20px';
    try {
        return Math.abs(half.getBoundingClientRect().width - 100) <= 1 && Math.abs(parseFloat(win.getComputedStyle(big).fontSize) - 30) <= 0.5;
    } finally {
        frame.style.removeProperty('width');
        doc.documentElement.style.removeProperty('font-size');
    }
}

/* True when the student's own style sheet (the third <style>) has no declaration marked !important. */
function chalNoImportant(doc) {
    const sheet = doc.styleSheets[2];
    if (!sheet) return false;
    const scan = rules => [...rules].every(rule => {
        if (rule.cssRules && !rule.style) return scan(rule.cssRules);
        if (!rule.style) return true;
        return [...rule.style].every(prop => rule.style.getPropertyPriority(prop) !== 'important');
    });
    try { return scan(sheet.cssRules); } catch (error) { return false; }
}

/* Transition on resting state: every duration equals `seconds` and the property list is `all` or covers background and transform. */
function chalTransitionOk(doc, selector, seconds) {
    const element = doc.querySelector(selector);
    if (!element) return false;
    const style = doc.defaultView.getComputedStyle(element);
    const durations = style.transitionDuration.split(',').map(value => parseFloat(value));
    const props = style.transitionProperty.split(',').map(value => value.trim());
    const covers = props.includes('all') || (props.some(prop => prop === 'background' || prop === 'background-color') && props.includes('transform'));
    return covers && durations.every(value => Math.abs(value - seconds) < 0.001);
}

/* Horizontal position of the ::after knob inside each switch track, counting left and translateX. */
function chalKnobOffsets(doc, selector) {
    const win = doc.defaultView;
    return [...doc.querySelectorAll(selector)].map(track => {
        const knob = win.getComputedStyle(track, '::after');
        const shift = /^matrix\(/.test(knob.transform) ? parseFloat(knob.transform.slice(7).split(',')[4]) : 0;
        return (parseFloat(knob.left) || 0) + shift;
    });
}

function chalKnobEqual(studentDoc, targetDoc, selector) {
    const student = chalKnobOffsets(studentDoc, selector);
    const target = chalKnobOffsets(targetDoc, selector);
    return target.length > 0 && student.length === target.length && target.every((value, index) => Math.abs(student[index] - value) <= 1);
}

/* Computed values that `readSelector` elements get while `stateSelector` elements are in a state such as
   :hover, which a static preview cannot trigger. Every rule that mentions the pseudo-class is copied with a
   class in its place, the class is set on the state elements and the computed style is read. */
function chalStateValues(doc, stateSelector, readSelector, props, pseudo = ':hover') {
    const win = doc.defaultView;
    const marker = 'chal-forced-state';
    const copies = [];
    const walk = rules => [...rules].forEach(rule => {
        if (rule.cssRules && rule.conditionText !== undefined) {
            if (!rule.media || win.matchMedia(rule.conditionText).matches) walk(rule.cssRules);
        } else if (rule.selectorText?.includes(pseudo)) {
            copies.push(`${rule.selectorText.split(pseudo).join('.' + marker)} { ${rule.style.cssText} }`);
        }
    });
    [...doc.styleSheets].forEach(sheet => { try { walk(sheet.cssRules); } catch (error) { /* unreadable sheet */ } });
    const style = doc.createElement('style');
    // Transitions are switched off so the final value is read at once.
    style.textContent = `*, *::before, *::after { transition: none !important; animation: none !important; }\n${copies.join('\n')}`;
    doc.head.append(style);
    const forced = [...doc.querySelectorAll(stateSelector)];
    forced.forEach(element => element.classList.add(marker));
    try {
        return [...doc.querySelectorAll(readSelector)].map(element => {
            const computed = win.getComputedStyle(element);
            return props.map(prop => computed.getPropertyValue(prop).trim());
        });
    } finally {
        forced.forEach(element => element.classList.remove(marker));
        doc.body.getBoundingClientRect(); // flush while transitions are still off, so none starts back towards the resting value
        style.remove();
    }
}

/* True when the state values are the same in both documents and differ from the resting values where the target's do. */
function chalStateEqual(studentDoc, targetDoc, stateSelector, readSelector, props, pseudo = ':hover') {
    const student = chalStateValues(studentDoc, stateSelector, readSelector, props, pseudo);
    const target = chalStateValues(targetDoc, stateSelector, readSelector, props, pseudo);
    return target.length > 0 && student.length === target.length && target.every((values, index) => values.every((value, i) => chalStyleEqual(student[index][i], value)));
}

/* Computed values of the first matching element at given moments (0 to 1) of its first CSS animation.
   Returns null when the element has no running animation. */
function chalAnimationSamples(doc, selector, fractions, props) {
    const element = doc.querySelector(selector);
    const animation = element?.getAnimations?.()[0];
    if (!animation) return null;
    const timing = animation.effect.getComputedTiming();
    const duration = Number(timing.duration) || 0;
    if (!duration) return null;
    const before = animation.currentTime;
    const wasRunning = animation.playState === 'running';
    animation.pause();
    try {
        return fractions.map(fraction => {
            animation.currentTime = (Number(timing.delay) || 0) + duration * Math.min(fraction, 0.9999);
            const computed = doc.defaultView.getComputedStyle(element);
            return props.map(prop => computed.getPropertyValue(prop).trim());
        });
    } finally {
        animation.currentTime = before;
        if (wasRunning) animation.play();
    }
}

/* Numbers inside two computed values (matrix(), rgb(), px...) compared with a tolerance. */
function chalNumbersClose(a, b, tolerance = 0.02) {
    const shape = value => value.replace(/-?\d*\.?\d+(?:e-?\d+)?/g, '#');
    const numbers = value => (value.match(/-?\d*\.?\d+(?:e-?\d+)?/g) || []).map(Number);
    if (shape(a) !== shape(b)) return false;
    const first = numbers(a), second = numbers(b);
    return first.every((number, index) => Math.abs(number - second[index]) <= tolerance * Math.max(1, Math.abs(second[index])));
}

function chalAnimationEqual(studentDoc, targetDoc, selector, fractions, props) {
    const student = chalAnimationSamples(studentDoc, selector, fractions, props);
    const target = chalAnimationSamples(targetDoc, selector, fractions, props);
    return Boolean(student && target) && target.every((values, index) => values.every((value, i) => chalNumbersClose(student[index][i], value)));
}

/* Off-screen copies of the student and target documents at exact viewport widths, for checks on @media rules.
   Returns { get(width) -> { student, target }, dispose() }. */
async function chalSizedDocs(challenge, studentCss, widths) {
    const pairs = new Map();
    if (!widths.length) return { get: width => pairs.get(width), dispose() {} };
    const host = document.createElement('div');
    host.setAttribute('aria-hidden', 'true');
    host.inert = true;
    host.style.cssText = 'position:fixed;left:-20000px;top:0;visibility:hidden;pointer-events:none';
    document.body.append(host);
    const load = (css, width, isTarget) => new Promise(resolve => {
        const frame = document.createElement('iframe');
        frame.setAttribute('sandbox', 'allow-same-origin');
        frame.style.cssText = `display:block;border:0;width:${width}px;height:${challenge.height}px`;
        const timer = setTimeout(() => resolve(frame), 3000);
        frame.addEventListener('load', () => { clearTimeout(timer); resolve(frame); }, { once: true });
        frame.srcdoc = chalBuildDocument(challenge, css, `sized-${width}`, isTarget);
        host.append(frame);
    });
    await Promise.all(widths.map(async width => {
        const [student, target] = await Promise.all([load(studentCss, width, false), load(challenge.solutionCss, width, true)]);
        pairs.set(width, { student: student.contentDocument, target: target.contentDocument });
    }));
    return { get: width => pairs.get(width), dispose() { host.remove(); } };
}

function chalRectValue(element, edge) {
    const rect = element.getBoundingClientRect();
    if (edge === 'centerX') return rect.left + rect.width / 2;
    if (edge === 'centerY') return rect.top + rect.height / 2;
    return rect[edge];
}

function chalStyleEqual(a, b) {
    const pixels = /^-?\d*\.?\d+(?:e-?\d+)?px$/;
    if (pixels.test(a) && pixels.test(b)) return Math.abs(parseFloat(a) - parseFloat(b)) <= CHAL_TOLERANCE_PX;
    return a === b;
}

function chalRunCheck(check, studentDoc, targetDoc) {
    try {
        if (check.type === 'custom') return Boolean(check.test(studentDoc, targetDoc));
        const studentElements = [...studentDoc.querySelectorAll(check.selector)];
        const targetElements = [...targetDoc.querySelectorAll(check.selector)];
        if (!targetElements.length || studentElements.length !== targetElements.length) return false;
        return targetElements.every((targetElement, index) => {
            const studentElement = studentElements[index];
            if (check.type === 'rect') {
                const tolerance = check.tolerance ?? 1.5;
                return check.edges.every(edge => Math.abs(chalRectValue(studentElement, edge) - chalRectValue(targetElement, edge)) <= tolerance);
            }
            const studentStyle = studentDoc.defaultView.getComputedStyle(studentElement);
            const targetStyle = targetDoc.defaultView.getComputedStyle(targetElement);
            return check.props.every(prop => chalStyleEqual(studentStyle.getPropertyValue(prop).trim(), targetStyle.getPropertyValue(prop).trim()));
        });
    } catch (error) {
        return false;
    }
}

/* ---------- Document template ---------- */
function chalBuildDocument(challenge, css, token, isTarget) {
    const safeCss = String(css).replace(/<\/style/gi, '<\\/style');
    const lock = isTarget && !challenge.interactive ? '<style>html,body{user-select:none;-webkit-user-select:none;pointer-events:none;cursor:default}</style>' : '';
    return `<!doctype html><html lang="ca"><head><meta charset="utf-8"><style>html,body{margin:0}body{padding:12px;font-family:system-ui,sans-serif;font-size:14px;color:#17263c}</style><style>${challenge.baseCss}</style><style>${safeCss}</style>${lock}</head><body data-chal-token="${token}">${challenge.html}</body></html>`;
}

/* ---------- Setup ---------- */
function setupChallenges() {
    const record = workspaceTopics.get('challenges');
    if (!record) return;
    const content = record.section.querySelector('.section-content');
    const byId = new Map(CHAL_DATA.map(challenge => [challenge.id, challenge]));
    const el = (tag, className, text) => {
        const node = document.createElement(tag);
        if (className) node.className = className;
        if (text !== undefined) node.textContent = text;
        return node;
    };

    // Persistence: one JSON object { solved: [ids], css: { id: text } }.
    let store = { solved: [], css: {} };
    try {
        const parsed = JSON.parse(localStorage.getItem(CHAL_STORAGE_KEY) || 'null');
        if (parsed && typeof parsed === 'object') {
            store.solved = Array.isArray(parsed.solved) ? parsed.solved.filter(id => byId.has(id)) : [];
            store.css = parsed.css && typeof parsed.css === 'object' ? parsed.css : {};
        }
    } catch (error) { /* storage unavailable or corrupt: start fresh */ }
    const saveStore = () => {
        try { localStorage.setItem(CHAL_STORAGE_KEY, JSON.stringify(store)); } catch (error) { /* ignore */ }
    };
    const isSolved = id => store.solved.includes(id);

    let current = null;
    let studentCss = '';
    let hintsShown = {};
    let tokenCounter = 0;
    let renderTimer = 0;
    let checkRun = 0;
    let tabEscape = false;
    let targetReady = Promise.resolve();
    let ui = {};
    let viewportObserver = null;

    // Static skeleton: progress, cards, one persistent layout whose panes are re-filled.
    const progress = el('p', 'chal-progress');
    const bar = el('div', 'chal-bar');
    bar.setAttribute('aria-hidden', 'true');
    const barFill = el('span');
    bar.append(barFill);
    const grid = el('div', 'chal-grid');
    grid.setAttribute('role', 'group');
    grid.setAttribute('aria-label', 'Llista de reptes');
    const layout = el('div', 'lesson-layout chal-layout');
    const pane = el('div', 'preview-pane chal-pane');
    const controls = el('div', 'controls-pane chal-controls');
    layout.append(pane, controls);

    const cards = CHAL_DATA.map((challenge, index) => {
        const button = el('button', 'chal-card');
        button.type = 'button';
        button.dataset.challenge = challenge.id;
        const top = el('span', 'chal-card-top');
        top.append(el('span', 'chal-card-number', String(index + 1)), el('span', 'chal-level', `Nivell ${challenge.level} ${'●'.repeat(challenge.level)}${'○'.repeat(3 - challenge.level)}`));
        const mark = el('span', 'chal-done', '✓ Superat');
        button.append(top, el('span', 'chal-card-title', challenge.title), mark);
        button.addEventListener('click', () => openChallenge(challenge.id));
        grid.append(button);
        return { button, mark, challenge };
    });
    content.replaceChildren(progress, bar, grid, layout);

    function updateCards() {
        const done = store.solved.length;
        progress.textContent = `${done} de ${CHAL_DATA.length} reptes superats`;
        barFill.style.width = `${Math.round(done / CHAL_DATA.length * 100)}%`;
        cards.forEach(({ button, mark, challenge }) => {
            button.setAttribute('aria-pressed', String(current?.id === challenge.id));
            button.classList.toggle('chal-card--solved', isSolved(challenge.id));
            mark.hidden = !isSolved(challenge.id);
        });
    }

    // Frames
    function makeFrame(title, height, isTarget) {
        const frame = el('iframe', 'chal-frame');
        frame.title = title;
        frame.setAttribute('sandbox', 'allow-same-origin');
        frame.style.height = `${height}px`;
        if (isTarget) {
            frame.setAttribute('inert', '');
            frame.tabIndex = -1;
            frame.classList.add('chal-frame--target');
        }
        return frame;
    }

    // Resolves once the frame shows the document carrying our token (or after a safety timeout).
    function loadFrame(frame, html, token) {
        return new Promise(resolve => {
            let timer = 0;
            const finish = () => { frame.removeEventListener('load', onLoad); clearTimeout(timer); resolve(); };
            const onLoad = () => {
                try { if (frame.contentDocument?.body?.dataset.chalToken === String(token)) finish(); } catch (error) { finish(); }
            };
            timer = setTimeout(finish, 3000);
            frame.addEventListener('load', onLoad);
            frame.srcdoc = html;
        });
    }

    function renderStudent() {
        clearTimeout(renderTimer);
        renderTimer = 0;
        if (!current || !ui.studentFrame) return Promise.resolve();
        const token = ++tokenCounter;
        return loadFrame(ui.studentFrame, chalBuildDocument(current, studentCss, token, false), token);
    }

    function scheduleRender() {
        clearTimeout(renderTimer);
        renderTimer = setTimeout(() => { renderStudent(); renderLint(); }, 200);
    }

    function renderLint() {
        if (!ui.lint) return;
        let issues = [];
        try { issues = typeof lintCss === 'function' ? lintCss(studentCss) : []; } catch (error) { issues = []; }
        ui.lintItems.replaceChildren(...issues.map(issue => el('li', '', `Línia ${issue.line}: ${issue.message}`)));
        ui.lint.hidden = issues.length === 0;
        ui.textarea.setAttribute('aria-invalid', String(issues.length > 0));
    }

    function persistCss() {
        store.css[current.id] = studentCss;
        saveStore();
    }

    function notifyHost() {
        if (typeof updateWorkspaceCode === 'function') updateWorkspaceCode();
    }

    // Challenge panes
    function fillChallenge() {
        const challenge = current;
        const index = CHAL_DATA.indexOf(challenge);
        // Interactive challenges (hover, checkbox...) keep the target usable so its behaviour can be tried.
        const targetFrame = makeFrame('Resultat objectiu', challenge.height, !challenge.interactive);
        const studentFrame = makeFrame('El teu resultat', challenge.height, false);
        const targetLabel = el('h3', 'pane-label', challenge.interactive ? 'Objectiu · hi pots interactuar' : 'Objectiu');
        const studentLabel = el('h3', 'pane-label chal-label-second', 'El teu resultat');
        pane.replaceChildren(targetLabel, targetFrame, studentLabel, studentFrame);
        viewportObserver?.disconnect();
        if (challenge.widths) {
            // Responsive challenge: both previews are drawn at a chosen viewport width and scaled down to fit.
            const boxes = [targetFrame, studentFrame].map(frame => {
                const box = el('div', 'chal-viewport');
                frame.replaceWith(box);
                box.append(frame);
                frame.classList.add('chal-frame--sized');
                return box;
            });
            let width = challenge.widths[0];
            const fit = () => boxes.forEach(box => {
                const frame = box.firstElementChild;
                const scale = Math.min(1, box.clientWidth / width) || 1;
                frame.style.width = `${width}px`;
                frame.style.transform = `scale(${scale})`;
                box.style.height = `${Math.ceil((challenge.height + 2) * scale)}px`;
            });
            const sizes = el('div', 'chal-sizes');
            sizes.setAttribute('role', 'group');
            sizes.setAttribute('aria-label', 'Amplada de la previsualització');
            sizes.append(el('span', 'pane-label', 'Amplada'));
            const buttons = challenge.widths.map((value, index) => {
                const button = el('button', 'action-button', `${challenge.widthLabels?.[index] || 'Pantalla'} · ${value}px`);
                button.type = 'button';
                button.addEventListener('click', () => { width = value; buttons.forEach(other => other.setAttribute('aria-pressed', String(other === button))); fit(); });
                button.setAttribute('aria-pressed', String(index === 0));
                sizes.append(button);
                return button;
            });
            pane.prepend(sizes);
            viewportObserver = new ResizeObserver(fit);
            boxes.forEach(box => viewportObserver.observe(box));
            fit();
        }

        const heading = el('h2', 'pane-label chal-heading', `Repte ${index + 1} · ${challenge.title}`);
        heading.tabIndex = -1;
        const statement = el('p', 'chal-statement', challenge.statement);
        const htmlLabel = el('span', 'pane-label', 'HTML (només lectura)');
        const htmlPre = el('pre', 'chal-code');
        htmlPre.tabIndex = 0;
        htmlPre.setAttribute('aria-label', 'HTML del repte, només lectura');
        htmlPre.append(el('code', '', challenge.html));

        const baseDetails = el('details', 'chal-base');
        baseDetails.append(el('summary', '', 'CSS que ja tens'));
        const basePre = el('pre', 'chal-code');
        basePre.tabIndex = 0;
        basePre.setAttribute('aria-label', 'CSS que ja tens, només lectura');
        basePre.append(el('code', '', challenge.baseCss.trim()));
        baseDetails.append(basePre);

        const textareaId = 'chal-css-input';
        const label = el('label', 'pane-label', 'El teu CSS');
        label.htmlFor = textareaId;
        const textarea = el('textarea', 'chal-textarea');
        textarea.id = textareaId;
        textarea.value = studentCss;
        textarea.rows = 9;
        textarea.spellcheck = false;
        textarea.setAttribute('wrap', 'off');
        textarea.setAttribute('autocomplete', 'off');
        textarea.setAttribute('autocapitalize', 'off');
        textarea.setAttribute('autocorrect', 'off');
        textarea.setAttribute('aria-describedby', 'chal-css-help chal-lint-issues');
        const help = el('p', 'field-help', 'Tabulador insereix dos espais. Per sortir del camp amb el teclat, prem Escape i després Tabulador.');
        help.id = 'chal-css-help';
        const lint = el('div', 'chal-lint');
        lint.id = 'chal-lint-issues';
        lint.hidden = true;
        const lintItems = el('ul');
        lint.append(el('span', 'pane-label', 'Avisos del CSS'), lintItems);

        const actions = el('div', 'preset-buttons chal-actions');
        const checkButton = el('button', 'action-button primary-button', 'Comprova');
        const hintButton = el('button', 'action-button');
        const resetButton = el('button', 'action-button', 'Restableix el CSS');
        [checkButton, hintButton, resetButton].forEach(button => { button.type = 'button'; });
        actions.append(checkButton, hintButton, resetButton);
        const hintList = el('ol', 'chal-hints');
        const feedback = el('div', 'chal-feedback');
        feedback.setAttribute('role', 'status');
        feedback.setAttribute('aria-live', 'polite');

        controls.replaceChildren(heading, statement, htmlLabel, htmlPre, baseDetails, label, textarea, help, lint, actions, hintList, feedback);
        ui = { targetFrame, studentFrame, textarea, lint, lintItems, hintButton, hintList, feedback, heading };

        textarea.addEventListener('input', () => {
            studentCss = textarea.value;
            persistCss();
            feedback.replaceChildren();
            scheduleRender();
            notifyHost();
        });
        textarea.addEventListener('keydown', event => {
            if (event.key === 'Escape') { tabEscape = true; return; }
            if (event.key !== 'Tab' || event.shiftKey || event.ctrlKey || event.metaKey || event.altKey) return;
            if (tabEscape) { tabEscape = false; return; }
            event.preventDefault();
            // execCommand keeps the native undo stack; setRangeText is the fallback.
            if (!document.execCommand('insertText', false, '  ')) {
                textarea.setRangeText('  ', textarea.selectionStart, textarea.selectionEnd, 'end');
                textarea.dispatchEvent(new Event('input', { bubbles: true }));
            }
        });
        textarea.addEventListener('blur', () => { tabEscape = false; });
        checkButton.addEventListener('click', runChecks);
        hintButton.addEventListener('click', () => {
            hintsShown[challenge.id] = Math.min((hintsShown[challenge.id] || 0) + 1, challenge.hints.length);
            renderHints();
        });
        resetButton.addEventListener('click', resetChallenge);

        renderHints();
        renderLint();
        const targetToken = ++tokenCounter;
        targetReady = loadFrame(targetFrame, chalBuildDocument(challenge, challenge.solutionCss, targetToken, true), targetToken);
        renderStudent();
    }

    function renderHints() {
        const shown = hintsShown[current.id] || 0;
        ui.hintList.replaceChildren(...current.hints.slice(0, shown).map(text => el('li', '', text)));
        ui.hintList.hidden = shown === 0;
        ui.hintButton.disabled = shown >= current.hints.length;
        ui.hintButton.textContent = shown >= current.hints.length ? 'No hi ha més pistes' : `Dona’m una pista (${shown}/${current.hints.length})`;
    }

    function resetChallenge() {
        if (!current) return;
        studentCss = current.starterCss;
        ui.textarea.value = studentCss;
        ui.feedback.replaceChildren();
        persistCss();
        renderLint();
        renderStudent();
        notifyHost();
    }

    function openChallenge(id, css, focusHeading) {
        const challenge = byId.get(id);
        if (!challenge) return;
        checkRun++;
        clearTimeout(renderTimer);
        current = challenge;
        studentCss = typeof css === 'string' ? css : (typeof store.css[id] === 'string' ? store.css[id] : challenge.starterCss);
        fillChallenge();
        updateCards();
        notifyHost();
        if (focusHeading) ui.heading.focus();
    }

    // Checking
    async function runChecks() {
        const run = ++checkRun;
        const challenge = current;
        ui.feedback.replaceChildren(el('p', 'chal-checking', 'Comprovant…'));
        await Promise.all([renderStudent(), targetReady]);
        if (run !== checkRun || challenge !== current) return;
        const studentDoc = ui.studentFrame.contentDocument;
        const targetDoc = ui.targetFrame.contentDocument;
        if (!studentDoc || !targetDoc) {
            ui.feedback.replaceChildren(el('p', 'chal-fail', 'No s’ha pogut comprovar el resultat. Torna-ho a provar.'));
            return;
        }
        // Checks run on fresh off-screen documents: clicks made in the previews never change the verdict.
        // The width is the one a check or the challenge asks for, or else that of the visible preview.
        const previewWidth = Math.round(ui.studentFrame.clientWidth) || 420;
        const widthOf = check => check.width ?? challenge.widths?.[0] ?? previewWidth;
        const sized = await chalSizedDocs(challenge, studentCss, [...new Set(challenge.checks.map(widthOf))]);
        if (run !== checkRun || challenge !== current) { sized.dispose(); return; }
        const results = challenge.checks.map(check => {
            const pair = sized.get(widthOf(check));
            return { label: check.label, pass: Boolean(pair?.student && pair?.target) && chalRunCheck(check, pair.student, pair.target) };
        });
        sized.dispose();
        const passed = results.filter(result => result.pass).length;
        const allPassed = passed === results.length;
        const list = el('ul', 'chal-checks');
        results.forEach(result => {
            const item = el('li', result.pass ? 'chal-check chal-check--ok' : 'chal-check chal-check--fail');
            const icon = el('span', 'chal-check-icon', result.pass ? '✓' : '✗');
            icon.setAttribute('aria-hidden', 'true');
            item.append(icon, el('span', 'chal-sr', result.pass ? 'Superat: ' : 'Per revisar: '), document.createTextNode(result.label));
            list.append(item);
        });
        const summary = el('p', allPassed ? 'chal-success' : 'chal-fail', allPassed ? 'Enhorabona! Has superat el repte.' : `${passed} de ${results.length} comprovacions superades. Revisa les marcades amb ✗.`);
        ui.feedback.replaceChildren(summary, list);
        if (allPassed) {
            if (!isSolved(challenge.id)) store.solved.push(challenge.id);
            persistCss();
            updateCards();
            const next = CHAL_DATA[CHAL_DATA.indexOf(challenge) + 1];
            if (next) {
                const nextButton = el('button', 'action-button primary-button', 'Repte següent');
                nextButton.type = 'button';
                nextButton.addEventListener('click', () => openChallenge(next.id, undefined, true));
                ui.feedback.append(nextButton);
            } else if (store.solved.length === CHAL_DATA.length) {
                ui.feedback.append(el('p', 'chal-success', 'Has superat tots els reptes!'));
            }
        }
    }

    // Host contract
    record.groups = [{
        layout, pane, preview: pane, controls,
        getSource: () => ({ html: current.html, css: `${current.baseCss}\n\n${studentCss}` }),
        reset: resetChallenge
    }];
    record.groupIndex = 0;
    record.noCollapse = true;
    record.rawCss = true;
    record.hideCode = true;
    record.noEdit = true;
    record.urlState = {
        get() { return { c: current.id, css: studentCss }; },
        set(value) {
            if (!value || typeof value !== 'object') return;
            const css = typeof value.css === 'string' ? value.css.slice(0, 20000) : undefined;
            if (byId.has(value.c)) {
                openChallenge(value.c, css);
            } else if (css !== undefined && current) {
                studentCss = css;
                ui.textarea.value = css;
                persistCss();
                renderLint();
                renderStudent();
                notifyHost();
            }
        }
    };

    const firstPending = CHAL_DATA.find(challenge => !isSolved(challenge.id)) || CHAL_DATA[0];
    openChallenge(firstPending.id);
}
