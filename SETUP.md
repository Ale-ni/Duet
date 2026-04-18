# Setup

L'approccio di Duet al setup segue lo stesso principio del framework: tu dirigi, Claude esegue. Non ti verrà chiesto di eseguire comandi nel terminale, di modificare file di configurazione, o di conoscere termini tecnici. Dedichi 10-15 minuti a una conversazione con Claude, e lui prepara tutto.

Questa pagina spiega cosa aspettarti. L'appendice in fondo raccoglie i passaggi manuali equivalenti — utili se vuoi capire cosa accade sotto, o se preferisci procedere in autonomia.

---

## Cosa serve prima di iniziare

### Una cartella di progetto

Se hai già un progetto (codice, file, una repository esistente), il setup di Duet si innesta lì dentro senza conflitti. Se parti da zero, va bene lo stesso: al primo scambio Claude ti chiederà di creare una cartella nuova.

La cartella deve essere un posto stabile del tuo computer — non il Desktop, non Downloads. In genere `~/Documents/nome-progetto/` o `~/Projects/nome-progetto/` sono buone destinazioni.

### Claude Code

È lo strumento con cui parlerai con Claude in questo progetto. Si installa una volta sola sul tuo computer. Se non sai se ce l'hai già, cerca "Claude Code" nelle tue applicazioni oppure chiedi a chi ti ha configurato il computer. Se non è presente, la guida di installazione ufficiale è su `claude.com/code` e offre tre modalità: app desktop, estensione per VS Code, o versione da terminale.

Una precisazione importante: Claude Code non è la stessa cosa di Claude via browser (`claude.ai`). Per il setup di Duet serve specificatamente Claude Code, perché deve poter leggere e scrivere file del tuo progetto. La versione browser non può farlo.

### Un file Figma (opzionale in questa fase)

Se hai già il design system del progetto disegnato in Figma, tienilo a portata di mano — al momento opportuno Claude ti chiederà il link. Se non ce l'hai ancora, nessun problema: la procedura lo gestisce comunque. In fase EXPLORE il Figma nasce alla fine dell'esplorazione, non all'inizio; in fase EVOLVE o BUILD, Claude ti guiderà nel collegarne uno esistente o nel creare la cornice di partenza.

### Cose che il tuo computer probabilmente ha già

Node.js (l'ambiente che fa girare il linter e gli strumenti di sviluppo) e Git (il sistema che tiene traccia delle modifiche) sono quasi sempre già presenti su un Mac usato per lavoro di design o sviluppo. Se manca qualcosa, Claude lo rileva durante il setup e ti dice come procedere in linguaggio semplice.

---

## L'avvio — una singola frase

Apri Claude Code nella cartella del progetto. Poi copia e incolla esattamente questa frase:

> "Voglio adottare il framework Duet in questo progetto. Guidami con domande in linguaggio semplice, fai tu ogni passo tecnico, parla sempre in italiano. Il repository di riferimento è https://github.com/Ale-ni/Duet."

Questa frase fa tre cose contemporaneamente: dice a Claude *cosa* fare (adottare Duet), *come* comportarsi (linguaggio semplice, operatore tecnico), e *dove* trovare i materiali sorgente (il repo GitHub). Da qui in avanti Claude prende il controllo dell'iniziativa.

Un vantaggio pratico di questo approccio: non devi preparare risposte in anticipo. Claude porrà le domande una alla volta, aspettando ogni volta la tua risposta prima di procedere oltre. Se una domanda ti mette in difficoltà, puoi sempre rispondere "non so, aiutami a capire" — non è una lacuna da nascondere, è parte del dialogo.

---

## Le domande che Claude ti farà

Tipicamente sono 3 o 4, nell'ordine che segue. Se la situazione lo richiede Claude chiede chiarimenti supplementari; se invece il progetto è semplice o ha valori chiaramente deducibili, alcune domande le risolve con default sensati che ti sottopone per conferma.

### 1. Il nome del progetto

Una parola, due al massimo. Serve per dare un'identità ai file di configurazione e per comparire nei riepiloghi che Claude genererà nelle sessioni future.

Esempi di risposta: "Ricettario", "Cantina", "MiaApp", "TrattoriaDigitale". Se non sai ancora quale sarà il nome definitivo, va bene anche "Progetto" o "Nuovo" — è una decisione che puoi rivedere in seguito chiedendo a Claude di rinominare i riferimenti.

### 2. La fase di partenza

Questa è la domanda più importante del setup, perché determina le regole operative che Claude applicherà. Claude ti presenterà tre opzioni in linguaggio pratico:

- *"Ho un'idea e voglio vederla funzionare rapidamente nel browser"* → la fase è **EXPLORE** (esplorazione veloce, kit di partenza predefinito, il codice è la lavagna)
- *"Ho un design system generico o di partenza, e serve brandizzarlo per il nuovo prodotto"* → **EVOLVE** (consolidamento identità, architettura token a 3 livelli, Figma come fonte di verità)
- *"Ho il design completo in Figma, serve implementarlo con fedeltà"* → **BUILD** (produzione, rigore massimo, audit Figma pre-PR obbligatorio)

Se esiti, rispondi *"Aiutami a decidere"*. Claude ti farà 2-3 domande supplementari (hai già un Figma completo? c'è un'identità di brand forte e stabile? cosa vorresti vedere prima di tutto?) e proporrà la fase che ritiene adatta, spiegandoti il perché e lasciandoti l'ultima parola.

Questa scelta non è irreversibile. Un progetto può cambiare fase quando matura, e — grazie al modello degli scope — può anche avere più modalità operative attive contemporaneamente su branch diversi.

### 3. Il file Figma del progetto

Se ce l'hai, passa a Claude il link che vedi nella barra dell'indirizzo quando sei in Figma (quello che inizia con `figma.com/design/...`). Claude da lì estrae automaticamente l'identificativo del file e la pagina del design system.

Se non ce l'hai ancora, dì semplicemente *"Non ho Figma al momento"*. In EXPLORE questa è la situazione normale: il Figma nasce alla fine dell'esplorazione attraverso un passaggio dedicato (il rito Code→Figma) che trasforma il prototipo in un file Figma completo di componenti, varianti e variabili. In EVOLVE o BUILD, Claude ti accompagnerà nel decidere se agganciare un file esistente o prepararne uno nuovo come parte del setup.

### 4. Lo stack tecnico del progetto

Duet è ottimizzato per Next.js + Tailwind v4 + shadcn/ui — è la combinazione che nel 2026 massimizza la qualità dell'output di Claude, perché è quella su cui ogni strumento AI è più addestrato. Se il tuo progetto usa questo stack (o è nuovo e stai decidendo ora cosa usare), Claude conferma il default e procede senza ulteriori domande.

Se usi qualcosa di diverso (React puro, Vue, Svelte, Next.js di versioni precedenti, o un framework custom), dillo chiaramente: Claude adatta la configurazione mantenendo intatti i principi del framework (le 3 modalità, l'architettura token, le regole di comunicazione). Se non sai rispondere con certezza, rispondi *"Vedi tu cosa trovi nel progetto esistente"*. Claude legge i file già presenti e riconosce lo stack in uso.

---

## Durante il setup — cosa Claude fa per te

Mentre rispondi alle domande, Claude in parallelo esegue tutta la parte tecnica. Non devi saperlo per completare il setup, ma saperlo **a grandi linee** aiuta a non sentirti davanti a una scatola nera. Ecco cosa avviene:

**Porta i template del framework nel tuo progetto.** Questo significa che alla radice della tua cartella comparirà un file chiamato `CLAUDE.md` (è il contratto operativo di Claude, lo consulta a ogni sessione) e una cartella chiamata `.claude/` che contiene i file di riferimento: la mappa del design system, la mappa degli ID Figma che si popolerà nel tempo, la dichiarazione della fase corrente e alcuni appunti tecnici.

**Riempie i "vuoti" dei template con i dati del tuo progetto.** I template partono con segnaposto generici; Claude li sostituisce con le risposte che gli hai dato, in modo che ogni riferimento sia contestualizzato al tuo caso specifico.

**Installa il controllo automatico di coerenza.** Duet include un meccanismo (chiamato "linter dei token") che prima di ogni modifica importante al progetto verifica che non ci siano valori visivi scritti a mano — ogni colore, font, raggio di arrotondamento deve passare dal design system. Claude lo configura con severità adeguata alla fase scelta: permissivo in EXPLORE, progressivamente più stretto in EVOLVE e BUILD.

**Dichiara esplicitamente la fase corrente.** In un file dedicato (`modes.md` nella cartella `.claude/`) scrive con chiarezza qual è la modalità operativa di partenza. Questo file diventa la fonte di verità per capire "dove siamo" in ogni sessione futura — sia per te che per Claude.

**Se hai fornito un Figma, testa la connessione.** Fa una lettura di prova (senza scrivere o modificare nulla) per verificare che il link funzioni e che il file sia raggiungibile. Se emerge un problema — un link errato, un file non condiviso, un permesso mancante — te lo segnala prima di procedere oltre, così non ti trovi a scoprirlo più avanti.

Durante ciascun passaggio Claude ti aggiorna in linguaggio semplice: *"Sto portando i template nel progetto... fatto. Ora configuro il controllo di coerenza per la fase EXPLORE... fatto. Provo a leggere il tuo Figma... connessione ok, vedo 12 pagine e 47 componenti."* Claude non diventa mai muto — ti accompagna a ogni passo.

---

## Alla fine avrai

Un progetto pronto a lavorare. Concretamente, questo si traduce in quattro cose che restano nel tuo progetto e che userai (direttamente o indirettamente) ogni volta che aprirai Claude:

**Un file di regole operative (`CLAUDE.md`) nella radice del progetto.** Non lo devi leggere: è scritto per Claude, non per te. Ma se ti incuriosisce puoi aprirlo in un editor qualunque per dare un'occhiata — scoprirai che contiene le regole che guidano ogni sessione. L'importante è non modificarlo a mano: se vuoi cambiare una regola, diglielo a Claude che lo aggiorna lui.

**Una cartella di riferimento (`.claude/`).** Contiene i file che Claude consulta come manuali: la mappa del tuo design system (token, font, palette), la mappa degli ID Figma (che inizia vuota e si popolerà man mano che lavorate sul design), la dichiarazione della fase corrente, e appunti operativi che maturano sessione dopo sessione. Anche qui: zona tecnica, non serve entrarci di persona.

**Un controllo automatico attivo.** Da questo momento, prima di ogni salvataggio definitivo di modifiche al progetto (il "commit"), il linter dei token controllerà che non ci siano valori visivi hardcoded o altre violazioni delle regole del design system. Se ne trova, blocca il salvataggio e indica cosa correggere — in modo che il codice finale resti sempre coerente con Figma.

**Un progetto riconosciuto dal framework.** Dalla prossima sessione in poi, quando aprirai Claude Code nella cartella del progetto, Claude leggerà automaticamente CLAUDE.md e `modes.md` e capirà subito in che contesto si trova: fase corrente, scope attivi, regole applicabili. Non dovrai rispiegarglielo ogni volta.

---

## La verifica — una sola domanda

Dopo il setup non devi eseguire test tecnici, non devi controllare file a mano, non devi validare alcun comando. Fai a Claude una sola domanda:

> "Facciamo il check: cosa hai configurato, in che mode siamo, cosa manca per iniziare a lavorare?"

Claude ti risponde con un recap strutturato. Tipicamente suona così:

> *"Il progetto [nome] è configurato per la fase [X]. Ho creato il file di regole (CLAUDE.md), la cartella di riferimento (.claude/), e il controllo automatico di coerenza. Il tuo Figma è connesso e leggibile: vedo [numero] pagine. Per iniziare a lavorare puoi chiedermi di [esempio contestuale adatto alla fase]. Non manca nulla di critico."*

Se invece qualcosa è incompleto, Claude te lo dice esplicitamente, spiegando quale conseguenza pratica ne deriva e quali opzioni hai per risolverlo:

> *"Configurazione ok ad eccezione di [punto]. Questo significa che [conseguenza pratica]. Per risolvere posso [proposta di soluzione]. Procediamo in questo modo?"*

In entrambi i casi non c'è da decifrare il risultato — Claude ti porta direttamente alla prossima azione utile.

---

## Se qualcosa non torna

### "Claude mi sta parlando in gergo tecnico"

Diglielo esplicitamente, senza cortesia: *"Troppo tecnico, spiegamelo come se parlassi a un designer."* Claude deve sempre usare linguaggio accessibile quando interagisce con te — se non lo fa, è un'anomalia della sessione corrente, non un comportamento atteso. Il CLAUDE.md del progetto contiene regole molto precise su questo punto, e richiamarlo alla regola è parte del normale flusso di lavoro.

### "Ho risposto male a una domanda e il setup è andato avanti"

Non è un problema. Dì: *"Torna indietro, voglio cambiare la mia risposta sulla domanda [X]."* Claude riapre quella scelta, aggiorna la configurazione, e riprende da lì. Il setup non è un binario a senso unico — è una conversazione, e le conversazioni si correggono.

### "Il setup sembra bloccato, Claude non mi parla da un po'"

Se Claude non pone domande e non ti aggiorna per più di qualche minuto, probabilmente la sessione ha perso il filo. Chiudi Claude Code, riaprilo nella stessa cartella del progetto, e scrivi: *"Avevamo iniziato il setup di Duet. Ripartiamo verificando cosa c'è già e cosa manca."* Claude legge lo stato corrente del progetto, capisce a che punto eravate arrivati, e riprende da lì senza rifare ciò che è già fatto.

### "Mi chiede conferma per operazioni che non capisco"

Quando una domanda tecnica ti arriva oscura, la risposta giusta è sempre chiedere una riformulazione: *"Non capisco cosa mi stai chiedendo. Spiegamelo in termini di cosa cambia per me, poi ti rispondo."* Claude è addestrato a tradurre decisioni tecniche in conseguenze pratiche. Ad esempio, invece di chiederti *"vuoi attivare strict mode nel TypeScript?"* dovrebbe chiederti *"preferisci lavorare con controlli molto severi fin da subito (meno margine di errore ma più rigore) o con controlli più morbidi all'inizio (più libertà ma più rischio di errori invisibili)?"*

### "Voglio capire cosa Claude sta facendo in un dato momento"

Chiedi: *"Fammi un resoconto di tutto quello che hai fatto finora e perché."* Claude produce un riepilogo cronologico leggibile, con motivazioni. Questa è sempre una buona pratica prima di interrompere una sessione lunga, o prima di far vedere il lavoro a un collega, o semplicemente quando senti di aver perso il filo.

### "Qualcosa che Claude ha fatto non mi piace, voglio annullarlo"

Niente paura. Tutto ciò che Claude fa durante il setup è tracciato dal sistema di versioning del progetto (Git). Dì: *"Voglio annullare l'ultima modifica che hai fatto."* Claude spiega cosa verrebbe disfatto, ti chiede conferma, ed esegue il ripristino. Se vuoi tornare indietro di più passi, lo precisi: *"Annulla tutto quello che hai fatto nell'ultima mezz'ora."*

---

## Appendice — Setup manuale

Per chi preferisce vedere i passaggi tecnici sottostanti, o procedere in autonomia senza la guida conversazionale di Claude, questa sezione descrive i passi equivalenti. Il risultato finale è identico a quello prodotto dal setup conversazionale.

### Passo 1 — Copia i template nel tuo progetto

Dal repository del framework (`https://github.com/Ale-ni/Duet`), copia nella radice del tuo progetto:
- `templates/CLAUDE.md` → rinomina in `CLAUDE.md` (nella radice del progetto)
- `templates/.claude/` → rinomina in `.claude/` (nella radice)
- `scripts/check-tokens.mjs` → nella cartella `scripts/` del tuo progetto
- `scripts/check-tokens.config.json` → nella cartella `scripts/`

Opzionalmente, copia anche la cartella `docs/` se vuoi tenere le guide disponibili offline.

### Passo 2 — Personalizza CLAUDE.md

Apri `CLAUDE.md` e sostituisci tutti i segnaposto nel formato `{{NOME}}` con i valori del tuo progetto. I principali:

| Segnaposto | Significato | Esempio |
|-----------|-------------|---------|
| `{{PROJECT_NAME}}` | Nome del progetto | `MiaApp` |
| `{{FIGMA_FILE_KEY}}` | ID del file Figma (parte della URL tra `/design/` e il nome) | `aBcDeFgHiJkLmNoP` |
| `{{FIGMA_DS_PAGE}}` | Nome della pagina Design System in Figma | `🧩 Components` |
| `{{TOKEN_FILE}}` | File dove sono definiti i token | `src/lib/tokens.ts` |
| `{{TOKEN_COLOR}}` | Prefisso token colori | `color.` |
| `{{TOKEN_TYPE}}` | Prefisso token tipografici | `font.` |
| `{{TOKEN_RADIUS}}` | Prefisso token raggi | `radius.` |
| `{{TOKEN_BORDER}}` | Prefisso token bordi | `primitive.border.` |
| `{{STACK}}` | Stack tecnologico | `Next.js 14 + TypeScript + Tailwind v4` |

Per trovare l'ID del file Figma: apri Figma, guarda la barra dell'indirizzo, la parte tra `/design/` e il nome del file è l'ID.

### Passo 3 — Dichiara la fase corrente

Apri `.claude/modes.md`. Imposta `project_default_mode` sulla fase scelta (`explore`, `evolve`, o `build`). Lascia `active_scopes: []` inizialmente. Aggiungi una riga alla cronologia delle transizioni con la data di oggi e la motivazione del setup.

### Passo 4 — Compila il design system di riferimento

Apri `.claude/ds-reference.md`. Popola progressivamente le sezioni con i valori del tuo design system: mapping tra famiglie di font codice/Figma, tabella dei token tipografici, palette colori con ruoli semantici, valori dei componenti principali. Non serve compilarlo tutto subito — partire dai componenti più usati e aggiungere nel tempo è una strategia accettabile.

### Passo 5 — Installa il linter nel progetto

Aggiungi al `package.json` del progetto:

```json
{
  "scripts": {
    "check:tokens": "node scripts/check-tokens.mjs"
  }
}
```

Per attivazione automatica prima di ogni commit, configura Husky (o un hook Git equivalente) che esegua `npm run check:tokens`. Senza questo passaggio il linter è invocabile manualmente ma non si attiva da solo.

### Passo 6 — Test di verifica

Esegui `npm run check:tokens` da terminale nella cartella del progetto. Verifica che:
- Il linter parta correttamente senza errori di configurazione
- Se il progetto ha codice esistente, il linter riporti eventuali violazioni con righe e spiegazioni

Se il codice esistente ha violazioni pregresse legittime (es. valori storici che non si possono correggere subito), documenta ciascuna con un commento `// check-disable-line` e una motivazione scritta. Questo è accettabile come debito tecnico dichiarato — non come abitudine.

### Passo 7 — Prima sessione con Claude

Avvia Claude Code nella cartella del progetto. Come primo prompt, chiedigli di leggere il setup e fare un recap:

> "Leggi CLAUDE.md, .claude/modes.md, .claude/ds-reference.md. Fammi un recap della configurazione, della fase corrente e di cosa manca per iniziare a lavorare."

Claude ti risponde confermando (o correggendo) il setup. Da qui sei operativo.

### Passo 8 (opzionale) — Knowledge Base strutturata

Per progetti che prevedono di crescere oltre le prime settimane, Duet fornisce lo scheletro di una **Knowledge Base** (tassonomia `00-home` → `99-archive`, frontmatter standard per scope/ADR, dashboard con Dataview). È opzionale: progetti piccoli possono restare benissimo sui soli file `.claude/*.md`.

Per adottarla, copia `templates/kb/` di Duet nel tuo progetto come `docs/kb/`. La guida completa (quando adottarla, come mantenerla viva, come migrare da flat notes) è in [`docs/project-knowledge-base.md`](./docs/project-knowledge-base.md).

### Adattamento per altri stack

**React puro (senza Next.js):** tutto il framework funziona identico; sostituisci i riferimenti ad "App Router" con la struttura di routing che usi (React Router, TanStack Router, ecc.).

**Vue / Nuxt:** aggiungi `.vue` ai pattern file del linter (è già previsto). Sostituisci shadcn/ui con shadcn-vue o Radix Vue. I principi (3 modalità, 3 livelli token, Regola Zero) sono identici.

**Svelte / SvelteKit:** aggiungi `.svelte` ai pattern file del linter. Equivalente di shadcn/ui: shadcn-svelte. Il flusso Figma è identico.

**Altri stack / framework custom:** il linter è configurabile via JSON (`scripts/check-tokens.config.json`). I concetti strutturali (fasi, token a 3 livelli, scope-based model) sono agnostic. Nei casi meno convenzionali, un avvio conversazionale del tipo *"Adatta il framework al nostro stack [X]"* è solitamente più efficace del setup manuale, perché Claude può prendere decisioni contestuali sui dettagli di adattamento.
