# Fase EXPLORE — Prototipazione Rapida

> La fase dell'esplorazione. Qui provi idee, valuti concept, cambi idea dieci volte in un pomeriggio. Il codice è la tua lavagna.

---

## A cosa serve questa fase

Hai un'idea — una nuova schermata, un nuovo flusso, un'app intera — e vuoi vederla funzionare **prima di disegnarla**. Vuoi toccarla nel browser, cliccarla, sentirla.

EXPLORE è la fase in cui:
- Claude compone schermate rapidamente usando un "kit iniziale" già pronto
- Tu guardi, commenti a voce, chiedi modifiche
- Si cambia direzione senza rimpianti
- Quando un concept funziona, si decide di portarlo avanti — e si passa a EVOLVE

**Source of truth in questa fase: il codice.** Figma verrà generato alla fine, come formalizzazione del concept validato.

---

## Il kit iniziale — cosa hai a disposizione

Quando parti da zero, il progetto viene allestito con una **cassetta degli attrezzi** pre-popolata:

- **Un sistema per costruire pagine web moderne** (la base tecnica — Claude se ne occupa)
- **Un insieme di circa 50 pezzi già pronti**: bottoni, campi di testo, card, dialoghi, menu, tabelle, tab, toast, form, e altro
- **Un sistema di colori e testi "neutro"** ma ben progettato — non è ancora il tuo brand, ma è una base coerente che ti permette di vedere l'idea senza distrazioni visive

Claude conosce bene questo kit: sa come combinare i pezzi, come adattarli, come inventarne di nuovi quando serve.

**Cosa sei libero di fare in EXPLORE:**
- Sperimentare trattamenti visivi non ancora nel kit (una nuova card speciale, un hero inedito, una navigazione non convenzionale) — Claude li etichetta come "sperimentali" per ricordarsi di consolidarli in EVOLVE
- Cambiare layout, proporzioni, copy, flussi
- Testare varianti di uno stesso componente ("fammelo vedere con la foto a sinistra e una volta con la foto sopra")
- Chiedere a Claude di "proporre 3 alternative" per farti scegliere

**Cosa NON fare in EXPLORE:**
- Pretendere fedeltà pixel-perfect rispetto a un design Figma (non c'è ancora — lo costruiremo noi alla fine)
- Chiedere branding raffinato (quello è compito di EVOLVE)
- Spendere tempo a sistemare micro-dettagli (verranno affinati in BUILD)

---

## Come parli a Claude in questa fase

Nel dirigere l'esplorazione, usa linguaggio visuale e concettuale. Claude traduce in codice.

### Esempi di prompt vincenti

**Per avviare un'idea:**
> "Voglio provare un'app di X per Y. La prima schermata è Z. Costruiscila con i pezzi del kit, senza inventare nulla di nuovo — dobbiamo solo vedere la struttura."

**Per cambiare un trattamento:**
> "Questa card è troppo rigida. Provala con angoli più arrotondati e uno sfondo più morbido."

**Per esplorare alternative:**
> "Mostrami 3 modi diversi di presentare la lista. Uno più minimale, uno più ricco, uno con foto grande in testa."

**Per un elemento nuovo non nel kit:**
> "Mi serve un carosello verticale che si espande quando lo tocchi. Non c'è nel kit — inventalo, lo marcheremo come sperimentale."

**Per decidere la direzione:**
> "La versione con i tag in alto mi convince di più. Buttiamo via le altre e lavoriamo su questa."

### Cosa NON devi dire

Non ti serve mai dire:
- "Usa un hook useState" → dì "la schermata deve ricordare cosa ho cliccato"
- "Importa questo componente da shadcn" → dì "usa un bottone del kit"
- "Facciamo un refactor del container" → dì "riorganizza questo pezzo, è confuso"
- "La build fallisce" → Claude te lo dirà in parole semplici se succede

---

## Il ciclo tipico di una sessione EXPLORE

```
1. Tu descrivi l'idea
   ↓
2. Claude scaffolda una prima versione
   ↓
3. Dev server parte, vedi nel browser
   ↓
4. Commenti a voce ("questo sì, questo no, prova così")
   ↓
5. Claude itera (secondi, non ore)
   ↓
6. Ripeti finché il concept convince
   ↓
7. Decisione: promozione a EVOLVE, o pivot, o abbandono
```

**Tempo tipico per una prima schermata visibile nel browser:** 15-30 minuti dal via.
**Tempo tipico per validare o scartare un concept:** mezza giornata - 2 giornate.

---

## Le sperimentazioni fuori kit — come si gestiscono

Quando Claude crea un trattamento visivo che non è nel kit (una card nuova, un effetto particolare, un layout inedito), lo marca nel codice con:

```tsx
// EXPLORE: trattamento sperimentale — promuovere o rimuovere in EVOLVE
```

Questi marcatori sono la **lista della spesa per EVOLVE**. Quando passerai alla fase successiva, Claude raccoglie tutti i marcatori e ti presenta una decisione per ciascuno:
- **Promuovere** — diventa parte del tuo DS
- **Rimuovere** — era un'idea che non ci serve più
- **Modificare e promuovere** — la teniamo ma la rifiniamo

Questa disciplina evita la **vibe hangover**: esplorare liberamente senza lasciare codice ingestibile.

---

## Il controllo automatico (linter) in EXPLORE

Il linter è tollerante in questa fase ma **non** dorme. Blocca comunque:
- Border con misure decimali (sempre errato, in ogni fase)
- Valori manifestamente fuori da qualsiasi griglia

Segnala come **warning** (non blocca):
- Colori scritti a mano fuori dai Primitives
- Font hardcoded
- Raggi di arrotondamento scritti come numeri sparsi

Perché: in EXPLORE l'inventiva conta, ma vogliamo lasciare una **traccia ordinata** di ogni deviazione — così EVOLVE può raccoglierla senza dover ricostruire il contesto.

---

## La promotion checklist — da EXPLORE a EVOLVE

Quando senti che il concept è maturo, Claude ti guida in una **checklist di promozione**. Non passiamo alla fase successiva senza averla completata — perché EVOLVE presuppone un concept solido da cui partire.

### Pre-transizione — verifica del concept

- [ ] Il concept è stato validato con almeno una terza persona (stakeholder, tester, collega)
- [ ] Le schermate principali del flusso esistono e funzionano nel browser
- [ ] Le deviazioni sperimentali sono state riviste: ogni `// EXPLORE:` ha una decisione (promuovere/rimuovere/modificare)
- [ ] Il kit iniziale copre almeno l'80% degli elementi visibili — il resto sono sperimentazioni legittime da consolidare

### Rito Code→Figma — generazione dal codice

Questo è il passaggio strutturale della transizione. Trasformiamo il codice esplorativo in un file Figma editabile, completo di componenti, varianti, variabili, stili testo, autolayout — come se fosse stato disegnato dal migliore designer del team.

**Procedura:**

1. **Claude analizza il codice** — legge tutti i componenti, tutti i token, tutte le strutture
2. **Claude genera in Figma:**
   - La collezione "Primitives" con modi (supporto futuro per varianti brand)
   - La collezione "Semantic" con alias corretti ai Primitives
   - Gli stili di testo per ogni ruolo tipografico
   - I componenti con COMPONENT_SET, varianti per ogni prop, autolayout che riflette il comportamento del codice
   - Le schermate principali assemblate dai componenti
3. **Claude produce uno screenshot di verifica** per ogni componente e ogni schermata
4. **Tu ispezioni in Figma** — controlli che tutto sia come atteso

### Retry loop — quando qualcosa non convince

Il rito non è "one-shot". Se durante l'ispezione trovi errori macroscopici, li segnali a Claude in linguaggio naturale:

**Esempi di segnalazioni efficaci:**
- "La card prodotto ha i padding troppo stretti — confronta con il codice, lì sono più larghi"
- "Le varianti del bottone sono confuse: vedo hover e active ma manca disabled, e focus è nel posto sbagliato"
- "Il font display non è bindato alla variabile — hai messo il nome a mano"
- "I raggi della hero sono sbagliati: nel codice sono 16, in Figma ho 12"

**Claude corregge mirato** — non rifà tutto, interviene solo sui punti segnalati. Poi ti ripresenta il risultato. Si itera finché sei soddisfatto.

**Fedeltà attesa:** 85-95% al primo passaggio. Il resto è coperto dal retry loop. Non è un difetto — è normale nel 2026. Gli automatismi perfetti non esistono ancora, e il retry loop è più veloce del perfezionismo automatico.

### Accettazione finale — cosa cambia

Una volta che hai detto "ok, è giusto":

1. `project_default_mode` in `.claude/modes.md` viene aggiornato a `evolve` (oppure, se si tratta di uno scope locale, lo scope corrispondente transitiona)
2. `.claude/figma-map.md` viene popolato con tutti i node ID generati
3. Il file Figma diventa da questo momento **source of truth**
4. Ogni futura modifica visiva nasce in Figma, poi va nel codice
5. Claude ti fa un recap scritto di quanto fatto, che resta nel progetto come memoria
6. **Triage apprendimenti** — Claude esegue il rituale di lessons-promotion sulle candidate raccolte durante lo scope (vedi `lessons-promotion.md`). Le lezioni agnostiche, universali, non ovvie e ricorrenti vengono promosse in Duet; le altre restano locali. Per scope brevi è una domanda di 30 secondi, per scope strutturati un dialogo di pochi minuti.

---

## EXPLORE come scope dentro un progetto maturo

EXPLORE non è solo "l'inizio di un progetto". È anche lo **strumento di esplorazione continua** per prodotti maturi:

- Un prodotto in BUILD vuole testare un nuovo flusso? → Scope EXPLORE su branch dedicato (Pattern 1 in `advanced-scopes.md`)
- Un'area del prodotto ha bisogno di un redesign? → Scope EXPLORE per validare nuove direzioni prima di consolidare

In questi casi:
- Il resto del progetto non viene toccato (resta in `project_default_mode`)
- Lo scope EXPLORE vive isolato
- Alla chiusura, il rito Code→Figma genera i componenti nuovi in Figma
- Si integrano con merge — scope EXPLORE → EVOLVE → BUILD

**Avvio:**
> "Apri un'esplorazione per [nuova idea]. Il resto del progetto resta in BUILD."

Dettagli in **`docs/advanced-scopes.md`** Pattern 1.

---

## Quando saltare EXPLORE del tutto

Non tutti i progetti iniziano da EXPLORE. Salta questa fase se:

- **Il design è già pronto in Figma** e serve solo implementarlo — parti da BUILD
- **Esiste già un DS del team** e vuoi solo brandizzarlo per un nuovo prodotto — parti da EVOLVE
- **Il concept è già stato validato altrove** (es. prototipo Figma Make, mockup manuali) e ora serve struttura di codice pulita — parti da EVOLVE o BUILD a seconda della completezza

---

## Riferimenti

- Regole operative: `CLAUDE.md` §5 (fase EXPLORE)
- Architettura token: `.claude/ds-reference.md`
- Linter: `scripts/check-tokens.config.json` (preset `explore`)
- Guida completa di comunicazione: `docs/designer-guide.md`
