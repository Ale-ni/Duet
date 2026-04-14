# Design System Reference — {{PROJECT_NAME}}

> Riferimento rapido per l'architettura a 3 livelli del design system di questo progetto.
> Verificare sempre via `get_design_context` — questo file è una mappa, non un oracolo.

---

## L'armadio a 3 piani — architettura token

Il DS di questo progetto separa i valori in 3 livelli. Questa separazione è ciò che permette di cambiare identità al brand senza riscrivere i componenti.

```
┌──────────────────────────────────────────────┐
│ LIVELLO 3 — Component                        │
│ Usi locali specifici di un componente         │
│ (button.primary.bg, card.product.border)     │
└────────────────┬─────────────────────────────┘
                 │ alias a ↓
┌────────────────▼─────────────────────────────┐
│ LIVELLO 2 — Semantic                         │
│ Le intenzioni, cosa serve a cosa              │
│ (color.accent.default, radius.card)          │
└────────────────┬─────────────────────────────┘
                 │ alias a ↓
┌────────────────▼─────────────────────────────┐
│ LIVELLO 1 — Primitives                       │
│ Valori grezzi, il magazzino del brand         │
│ (color.blue[500] = #2563EB)                   │
└──────────────────────────────────────────────┘
```

**Il rebranding cambia solo il Livello 1.** Livelli 2 e 3 restano intatti. I componenti non si toccano.

---

## LIVELLO 1 — Primitives

<!--
  I valori grezzi del brand. Gli unici che contengono valori espliciti.
  Sono definiti in {{TOKEN_FILE}} e nelle Variables Figma (collection "Primitives").
  
  Popolare man mano che il brand prende forma.
-->

### Colori

| Token | Valore | Note |
|-------|--------|------|
| `primitive.color.neutral[50]` | | base chiara |
| `primitive.color.neutral[500]` | | neutro medio |
| `primitive.color.neutral[900]` | | testo scuro |
| `primitive.color.accent[500]` | | accento brand principale |
| `primitive.color.accent[700]` | | accento brand scuro |
| | | |

### Tipografia

| Token | Valore | Figma family |
|-------|--------|-------------|
| `primitive.font.display` | | (editoriale, titoli) |
| `primitive.font.ui` | | (UI chrome, corpo) |
| | | |

### Raggio di arrotondamento

| Token | Valore |
|-------|--------|
| `primitive.radius.none` | 0 |
| `primitive.radius.base[1]` | 4px |
| `primitive.radius.base[2]` | 8px |
| `primitive.radius.base[3]` | 12px |
| `primitive.radius.base[4]` | 16px |
| `primitive.radius.pill` | 9999px |

### Spessore bordo

| Token | Valore |
|-------|--------|
| `primitive.border.thin` | 1px |
| `primitive.border.medium` | 2px |

### Spaziatura (griglia 4/8)

Spaziature consentite: `0 | 4 | 8 | 12 | 16 | 24 | 32 | 48`. Non servono token dedicati — usare direttamente i valori o Tailwind.

---

## LIVELLO 2 — Semantic

<!--
  Le intenzioni d'uso. Ogni semantic token è un ALIAS verso un primitive.
  Mai contengono valori hardcoded.
  I componenti consumano principalmente questo livello.
-->

### Colori semantici

| Token | Alias a | Dove si usa |
|-------|---------|-------------|
| `color.surface.page` | `primitive.color.neutral[50]` | sfondo pagina |
| `color.surface.card` | `primitive.color.neutral[0]` | sfondo card |
| `color.text.default` | `primitive.color.neutral[900]` | testo principale |
| `color.text.muted` | `primitive.color.neutral[500]` | testo secondario |
| `color.accent.default` | `primitive.color.accent[500]` | CTA, elementi attivi |
| `color.accent.hover` | `primitive.color.accent[700]` | stato hover CTA |
| `color.border.subtle` | `primitive.color.neutral[200]` | bordi strutturali |
| `color.border.strong` | `primitive.color.accent[500]` | bordi interattivi |

### Tipografia semantica

| Token | Alias a | Dove si usa |
|-------|---------|-------------|
| `font.editorial.title` | `primitive.font.display` | Hero, titoli pagina |
| `font.editorial.body` | `primitive.font.display` | copy narrativo |
| `font.ui.default` | `primitive.font.ui` | bottoni, label, chrome |
| `font.ui.caption` | `primitive.font.ui` | metadati, micro-testi |

### Raggi semantici

| Token | Alias a | Dove si usa |
|-------|---------|-------------|
| `radius.card` | `primitive.radius.base[3]` | card, contenitori |
| `radius.button` | `primitive.radius.base[2]` | bottoni |
| `radius.input` | `primitive.radius.base[2]` | campi form |
| `radius.pill` | `primitive.radius.pill` | chip, pill nav |

---

## LIVELLO 3 — Component

<!--
  Regole locali di un componente specifico. Alias verso semantic.
  Introdurre un component token SOLO quando un valore si ripete ≥2 volte
  nello stesso componente/famiglia — mai profilatticamente.
-->

| Token | Alias a | Componente |
|-------|---------|-----------|
| `button.primary.bg` | `color.accent.default` | Button primary |
| `button.primary.text` | `color.surface.page` | Button primary |
| `card.product.border` | `color.border.subtle` | Card prodotto |
| `card.product.radius` | `radius.card` | Card prodotto |

---

## Font Mapping Codice → Figma

| Variabile CSS | Figma family | Pesi disponibili |
|--------------|-------------|-----------------|
| `primitive.font.display` | | |
| `primitive.font.ui` | | |

<!--
  Attenzione: il nome peso in Figma spesso differisce dalla notazione CSS.
  Esempio: CSS 600 può corrispondere a "Semi Bold" (con spazio) in Figma.
  Verificare caso per caso via get_design_context.
-->

---

## Valori Componenti DS

<!--
  Valori chiave dei componenti principali.
  Verificare sempre via get_design_context prima di usarli.
  Compilare progressivamente — iniziare dai componenti più usati.
-->

| Componente | Valori chiave |
|-----------|---------------|
| Button | pad 16×24 (md) / 12×16 (sm), `radius.button`, `font.ui.default` 500 |
| Input | pad 12×16, `radius.input`, border `primitive.border.thin` + `color.border.subtle` |
| Card | pad 24, `radius.card`, border `primitive.border.thin` + `color.border.subtle` |
| NavBar | altezza 56, bg `color.surface.card`, active con dot 4×4 `color.accent.default` |
| Header | pad 16×24 gap 16, borderBottom `primitive.border.thin`, chevron 20×20 |
| | |

---

## Struttura Pagina DS Components (Figma)

<!--
  Documentare la struttura della pagina Components nel file Figma.
  Esempio generico:
-->

```
y=0     ATOMS     — elementi base (dot, separator, icone, badge)
y=600   MOLECULES — combinazioni (chip, label, field, row)
y=1200  ORGANISMS — componenti complessi (card, header, nav, sheet)
y=1800  ILLUSTRATIONS — illustrazioni decorative (se presenti)
```

### Regole layout pagina DS

- Gap minimo tra cluster: 40px
- Gap tra bande: 64px
- Bordo cluster: RECTANGLE, no fill, stroke 1px, dashPattern [6,4]

---

## Illustrazioni Decorative

<!--
  Se il progetto usa illustrazioni SVG monocromatiche, documentare il workflow.
  Lasciare vuoto se non applicabile.
-->

**Workflow:** esporta SVG da Figma → normalizza (rimuovi width/height fissi, sostituisci fill con `currentColor`) → salva in `_reference/` → esegui script di generazione → componenti disponibili come `<NomeIllustrazione />`.

**MAI:** toccare i file generati a mano; usare SVG come `<img src>`; hardcodare path SVG inline.

---

## Come si esprime la fase corrente nei token

- **EXPLORE:** i Primitives possono essere ancora "generici" (default del kit iniziale). I componenti consumano già Semantic — così il rebrand futuro sarà indolore.
- **EVOLVE:** si rifiniscono i Primitives per dare identità al brand (nuovo blu, nuovo font, nuovi radius). Semantic e Component restano invariati.
- **BUILD:** tutto è locked. Nessuna modifica ai Primitives senza un ciclo EVOLVE dedicato.
