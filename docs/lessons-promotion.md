# Lessons Promotion — Dal Progetto al Framework

> I progetti producono lezioni. Alcune valgono solo lì dove sono nate. Altre sono pattern che ogni progetto futuro incontrerà. Questa guida distingue le seconde dalle prime e definisce il rituale per promuoverle nel framework senza creare rumore.

---

## Il problema che risolve

Quando un progetto incontra un caso tecnico non ovvio (un drift Figma↔codice sottile, un pattern API inaspettato, un rituale di lavoro che ha funzionato), la soluzione rischia due destini:

- **Rimane sepolta** nella memoria locale del progetto — la prossima volta che qualcuno incontra lo stesso problema, altrove, riparte da zero
- **Finisce dumpata nel framework** senza filtro — Duet si riempie di specificità di un singolo caso, diventa meno utile per tutti

L'obiettivo di questo rituale è intercettare le lezioni mentre sono **fresche** (durante lo scope) e decidere con rigore quali meritano il viaggio verso il framework.

---

## Quando si esegue

Il rituale ha due momenti:

### 1. Capture in corso — durante lo scope

Ogni volta che Claude scopre o applica una tecnica che ha richiesto ragionamento non banale (non derivabile dal codice per pura lettura), **propone immediatamente al designer**:

> "Ho appena applicato [X]. Mi sembra il tipo di lezione che potrebbe valere la pena di promuovere in Duet a fine scope. La flaggo come candidata?"

Il designer conferma o scarta. Le candidate confermate vengono annotate nella memoria del progetto con un tag tipo `[CANDIDATE: lessons-promotion]` o equivalente, così che alla chiusura siano facili da ritrovare.

**Perché immediato:** a chiusura scope potresti non ricordare perché una cosa era notable 3 settimane prima. Il flag fresco preserva il contesto.

### 2. Triage a chiusura scope

Come parte della promotion checklist di ogni mode (explore→evolve, evolve→build, chiusura scope in BUILD, ecc.), Claude esegue il triage di tutte le candidate raccolte durante lo scope.

---

## La dimensione del triage — proporzionale allo scope

Il rituale si adatta alla dimensione dello scope:

- **Scope di poche ore** (hotfix, micro-fix): 30 secondi. Claude chiede *"anything notable in questo scope da promuovere?"* Se nulla salta in mente, si passa oltre senza checklist.
- **Scope strutturato** (feature explorer, rebrand parziale, porting): 3-5 minuti di dialogo seguendo i 4 criteri qui sotto.
- **Scope lungo** (migrazione tecnica pluri-settimanale): può includere triage intermedi, non solo a chiusura.

---

## I 4 criteri per la promozione

Per ogni candidata, Claude e il designer rispondono a 4 domande. **Serve sì a tutte e quattro** perché la lezione venga promossa.

### 1. È agnostica?

La lezione può essere formulata senza riferimenti a nomi di componenti, prodotti, domini, o stack specifici?

- Sì → *"In CSS, per riprodurre una rotazione Figma, usare transform-origin 0 0 e rotation negata."*
- No → *"Per far stare il Rosmarino al posto giusto nella Hero, applicare..."*

Se la lezione non si riesce ad astrarre, **resta nel progetto**. Non è candidata al framework.

### 2. È universale?

Si applica ad altri progetti (anche futuri) che usano Duet, o è specifica di un contesto d'uso raro?

- Sì → *Qualunque progetto che fa porting Figma→CSS con elementi ruotati.*
- No → *Solo progetti che usano [una specifica libreria obsoleta], o solo progetti con [vincolo esotico].*

### 3. È non ovvia?

La lezione è derivabile da una lettura attenta del codice/tool/docs ufficiali, o richiede una scoperta che un nuovo contributor non farebbe da solo?

- Non ovvia → *Figma Plugin API espone coordinate unrotated, contro l'intuizione del designer che vede bbox ruotata.*
- Ovvia → *Pattern standard documentato in MDN / docs di framework / convenzioni note.*

Se è ovvia, il framework non aggiunge valore — il nuovo contributor la troverebbe comunque.

### 4. È ricorrente o costosa?

Si è già vista in più di un contesto (stesso progetto, scope diversi; o cross-progetto se hai visibilità), **oppure** ha costato tempo/debug/drift reale per essere scoperta?

- Sì → *È il secondo caso simile in 3 mesi.* **Oppure** *abbiamo perso 2 sessioni a capire perché.*
- No → *È un caso isolato e la soluzione l'ha trovata subito il linter.*

Se non è né ricorrente né costosa, **non vale l'overhead** di mantenerla in Duet. Resta nel progetto.

---

## Cosa NON promuovere — per tenere pulito il framework

Anche quando una lezione passa i 4 criteri, filtrare ulteriormente:

- **Workaround temporanei** legati a un bug upstream che sarà fisso — documentare localmente con riferimento al bug tracker, non nel framework
- **Convenzioni di naming** di un progetto specifico, anche se tecnicamente agnostiche — appartengono al CLAUDE.md del progetto
- **Preferenze stilistiche** del singolo designer/team — non sono lezioni, sono scelte
- **Lezioni già presenti in Duet** in forma diversa — aggiornare/estendere il doc esistente, non crearne uno parallelo
- **Proto-lezioni** viste una sola volta, senza conferma che siano davvero pattern — attendere il secondo incontro, poi promuovere

---

## Dove finiscono le lezioni promosse — la tassonomia

Duet non ha (e non deve avere) un file unico per tutte le lezioni. Ciascuna va nella categoria giusta. Le categorie esistenti oggi:

- `figma-to-code-fidelity.md` — tecniche di porting Figma→CSS, gotchas Plugin API non triviali, mapping valori speciali
- `project-knowledge-base.md` — tassonomia e manutenzione della Knowledge Base di progetto; separazione regole-operative / conoscenza; dual-access file-tools/Obsidian
- (futuro) `token-architecture.md` — pattern di organizzazione token a 3 livelli, naming, aliasing
- (futuro) `workflow-rituals.md` — pratiche operative cross-mode (code review Figma-aware, scope closure, ecc.)
- (futuro) `ai-collaboration.md` — pattern di prompt, memoria, triage automatico
- (futuro) `testing-visual.md` — strategie di verifica visiva Figma↔codice

### Quando creare una nuova categoria

Se una lezione non rientra in nessuna categoria esistente, **applicare gli stessi 4 criteri alla categoria**: agnostica, universale, non ovvia, ricorrente. Una nuova categoria è giustificata solo se si prevede di vederla crescere nel tempo (es. 3+ lezioni candidabili visibili all'orizzonte).

Altrimenti: **parcheggiare** la lezione isolata nella categoria più prossima con una nota "candidate for future `nome-categoria` doc when we have 2+ more examples". Evita il dumping ground e evita il frammentarsi in micro-doc.

---

## Il formato della voce promossa

Ogni lezione promossa segue lo schema del doc di destinazione. Linee guida trasversali:

- **Inizia con il problema**, non con la soluzione — il lettore deve riconoscere il sintomo che sta vivendo
- **Mostra l'errore comune** prima della tecnica corretta — evita che il lettore pensi "lo sapevo già" e salti la parte importante
- **Includi un esempio concreto ma sintetico** — niente nomi di prodotto, ma un caso realistico ("un'illustrazione decorativa ruotata", non "un widget")
- **Link alla sessione di cui è stata estratta** non è necessario — il framework è atemporale, il progetto scompare

---

## Il flusso completo in sintesi

```
DURANTE SCOPE
  → Claude incontra tecnica non banale
  → Propone candidacy al designer
  → Se sì: flag in memoria progetto

CHIUSURA SCOPE (parte della promotion checklist)
  → Claude lista tutte le candidate
  → Per ciascuna: 4 criteri (agnostica, universale, non ovvia, ricorrente/costosa)
  → Filtro ulteriore "cosa non promuovere"
  → Se sopravvive: scelta della categoria in Duet
  → Se non esiste categoria: decisione se crearne una (4 criteri applicati alla categoria) o parcheggiare
  → Claude redige la voce agnostica
  → Designer conferma il fraseggio
  → Commit in Duet (branch dedicato, merge/PR a piacere)
  → Nel progetto: la memoria locale resta (è il caso specifico), la voce Duet è la forma agnostica

SE NON PROMUOVIBILE
  → Resta nel progetto
  → Nessuna traccia nel framework (cemetery scongiurato)
```

---

## Come esercitarlo bene

Il rituale è **dialogico**, non compilativo. Claude propone candidate e motiva i 4 criteri per ciascuna; il designer conferma/contesta in linguaggio naturale. Non c'è una checklist da spuntare meccanicamente — c'è una breve conversazione strutturata.

Se il rituale diventa routine pro-forma ("sì sì sì promuoviamo tutto"), è sintomo che il filtro non sta funzionando. In quel caso: rivedere i 4 criteri, aggiungere esempi contrari concreti ("questa volta NO, perché..."), o spostare la soglia di quello costoso/ricorrente.

Il goal non è massimizzare le promozioni — è massimizzare il **valore per progetto futuro per riga scritta** nel framework.
