# Project Knowledge Base — La memoria strutturale del progetto

> Un progetto accumula conoscenza. Obiettivi, decisioni, cronologia, dettagli tecnici, riferimenti. Senza una struttura, questa conoscenza si disperde in note sparse, commenti, Slack, testa del designer. Con una struttura, diventa un asset riutilizzabile che rende ogni sessione più produttiva della precedente.

---

## Il problema che risolve

Un progetto Duet genera, già dopo poche settimane, parecchia conoscenza contestuale:

- **Perché** abbiamo scelto questa architettura
- **Cosa** contiene lo scope aperto, **cosa** è in backlog, **cosa** è chiuso
- **Dove** vivono i token Figma verificati, gli ID dei nodi, le gotchas dell'API
- **Come** si è evoluta l'identità, la tassonomia, il glossario del dominio
- **Quando** è stata presa una decisione e con quale motivazione

Senza un posto dedicato, questa conoscenza finisce in due destini tossici:

- **Disseminata** in commenti dei file, messaggi Slack, memoria locale di Claude, teste dei singoli contributori — inaccessibile, effimera, destinata a perdersi
- **Imbucata nel CLAUDE.md** fino a farlo esplodere — il file operativo diventa un miscuglio di regole, storia, glossario, diario

Entrambi gli esiti erodono la produttività. Il rimedio è una separazione esplicita:

- **`CLAUDE.md`** = regole operative (divieti, vincoli, procedure). Il "come si lavora".
- **Knowledge Base** = conoscenza contestuale (perché, come, storia, riferimenti). Il "di cosa è fatto il progetto".

Questo documento descrive come costruire e mantenere la KB di un progetto Duet.

---

## La separazione: regole operative vs conoscenza

### CLAUDE.md contiene regole

Cose che Claude deve **applicare**, non sapere. Divieti (niente `window.confirm()`), vincoli (padding sulla griglia 8pt), procedure (prima di un lavoro Figma, leggere X). Il CLAUDE.md cambia di rado; quando cambia, cambia una regola.

### La KB contiene conoscenza

Cose che Claude può **consultare** quando serve contesto. Architettura del prodotto, ADR, stato scope, tabelle di riferimento, log sessioni, glossario. La KB cresce continuamente; ogni aggiunta è un nuovo pezzo di conoscenza, non una nuova regola.

### La linea di taglio

Test per decidere dove va un nuovo contenuto:

> "Se Claude dimentica questo, cosa succede?"

- Se succede **un errore operativo** (un `merge` diretto su `main`, un valore hardcoded, una sessione Figma senza linter) → è una **regola**, va in CLAUDE.md
- Se succede **una decisione meno informata** (suggerimento fuori contesto, perdita di un *why* importante) → è **conoscenza**, va nella KB

CLAUDE.md **cita** la KB per approfondimenti (`> Tassonomia colori: docs/kb/06-design-system/palette.md`), ma non duplica mai il contenuto.

---

## La tassonomia — perché questi numeri

La struttura standard proposta vive in `docs/kb/` nel repo del progetto:

```
docs/kb/
├── 00-home.md           ← dashboard (scope attivo, backlog, ADR recenti)
├── 01-foundation/       ← chi/cosa/perché del progetto
├── 02-architecture/     ← come è fatto tecnicamente
├── 03-roadmap/          ← dove sta andando
├── 04-scopes/           ← stato scope (active | backlog | ideas | closed)
├── 05-decisions/        ← ADR (Architecture Decision Records)
├── 06-design-system/    ← token, palette, componenti, illustrazioni
├── 07-figma/            ← node ID map, gotchas Plugin API, session log
├── 99-archive/          ← documenti storici non più vivi
└── _templates/          ← template per nuovi file (scope, ADR, task, session)
```

### Perché la numerazione prefix

Tre benefici concreti:

1. **Ordine deterministico** nei file manager e in Obsidian — lo stesso su ogni macchina, zero ambiguità
2. **Spazio per l'inserimento** — i salti (`00`, `01`, ..., `99`) lasciano posto a sezioni future senza rinumerare tutto
3. **Affordance semantica** — il numero comunica la distanza dalla fondazione: `01-foundation` è radice, `07-figma` è operativo, `99-archive` è museo

### Perché questi 9 slot (+1 archive + 1 templates)

Ognuno risponde a una domanda diversa che qualcuno — designer, nuovo contributore, Claude in una sessione futura — si porrà prima o poi:

| Cartella | Domanda che risponde |
|----------|---------------------|
| `00-home.md` | "Dove siamo ora?" |
| `01-foundation/` | "Che cos'è questo progetto e per chi?" |
| `02-architecture/` | "Come è fatto sotto il cofano?" |
| `03-roadmap/` | "Dove sta andando?" |
| `04-scopes/` | "Quali scope sono aperti, quali in backlog?" |
| `05-decisions/` | "Perché abbiamo preso questa strada?" |
| `06-design-system/` | "Che token/componenti esistono e cosa significano?" |
| `07-figma/` | "Come lavoriamo con Figma in questo progetto?" |
| `99-archive/` | "Di cosa parlavamo 6 mesi fa e non è più vivo?" |

Se un progetto non ha ancora conoscenza per una cartella, resta vuota — non va forzato del contenuto. Le cartelle vuote sono un segnale onesto di cosa il progetto non ha ancora deciso o documentato.

### Rapporto con il framework Duet

Due aree della KB riflettono direttamente concetti Duet:

- **`04-scopes/`** specchia `.claude/modes.md`. Quest'ultimo è la **verità legale** (letto da Claude all'inizio di ogni sessione per determinare il mode attivo). La KB ne è lo **specchio navigabile**, con una scheda per ogni scope — frontmatter standard (status, priority, effort, branch, related ADRs) e narrativa (obiettivo, motivazione, definition of done).
- **`05-decisions/`** è dove le **lezioni non promuovibili a Duet** ma importanti per il progetto restano vive come ADR. Le lezioni agnostiche continuano a essere promosse in Duet via `lessons-promotion.md`; le decisioni progetto-specifiche (tipicamente meno universali) restano qui.

---

## Dual-access: file tools + MCP Obsidian

La KB è **markdown puro** — cartelle e file `.md`. Questo garantisce:

- **Accessibile sempre via file tools nativi** (lettura, scrittura, grep, edit) di Claude Code — nessuna dipendenza esterna
- **Apribile come vault Obsidian** per navigazione rich, backlink, Dataview, Kanban, canvas — nessuna conversione

Il vault non ha bisogno di essere nel repo radice: vive dentro `docs/kb/`, convive pacificamente con tutto il resto del progetto. Il `.obsidian/` locale è gitignorato parzialmente (config condivisa sì, workspace personale no).

### MCP Obsidian: quando conviene

Il [package `obsidian-mcp`](https://github.com/StevenStavrakis/obsidian-mcp) permette a Claude di interagire con la KB anche come "vault operator" — creare note, aggiungere tag, cercare semanticamente — non solo come file system.

Utile quando:
- La KB cresce oltre ~50-100 file e la ricerca full-text nativa del filesystem diventa scomoda
- Si vuole interrogare la KB con query Dataview programmaticamente
- Si usa Obsidian come interfaccia primaria di consultazione (non solo il codice)

**Non necessario** per progetti piccoli o medi: i file tools nativi bastano. La KB funziona identicamente con o senza MCP — l'MCP è solo un'interfaccia aggiuntiva.

Configurazione minima (in `.mcp.json` del progetto, gitignorato perché il path è locale):

```json
{
  "mcpServers": {
    "obsidian": {
      "command": "npx",
      "args": ["-y", "obsidian-mcp", "/path/assoluto/al/vault/docs/kb"]
    }
  }
}
```

---

## Il frontmatter come contratto

Ogni scheda scope, ADR, task, session-notes ha **frontmatter YAML** con campi standard. Questo non è un vezzo estetico — è un contratto che abilita:

- **Query Dataview** nel `00-home.md` (dashboard auto-aggiornata)
- **Filtro rapido** per status, priority, effort (backlog ordinabile senza lettura manuale)
- **Trail di dipendenze** (scope che dipendono da altri, ADR correlati)

I template in `_templates/` fissano lo schema. Tre sono i contratti canonici:

- **Scope** — `name`, `mode`, `status`, `priority`, `effort`, `branch`, `started`, `closed_on`, `summary`, `depends_on`, `related_adrs`
- **ADR** — `id`, `title`, `date`, `status`, `impact`, `context`, `decision`, `alternatives`, `consequences`, `supersedes`, `tags`
- **Session notes** — `date`, `scope`, `branch`, `tags`

Un frontmatter piccolo e consistente vale mille tag sparsi.

---

## Home dashboard — il punto di ingresso

`00-home.md` è l'unico file che **ogni sessione Claude deve leggere all'inizio**. Deve rispondere in 30 secondi a tre domande:

1. Cosa sta succedendo **ora** (scope attivo, branch)?
2. Cosa viene **dopo** (backlog ordinato per priorità)?
3. Quali **decisioni recenti** danno contesto alle scelte correnti (ultimi ADR, ultimi scope chiusi)?

La risposta preferita è via query Dataview:

```dataview
TABLE mode, priority, effort, started, summary
FROM "04-scopes/active"
WHERE type = "scope"
```

Più sotto, in sempre lo stesso file, un **fallback statico** (bullet list aggiornata a mano) garantisce che il file abbia senso anche senza Obsidian attivo. Questo è importante: molte sessioni Claude avvengono senza che l'editor di Obsidian sia aperto — il fallback è lì per quei momenti.

---

## Manutenzione — come la KB resta viva

Una KB morta è peggio di una KB assente, perché induce false sicurezze. Perché resti viva servono 4 abitudini dichiarate in `CLAUDE.md §6.7`:

1. **Principio confermato dall'utente** → Claude propone aggiornamento del file KB pertinente (non solo del CLAUDE.md)
2. **Nuovo ID Figma verificato** → aggiornare `07-figma/node-id-map.md` (la tabella di lookup)
3. **Sessione Figma con decisioni/errori** → aggiungere entry in `07-figma/session-log.md` (diario atemporale)
4. **Scope aperto/chiuso** → aggiornare `.claude/modes.md` (verità legale) e `04-scopes/active/|closed/` (specchio navigabile)
5. **Decisione architetturale** → nuovo ADR in `05-decisions/`

Ogni update è piccolo e incrementale. Una riga, un campo di frontmatter, un pointer. Nessuno di questi passaggi richiede "una sessione di manutenzione KB" dedicata — si fanno on the fly mentre si lavora allo scope reale.

---

## Migration path — dal caos strutturato

Molti progetti nascono con note sparse in `.claude/*.md` flat: `ds-reference.md`, `figma-reference.md`, `project-spec.md`, `figma-map.md`. Va benissimo come partenza. Dopo qualche mese, però, questi file tendono a:

- Inglobare contenuti eterogenei (regole operative + tabelle di lookup + storia)
- Diventare troppo lunghi per essere navigati a memoria
- Perdere la distinzione tra "regola che Claude deve applicare" e "dato che Claude può consultare"

A quel punto ha senso promuovere la KB. Procedura in quattro passi, ordinata per mantenere la coerenza del repo a ogni step:

**Step 1 — Crea lo scheletro KB** in `docs/kb/`. Copia i template da `Duet/templates/kb/` (se parti da zero) o dall'ultimo progetto simile.

**Step 2 — Scrivi i nuovi file** nella tassonomia, suddividendo il contenuto dei flat per tema. Non rimuovere ancora nulla da `.claude/` — duplica. La coerenza conta più della non-duplicazione temporanea.

**Step 3 — Aggiorna i puntatori in `CLAUDE.md`** (sezioni che citavano `.claude/*.md` ora citano `docs/kb/*/`). Aggiorna anche eventuali hook in `.claude/settings.json` che riferiscono i vecchi path.

**Step 4 — Rimuovi i flat originali** in `.claude/`. Esegui un `grep` finale per accertarti che nessun altro file punti ancora ai vecchi path (gli archivi storici in `99-archive/` sono ok, sono documenti-istantanea).

Per una migrazione di dimensioni medie (3-5 file flat, ~500 righe totali), questi 4 step stanno comodamente in una sessione dedicata. Considerarla un **evolve scope** a sé stante — branch `evolve/kb-setup` o simile, PR autonoma.

---

## Quando NON serve una KB strutturata

La KB è un investimento. Il suo ROI scala con la dimensione e la longevità del progetto. Non tutti i progetti hanno bisogno di questa ceremonia.

**Non vale la pena** per:

- **Progetti di poche ore o un weekend** — un singolo `CLAUDE.md` o `README.md` basta
- **Prototipi usa-e-getta** — nessuna knowledge continuity è richiesta
- **Progetti single-owner senza intenzione di condivisione** — la "KB" è la testa del singolo contributore

**Comincia a valerne la pena** quando:

- Il progetto ha ≥3-4 settimane di vita reale
- `CLAUDE.md` supera le 300 righe e iniziano a comparire sezioni di "appendice"
- Un nuovo contributore (umano o AI) impiega più di 15 minuti a orientarsi leggendo i file esistenti
- Si inizia a sentire il bisogno di dire "l'avevamo deciso in una sessione 2 mesi fa" senza saper più dove

La KB è la risposta strutturale a queste pressioni. Non imporla prima che le pressioni emergano — sarebbe overhead senza contropartita.

---

## Il valore agnostico

Questa tassonomia **non dipende** dallo stack tecnico, dal dominio, dal modo operativo corrente, dalla scelta se usare Obsidian o meno. I 9 slot rispondono a domande universali che ogni progetto digitale deve prima o poi affrontare:

- **Cos'è?** (foundation)
- **Come è fatto?** (architecture)
- **Dove va?** (roadmap)
- **A cosa stiamo lavorando?** (scopes)
- **Perché lo abbiamo deciso?** (decisions)
- **Che cosa ha a che fare con il design?** (design-system, figma)

La forma — markdown + frontmatter + numerazione — è deliberatamente minimale per **sopravvivere** al cambio di tool, framework, contributori. Un progetto che adotta questa KB oggi resta leggibile anche se fra due anni Obsidian smette di esistere o si cambia completamente stack.
