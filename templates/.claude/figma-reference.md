# Figma Reference — {{PROJECT_NAME}}

> Leggere prima di: qualsiasi lavoro Figma (componenti, schermate, import, cattura).
> Questo file è quasi universale — verificare con get_design_context per eccezioni specifiche del progetto.

---

## Figma Plugin API — Gotchas Critici

### Sizing

- `resize()` annulla sizing modes — impostare `primaryAxisSizingMode`/`counterAxisSizingMode` DOPO `resize()`
- `layoutSizingHorizontal/Vertical = "FILL"` DOPO `parent.appendChild(child)` — prima lancia eccezione
- `primaryAxisSizingMode` accetta solo `"FIXED"` o `"AUTO"` — mai `"HUG"` (HUG solo per figli)
- Se un frame ha `layoutMode = "VERTICAL"`, x/y sui figli vengono ignorati — usare `insertChild(index, node)`

### Testo

- `lineHeight` → `{ unit: "PIXELS"|"PERCENT", value: X }`
- Caricare font con `loadFontAsync()` prima di modificare proprietà testo
- Ogni TEXT creato manualmente deve avere `textStyleId` — mai fill bianco di default

### Vettori

- Arc (`a`,`A`) non supportati in `vectorPaths.data` — usare `createEllipse()`
- Multi-subpath: separare in `createVector()` distinti con spazi espliciti (`"M 5 17.5 L 5 6"`)
- Rettangoli arrotondati → `createRectangle()` + `cornerRadius`
- Bordi lato singolo → `strokeTopWeight`, `strokeBottomWeight`, ecc.

### Pagine

- `figma.currentPage = page` non funziona — sempre `await figma.setCurrentPageAsync(page)`
- Il context si azzera ad ogni call `use_figma` — richiamare all'inizio di ogni script su pagina non default

### Colori

- Range 0-1 (non 0-255) per i canali RGB
- Fills/strokes sono read-only — clonare, modificare, riassegnare
- `figma.notify()` non implementato

### Componenti

- Prima di `combineAsVariants(components, page)` i componenti devono essere figli della page
- Restituire sempre `{ createdNodeIds: [...] }` dallo script

### Variabili di colore

- Usare `setBoundVariableForPaint` per bindare variabili Figma ai fill — non impostare i colori RGB direttamente
- Verificare il binding subito dopo con `get_metadata` — un nodo, una verifica immediata

---

## Importazione Schermate — Regola Fondamentale

**Usare esclusivamente componenti DS** — nessun frame grezzo per elementi con equivalente nel DS. Le istanze DS collegano il ciclo Figma→codice; frame grezzi producono informazioni ambigue.

### Workflow (in ordine)

1. Leggere il file sorgente del tab/pagina — mappare ogni elemento visivo al suo componente DS
2. Avviare `generate_figma_design` (cattura riferimento) **in parallelo** con `use_figma`
3. Costruire sezione per sezione usando solo istanze DS
4. Confrontare con la cattura — correggere spacing/sizing
5. Eliminare la cattura una volta validata
6. `get_screenshot` finale sul frame completo

### Regole Istanze DS

- **Nessun wrapper frame:** istanze figli diretti del frame schermata
- **Stili di testo obbligatori:** ogni TEXT manuale deve avere `node.textStyleId` valorizzato
- **Riuso DS:** elemento simile a componente esistente → aggiungere variante, non creare frame grezzo
- **Testi placeholder:** contenuto realistico — mai "Lorem ipsum"
- **MAI:** testi/rettangoli con stili hardcoded per elementi già nel DS

### Audit Pre-Import (obbligatorio)

1. Listare ogni elemento visivo con il suo componente DS corrispondente
2. Identificare gap DS → costruire prima di procedere
3. Documentare gli elementi accettabili come frame grezzi (layout container, separatori semplici)
4. Procedere solo dopo aver risolto tutti i gap

### Verifica Post-Import

1. Confrontare ogni sezione con il codice sorgente — nessun elemento omesso
2. Ogni figlio diretto `type:INSTANCE` dove richiesto — nessun `FRAME` wrapper attorno a istanza singola
3. Ogni TEXT con `styleId:SET` — ogni `styleId:NONE` è una violazione

---

## Come trovare un Node ID

1. Selezionare il componente in Figma
2. Clic destro → "Copy link to selection"
3. Dalla URL: `node-id=XXX-YYY` → convertire `-` in `:` → `XXX:YYY`

Salvare ogni ID verificato in `figma-map.md` — non ridiscovery inutili.

---

## Sequenza debug script use_figma fallito

1. `get_metadata` sul nodo target — capire struttura attuale
2. Identificare causa radice (layoutMode sbagliato? sizing? parent errato?)
3. Fix mirato — un'operazione per script
4. `get_metadata` di verifica → poi `get_screenshot`
5. Mai ricostruire tutto da zero senza aver identificato la causa

---

## Tecniche di porting Figma→CSS

Per mapping di valori non banali — elementi ruotati (coordinate + transform-origin), opacità compound attraverso override annidati, `lineHeight: AUTO` e altri valori speciali di tipografia, sync Plugin API vs UI durante editing — consultare `Duet/docs/figma-to-code-fidelity.md`.
