# Duet

> **Il duetto tra designer e Claude — Figma e codice sempre in sincrono, dal primo concept alla produzione finale.**

Un framework per passare dal design al codice — e viceversa — con coerenza perfetta. Il designer dirige, Claude esegue, Figma e codice restano sempre allineati. Zero drift, zero approssimazione, zero tecnicismi richiesti.

---

## Cos'è

Questo repository raccoglie il metodo, le regole e gli strumenti per lavorare con Claude (AI) su progetti di prodotto digitale, dall'idea esplorativa alla produzione finita.

Il framework è il risultato di un processo di sviluppo reale, distillato per essere riutilizzabile su qualsiasi progetto.

Il risultato:
- Il designer prova idee rapidamente senza disegnare ogni schermata
- Il design e il codice restano sempre allineati 1:1 — senza drift
- Quando il concept è validato, il brand può essere applicato senza riscrivere componenti
- Il prodotto finale raggiunge fedeltà massima al design

---

## Le 3 modalità operative

Il framework prevede 3 modalità con regole, strumenti e livelli di rigore diversi. **Non sono fasi temporali rigide** — sono **modi operativi dichiarabili per obiettivo**. Un progetto può usare un solo mode alla volta, oppure averne più attivi in parallelo su branch diversi (vedi "scope multipli" più sotto).

```
    EXPLORE              EVOLVE              BUILD
   ┌────────┐         ┌────────┐         ┌────────┐
   │ Provi  │         │  Dai   │         │Produci │
   │ idee   │         │identità│         │con     │
   │velocem.│         │ al     │         │fedeltà │
   │        │         │ brand  │         │massima │
   └────────┘         └────────┘         └────────┘
   
   Source of         Source of           Source of
   truth:            truth:              truth:
   CODICE            FIGMA               FIGMA
```

### EXPLORE — Prototipazione rapida
Hai un'idea e vuoi vederla funzionare nel browser in 30 minuti. Claude parte da un kit iniziale ben progettato, assembla schermate, tu dirigi a voce. Il codice è la tua lavagna. Quando il concept è validato, un **rito Code→Figma** trasforma il codice esplorativo in un file Figma perfetto — con componenti, varianti, variabili, autolayout — come se l'avesse disegnato il miglior designer del team.

→ `docs/mode-explore.md`

### EVOLVE — Consolidamento e identità
Il concept è solido, il file Figma esiste. Ora dai al prodotto un'identità visiva propria. Grazie all'architettura token a 3 livelli (il "magazzino del brand"), basta modificare i colori, i font, le curve base — tutto il resto si aggiorna automaticamente. I componenti non si toccano.

→ `docs/mode-evolve.md`

### BUILD — Produzione
Il design è consolidato, il DS è brandizzato. Ora si produce con fedeltà pixel-perfect. Zero deviazioni, linter severo, audit Figma pre-PR per ogni modifica. La fase del rigore massimo.

→ `docs/mode-build.md`

---

## Scope multipli — il framework nella vita reale

Nei prodotti reali, un solo mode raramente basta. Un prodotto in BUILD può avere contemporaneamente:
- Uno scope **EXPLORE** per testare una nuova feature sperimentale
- Uno scope **EVOLVE** per un refresh parziale del brand (es. solo colori)
- Un secondo scope **BUILD** per un A/B test con variante parallela

Ogni scope vive su un branch Git dedicato. Claude riconosce il branch corrente, applica le regole giuste, isola i lavori. Il designer dichiara obiettivi in linguaggio naturale ("apri un'esplorazione per il nuovo onboarding") — Claude gestisce il resto.

**7 pattern realistici** coperti, dal refresh parziale del DS all'hotfix urgente, dal porting di componenti al lavoro con collaboratori esterni:

→ `docs/advanced-scopes.md`

---

## Da dove partire

| Se... | Parti con |
|-------|-----------|
| Ho un'idea, voglio provarla rapidamente | default mode **EXPLORE** |
| Ho un DS generico da brandizzare per un nuovo prodotto | default mode **EVOLVE** |
| Ho un design Figma completo da implementare | default mode **BUILD** |
| Ho un prodotto già in produzione e voglio esplorare una feature | default mode **BUILD** + scope **EXPLORE** sulla feature |
| Ho un prodotto in produzione e devo rebrandarlo | default mode **BUILD** + scope **EVOLVE** (oppure cambio il default a EVOLVE temporaneamente) |

---

## Cosa ottieni da questo framework

- **Velocità in EXPLORE:** dalla prima idea al browser in 15-30 minuti
- **Zero drift in EVOLVE e BUILD:** Figma e codice sempre 1:1, garantito da linter + audit automatici
- **Rebrand indolore:** cambiare l'identità visiva non significa riscrivere i componenti
- **Memoria strutturale:** ogni sessione aggiorna file di riferimento — il prossimo che si siede al tavolo parte dal punto giusto, non da zero
- **Knowledge Base opzionale:** quando il progetto cresce oltre le poche settimane, una KB strutturata (tassonomia `00-home → 99-archive`, frontmatter standard, dual-access file-tools + Obsidian) tiene in ordine scope, ADR, riferimenti DS/Figma e cronologia sessioni. Vedi [`docs/project-knowledge-base.md`](./docs/project-knowledge-base.md)
- **Zero tecnicismi per il designer:** Claude è istruito a parlare sempre in linguaggio visuale/concettuale, mai gergo

---

## Struttura del repository

```
Duet/
├── README.md                    ← sei qui
├── PHILOSOPHY.md                ← perché il framework funziona
├── SETUP.md                     ← come adottarlo su un nuovo progetto
│
├── templates/
│   ├── CLAUDE.md                ← istruzioni operative per Claude (da personalizzare)
│   ├── .claude/
│   │   ├── modes.md             ← mode default + scope attivi del progetto
│   │   ├── figma-reference.md   ← gotchas API Figma (universali)
│   │   ├── ds-reference.md      ← riferimento design system (3 livelli token)
│   │   └── figma-map.md         ← mappa ID Figma verificati (si popola nel tempo)
│   └── kb/                      ← scheletro Knowledge Base strutturata (opzionale)
│       ├── 00-home.md           ← dashboard con query Dataview
│       ├── 01-foundation/ ... 07-figma/
│       ├── 99-archive/
│       └── _templates/          ← scope · ADR · task · session-notes
│
├── scripts/
│   ├── check-tokens.mjs         ← linter anti-drift (severità variabile per fase)
│   └── check-tokens.config.json ← configurazione per fase
│
└── docs/
    ├── mode-explore.md          ← guida mode EXPLORE (esplorazione)
    ├── mode-evolve.md           ← guida mode EVOLVE (identità)
    ├── mode-build.md            ← guida mode BUILD (produzione)
    ├── advanced-scopes.md       ← 7 pattern scope-multipli (casi reali)
    ├── designer-guide.md        ← come parlare con Claude (per designer)
    ├── figma-to-code-fidelity.md   ← tecniche di porting Figma↔CSS 1:1
    ├── lessons-promotion.md     ← rituale per promuovere lezioni dai progetti
    ├── project-knowledge-base.md   ← tassonomia KB per progetti che crescono
    └── faq.md                   ← domande frequenti
```

---

## Come iniziare

**→ Leggi [`SETUP.md`](./SETUP.md)** — guida passo-passo, pensata per non-tecnici.

Se vuoi prima capire il perché, leggi [`PHILOSOPHY.md`](./PHILOSOPHY.md).

Se vuoi sapere come parlare con Claude una volta operativo, leggi [`docs/designer-guide.md`](./docs/designer-guide.md).

---

## Stack di riferimento

Il framework è sviluppato e ottimizzato per:
- **Frontend:** Next.js App Router + TypeScript + Tailwind v4
- **Componenti base:** shadcn/ui + primitive di comportamento
- **Design:** Figma con Variables + stili testo + COMPONENT_SET
- **AI:** Claude via Claude Code (CLI) + MCP Figma

Le istruzioni per adattarlo ad altri stack (React puro, Vue, Svelte) sono in [`SETUP.md`](./SETUP.md).

---

## Contribuire

Hai migliorato il framework su un tuo progetto? Apri una PR. La conoscenza collettiva è la fonte di verità anche qui.
