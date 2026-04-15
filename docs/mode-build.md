# Fase BUILD — Produzione

> La fase del rigore. Il design è consolidato, il DS è brandizzato, ora si produce. Qui non si sperimenta più: si implementa con fedeltà massima al progetto validato.

---

## A cosa serve questa fase

Sei qui perché:

- Hai superato la checklist di uscita di EVOLVE (DS stabile, coerenza Figma↔codice, dry-run rebrand superato)
- **Oppure:** parti direttamente da BUILD perché il design è già completo in Figma, il DS è già maturo, e serve solo implementare le schermate e le funzionalità

L'obiettivo di BUILD è **consegnare un prodotto completo e coerente**. Non è la fase delle idee — è la fase della disciplina.

**Source of truth in questa fase: Figma.** Ogni pixel che il designer vede in Figma deve apparire identico nel browser. Zero eccezioni non documentate.

---

## La Regola Zero a pieno regime

In BUILD la Regola Zero è al massimo del suo rigore:

> **Ogni valore visivo scritto o modificato deve provenire da una fonte autorevole verificata in sessione. Mai dalla memoria. Mai "ragionevolmente". Mai "dovrebbe essere".**

Se Claude non può verificare un valore, si **ferma** e chiede. È il comportamento corretto, non un intoppo.

---

## Il ciclo completo di una modifica in BUILD

### Prima di toccare il codice

Per ogni componente da modificare (sia nuova implementazione, sia ritocco), Claude:

1. **Legge il file sorgente del componente** — capisce la struttura attuale
2. **Legge `.claude/figma-map.md`** — trova l'ID del nodo Figma corrispondente
3. **Esegue `get_design_context` sul nodo Figma** — estrae i valori esatti
4. **Costruisce una tabella di confronto** — valori Figma vs token DS vs codice attuale vs azione

Esempio concreto:

| Proprietà | Valore Figma | Token DS | Codice attuale | Azione |
|-----------|-------------|----------|----------------|--------|
| background | (colore card brand) | `color.surface.card` | `color.surface.card` | ✅ ok |
| padding | 24px | 24 | 16 | ❌ correggere |
| font titolo | (font display SemiBold 22px) | `font.editorial.title` | `font.editorial.body` | ❌ correggere |
| radius | 16px | `radius.card` | `radius.card` | ✅ ok |

**Solo dopo** aver costruito questa tabella, Claude scrive o modifica il codice. Mai prima.

> **Trascrizione valori non banali.** Per elementi ruotati, con opacità annidate, o con `lineHeight: AUTO` (e altri valori speciali di tipografia), consultare `figma-to-code-fidelity.md` **prima** di riempire la colonna "Valore Figma" della tabella. La trascrizione letterale senza capire la semantica del dato è una delle cause più comuni di drift visivo sottile.

### Durante la scrittura

Regole vincolanti:
- **Token obbligatori.** Zero valori hardcoded. Sempre `color.*`, `radius.*`, `font.*`, `primitive.border.*`.
- **Semantic e Component, mai Primitives.** I componenti consumano il Livello 2/3. I Primitives sono accessibili solo dal file token stesso.
- **Transitions specifiche.** Mai `transition: "all"`. Sempre `"background 0.2s, border-color 0.2s, transform 0.15s"`.
- **Caratteri UTF-8 diretti.** ✕ non `&times;`, − non `&minus;`.

### Dopo la scrittura — verifica obbligatoria

Tre controlli, in quest'ordine:

**1. Linter — `npm run check:tokens`**
Deve essere verde. Zero errori, zero warning non documentati. Se scatta qualcosa: **fix, non escape**.

**2. Compilazione — `npx tsc --noEmit`** (se TypeScript)
Deve essere verde. Errori di tipo = bug in arrivo.

**3. Verifica visiva — rendering vs Figma**
Claude fa partire il dev server, apre il componente nel browser, esegue `get_screenshot` sul nodo Figma corrispondente, e confronta i due affiancati. Se vede discrepanze, le corregge **prima** di dichiarare il task chiuso.

Solo quando tutti e tre sono verdi, il task è completo.

---

## Come parli a Claude in questa fase

Il linguaggio è più prescrittivo che in EXPLORE — stai dando indicazioni precise, non esplorando.

### Per implementare una schermata nuova

> "Implementa la schermata Profilo Utente. Il design è nella pagina Figma `📱 Screens`. Segui il flusso indicato: partiamo dall'intestazione, poi la lista delle impostazioni, poi il footer."

### Per modificare un componente esistente

> "Il bottone primario deve avere un'ombra più marcata negli stati hover e active. Verifica in Figma i valori esatti e applica."

### Per investigare una discrepanza

> "Nel browser la card prodotto sembra avere un padding diverso dal design Figma. Confronta e dimmi cosa vedi."

### Quando qualcosa non torna

Se Claude durante il lavoro trova qualcosa di dubbio (un valore Figma fuori griglia, un token mancante, un'incongruenza tra due nodi Figma), **si ferma e te lo espone**. Rispondigli:

- Con una chiarificazione ("sì, quel valore è sbagliato, correggilo in Figma")
- Con un'autorizzazione ("procedi con il valore Figma anche se fuori griglia, è intenzionale")
- Con un redirect ("salta questo per ora, prima finiamo l'altro")

**Mai** con "scegli tu". Non è il suo compito in questa fase.

---

## Il controllo automatico (linter) in BUILD

Severità massima. Tutto è errore:

- Colori hex hardcoded (ovunque, tranne nel file Primitives)
- Font letterali
- Border decimali
- Raggi numerici
- `transition: "all"`
- fontWeight fuori dal range DS
- Componenti che consumano Primitives direttamente
- Commenti `// EXPLORE:` residui (in BUILD non esistono)

**Escape singole:** `// check-disable-line` con commento che spiega la ragione. Ogni escape richiede giustificazione documentata — il linter viene audited periodicamente.

---

## Il Figma audit pre-PR

Ogni PR che tocca file in `src/components/` o `src/app/` (anche refactor "puramente strutturali") richiede un audit Figma:

**Per ogni componente modificato nella PR:**

1. **Identificare il nodo Figma** corrispondente (da `.claude/figma-map.md`)
2. **`get_design_context`** sul nodo → estrarre valori correnti
3. **Confronto proprietà-per-proprietà** con il codice modificato
4. **Discrepanze → correggere prima della PR**
5. **Se il componente non esiste in Figma** → crearlo nel DS prima, mai farlo "provvisorio"

**Perché questa severità anche per refactor strutturali:** un refactor innocente può cambiare sottili proprietà visive (padding composti, flex-basis, overflow). L'audit costa 2 minuti, un drift costa ore di rework.

---

## Quando grep non basta

Grep (ricerca testuale nel codice) dice se un token è **usato**, non se è **quello giusto**.

**Esempio:** il linter vede `color.surface.card` e non blocca — è un token valido. Ma se Figma dice `color.surface.page`, c'è una violazione semantica che solo l'occhio umano (o `get_design_context`) può rilevare.

**Regola:** grep per trovare dove un componente è usato. `get_design_context` per verificare che i valori siano quelli corretti.

---

## Gestione delle sessioni Figma in BUILD

Le sessioni Figma in BUILD sono quelle di verifica, sincronizzazione, piccoli ritocchi. Regole:

1. **Max 2-3 schermate per sessione.** Dopo, la qualità degrada.
2. **Prima azione = rileggere `CLAUDE.md §6`.** Senza eccezioni.
3. **Stato esplicito tra sessioni** — aggiornare `figma-map.md` con gli ID verificati, documentare il punto di interruzione.
4. **≥2 errori strutturali consecutivi = STOP.** Documentare, riprendere in sessione fresca.

---

## Cosa fare quando Figma e codice divergono in BUILD

Se durante il lavoro emerge una divergenza tra Figma e codice (capita, anche nei progetti più disciplinati):

**Direzione della correzione: Figma vince.** Si porta il codice in linea con Figma, non il contrario.

**Eccezioni:** se il valore Figma è palesemente sbagliato (es. decimali, fuori griglia, peso font non nel DS), Claude **si ferma e segnala**. Tu valuti:
- "Figma è sbagliato — correggi Figma prima" → Claude aggiorna Figma, poi allinea codice
- "Codice è giusto, Figma si adegua" → Claude aggiorna Figma per riflettere il codice

**Mai** procedere con "approssimazione". Mai. In nessun caso.

---

## Esempio pratico completo — implementare un componente nuovo

**Scenario:** il designer ha aggiunto in Figma un nuovo componente `PriceTag`. Va implementato.

**Step 1 — Analisi Figma**
```
Claude esegue get_design_context su `PriceTag` in Figma:
- bg: color.surface.badge
- border: primitive.border.thin + color.border.subtle
- radius: radius.button (8px)
- padding: 2 verticale, 8 orizzontale
- font: font.ui.caption
- testo colore: color.text.default
```

**Step 2 — Verifica token esistenti**
```
Claude controlla .claude/ds-reference.md:
- color.surface.badge — esiste? ❌ no
- radius.button — esiste? ✅ sì
- font.ui.caption — esiste? ✅ sì
```

Manca `color.surface.badge`. Claude **si ferma** e ti informa:
> "Per implementare PriceTag mi serve un nuovo token `color.surface.badge`. Vuoi che lo aggiungiamo al DS, o riutilizziamo un token esistente tipo `color.surface.card`?"

**Step 3 — Dopo la tua decisione, scrittura**

```tsx
export function PriceTag({ price }: { price: string }) {
  return (
    <span style={{
      background: color.surface.badge,
      border: `${primitive.border.thin}px solid ${color.border.subtle}`,
      borderRadius: radius.button,
      padding: '2px 8px',
      ...font.ui.caption,
      color: color.text.default,
    }}>
      {price}
    </span>
  );
}
```

**Step 4 — Verifica**
```
1. npm run check:tokens → verde
2. npx tsc --noEmit → verde
3. dev server + get_screenshot del nodo Figma → confronto affiancato
4. Tutto identico? Task chiuso.
```

**Step 5 — Aggiornamento mappa**
`.claude/figma-map.md` viene aggiornato con il nuovo node ID di `PriceTag`.

---

## Lavorare con scope paralleli mentre il progetto è in BUILD

Un prodotto in BUILD non è "chiuso". Spesso convivono lavori con mode diversi:

- **Esplorazione di nuove feature** su branch dedicato → scope EXPLORE (Pattern 1 in `advanced-scopes.md`)
- **Refresh parziale del DS** (es. solo colori) → scope EVOLVE mirato (Pattern 2)
- **A/B test di varianti** → due scope BUILD paralleli (Pattern 3)
- **Hotfix urgenti** → scope BUILD con workflow accelerato (Pattern 4)
- **Migrazioni tecniche** incrementali → scope EVOLVE dedicato (Pattern 5)
- **Porting di componenti** da altri progetti → scope EVOLVE (Pattern 6)
- **Collaboratori esterni** che lavorano su un pezzo → scope isolato (Pattern 7)

Ciascuno vive sul suo branch, con le sue regole, senza contaminare il BUILD ordinario. Il linter, i controlli pre-PR, la Regola Zero si applicano **secondo il mode dello scope attivo**, non il default del progetto.

Per i dettagli operativi di ciascun pattern: **`docs/advanced-scopes.md`**.

**Come avviarne uno:** basta dirlo a Claude in linguaggio naturale. Esempio:
> "Apri un'esplorazione per un nuovo flusso di checkout. Il resto del prodotto non deve cambiare."

Claude gestisce creazione branch, aggiornamento `modes.md`, applicazione regole corrette.

---

## Chiusura di uno scope in BUILD

Alla chiusura di qualsiasi scope (merge, scarto, rimando), **prima di rimuovere lo scope da `.claude/modes.md`**, Claude esegue il rituale di lessons-promotion sulle candidate raccolte durante lo scope.

Il triage segue `lessons-promotion.md`: 4 criteri (agnostica, universale, non ovvia, ricorrente/costosa) + filtro "cosa non promuovere". Proporzionale alla dimensione:

- **Hotfix**: 30 secondi, domanda rapida "anything notable?"
- **Scope di porting/A-B/feature**: dialogo strutturato di 3-5 minuti
- **Migrazioni lunghe**: triage intermedi + triage finale

Le lezioni promosse finiscono in Duet nella categoria corretta. Le specifiche restano nella memoria locale del progetto.

---

## Riferimenti

- Regole operative: `CLAUDE.md` §5 (fase BUILD), §7 (checklist), §8 (meta-workflow)
- Architettura token: `.claude/ds-reference.md`
- Linter: `scripts/check-tokens.config.json` (preset `build`)
- Figma API gotchas: `.claude/figma-reference.md`
- Guida completa di comunicazione: `docs/designer-guide.md`
- Se serve tornare indietro: `docs/mode-evolve.md`
