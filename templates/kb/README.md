# KB template skeleton

Questo è lo scheletro di una Knowledge Base per un progetto Duet.

**Come usarlo:**

1. Copia questa cartella `templates/kb/` nel repo del tuo progetto come `docs/kb/`
2. Rimuovi i `.gitkeep` dalle cartelle via via che scrivi contenuto reale
3. Personalizza `00-home.md` con gli scope attivi, gli ADR recenti, le priorità correnti del progetto
4. Adotta i file di `_templates/` per ogni nuovo scope, ADR, task o session-notes

**Riferimento completo:** [`docs/project-knowledge-base.md`](../../docs/project-knowledge-base.md)

**Struttura:**

```
docs/kb/
├── 00-home.md           ← dashboard (da personalizzare)
├── 01-foundation/       ← chi/cosa/perché del progetto
├── 02-architecture/     ← come è fatto tecnicamente
├── 03-roadmap/          ← kanban, priorità, visione
│   └── kanban.md        ← (template plugin Obsidian Kanban)
├── 04-scopes/           ← schede scope
│   ├── active/
│   ├── backlog/
│   ├── ideas/
│   └── closed/
├── 05-decisions/        ← ADR (vedi _template.md)
│   └── _template.md
├── 06-design-system/    ← token, palette, componenti
├── 07-figma/            ← node ID map, gotchas, session log
├── 99-archive/          ← documenti storici
└── _templates/          ← template per nuovi file
    ├── scope.md
    ├── adr.md
    ├── task.md
    └── session-notes.md
```

**Dopo la copia nel tuo progetto, rimuovi questo `README.md`** — ha senso solo dentro Duet come guida all'adozione.
