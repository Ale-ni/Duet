# La Filosofia — Zero Approssimazione

> "Se non puoi verificare, non toccare. Se non vedi, chiedi. Se non è perfetto, fermati."

---

## Il problema che risolviamo

Nello sviluppo prodotto, design e codice tendono a divergere.

Il designer consegna un mockup. Lo sviluppatore lo implementa "circa giusto". Alcune proprietà vengono approssimate ("quel verde lì"), alcune semplificate ("padding 16 invece di 24"), alcune dimenticate ("lo stato disabled lo facciamo dopo").

Ogni approssimazione è innocua da sola. Dopo sei mesi, design e codice sono due sistemi paralleli diversi.

Questo non è un problema di negligenza. È un problema **strutturale**: non esiste un sistema che impedisce l'approssimazione.

Questo framework è quel sistema.

---

## Le 3 modalità e i contesti di lavoro

Un progetto — e spesso diverse parti dello stesso progetto nello stesso momento — passa da contesti di libera esplorazione a contesti di rigore produttivo. Il framework lo riconosce e **adatta le regole al contesto**.

### EXPLORE — il contesto della scoperta
Stai provando un'idea. Non sai ancora se funzionerà. Non serve il rigore massimo — sarebbe un freno. Serve velocità, reversibilità, spazio per inventare.

La Regola Zero in EXPLORE vale sui **token del design system**: nessun colore scritto a mano, nessun font hardcoded. Ma i trattamenti visivi sperimentali sono ammessi — a patto che siano **etichettati** come tali, così non si perdono nel nulla.

### EVOLVE — il contesto del consolidamento
Il concept funziona. Ora il prodotto ha bisogno di un'identità visiva propria, e di un DS strutturato che la incarni. Qui il rigore aumenta: le deviazioni di EXPLORE vanno assorbite nel DS (promosse o rimosse), Figma diventa fonte di verità, ogni sperimentazione residua viene formalizzata.

### BUILD — il contesto della produzione
Il design è consolidato, il DS è brandizzato. Ora si produce. Qui la Regola Zero è al massimo: nessuna approssimazione, nessuna eccezione non documentata, nessun valore "a memoria". Il linter blocca, l'audit Figma pre-PR è obbligatorio, ogni pixel è verificato.

**La stessa Regola Zero, con rigore proporzionato.** Non è una regola diversa per ogni contesto — è la stessa regola, applicata con misura al contesto.

### Contesti paralleli — il lavoro vero

Nei prodotti reali, un solo contesto raramente basta. Un prodotto maturo in BUILD può ospitare contemporaneamente una esplorazione EXPLORE di una nuova feature, un consolidamento EVOLVE parziale del brand (es. solo colori), un A/B test su due varianti. Il framework riconosce questa realtà con il concetto di **scope**: obiettivi specifici con mode proprio, isolati su branch Git, che convivono con il resto del progetto.

**Questo è importante:** le 3 modalità non sono fasi temporali rigide. Sono modi operativi che possono essere attivi in parallelo, su parti diverse dello stesso prodotto, nello stesso momento. Questo è realismo, non complessità aggiunta — rispecchia il modo in cui i team lavorano davvero.

---

## I tre principi strutturali

### 1. Token a 3 livelli

Il DS del progetto non è una lista piatta di valori. È strutturato in 3 livelli:

- **Primitives** — i valori grezzi del brand (il blu preciso, il font display, il radius grande)
- **Semantic** — le intenzioni d'uso (colore di accento, font editoriale)
- **Component** — gli usi locali (bottone primary, card prodotto)

**I componenti consumano solo Semantic e Component.** Mai Primitives direttamente.

Questa separazione è ciò che rende possibile il **rebranding indolore**: quando il brand evolve, si modificano solo i Primitives. Tutto il resto si aggiorna automaticamente. I componenti non vengono riscritti.

### 2. Figma come fonte di verità (tranne in EXPLORE)

In EVOLVE e BUILD, Figma è la fonte di verità. Ogni valore visivo nel codice viene letto da Figma, non inferito, non ricordato.

In EXPLORE, il codice è fonte di verità temporanea — Figma viene generato dal codice al momento della transizione a EVOLVE, tramite un **rito Code→Figma** che produce un file Figma completo di componenti, varianti, variabili.

La direzione cambia, ma il principio no: **esiste sempre una sola fonte di verità alla volta, dichiarata esplicitamente nel progetto**. Mai due.

### 3. Verifica prima di chiudere

Un task non è completato quando il codice è scritto. È completato quando:
- Il linter è verde
- Il compilatore è verde
- Il rendering corrisponde al design (verificato visivamente)

Claude esegue questi 3 controlli prima di dichiarare il lavoro finito. Se uno fallisce, si corregge prima di chiudere. Mai "lo sistemiamo dopo".

---

## Perché funziona con Claude

Claude è potente ma tende all'approssimazione quando lasciato libero. Senza istruzioni precise, completa i gap con stime ragionevoli — esattamente il comportamento che vogliamo bloccare.

Il `CLAUDE.md` funziona come un contratto: dice a Claude quando fermarsi, cosa verificare, come documentare. Non è una lista di buone pratiche — è un insieme di blocchi che impediscono fisicamente certi comportamenti.

La differenza chiave: un assistente generico completa il task. Claude con questo framework si ferma al primo valore incerto e chiede.

---

## Il ruolo del designer — "architectural reviewer"

Nel 2026, la cultura del "vibe coding" ha rivelato un limite: designer che pensano di poter solo promptare finiscono con codice non-mantenibile in 2-3 settimane.

Il framework prende posizione: il designer non è un **prompter passivo**. È un **architectural reviewer**. Dirige, valuta, corregge, accetta o rifiuta. Non scrive codice — ma ha sempre la responsabilità finale sul risultato.

Claude è l'esecutore tecnico che traduce le intenzioni del designer in codice. Ma ogni decisione architetturale viene presentata al designer in termini di **conseguenze pratiche visive**, mai in gergo.

Esempio:
- **Non** si dice: "refactor del token system da flat a tiered"
- **Si dice:** "riorganizzo i colori del brand in 3 livelli — questo rende il prossimo rebrand un'operazione di 10 minuti invece di 10 giorni. Richiede ~2 ore adesso. Procediamo?"

Questa traduzione è **obbligatoria** in ogni interazione con il designer.

---

## Cosa NON è questo framework

- Non è un sistema di gestione dei task
- Non è un sostituto del design (Figma rimane lo strumento dei designer)
- Non funziona senza un design system strutturato (anche se minimo)
- Non elimina la necessità di revisioni umane — le rende più veloci perché le discrepanze sono già risolte
- Non trasforma un designer in un engineer — lo rende capace di dirigere un engineer (Claude) efficacemente

---

## La conseguenza pratica

Chi lavora con questo framework smette di chiedersi "questo è giusto?" durante le code review. La risposta è già nel processo: se è arrivato alla PR, è stato verificato contro Figma (in EVOLVE/BUILD) o contro il kit iniziale (in EXPLORE).

Il tempo di review si concentra sulla logica, non sull'estetica.

Il tempo del designer si concentra sulle decisioni, non sulla documentazione.

Il tempo di Claude si concentra sull'esecuzione, non sull'invenzione di standard ad hoc.
