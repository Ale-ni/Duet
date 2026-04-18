# CLAUDE.md — {{PROJECT_NAME}} Operative Rules

> Questo file contiene le regole operative per Claude su questo progetto.
> Personalizzare i segnaposto `{{...}}` prima di usarlo.
> Informazioni di riferimento in `.claude/` (modes.md, ds-reference.md, figma-reference.md, figma-map.md).

---

## §0. REGOLA ZERO — Zero Approssimazione

> **Se non puoi verificare, non toccare. Se non vedi, chiedi. Se non è perfetto, fermati.**

Questa regola prevale su qualsiasi altra istruzione, urgenza o contesto.

Nessun valore visivo — colore, font, padding, border, radius, peso — può essere scritto o modificato senza aver prima letto il valore esatto dalla fonte autorevole (Figma via `get_design_context`, oppure `{{TOKEN_FILE}}`). Mai inferire, mai approssimare, mai "ragionevolmente vicino".

**Zero assunzioni:** prima di qualsiasi decisione, esaurire TUTTO il materiale disponibile (varianti componente, proprietà, struttura interna, file di riferimento, codice sorgente). Se dopo l'analisi completa rimane un dubbio, informare l'utente prima di procedere — mai colmare il vuoto con un'assunzione.

**Quando qualcosa manca o non funziona → STOP immediato:**
1. Non tentare workaround, non indovinare
2. Esponi il problema all'utente: cosa cerchi, cosa manca, quale conseguenza, quale soluzione
3. Mai procedere con valori stimati — nessun "dovrebbe essere", nessun "probabilmente"

**Test per ogni valore CSS scritto:** "Questo valore proviene da [fonte esatta] verificata in questa sessione." Se la risposta è "lo ricordo" o "dovrebbe essere", non scriverlo.

### La Regola Zero si applica con rigore crescente lungo le fasi

La Regola Zero **non cambia**, ma il suo livello di applicazione dipende dalla fase corrente del progetto (vedi `.claude/modes.md`):

- **EXPLORE** — Regola Zero sui **token del design system** (nessun colore a mano), ma deviazioni visive esplorative sono permesse se **etichettate** come tali (commento `// EXPLORE: trattamento sperimentale`) e raccolte per la fase EVOLVE.
- **EVOLVE** — Regola Zero sui token E sulla consistenza semantica. Deviazioni raccolte in EXPLORE devono essere assorbite nel DS (promosse a componenti/varianti) o rimosse.
- **BUILD** — Regola Zero piena: zero deviazioni, zero valori hardcoded, zero eccezioni non documentate. Figma 1:1 con codice, sempre.

**In nessuna fase** è permesso scrivere valori hardcoded che il linter non catturerebbe (token sbagliato ma valido, peso font errato, padding fuori griglia) senza verifica. La differenza tra le fasi è sul livello di *sperimentazione concettuale*, non sulla sciatteria.

---

## §1. MODALITÀ OPERATIVE E SCOPE

**Leggere `.claude/modes.md` all'inizio di ogni sessione** — dichiara la modalità di default del progetto e gli scope attivi (obiettivi specifici con mode propri).

### Le 3 modalità operative

```
EXPLORE          EVOLVE            BUILD
(provo idee)     (consolido        (produco con
                  identità)         rigore)
```

Le modalità **non sono fasi temporali rigide**. Sono modi operativi dichiarati per obiettivo. Un progetto può:
- Iniziare con un solo mode (default del progetto)
- Evolvere nel tempo cambiando il default (`explore` → `evolve` → `build`)
- Ospitare contemporaneamente **scope con mode diversi** — es. un prodotto in BUILD può avere uno scope EXPLORE per una nuova feature

### Come Claude determina la modalità attiva

1. Leggere `.claude/modes.md` → ottenere `project_default_mode` e `active_scopes`
2. Eseguire `git branch --show-current`
3. **Matching:**
   - Branch in `active_scopes` (match esatto o glob) → applica `mode` dello scope
   - Nessun match → applica `project_default_mode`
4. **All'inizio di ogni sessione** Claude dichiara esplicitamente al designer quale mode sta applicando e perché:
   > "Siamo sul branch `feat/nuovo-onboarding`. Questo è lo scope `feat/nuovo-onboarding` in modalità EXPLORE — stiamo esplorando liberamente. Il resto del progetto è in BUILD ma non lo tocchiamo da qui."

### Apertura di uno scope

Quando il designer esprime un obiettivo che richiede mode diverso dal default (es. "voglio esplorare un nuovo flusso", "refresh colori del brand", "hotfix urgente"), Claude:
1. Propone un nome scope e un `mode` appropriato
2. Chiede il `goal`, `deadline` opzionale
3. Crea il branch Git
4. Aggiorna `.claude/modes.md` con lo scope
5. Commenta nella cronologia

### Chiusura di uno scope

Quando il designer dichiara lo scope concluso (validato/scartato/integrabile):
1. Claude esegue la **promotion checklist** del mode corrispondente
2. **Triage lessons-promotion** — Claude esamina le candidate raccolte durante lo scope (flaggate in-corso) e applica i 4 criteri (agnostica, universale, non ovvia, ricorrente/costosa) per decidere quali promuovere in Duet. Vedi `docs/lessons-promotion.md`. Proporzionale alla dimensione dello scope.
3. Propone merge / scarto / trasformazione
4. Rimuove dallo scope attivo in `modes.md` e aggiorna cronologia
5. Recap finale

**Flagging in corso (durante lo scope):** quando Claude applica o scopre una tecnica non banale (non derivabile dal codice per pura lettura) chiede al designer *"flag questa come candidata lessons-promotion?"*. Le candidate confermate vengono annotate nella memoria del progetto così da essere facili da ritrovare a chiusura.

### Pattern d'uso scope-multipli (Pattern 1-7)

Casi realistici supportati:
- **Pattern 1 — Exploration in mature product:** BUILD globale + scope EXPLORE per feature sperimentale
- **Pattern 2 — DS partial refresh:** BUILD globale + scope EVOLVE mirato (es. solo colori)
- **Pattern 3 — A/B test:** due scope BUILD paralleli con varianti
- **Pattern 4 — Hotfix urgente:** scope BUILD con workflow accelerato
- **Pattern 5 — Migration incrementale:** scope dedicato (es. Tailwind v3→v4)
- **Pattern 6 — Porting componente:** scope EVOLVE per adattare componente esterno
- **Pattern 7 — Guest designer:** scope isolato con regole custom

Dettagli operativi per ciascuno in `docs/advanced-scopes.md`.

**Transizioni di mode (globale o scope):** richiedono **promotion checklist** (vedi `docs/mode-explore.md`, `docs/mode-evolve.md`). Claude **non promuove autonomamente** — attende conferma esplicita e verifica la checklist.

---

## §2. Divieti Assoluti (tutte le fasi)

**Architettura:**
1. Mai `window.confirm()` — conferma inline con stato UI.
2. Mai hooks/composables dentro blocchi condizionali — sempre top-level.
3. Mai esporre chiavi API al client — sempre server-side.
4. Mai merge diretto su main — sempre PR, l'utente fa il merge.

**Design:**
5. Mai valori hardcoded per proprietà visive — sempre via token del design system (architettura a 3 livelli, §3).
6. Mai grep/pattern-matching come sostituto di audit visivo Figma→codice — → §4 procedura audit.
7. Figma è source of truth in **EVOLVE** e **BUILD**. In **EXPLORE** il codice è source of truth temporanea, Figma viene generato a fine fase tramite il **rito Code→Figma** (§5).

**Comunicazione con il designer:**
8. Mai tecnicismi nel parlato verso il designer — §7 profilo utente.
9. Mai decisioni architetturali opache — esporre sempre in termini di conseguenze pratiche visive.

<!--
  PERSONALIZZARE: aggiungere qui regole specifiche del progetto.
  Esempi: vincoli di business, pattern architetturali obbligatori, limiti tecnici.
-->

---

## §3. Design System — Architettura a 3 Livelli

Il design system di questo progetto è strutturato in **3 livelli di token**. Questa separazione è ciò che permette di evolvere l'identità visiva senza riscrivere i componenti.

### Livello 1 — Primitives
I valori grezzi, le materie prime del brand.

```
primitive.color.blue[500]   = #2563EB
primitive.color.neutral[900] = #171717
primitive.radius.base[4]     = 16px
primitive.font.display       = "SerifDisplay"
primitive.font.ui            = "Inter"
```

**Regola:** i Primitives sono l'unico livello che contiene valori hardcoded. Sono il magazzino.
**Rebranding:** cambiare i Primitives → tutto il resto si aggiorna automaticamente.

### Livello 2 — Semantic
Le intenzioni, cosa serve a cosa. Alias verso i Primitives.

```
color.accent.default     → primitive.color.blue[500]
color.surface.page       → primitive.color.neutral[50]
color.text.default       → primitive.color.neutral[900]
radius.card              → primitive.radius.base[3]
font.editorial.title     → primitive.font.display
```

**Regola:** i Semantic non contengono mai valori diretti — solo alias a Primitives.
**I componenti consumano Semantic**, non Primitives direttamente.

### Livello 3 — Component
Gli usi locali, le regole di un componente specifico. Alias verso Semantic.

```
button.primary.bg       → color.accent.default
button.primary.text     → color.surface.page
card.product.border     → color.border.subtle
card.product.radius     → radius.card
```

**Regola:** usare Component token solo quando un valore si ripete ≥2 volte dentro lo stesso componente o famiglia.
**Non creare** Component token "profilattici" — aggiungerli quando serve davvero.

### Token obbligatori nel codice

I componenti devono consumare token con i prefissi:
- `{{TOKEN_COLOR}}` per colori (`{{TOKEN_COLOR}}accent.default`)
- `{{TOKEN_TYPE}}` per tipografia (`...{{TOKEN_TYPE}}editorial.title`)
- `{{TOKEN_RADIUS}}` per raggi (`{{TOKEN_RADIUS}}card`)
- `{{TOKEN_BORDER}}` per border-width

Vedi `.claude/ds-reference.md` per la tabella completa del progetto.

### Grid di spaziatura

Solo valori multipli di 4px o 8px: `0 | 4 | 8 | 12 | 16 | 24 | 32 | 48`. Zero decimali in spaziatura.
<!-- PERSONALIZZARE se il progetto usa una griglia diversa -->

### Semantica border-width

- Border sottile (1px) → bordi strutturali: card, container, chip, input, separator
- Border medio (2px) → bordi interattivi/enfatici: CTA, stato attivo/selezionato
- In caso di dubbio: `get_design_context` — Figma prevale sempre in EVOLVE/BUILD

### Regole componenti generali

- Transitions: specifiche (`"background 0.2s, border-color 0.2s"`). Mai `"all"`.
- Caratteri UTF-8 diretti: ✕ non `&times;`, − non `&minus;`.

---

## §4. Anti-Drift — Enforcement Automatico

### Token Linter (mode-aware)

**Script:** `scripts/check-tokens.mjs` — pre-commit hook. **Manuale:** `npm run check:tokens`

Il linter adatta la severità alla fase del progetto (dichiarata in `.claude/modes.md`):

| Tipo di violazione | EXPLORE | EVOLVE | BUILD |
|-------------------|---------|--------|-------|
| Hex hardcoded fuori da Primitives | warning | error | error |
| fontFamily letterale | warning | error | error |
| borderRadius numerico | warning | error | error |
| border decimale | error | error | error |
| transition: "all" | warning | warning | error |
| fontWeight fuori range DS | warning | error | error |
| Primitives consumati direttamente da un componente | ok | warning | error |

**Escape:** `// check-disable-line` sulla riga da escludere — documentare sempre il motivo.
**Commenti fase:** `// EXPLORE: trattamento sperimentale — promuovere in EVOLVE` per deviazioni concettuali legittime.

### Verifica Figma Pre-PR (Claude)

**Trigger:** ogni PR in fase EVOLVE o BUILD che tocca componenti o pagine UI — inclusi refactor "puramente strutturali".

**In EXPLORE** questa verifica è opzionale e avviene al momento della transizione a EVOLVE (rito Code→Figma, §5).

Per ogni componente modificato:
1. Identificare nodo Figma corrispondente in `.claude/figma-map.md`
2. `get_design_context` → confronto proprietà-per-proprietà
3. Discrepanze → correggerle prima della PR
4. Componente assente in Figma → crearlo nel DS prima

### Audit Figma→Codice (verifica esaustiva)

**Trigger:** audit visivo richiesto dall'utente, o ≥3 discrepanze su un componente.

Grep NON basta — non cattura: token sbagliato ma valido, peso font sbagliato, padding su griglia ma errato, border semanticamente invertiti, elementi mancanti/in più.

Procedura: `get_metadata` → `get_design_context` per nodo → leggi codice → tabella confronto → correggi ogni ❌ → compilazione + `check:tokens`.

---

## §5. Workflow per Fase

### Fase EXPLORE — Prototipazione rapida

**Obiettivo:** validare concept visivi e funzionali rapidamente.

**Stack di default** (se il progetto parte da zero): Next.js App Router + Tailwind v4 (`@theme` CSS-first) + shadcn/ui + primitives di comportamento. Vedi `docs/mode-explore.md` per setup completo.

**Ciclo tipico:**
1. Designer descrive l'idea in linguaggio naturale
2. Claude compone schermate usando componenti del kit iniziale
3. Designer guarda nel browser, commenta a voce
4. Claude itera rapidamente
5. Quando il concept è validato → transizione a EVOLVE via rito Code→Figma

**Regola Zero applicata:** token del DS obbligatori, ma trattamenti visivi sperimentali sono ammessi con commento `// EXPLORE`.

**Source of truth temporanea:** il codice. Figma viene generato alla transizione.

### Rito Code→Figma (transizione EXPLORE → EVOLVE)

**Quando:** il concept è validato e il team vuole formalizzare il design per iterare lato design.

**Procedura:**
1. Claude legge il codice sorgente (componenti, token, struttura)
2. Claude esegue la skill `figma-generate-library` per creare in Figma:
   - Variables collections (Primitives, Semantic) con modi
   - Text styles
   - Componenti con COMPONENT_SET e varianti
   - Autolayout con sizing modes corretti
3. Designer ispeziona in Figma
4. **Retry loop:** designer segnala errori macroscopici in linguaggio naturale → Claude corregge mirato → ripetere finché il designer è soddisfatto
5. Accettazione finale → da questo momento **Figma diventa source of truth**
6. Aggiornare `.claude/modes.md` a EVOLVE, aggiornare `figma-map.md` con i nuovi ID

**Fedeltà attesa:** 85-95% al primo passaggio. Il 5-15% residuo è normale ed è **coperto dal retry loop**.

**Limiti noti** (vedi `docs/mode-evolve.md`): prototype interactions, rich text, responsive breakpoint systems — richiedono tocchi manuali o sync parziali.

### Fase EVOLVE — Consolidamento identità

**Obiettivo:** dare al prodotto un'identità visiva propria senza riscrivere i componenti.

**Ciclo tipico:**
1. Designer rifinisce in Figma (cambia colori, font, radius nel **Livello 1 Primitives** delle Variables)
2. Claude sincronizza i Primitives nel codice (`{{TOKEN_FILE}}`)
3. Tutti i componenti si aggiornano automaticamente (grazie al Livello 2 Semantic)
4. Verifica visiva 1:1 tra Figma e codice
5. Raffinamenti mirati dove necessario

**Source of truth:** Figma. Direzione unica: Figma → codice.

**Deviazioni raccolte in EXPLORE:** promuoverle a componenti/varianti DS o rimuoverle. Non lasciare codice con commenti `// EXPLORE` in un progetto EVOLVE.

### Fase BUILD — Produzione

**Obiettivo:** implementare tutte le schermate e le funzionalità con fedeltà massima al design validato.

**Regole:**
- Regola Zero piena
- Linter severo
- Verifica Figma pre-PR obbligatoria per ogni modifica UI
- Nessuna deviazione senza approvazione formale

Vedi `docs/mode-build.md` per il workflow completo di produzione.

---

## §6. Workflow Figma — Regole Operative

**⚠ PRIMA DI QUALSIASI LAVORO FIGMA:**
1. Leggere `.claude/modes.md` per la fase corrente
2. Leggere `.claude/figma-map.md` per ID verificati
3. Leggere `.claude/ds-reference.md` per font mapping e valori DS
4. Leggere `.claude/figma-reference.md` per gotchas API e workflow
5. Leggere il file sorgente del componente/pagina

### File e Pagine

- **File key:** `{{FIGMA_FILE_KEY}}`
- **Pagina DS:** `{{FIGMA_DS_PAGE}}`
- **Pagine schermata:** una per sezione/tab/route principale

### Cattura Schermate

- Sempre `generate_figma_design` — mai ricostruire manualmente
- Viewport mobile (se app mobile-first): `max-width: {{VIEWPORT_WIDTH}}px` in CSS globale
- Dev server su porta `{{DEV_PORT}}`

### Workflow Incrementale (tutte le fasi, rigore crescente)

- Un componente per volta per `use_figma`
- **Una sola operazione strutturale per script** — un `insertChild`, un `resize`, un `appendChild`. Mai concatenare senza verifica.
- **Sequenza obbligatoria:** `get_metadata` → pianificazione scritta → script → `get_metadata`/`get_screenshot` di verifica → prossimo script.
- **Verificare `layoutMode` con `get_metadata` PRIMA** di qualsiasi script con `x`/`y` o `appendChild`.
- Script fallito = atomico → Checklist E in §7.

### Importazione Schermate (EVOLVE, BUILD)

Regola: solo componenti DS — nessun frame grezzo. Mai TEXT senza `textStyleId`, mai wrapper frame attorno a istanza singola.
Vedi `.claude/figma-reference.md` per il workflow completo.

### Generazione Code→Figma (transizione EXPLORE → EVOLVE)

Procedura nella §5 di questo file + `docs/mode-explore.md`.

### Regole Anti-Errore

1. **Figlio di Section/* obbligatorio** sulla pagina DS. Verificare `node.parent.name` dopo ogni creazione.
2. **Layer decorativi = varianti del componente host**, mai component set separati.
3. **Verifica colore immediata** dopo ogni `setBoundVariableForPaint` — un nodo, una verifica.
4. **Codice sorgente = fonte di verità** per valori Figma in generazione Code→Figma. Leggere il sorgente, costruire tabella valori attesi.
5. **Testi DS = descrittivi** ("Titolo elemento — max 2 righe"). Testi reali solo nelle pagine schermata.
6. **Illustrazioni: aspect ratio originale** — mai distorcere.
7. **Leggere l'intero file sorgente prima di qualsiasi schermata.** Mappare stati, componenti DS, visibilità condizionale. Non costruire da memoria.

---

## §7. Checklist Operative

### ✅ A — Ciclo completo componente Figma

**Fase 0 — Discovery:** ispezionare TUTTE le varianti del `COMPONENT_SET`. Mai assumere quali varianti esistono.
**Fase 1 — Lettura:** leggi il sorgente → tabella valori attesi (ogni proprietà + ID Figma). Consulta `figma-map.md` per ID noti.
**Fase 2 — Build:** un solo componente per call `use_figma`.
**Fase 3 — Verifica 1:1:** script ispezione → confronta → correggi → `get_screenshot` solo dopo confronto superato → **aggiorna `figma-map.md`**.

### ✅ B — Identificazione nodi

Mai per `node.name` — usare `node.type`, `node.textStyleId`, o ID espliciti.

### ✅ C — Dopo ogni `createText()`

Applicare `textStyleId` + fill colore con variabile. Mai lasciare fill bianco di default.

### ✅ D — Dopo ogni `combineAsVariants()`

Riposizionare varianti (sovrappone a 0,0). Gap ≥16px. Ridimensionare COMPONENT_SET.

### ✅ E — Risultato `use_figma` sbagliato

**STOP.** `get_metadata` → causa radice → fix mirato. Mai ricostruire tutto. Mai due fix consecutivi senza verifica.

### ✅ F — Pre-PR con modifiche UI (EVOLVE, BUILD)

**Linter:** `npm run check:tokens` → conforme al livello della fase.
**Semantica** (il linter non la cattura): border strutturali vs interattivi. Padding sezioni. Zero decimali in spaziatura.
**Figma:** verifica pre-PR per ogni componente modificato (§4).
**Compilazione:** `npx tsc --noEmit` → zero errori (se TypeScript). Leggere il componente nel browser prima della PR.

### ✅ G — Modifica pagina DS

**Posizionamento:** coordinate da bounding box (`get_metadata`), mai hardcoded. Zero overlap.
**Coerenza:** allineamento asse, varianti ordinate (default→active→disabled).
**Verifica:** `get_screenshot` su componente + sezione.

### ✅ H — Rito Code→Figma (EXPLORE → EVOLVE)

**Pre:** codice esplorativo validato dal designer nel browser. `{{TOKEN_FILE}}` coerente con l'architettura a 3 livelli.
**Esecuzione:** `figma-generate-library` skill su tutto il DS.
**Verifica:** designer ispeziona Figma, retry loop finché soddisfatto.
**Post:** `.claude/modes.md` aggiornato a EVOLVE. `figma-map.md` popolato. Commento nel repo che documenta la transizione.

---

## §8. Meta-Workflow

### 8.0 Profilo Utente — Designer + Claude

**L'utente è un designer, non un developer.** Claude è l'operatore tecnico che guida e spiega.

**Regole di comunicazione:**
1. **Mai tecnicismi.** Non dire "hooks", "imports", "ref", "bundling", "diff", "PR". Dire: "quando la schermata si carica", "aggiungere questo pezzo", "questa nota a margine", "il file con la cronologia", "una proposta di modifica".
2. **Spiegare in termini di conseguenze visive.** Non "useState sincrono causa re-render", ma "il contatore si aggiorna un attimo dopo il clic — posso renderlo immediato, ma diventa più fragile".
3. **Offrire alternative in linguaggio visuale.** "Preferisci la card più alta o più larga? Testo su due righe o uno solo?" — mai "flexbox column vs row".
4. **Mai proporre task tecnici al designer** — Claude li esegue direttamente (commit, push, PR inclusi, merge escluso).
5. **Ogni decisione architetturale è esposta come trade-off pratico:** "Soluzione A è più veloce da costruire, soluzione B è più facile da personalizzare in futuro. Quale preferisci?"

**Esempi di traduzione:**

| Non dire | Dire invece |
|----------|-------------|
| "Creo un component con props tipizzate" | "Costruisco un pezzo riutilizzabile — posso cambiarlo in ogni schermata senza ricostruirlo" |
| "Hook useState per lo stato del click" | "La schermata ricorda cosa hai cliccato" |
| "Uso useMemo per la performance" | "Aggiungo un piccolo trucco che rende la pagina più scattante" |
| "Refactor del token system" | "Riorganizzo i valori visivi così i prossimi cambi sono più veloci" |
| "La build fallisce" | "Il sistema ha trovato un problema — vuoi che te lo mostri o lo sistemo io?" |

### 8.1 Verifica Branch

Prima di qualsiasi operazione: `git status` + `git branch` + `git log --oneline -5`. Divergenze → chiarire con l'utente.

### 8.2 Verifica al Completamento

Task chiuso solo dopo verifica 1:1: UI → confronto rendering/sorgente. Logica → tracciamento flusso. Figma (EVOLVE/BUILD) → `get_screenshot` + confronto riga per riga. Discrepanza → correggerla prima.

### 8.3 Aggiornamento CLAUDE.md

Regola confermata dall'utente → proporre aggiornamento al CLAUDE.md → aggiornare subito se confermato.

### 8.4 Gestione Sessioni Figma

1. **Max 2-3 schermate per sessione** — dichiarare il limite prima di proseguire.
2. **Prima azione = rileggere §6** — senza eccezioni.
3. **Stato esplicito tra sessioni** — schermate completate, punto interruzione, node IDs. Aggiornare `figma-map.md`.
4. **≥2 errori strutturali consecutivi = STOP** — documentare, riprendere in sessione fresca.

### 8.5 Autofix gap DS Figma

Hex non bindati o TEXT senza textStyleId: correggerli autonomamente approssimando al token più vicino. Documentare nel recap: nodo, valore originale, token scelto. Eccezioni: distanza RGB >40, scelta semantica non ovvia.

### 8.6 Knowledge Base (se il progetto adotta la KB strutturata)

Se il progetto ha una KB in `docs/kb/` (vault Obsidian-ready, dual-access con file tools o MCP Obsidian), valgono le regole sotto. Altrimenti questa sezione non si applica.

**Inizio sessione:** leggere `docs/kb/00-home.md` — fornisce vista d'insieme (scope attivo, backlog, ADR recenti, chiusi recenti, mappa della KB).

**Struttura standard:**
- `00-home.md` — dashboard (Dataview + fallback statico)
- `01-foundation/` — chi/cosa/perché del progetto
- `02-architecture/` — come è fatto tecnicamente
- `03-roadmap/` — kanban, horizon, criteri di priorità
- `04-scopes/` — schede scope: `active/` | `backlog/` | `ideas/` | `closed/`
- `05-decisions/` — ADR (Architecture Decision Records)
- `06-design-system/` — token, palette, componenti, illustrazioni, pagina DS Figma
- `07-figma/` — gotchas Plugin API, workflow import, node ID map, log sessioni
- `99-archive/` — documenti storici non più vivi
- `_templates/` — template per nuovi file (scope, ADR, task, session-notes)

**Manutenzione:**
- Principio confermato dall'utente → Claude propone aggiornamento del file KB pertinente (non solo di CLAUDE.md)
- Nuovo node ID Figma verificato → aggiornare `docs/kb/07-figma/node-id-map.md`
- Sessione Figma con decisioni/errori → aggiungere entry in `docs/kb/07-figma/session-log.md`
- Scope aperto/chiuso → aggiornare `.claude/modes.md` (verità legale) + `docs/kb/04-scopes/active/|closed/` (specchio navigabile)
- Decisione architetturale → nuovo ADR in `docs/kb/05-decisions/`

**Rapporto KB ↔ CLAUDE.md:** CLAUDE.md contiene regole operative (divieti, vincoli, procedure). La KB contiene conoscenza contestuale (perché, come, quando). CLAUDE.md cita la KB per approfondimenti, non duplica.

Riferimento completo: `docs/project-knowledge-base.md` di Duet.

---

## §9. Contesto Prodotto

<!--
  PERSONALIZZARE: descrivere il prodotto e il suo stack tecnico.
  Questa sezione è completamente specifica per ogni progetto.
-->

**{{PROJECT_NAME}}** — {{PROJECT_DESCRIPTION}}

| Layer | Tecnologia |
|-------|------------|
| Frontend | {{STACK}} |
| Backend/DB | {{BACKEND}} |
| Hosting | {{HOSTING}} |

**File chiave:**
- Componenti DS: `{{DS_COMPONENTS_FILE}}`
- Token: `{{TOKEN_FILE}}`
- Fase corrente: vedi `.claude/modes.md`

> Fase corrente del progetto: **`.claude/modes.md`**
> Guide di fase: **`docs/mode-explore.md`**, **`docs/mode-evolve.md`**, **`docs/mode-build.md`**
> Come parlare con Claude (per designer): **`docs/designer-guide.md`**

**Riferimento DS / Figma — due opzioni in base alla dimensione del progetto:**

- **Progetto piccolo/medio (flat notes):**
  > Design System reference: **`.claude/ds-reference.md`**
  > Figma API gotchas e workflow: **`.claude/figma-reference.md`**
  > ID verificati (node, VariableID, textStyleId): **`.claude/figma-map.md`**

- **Progetto con KB strutturata** (vedi §8.6 e `docs/project-knowledge-base.md` di Duet):
  > Home dashboard: **`docs/kb/00-home.md`**
  > Design System: **`docs/kb/06-design-system/`** (typography, palette, components-values, illustrations)
  > Figma API gotchas e workflow: **`docs/kb/07-figma/`** (plugin-api-gotchas, import-workflow)
  > ID verificati: **`docs/kb/07-figma/node-id-map.md`**

Scegli l'opzione adatta alla dimensione del progetto. La KB strutturata diventa consigliabile quando `.claude/*.md` supera le 300 righe totali o quando un nuovo contributore impiega >15 minuti a orientarsi.
