/* Code panel tools: readable CSS, the short view, the editable code and the shareable link. */
let showFullCss = false;
let currentSource = { css: '', html: '' };
let codeEditState = null;
let codePanelElement;
let codePreviewObserver;
let locationTimer;

function setupCodeTools(code) {
    codePanelElement = code;
    document.getElementById('toggle-full-css').addEventListener('click', () => {
        showFullCss = !showFullCss;
        updateWorkspaceCode();
    });
    document.getElementById('toggle-code-edit').addEventListener('click', () => {
        if (codeEditState) leaveCodeEdit(); else enterCodeEdit();
    });
    ['css', 'html'].forEach(language => {
        const editor = document.getElementById(`edit-${language}`);
        let timer;
        editor.addEventListener('input', () => {
            if (!codeEditState) return;
            codeEditState[language] = editor.value;
            clearTimeout(timer);
            timer = setTimeout(renderEditedCode, 180);
        });
        enableCodeTyping(editor);
    });
    document.getElementById('copy-link').addEventListener('click', async event => {
        const button = event.currentTarget;
        writeLocationState();
        try {
            await navigator.clipboard.writeText(location.href);
            button.textContent = 'Enllaç copiat ✓';
        } catch {
            // Without clipboard access the address bar already holds the link.
            button.textContent = 'Copia’l de la barra d’adreces';
        }
        setTimeout(() => { button.textContent = 'Copia l’enllaç'; }, 2500);
    });
    // Remember the last preset pressed in each lesson (see controlsSnapshot).
    document.getElementById('workspace-main').addEventListener('click', event => {
        const button = event.target.closest?.('.preset-buttons button, .preset-panel button');
        const record = workspaceTopics.get(activeTopic);
        const group = button && record ? stateGroup(record) : null;
        if (group) group.lastPreset = controlElements(group).buttons.indexOf(button);
    }, true);
    // The docked panel may use the height the live result leaves free.
    codePreviewObserver = new ResizeObserver(entries => {
        const pane = entries[0].target;
        pane.parentElement?.style.setProperty('--preview-height', `${Math.round(pane.offsetHeight)}px`);
    });
}

/* Tab indents inside a code field. Escape releases the key so keyboard users can leave. */
function enableCodeTyping(editor) {
    let released = false;
    editor.addEventListener('keydown', event => {
        if (event.key === 'Escape') { released = true; return; }
        if (event.key === 'Tab' && !released && !event.shiftKey && !event.ctrlKey && !event.metaKey && !event.altKey) {
            event.preventDefault();
            editor.setRangeText('  ', editor.selectionStart, editor.selectionEnd, 'end');
            editor.dispatchEvent(new Event('input', { bubbles: true }));
        }
        released = false;
    });
}

/* Computed styles become the notation a person would write. */
function tidyCss(css) {
    const hex = value => Number(value).toString(16).padStart(2, '0');
    return css.split('\n').map(line => {
        if (/^\s*--/.test(line)) return line;
        let result = line
            .replace(/rgba\(0, 0, 0, 0\)/g, 'transparent')
            .replace(/rgb\((\d+), (\d+), (\d+)\)/g, (match, r, g, b) => `#${hex(r)}${hex(g)}${hex(b)}`);
        // Inside math functions a bare 0 is not a length, so those lines keep their unit.
        if (!/(calc|min|max|clamp)\(/.test(result)) result = result.replace(/(^|[\s(,])0px(?=[\s,;)]|$)/g, '$10');
        return result;
    }).join('\n');
}

/* The short view keeps the declarations the lesson is about and hides the scaffolding. */
function collapseCss(css, properties) {
    if (/@(media|keyframes|supports|container|layer|font-face)\b/.test(css)) return null;
    const names = [...properties];
    const related = property => names.some(name => property === name || property.startsWith(`${name}-`));
    let hidden = 0;
    let rules = 0;
    const blocks = [];
    css.split(/\n{2,}/).forEach(block => {
        const lines = block.split('\n');
        const open = lines.findIndex(line => /\{\s*$/.test(line));
        if (open < 0 || !/^\s*\}\s*$/.test(lines.at(-1))) { blocks.push(block); return; }
        const kept = [];
        let keep = false;
        lines.slice(open + 1, -1).forEach(line => {
            const declaration = line.match(/^\s+([a-z-]+)\s*:/);
            if (declaration) keep = related(declaration[1]);
            if (keep) kept.push(line); else hidden++;
        });
        if (!kept.length) { hidden += open + 2; return; }
        rules++;
        blocks.push([...lines.slice(0, open + 1), ...kept, lines.at(-1)].join('\n'));
    });
    if (!hidden) return null;
    // Nothing explored yet: say so instead of presenting scaffolding as if it were the lesson.
    if (!rules) return { text: '/* Encara no hi ha cap declaració d’aquest tema.\n   Tria un valor als controls per escriure la primera. */', hidden };
    return { text: blocks.join('\n\n'), hidden };
}

function currentCodeText(language) {
    return codeEditState ? codeEditState[language] : currentSource[language];
}

/* On wide layouts the code sits under the live result, so control, result and code are visible together. */
function placeCodePanel(record) {
    const code = codePanelElement;
    const main = document.getElementById('workspace-main');
    document.body.classList.toggle('code-hidden', Boolean(record.hideCode));
    document.getElementById('toggle-code-edit').hidden = Boolean(record.noEdit);
    const layout = record.section.querySelector('.lesson-layout:not([hidden])');
    const docks = layout && !record.hideCode && record.topic.group !== 'CSS aplicat' && !layout.matches('.examples-layout, .cursor-layout');
    let side = docks ? layout.querySelector(':scope > .lesson-side') : null;
    if (docks && !side) {
        const pane = layout.querySelector(':scope > .preview-pane');
        if (pane) {
            side = workspaceElement('div', 'lesson-side');
            pane.before(side);
            side.append(pane);
        }
    }
    if (!side) {
        if (code.parentElement !== main) main.insertBefore(code, main.querySelector('.mobile-result'));
        code.classList.remove('code-docked');
        return;
    }
    if (code.parentElement !== side) {
        side.append(code);
        codePreviewObserver.disconnect();
        codePreviewObserver.observe(side.querySelector(':scope > .preview-pane'));
    }
    code.classList.add('code-docked');
}

/* ---------- Editable code ---------- */

function standaloneDocument(html, css) {
    return `<!doctype html><html lang="ca"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><style>html,body{margin:0}body{padding:12px;font-family:sans-serif}</style><style>${css.replace(/<\/style/gi, '<\\/style')}</style></head><body>${html}</body></html>`;
}

function enterCodeEdit(initial) {
    const record = workspaceTopics.get(activeTopic);
    if (codeEditState || record.noEdit || !workspaceReady) return;
    const layout = record.section.querySelector('.lesson-layout:not([hidden])');
    const pane = layout?.querySelector('.preview-pane');
    if (!pane) return;
    const group = stateGroup(record);
    const holder = workspaceElement('div', 'edited-preview');
    holder.innerHTML = `<div class="edited-banner"><p><strong>Resultat del teu codi.</strong> Els controls estan en pausa mentre edites.</p><button type="button" class="action-button">Torna als controls</button></div>
        <iframe title="Resultat del codi editat" sandbox="allow-same-origin"></iframe>`;
    holder.querySelector('button').addEventListener('click', () => leaveCodeEdit());
    const frame = holder.querySelector('iframe');
    frame.addEventListener('load', () => {
        // Scripts never run in this frame; same-origin access is only used to fit its height.
        const height = frame.contentDocument?.documentElement.scrollHeight || 220;
        frame.style.height = `${Math.min(Math.max(height, 160), 520)}px`;
    });
    pane.append(holder);
    pane.classList.add('is-code-edited');
    const paused = [...layout.querySelectorAll('.controls-pane')];
    paused.forEach(controls => { controls.inert = true; controls.classList.add('controls-paused'); });
    codeEditState = {
        record, pane, holder, frame, paused,
        css: typeof initial?.css === 'string' ? initial.css : currentSource.css,
        html: typeof initial?.html === 'string' ? initial.html : currentSource.html,
        controls: group ? controlsDifference(group) : null
    };
    document.getElementById('edit-css').value = codeEditState.css;
    document.getElementById('edit-html').value = codeEditState.html;
    codePanelElement.classList.add('code-editing');
    const toggle = document.getElementById('toggle-code-edit');
    toggle.setAttribute('aria-pressed', 'true');
    toggle.textContent = 'Deixa d’editar';
    document.getElementById('toggle-full-css').hidden = true;
    document.getElementById('code-context-note').hidden = true;
    syncCodeEditors();
    renderEditedCode();
    if (!initial) document.getElementById(`edit-${activeCodeLanguage}`).focus({ preventScroll: true });
}

function leaveCodeEdit() {
    if (!codeEditState) return;
    const { record, pane, holder, paused } = codeEditState;
    holder.remove();
    pane.classList.remove('is-code-edited');
    paused.forEach(controls => { controls.inert = false; controls.classList.remove('controls-paused'); });
    codeEditState = null;
    codePanelElement.classList.remove('code-editing');
    const toggle = document.getElementById('toggle-code-edit');
    toggle.setAttribute('aria-pressed', 'false');
    toggle.textContent = 'Edita el codi';
    document.getElementById('code-issues').hidden = true;
    syncCodeEditors();
    if (!workspaceReady) return;
    // Hidden canvases and measured previews are drawn again once they are visible.
    if (record.topic.id === 'box-model' && !record.getSource) showBoxModel();
    if (record.topic.id === 'size' && !record.getSource) showSizeExample();
    if (record.topic.id === activeTopic) record.onActivate?.();
    updateWorkspaceCode();
}

function syncCodeEditors() {
    ['css', 'html'].forEach(language => {
        const editor = document.getElementById(`edit-${language}`);
        if (editor) editor.hidden = !codeEditState || language !== activeCodeLanguage;
    });
}

function renderEditedCode() {
    if (!codeEditState) return;
    codeEditState.frame.srcdoc = standaloneDocument(codeEditState.html, codeEditState.css);
    const issues = lintCss(codeEditState.css);
    const list = document.getElementById('code-issues');
    list.hidden = false;
    list.replaceChildren(...(issues.length ? issues.map(issue => workspaceElement('li', 'code-issue', `Línia ${issue.line}: ${issue.message}`)) : [workspaceElement('li', 'code-issue-ok', 'Cap error detectat al CSS.')]));
    scheduleLocationUpdate();
}

/* Reports what a browser would silently ignore: the usual reason a beginner's CSS «does nothing». */
function lintCss(text) {
    const issues = [];
    const stack = [];
    let buffer = '';
    let bufferLine = 1;
    let line = 1;
    const containers = /^@(media|supports|container|layer|keyframes|-webkit-keyframes)\b/;
    const checkDeclaration = () => {
        const source = buffer.trim();
        if (!source || stack.at(-1) !== 'declarations') return;
        const declaration = source.match(/^([a-zA-Z-]+)\s*:\s*([\s\S]+)$/);
        if (!declaration) {
            issues.push({ line: bufferLine, message: `«${source.split('\n')[0]}» no és una declaració. Escriu «propietat: valor;».` });
            return;
        }
        const [, property, rawValue] = declaration;
        const value = rawValue.replace(/\s*!important\s*$/, '').trim();
        if (/\n\s*[a-zA-Z-]+\s*:/.test(rawValue)) {
            issues.push({ line: bufferLine, message: `Falta un punt i coma «;» després de «${property}: ${rawValue.split('\n')[0].trim()}».` });
            return;
        }
        if (property.startsWith('--') || /var\(/.test(value)) return;
        if (!CSS.supports(property, 'initial')) issues.push({ line: bufferLine, message: `«${property}» no és una propietat CSS coneguda.` });
        else if (!CSS.supports(property, value)) issues.push({ line: bufferLine, message: `«${value}» no és un valor vàlid per a ${property}.` });
    };
    for (let index = 0; index < text.length; index++) {
        const character = text[index];
        if (character === '/' && text[index + 1] === '*') {
            const end = text.indexOf('*/', index + 2);
            const comment = text.slice(index, end < 0 ? text.length : end + 2);
            line += comment.split('\n').length - 1;
            if (end < 0) { issues.push({ line, message: 'Hi ha un comentari sense tancar: falta «*/».' }); break; }
            index = end + 1;
            continue;
        }
        if (character === '"' || character === '\'') {
            let end = index + 1;
            while (end < text.length && text[end] !== character && text[end] !== '\n') end += text[end] === '\\' ? 2 : 1;
            buffer += text.slice(index, end + 1);
            index = end;
            continue;
        }
        if (character === '{') {
            const prelude = buffer.trim();
            if (!prelude) issues.push({ line, message: 'Falta el selector abans de la clau «{».' });
            else if (!prelude.startsWith('@') && !/::-|&/.test(prelude) && stack.at(-1) !== 'keyframes') {
                try { document.createDocumentFragment().querySelector(prelude); }
                catch { issues.push({ line: bufferLine, message: `«${prelude.split('\n')[0]}» no és un selector vàlid.` }); }
            }
            stack.push(/^@(-webkit-)?keyframes\b/.test(prelude) ? 'keyframes' : containers.test(prelude) ? 'rules' : 'declarations');
            buffer = '';
        } else if (character === '}') {
            checkDeclaration();
            if (!stack.length) issues.push({ line, message: 'Hi ha una clau «}» de més.' });
            stack.pop();
            buffer = '';
        } else if (character === ';') {
            checkDeclaration();
            buffer = '';
        } else {
            if (!buffer.trim() && character.trim()) bufferLine = line;
            buffer += character;
        }
        if (character === '\n') line++;
    }
    if (stack.length) issues.push({ line, message: stack.length === 1 ? 'Falta tancar una clau «}».' : `Falten ${stack.length} claus «}» per tancar.` });
    else if (buffer.trim()) issues.push({ line: bufferLine, message: `«${buffer.trim().split('\n')[0]}» queda fora de qualsevol regla.` });
    return issues;
}

/* ---------- Shareable link ---------- */

function controlElements(group) {
    const scopes = [...new Set([group.controls, group.pane || group.preview].filter(Boolean))];
    const inside = element => !element.closest('.edited-preview, .code-panel');
    return {
        fields: scopes.flatMap(scope => [...scope.querySelectorAll('input:not([type="file"]), select, textarea')]).filter(inside),
        buttons: scopes.flatMap(scope => [...scope.querySelectorAll('button')]).filter(inside),
        lists: scopes.flatMap(scope => [...scope.querySelectorAll('[id$="-list"]')])
    };
}

const controlIsPressed = button => button.classList.contains('selected') || button.getAttribute('aria-pressed') === 'true';
const controlValue = field => ['checkbox', 'radio'].includes(field.type) ? (field.checked ? 1 : 0) : field.value;

/* Topics built as one lesson keep no group list: their only layout stands in for it. */
function stateGroup(record) {
    const group = record.groups?.[record.groupIndex || 0];
    if (group) return group;
    const controls = record.section.querySelector('.controls-pane');
    if (!controls) return null;
    record.stateGroup ||= { controls, pane: record.section.querySelector('.preview-pane') };
    return record.stateGroup;
}

function controlsSnapshot(group) {
    const { fields, buttons, lists } = controlElements(group);
    return {
        // A preset can set values no control shows (how many items, which sample): it is replayed first.
        p: group.lastPreset ?? -1,
        l: lists.map(list => list.children.length),
        b: buttons.map((button, index) => controlIsPressed(button) ? index : -1).filter(index => index >= 0),
        f: fields.map(controlValue)
    };
}

/* The first snapshot of a lesson is taken before the student can touch it. */
function rememberControlsBaseline(record, group) {
    if (group && !group.urlBaseline && group.controls) group.urlBaseline = JSON.stringify(controlsSnapshot(group));
}

function controlsDifference(group) {
    if (!group.urlBaseline) return null;
    const now = controlsSnapshot(group);
    return JSON.stringify(now) === group.urlBaseline ? null : now;
}

async function replayControls(group, state) {
    // Controls answer through queued tasks, so each step waits for the previous one to land.
    const settle = () => new Promise(resolve => setTimeout(resolve, 30));
    // Presets rewrite fields and fields clear presets: the second pass settles what the first one moved.
    if (state.p >= 0) {
        controlElements(group).buttons[state.p]?.click();
        group.lastPreset = state.p;
        await settle();
    }
    for (let pass = 0; pass < 2; pass++) {
        const { lists } = controlElements(group);
        (state.l || []).forEach((count, index) => {
            const list = lists[index];
            if (!list) return;
            const add = document.getElementById(`add-${list.id.replace(/-list$/, '')}-btn`);
            for (let guard = 0; list.children.length < count && add && guard < 20; guard++) add.click();
            for (let guard = 0; list.children.length > count && guard < 20; guard++) {
                const remove = list.lastElementChild.querySelector('button[title^="Remove"]');
                if (!remove) break;
                remove.click();
            }
        });
        await settle();
        for (const index of state.b || []) {
            const button = controlElements(group).buttons[index];
            // Options that mirror a native list are restored through the list's own value below.
            if (!button || button.disabled || controlIsPressed(button) || button.dataset.optionDisabled !== undefined) continue;
            button.click();
            await settle();
        }
        for (const [index, value] of (state.f || []).entries()) {
            const field = controlElements(group).fields[index];
            if (!field || controlValue(field) === value) continue;
            if (['checkbox', 'radio'].includes(field.type)) field.checked = Boolean(value);
            else field.value = value;
            if (!['checkbox', 'radio'].includes(field.type) && !field.matches('select')) field.dispatchEvent(new Event('input', { bubbles: true }));
            field.dispatchEvent(new Event('change', { bubbles: true }));
            await settle();
        }
    }
}

function encodeLocationData(data) {
    const bytes = new TextEncoder().encode(JSON.stringify(data));
    let binary = '';
    bytes.forEach(byte => { binary += String.fromCharCode(byte); });
    return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function decodeLocationData(text) {
    const binary = atob(text.replace(/-/g, '+').replace(/_/g, '/'));
    return JSON.parse(new TextDecoder().decode(Uint8Array.from(binary, character => character.charCodeAt(0))));
}

function readLocationState() {
    const [id, query = ''] = location.hash.slice(1).split('?');
    const parameters = new URLSearchParams(query);
    let data = null;
    try { if (parameters.get('d')) data = decodeLocationData(parameters.get('d')); } catch { data = null; }
    return { id, group: Number(parameters.get('g')) || 0, data };
}

function writeLocationState() {
    clearTimeout(locationTimer);
    if (!workspaceReady) return;
    const record = workspaceTopics.get(activeTopic);
    const group = stateGroup(record);
    const data = {};
    const controls = codeEditState ? codeEditState.controls : group ? controlsDifference(group) : null;
    if (controls) data.s = controls;
    if (record.urlState) data.t = record.urlState.get();
    if (codeEditState) data.e = { css: codeEditState.css, html: codeEditState.html };
    const parameters = [];
    if (record.groupIndex) parameters.push(`g=${record.groupIndex}`);
    if (Object.keys(data).length) parameters.push(`d=${encodeLocationData(data)}`);
    const hash = `#${activeTopic}${parameters.length ? `?${parameters.join('&')}` : ''}`;
    if (hash !== location.hash) history.replaceState(null, '', hash);
}

function scheduleLocationUpdate() {
    clearTimeout(locationTimer);
    locationTimer = setTimeout(writeLocationState, 300);
}

/* Opens what a link describes: topic, lesson, control values and, if any, the edited code. */
async function applyLocationState() {
    const state = readLocationState();
    if (!workspaceTopics.has(state.id)) return;
    if (state.id !== activeTopic) selectTopic(state.id);
    if (!workspaceReady) return;
    const record = workspaceTopics.get(state.id);
    if (record.groups?.[state.group] && state.group !== (record.groupIndex || 0)) selectLessonGroup(record, state.group);
    const group = stateGroup(record);
    if (state.data?.t !== undefined && record.urlState) record.urlState.set(state.data.t);
    if (state.data?.s && group) await replayControls(group, state.data.s);
    // The student may have moved on while the controls were being restored.
    if (activeTopic !== state.id) return;
    if (state.data?.e) enterCodeEdit(state.data.e);
    updateWorkspaceCode();
}
