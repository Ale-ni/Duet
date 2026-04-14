# Pattern Scope-Multipli — Casi Realistici

> I prodotti reali raramente vivono in una sola modalità alla volta. Questa guida raccoglie i 7 pattern più frequenti di convivenza tra mode diversi all'interno dello stesso progetto.

---

## Quando ti serve questa guida

Se il tuo progetto ha un solo mode attivo (tutto EXPLORE, tutto EVOLVE, o tutto BUILD), **non ti serve**. Segui la guida della tua fase (`mode-explore.md`, `mode-evolve.md`, `mode-build.md`) e basta.

Ti serve questa guida quando:
- Hai un prodotto in produzione e vuoi **esplorare** una nuova feature senza rischiare il resto
- Devi **rifrescare parzialmente** il design system (solo colori, solo tipografia) mantenendo il resto stabile
- Stai gestendo **A/B test** con varianti che convivono
- Un **hotfix urgente** ha regole diverse dal workflow ordinario
- Stai facendo una **migrazione tecnica** che richiede regole proprie
- Porti un componente da un altro progetto e devi **adattarlo**
- Un **collaboratore esterno** lavora su un pezzo con regole sue

---

## Il meccanismo degli scope — ricapitolo breve

Un **scope** è un obiettivo specifico con:
- Un nome identificativo
- Un `mode` (`explore` / `evolve` / `build`)
- Un `branch` Git dedicato (o un pattern glob come `feat/*`)
- Un `goal` in linguaggio naturale
- Opzionalmente: `owner`, `deadline`, `scope_tokens`, `note`

Lo scope vive in `.claude/modes.md` nella sezione `active_scopes`. Claude, quando lavora su un branch che matcha lo scope, applica il mode corrispondente invece del `project_default_mode`.

**Alla chiusura** dello scope (merge o scarto), il designer lo comunica a Claude e lo scope viene rimosso dalla lista attivi.

---

## Pattern 1 — Exploration in Mature Product

**Situazione:** hai un prodotto maturo in BUILD. Vuoi esplorare un nuovo flusso (onboarding alternativo, nuova feature sperimentale, nuovo trattamento visivo) senza rischiare il resto del prodotto.

**Configurazione:**

```yaml
project_default_mode: build

active_scopes:
  - name: "feat/nuovo-onboarding"
    mode: explore
    branch: feat/nuovo-onboarding
    goal: "Testare flusso onboarding in 3 step invece di 5"
    owner: Designer A
    started: 2026-04-15
    deadline: 2026-05-30
```

**Cosa succede operativamente:**
- Sul branch `main` (e tutti i branch feature ordinari) Claude opera in BUILD — rigore massimo
- Sul branch `feat/nuovo-onboarding` Claude opera in EXPLORE — può sperimentare, usare trattamenti inediti, commentare `// EXPLORE:`
- Il linter applica severità diversa per branch

**Come il designer lo avvia:**
> "Apri un'esplorazione per un nuovo flusso di onboarding. Voglio provare una versione in 3 step invece dei 5 attuali. Prevedo di concluderla entro metà maggio."

Claude propone nome scope, crea branch, aggiorna modes.md.

**Chiusura — 3 possibili esiti:**

**A) Il concept funziona — si integra**
- Claude esegue rito Code→Figma sullo scope (formalizza i nuovi componenti in Figma)
- Designer approva via retry loop
- Merge in main → il nuovo onboarding diventa parte del prodotto BUILD
- Scope rimosso

**B) Il concept funziona ma serve rifinirlo prima di integrare**
- Scope transitiona da `explore` a `evolve` (branch resta)
- Consolidamento identità nello scope
- Poi scope a `build` per l'implementazione finale
- Merge finale in main

**C) Il concept non funziona — si scarta**
- Scope chiuso, branch archiviato
- Eventuale estrazione di idee riutilizzabili
- Scope rimosso

---

## Pattern 2 — DS Partial Refresh

**Situazione:** il prodotto è in BUILD stabile. Il brand decide di svecchiare solo una parte del DS (es. la palette colori, la tipografia, o i raggi di arrotondamento) senza toccare il resto.

**Configurazione:**

```yaml
project_default_mode: build

active_scopes:
  - name: "design/refresh-colori-2026"
    mode: evolve
    branch: design/refresh-colori-2026
    goal: "Svecchiare la palette colori primaria mantenendo tutto il resto"
    scope_tokens: ["primitive.color.accent.*", "primitive.color.neutral.*"]
    owner: Designer A
    started: 2026-04-10
    deadline: 2026-05-10
```

**Il ruolo di `scope_tokens`:**
È **documentazione** di cosa lo scope tocca. Non viene enforced dal linter (sarebbe complesso), ma Claude lo legge e:
- Segnala al designer se si stanno modificando token fuori da `scope_tokens`
- Suggerisce: *"Stai toccando `primitive.font.*` ma non è nello scope_tokens del refresh colori. Vuoi estendere lo scope o questa modifica dovrebbe essere un altro scope?"*

**Come il designer lo avvia:**
> "Voglio rifrescare solo la palette dei colori. Tutto il resto del DS deve rimanere invariato. Non è un rebrand totale, solo i colori primari."

**Chiusura:**
- Dry-run: Claude applica i nuovi colori solo al ramo dello scope, verifica che il resto funzioni
- Se ok → merge in main, DS globale aggiornato sui soli colori
- Scope rimosso

---

## Pattern 3 — A/B Test

**Situazione:** due versioni di una stessa feature devono coesistere in produzione per test con utenti reali.

**Configurazione:**

```yaml
project_default_mode: build

active_scopes:
  - name: "test/checkout-variante-a"
    mode: build
    branch: test/checkout-variante-a
    goal: "Variante A del checkout — 2 step con progress bar"
    owner: Designer A
    started: 2026-04-15

  - name: "test/checkout-variante-b"
    mode: build
    branch: test/checkout-variante-b
    goal: "Variante B del checkout — 1 step con accordion"
    owner: Designer A
    started: 2026-04-15
```

Entrambi in BUILD — non stiamo esplorando, stiamo implementando con rigore due varianti. Il linter applica severità BUILD su entrambi.

**Come il designer lo avvia:**
> "Dobbiamo testare due versioni del checkout in produzione. Apri due scope BUILD paralleli, li integreremo entrambi e lanceremo l'A/B test via feature flag."

**Chiusura (una per scope):**
- Dopo il periodo di test, si decide vincitore
- Scope perdente: scartato, branch archiviato, codice della variante perdente rimosso dal main
- Scope vincitore: diventa l'implementazione standard, feature flag rimosso

---

## Pattern 4 — Hotfix Urgente

**Situazione:** bug visivo critico in produzione. Va risolto in minuti, non in ore. Non c'è tempo per il workflow completo di audit pre-PR.

**Configurazione:**

```yaml
project_default_mode: build

active_scopes:
  - name: "hotfix/card-padding-prod"
    mode: build
    branch: hotfix/card-padding-prod
    goal: "Fix urgente padding card prodotto in prod"
    note: "Workflow accelerato: audit post-fix invece di pre-PR"
    started: 2026-04-15
```

**Il mode resta BUILD** (il rigore sui valori resta — non vogliamo hotfix che introducono nuovi hardcoded), ma alcuni **vincoli procedurali sono rilassati**:
- Skip audit Figma pre-PR se il fix è minimale e atomico (es. padding di una sola card)
- Audit **post-fix** entro 24h per verificare che Figma sia allineato
- Nessun nuovo token, nessuna modifica architetturale, solo il fix mirato

**Come il designer lo avvia:**
> "C'è un bug critico in produzione: la card prodotto ha padding sbagliato. Apri uno scope hotfix, risolvi subito, allineiamo Figma dopo."

Claude esegue il fix rapidamente, ma **ricorda** al designer entro 24h:
> "Il fix in `hotfix/card-padding-prod` è stato mergato ieri. Ora dobbiamo verificare che Figma corrisponda al valore corretto. Procedo con l'audit post-fix?"

**Chiusura:**
- Post-audit completato
- Scope rimosso

---

## Pattern 5 — Migration Incrementale

**Situazione:** il team decide di migrare da uno strumento all'altro (es. Tailwind v3 → v4, o un framework a un altro, o un DS interno a uno standard come shadcn/ui). La migrazione non è "creativa", è tecnica — e richiede settimane o mesi.

**Configurazione:**

```yaml
project_default_mode: build

active_scopes:
  - name: "migration/tailwind-v4"
    mode: evolve
    branch: migration/tailwind-v4
    goal: "Migrazione completa da Tailwind v3 a v4 @theme CSS-first"
    owner: Team tecnico
    started: 2026-04-15
    deadline: 2026-07-15
    note: "Progresso su componenti: 3/40 completati"
```

**Perché mode `evolve`:**
Durante la migrazione si riorganizzano i token (da JS config a CSS @theme, da prefissi vecchi a nuovi, ecc.). Questo è consolidamento strutturale — è EVOLVE per natura. I componenti non cambiano visivamente, ma la loro base tecnica sì.

**Come il designer lo avvia:**
> "Dobbiamo passare a Tailwind v4. Apri uno scope di migrazione, sarà lungo. Prevedo 3 mesi. Aggiorna la nota del progresso man mano."

Claude gestisce migrazione componente-per-componente, aggiorna `note:` con il progresso a ogni sessione.

**Chiusura:**
- Quando tutti i componenti sono migrati e testati
- Merge finale, vecchio codice rimosso
- Scope rimosso

---

## Pattern 6 — Porting Componente da Altro Progetto

**Situazione:** hai un componente maturo in un altro progetto (es. un date picker ben fatto, un editor rich text collaudato) e vuoi portarlo in questo progetto adattandolo al DS locale.

**Configurazione:**

```yaml
project_default_mode: build

active_scopes:
  - name: "port/date-picker"
    mode: evolve
    branch: port/date-picker
    goal: "Porting del date picker dal progetto X, adattandolo al DS locale"
    owner: Designer A
    started: 2026-04-15
    note: "Sorgente: progetto X repo Y, componente DatePicker v2.1"
```

**Perché mode `evolve`:**
Il componente esiste già — non stiamo esplorando. Ma non è nel DS locale — dobbiamo consolidarlo (riallineare token, adattare palette, conformare autolayout). Questo è EVOLVE.

**Come il designer lo avvia:**
> "Voglio portare qui il date picker che abbiamo fatto sul progetto X. Va adattato al nostro DS."

Claude:
1. Legge il componente sorgente
2. Identifica i token non locali (colori diversi, font diversi, radius diversi)
3. Propone il mapping sui token locali
4. Adatta il componente
5. Crea la variante Figma corrispondente
6. Popola `figma-map.md` con il nuovo node ID

**Chiusura:**
- Componente integrato, mappato, testato
- Merge in main
- Scope rimosso

---

## Pattern 7 — Guest Designer / Collaboratore Esterno

**Situazione:** un designer esterno (freelance, agenzia, designer di un altro team) lavora temporaneamente su un pezzo del prodotto. Le sue abitudini e il suo stile di prompt possono essere diversi dai vostri.

**Configurazione:**

```yaml
project_default_mode: build

active_scopes:
  - name: "guest/agency-xyz-sezione-news"
    mode: explore
    branch: guest/agency-xyz-sezione-news
    goal: "Agenzia esterna riprogetta la sezione news"
    owner: Agency XYZ (via Internal Liaison)
    started: 2026-04-15
    deadline: 2026-05-30
    note: "Regole rilassate, integrazione post-consegna"
```

**Cosa cambia rispetto a uno scope EXPLORE normale:**
- Regole comunicative più libere (il guest non conosce il vostro `CLAUDE.md`)
- Lavoro isolato al 100% sul branch
- Alla chiusura dello scope, **prima del merge**, si applica la promotion checklist completa di EVOLVE o BUILD (a seconda della maturità del consegnato) per allineare con gli standard interni

**Come il designer interno lo avvia:**
> "Apriamo uno scope per l'agenzia XYZ che riprogetterà la sezione news. Teniamo il loro branch isolato, poi al merge ci pensiamo noi a consolidarlo."

**Chiusura:**
- Handoff dal guest designer al team interno
- Scope transitiona da `explore` a `evolve` (stesso branch)
- Team interno consolida
- Poi merge in main

---

## Casi "fuori scope framework"

Ci sono tipi di lavoro che **non richiedono uno scope dedicato** — non si fanno con regole di design mode. Il framework li riconosce ma non prescrive il come.

### Performance optimization

Tocca profondità tecniche (bundling, lazy loading, memo) che non sono visive. Claude le esegue ma senza attivare regole di mode UI. Comunicazione al designer in termini di "più scattante/più lento", senza gergo.

### Internationalization / Localization

Preparare l'app per nuove lingue (stringhe esterne, pluralizzazioni, date locali). Richiede cambi di struttura del codice ma non tocca il DS. Si fa su branch dedicati senza entrare nel sistema scope.

### Accessibility remediation

Audit e fix di accessibility (contrasti, focus management, screen reader). Spesso richiede piccoli cambi visivi che rispettano già il DS. Si tratta come BUILD ordinario con focus dichiarato.

### Documentation work

Aggiornamenti a README, CLAUDE.md, docs/, senza toccare codice UI. Non richiede mode particolare.

**Regola generale:** se il lavoro non riguarda il design system o componenti UI visibili, non serve uno scope. Si fa nel branch opportuno con il `project_default_mode`.

---

## Gestione quotidiana di scope multipli

### All'inizio di ogni sessione

Claude legge `.claude/modes.md` e dichiara:
> "Oggi siamo su branch X. Questo è [lo scope Y / il default del progetto] in mode Z. Il linter applica severità [rigore]. Altri scope attivi: [lista breve]. Procediamo?"

Questo evita ambiguità.

### Quando si passa da uno scope all'altro

Cambio branch → Claude rilegge `modes.md`, riconosce il nuovo contesto, lo dichiara:
> "Siamo passati al branch `design/refresh-colori`. Ora siamo nello scope EVOLVE per il refresh colori. Il linter è ora in severità evolve. Il commit precedente sull'altro scope è rimasto lì, nessuna contaminazione."

### Quando chiudere vecchi scope

Scope aperto da troppo tempo (soprattutto EXPLORE) diventa **rumore**. Il designer lo vede in modes.md ma non ci lavora più.

Claude segnala all'inizio della sessione:
> "Lo scope `feat/idea-vecchia` è aperto da 45 giorni senza commit. Ha una deadline scaduta il mese scorso. Vuoi chiuderlo, prolungarlo, o ignorarlo per oggi?"

Il designer decide. **Disciplina:** uno scope non serve mai a "ricordarsi di un'idea" — per quello ci sono i note. Uno scope attivo implica lavoro attivo.

### Quanti scope attivi insieme?

**Pragma:** 1-3 scope attivi contemporanei sono gestibili. 4-5 iniziano a confondere. Oltre, è quasi certo che qualcuno sia abbandonato.

Se Claude rileva >5 scope attivi, lo fa presente e suggerisce una revisione.

---

## Riferimenti

- Configurazione: `.claude/modes.md`
- Regole operative di base: `CLAUDE.md` §1
- Guide di mode: `docs/mode-explore.md`, `mode-evolve.md`, `mode-build.md`
- Come parlare con Claude: `docs/designer-guide.md`
