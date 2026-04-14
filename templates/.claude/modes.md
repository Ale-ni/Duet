# Modalità Operative del Progetto

> Questo file dichiara le modalità operative correnti del progetto. Claude lo legge all'inizio di ogni sessione e applica le regole corrispondenti al contesto in cui sta lavorando.

---

## Modello concettuale

Un progetto ha **una modalità di default** — lo stato generale del prodotto, che applica a tutto ciò che non è dichiarato diversamente.

In aggiunta, un progetto può avere **scope attivi** — obiettivi specifici con una modalità propria, isolati su branch Git dedicati. Permettono di esplorare, consolidare o rebrandare una porzione del prodotto senza contaminare il resto.

```
              ┌─────────────────────────────────┐
              │     project_default_mode        │  ← applica a tutto
              │         (es. build)             │     ciò che non è
              └─────────────────────────────────┘     in uno scope
                            │
                ┌───────────┴───────────┐
                ▼                       ▼
       ┌────────────────┐       ┌────────────────┐
       │ scope A        │       │ scope B        │  ← lavori isolati
       │ branch: feat/X │       │ branch: refr/Y │     con mode proprio
       │ mode: explore  │       │ mode: evolve   │
       └────────────────┘       └────────────────┘
```

**Claude determina la modalità attiva in base al branch Git corrente:**
- Se il branch matcha uno scope attivo → usa il mode dello scope
- Altrimenti → usa `project_default_mode`

---

## Configurazione del progetto

```yaml
# -----------------------------------------------------------------------------
# Modalità di default del progetto
# -----------------------------------------------------------------------------
# Valori ammessi: explore | evolve | build
# - explore: prototipazione, kit iniziale, source of truth = codice
# - evolve:  consolidamento identità, DS refactor, source of truth = Figma
# - build:   produzione, fedeltà massima, source of truth = Figma

project_default_mode: explore

# -----------------------------------------------------------------------------
# Scope attivi (opzionali)
# -----------------------------------------------------------------------------
# Obiettivi specifici con modalità propria, isolati su branch Git.
# Un progetto può avere 0, 1 o N scope attivi contemporaneamente.
# Claude matcha il branch corrente contro questa lista.
#
# Formato:
#   - name:         identificativo leggibile dello scope
#     mode:         explore | evolve | build
#     branch:       nome branch Git (match esatto o glob con *)
#     goal:         obiettivo in linguaggio naturale (1 frase)
#     owner:        (opzionale) chi lo sta guidando
#     started:      data di apertura (YYYY-MM-DD)
#     deadline:     (opzionale) data di chiusura attesa (YYYY-MM-DD)
#     scope_tokens: (opzionale) token path toccati (documentazione)
#     note:         (opzionale) contesto aggiuntivo

active_scopes: []

# Esempio con scope multipli (rimuovere il []  sopra e popolare sotto):
#
# active_scopes:
#   - name: "feat/nuovo-onboarding"
#     mode: explore
#     branch: feat/nuovo-onboarding
#     goal: "Testare flusso onboarding in 3 step invece di 5"
#     owner: Designer A
#     started: 2026-04-14
#     deadline: 2026-05-15
#
#   - name: "design/refresh-colori"
#     mode: evolve
#     branch: design/refresh-colori-2026
#     goal: "Svecchiare la palette colori primaria"
#     scope_tokens: ["primitive.color.accent.*", "primitive.color.neutral.*"]
#     owner: Designer B
#     started: 2026-04-10
```

---

## Storia delle transizioni

Traccia le modifiche strutturali (cambi di `project_default_mode`, apertura/chiusura scope).

<!--
  Aggiungere una riga ad ogni evento significativo.
  Formato: YYYY-MM-DD — evento — note
-->

- `{{DATA_INIZIO}}` — *(nuovo progetto)* → default mode `explore` — setup iniziale

---

## Note correnti

<!--
  Spazio per annotazioni in corso.
  Esempi:
    - "Brand freeze il 2026-06-01 — promozione a build prevista entro quella data"
    - "Deviazioni EXPLORE raccolte: card prodotto v3, hero minimal, CTA ghost"
    - "Scope 'feat/nuovo-onboarding' in retry loop Code→Figma, 2 iterazioni fatte"
-->

*(nessuna nota)*

---

## Come Claude interpreta questo file

All'inizio di ogni sessione:

1. **Legge `project_default_mode`** — conosce il contesto generale
2. **Legge `active_scopes`** — conosce gli scope in corso
3. **Legge `git branch --show-current`** — determina dove sta lavorando
4. **Matching:**
   - Branch esattamente in uno scope → applica quel mode
   - Branch match con glob (`feat/*`) → applica quel mode
   - Nessun match → applica `project_default_mode`
5. **Linter:** si allinea alla stessa logica — severità in base allo scope attivo

**In tutti i casi** Claude spiega al designer quale modalità sta applicando all'inizio di una sessione, così non c'è ambiguità.

---

## Cosa fa Claude quando il designer chiede di aprire/chiudere uno scope

### Apertura

Quando il designer dice qualcosa come:
> "Apri un'esplorazione per un nuovo flusso di checkout"

Claude:
1. Propone un nome scope (es. `feat/checkout-esplorativo`)
2. Chiede il `goal` in linguaggio naturale
3. Chiede `deadline` opzionale
4. Crea il branch Git
5. Aggiorna `modes.md` con il nuovo scope
6. Commenta nella cronologia dei modes

### Chiusura

Quando il designer dice:
> "Chiudiamo lo scope del checkout, il concept non funziona"

oppure:
> "Il nuovo onboarding è validato, portiamolo in Figma e integriamo"

Claude:
1. Esegue la **promotion checklist** del mode corrispondente (es. per EXPLORE: rito Code→Figma se richiesto, review deviazioni)
2. Propone: merge nel branch principale / scarta / trasforma in altro scope
3. Rimuove lo scope da `active_scopes` e aggiorna cronologia
4. Fa un recap finale di cos'è stato prodotto

### Deadline scadute

Se Claude rileva scope con `deadline` superata e ancora aperti, all'inizio della sessione lo segnala al designer:
> "Lo scope `feat/nuovo-onboarding` ha superato la deadline del 2026-05-15 (oggi è 2026-06-02). Vuoi prolungare, chiudere, o ignorare?"

---

## Fase vs Scope — riassunto per chiarezza

**Fase** (`explore` / `evolve` / `build`) = il **modo operativo** con le sue regole, i suoi tool, il suo livello di rigore.

**Scope** = un **obiettivo specifico** con un branch e un mode, che può convivere con altri scope e con il default del progetto.

Un progetto può avere:
- Un solo mode globale (caso semplice, 80% dei progetti)
- Un default + uno o più scope attivi (caso realistico per prodotti maturi)

Per i pattern d'uso completi vedi **`docs/advanced-scopes.md`**.
