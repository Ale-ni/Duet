# Setup — Come adottare il framework

> Guida passo-passo per adottare il framework su un nuovo progetto. Pensata per non-tecnici: ogni passo è spiegato senza gergo. Claude esegue quasi tutto per te — il tuo compito è dirigere e decidere.

---

## Prima di iniziare — di cosa hai bisogno

**Sul tuo computer:**
- Claude Code installato (l'app, o da terminale)
- Un file Figma (può essere vuoto, lo popoleremo nel corso del lavoro)

**Nel tuo progetto:**
- Una cartella di progetto (esistente o nuova)
- Node.js installato (se non sai se ce l'hai, Claude te lo verificherà)

**Nel cervello:**
- Sapere in che **fase** vuoi partire: esplorazione libera (EXPLORE), consolidamento di un DS esistente (EVOLVE), o produzione di un design già pronto (BUILD)

---

## Passo 1 — Scegli la fase di partenza

| La tua situazione | Parti da |
|-------------------|----------|
| Ho un'idea, voglio provarla rapidamente | **EXPLORE** |
| Ho un DS generico da brandizzare per un nuovo prodotto | **EVOLVE** |
| Ho un design completo in Figma da implementare | **BUILD** |
| Ho un progetto già avviato e voglio rebrandarlo | **EVOLVE** |

**Non ricordi?** Leggi le [tre guide di fase](./docs/) e scegli la più adatta. O chiedi a Claude una volta partito.

---

## Passo 2 — Copia i template nel tuo progetto

Copia questi file dal repo del framework nella root del tuo progetto:

```
(framework)/templates/CLAUDE.md       →  (tuo progetto)/CLAUDE.md
(framework)/templates/.claude/        →  (tuo progetto)/.claude/
(framework)/scripts/check-tokens.mjs  →  (tuo progetto)/scripts/check-tokens.mjs
(framework)/scripts/check-tokens.config.json  →  (tuo progetto)/scripts/check-tokens.config.json
(framework)/docs/                     →  (tuo progetto)/docs/   (opzionale — le guide)
```

**Se non vuoi farlo a mano:** apri Claude Code nella cartella del tuo progetto e dì:
> "Copia i template dal framework che trovi in [percorso del framework] nella root di questo progetto."

Claude lo fa per te.

---

## Passo 3 — Personalizza CLAUDE.md

Apri `CLAUDE.md` e cerca i segnaposto `{{...}}`. Sostituiscili con i valori del tuo progetto.

**Se non sai come fare:** chiedi a Claude:
> "Compila i segnaposto in CLAUDE.md. I dati del progetto sono questi: [nome], [descrizione breve]. Per Figma ho questo link: [link al tuo file Figma]. Per il resto, usa valori di default sensati e dimmi dopo cosa hai scelto."

Claude compila e ti spiega cosa ha messo.

**Segnaposto importanti:**
- `{{PROJECT_NAME}}` — nome del progetto
- `{{FIGMA_FILE_KEY}}` — l'ID del tuo file Figma (Claude lo estrae dal link)
- `{{FIGMA_DS_PAGE}}` — nome della pagina Design System in Figma (es. "Components")
- `{{TOKEN_FILE}}` — il file dove saranno definiti i token (default: `src/lib/tokens.ts`)
- `{{STACK}}` — lo stack tecnologico (default: Next.js + TypeScript + Tailwind v4)

---

## Passo 4 — Dichiara la fase corrente

Apri `.claude/modes.md` e imposta `project_default_mode` sulla fase scelta al Passo 1.

Esempio:
```yaml
project_default_mode: explore

active_scopes: []
```

Aggiungi una riga alla storia delle transizioni con la data di oggi:
```
2026-04-15 — (nuovo progetto) → default mode explore — setup iniziale
```

**Se non vuoi farlo a mano:** chiedi a Claude:
> "Imposta il mode di default del progetto a [EXPLORE/EVOLVE/BUILD]."

**Nota sugli scope multipli:** per il setup iniziale lasciamo `active_scopes: []`. Più avanti, se lavorerai a obiettivi specifici con mode diversi dal default (es. esplorare una feature su prodotto maturo, hotfix urgente, refresh parziale del DS), chiederai a Claude di "aprire uno scope" e lui lo gestirà. Per i dettagli: `docs/advanced-scopes.md`.

---

## Passo 5 — Compila il design system di riferimento

Apri `.claude/ds-reference.md`. Questo file descrive l'architettura del tuo DS — lo compilerai progressivamente, non tutto insieme.

**Se parti da EXPLORE con un kit iniziale generico:**
Claude userà il kit predefinito (shadcn/ui + Tailwind v4). Non serve compilare nulla manualmente — Claude popola il file man mano che costruisci componenti.

Chiedi a Claude:
> "Allestisci il progetto con il kit iniziale di default (shadcn/ui + Tailwind v4). Quando finisci, aggiorna ds-reference.md con i token generati."

**Se parti da EVOLVE o BUILD con un DS esistente:**
Devi dare a Claude la base di partenza. Opzioni:
- Hai già un file token? Passalo a Claude: *"Guarda il file [percorso]. È il DS di partenza. Popolalo in ds-reference.md e allinealo con l'architettura a 3 livelli."*
- Hai il DS in Figma? Passa il link a Claude: *"Il DS è in Figma a [link]. Leggilo e popola ds-reference.md con l'architettura a 3 livelli."*

---

## Passo 6 — Installa il linter

Il linter controlla che non ci siano valori scritti a mano. Si attiva prima di ogni commit.

**Aggiungi al tuo `package.json`:**
```json
{
  "scripts": {
    "check:tokens": "node scripts/check-tokens.mjs"
  }
}
```

**Se non vuoi farlo a mano:** chiedi a Claude:
> "Installa il linter dei token nel progetto e configuralo per la fase corrente."

Claude lo aggiunge al package.json, adatta la config alla fase (`explore`/`evolve`/`build`), e opzionalmente aggiunge un pre-commit hook per bloccare i commit con violazioni.

---

## Passo 7 — Prima sessione con Claude

Avvia Claude Code nella cartella del progetto:
```
claude
```

Claude legge automaticamente `CLAUDE.md` e `.claude/modes.md`.

**Come prima richiesta, fatti un check di setup:**
> "Verifica che il setup sia completo. Dimmi se manca qualcosa, se il linter funziona, se la fase è impostata correttamente. In linguaggio semplice, senza tecnicismi."

Claude ti fa un report rassicurante (o ti dice cosa manca).

**Da qui in avanti:** leggi `docs/designer-guide.md` per sapere come dirigere Claude efficacemente.

---

## Adattamento per altri stack

Il framework è ottimizzato per Next.js + Tailwind v4 + shadcn/ui. Se usi altro:

### React puro (senza Next.js)
- Tutto il resto del framework funziona identico
- Sostituisci i riferimenti a "App Router" nella spiegazione di struttura routing
- Il kit shadcn/ui funziona anche senza Next.js

### Vue / Nuxt
- Il linter funziona su file `.vue` (già configurato)
- I concetti (3 livelli token, fasi, Regola Zero, Figma workflow) sono tutti validi
- Sostituisci shadcn/ui con un equivalente Vue (es. shadcn-vue, Radix Vue)
- Chiedi a Claude: *"Adatta il framework a Vue/Nuxt. Equivalenti consigliati per shadcn?"* — Claude ti guida

### Svelte / SvelteKit
- Il linter funziona su file `.svelte` (aggiungi `.svelte` nel pattern di `check-tokens.config.json`)
- Equivalente di shadcn/ui: shadcn-svelte
- Il flusso Figma è identico

### Altro framework / progetto custom
- I 3 principi (fasi, 3 livelli token, Regola Zero) sono **agnostic**
- Il linter è configurabile tramite JSON
- Chiedi a Claude: *"Adatta il framework al nostro stack [X]. Mantieni le 3 fasi e l'architettura a 3 livelli."*

---

## Verifica che tutto funzioni

Dopo il setup, fai questo test rapido:

1. Apri Claude Code nel progetto
2. Chiedi: *"Qual è il colore di accento del brand secondo il DS? In che fase siamo? Quale source of truth dovrei seguire?"*
3. Claude dovrebbe risponderti con:
   - Il token corretto (es. `color.accent.default`) — non un hex
   - La fase corrente (es. `explore`)
   - La source of truth corrispondente (es. "il codice in `{{TOKEN_FILE}}`")

Se una di queste risposte è imprecisa o Claude esita, qualcosa nel setup non è a posto. Dì:
> "Qualcosa non torna. Verifica che CLAUDE.md sia letto correttamente e che modes.md sia popolato."

---

## Troubleshooting

### Claude non sembra seguire le regole del framework
Verifica che `CLAUDE.md` esista nella root (con maiuscole esatte) e che Claude Code sia avviato dalla cartella del progetto. Se hai aggiornato `CLAUDE.md` durante una sessione, chiudi Claude e riaprilo.

### Il linter blocca valori che non dovrebbe
Apri `scripts/check-tokens.config.json` e controlla che la fase sia quella giusta. Se un caso specifico è legittimo, usa `// check-disable-line` con commento che spiega perché.

### Non so in che fase sono
Chiedi a Claude: *"In che mode sto lavorando adesso? Quali scope sono attivi?"* — Claude legge `modes.md` e spiega.

### Voglio passare da una fase all'altra
Non si fa manualmente. Chiedi a Claude: *"Siamo pronti per passare alla fase [X]?"* — Claude esegue la checklist di promozione della fase corrente e ti dice se mancano pezzi.

### Ho bisogno di aiuto tecnico che va oltre il framework
Chiedi a Claude: *"Preparami un riassunto tecnico di questa situazione per un collega developer."* — Claude ti prepara un documento leggibile in 2 minuti.
