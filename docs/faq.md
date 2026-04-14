# FAQ — Domande Frequenti

---

## Sul framework in generale

**Cos'è in una frase?**
Un metodo per far sì che un designer possa dirigere Claude nello sviluppo di prodotto, dalla prima idea alla produzione, mantenendo design e codice sempre sincronizzati 1:1.

**Devo essere tecnico per usarlo?**
No. È progettato esplicitamente per designer senza competenze tecniche. Claude è l'operatore tecnico, il designer dirige con linguaggio visuale.

**Funziona con qualsiasi stack?**
I principi (3 fasi, 3 livelli token, Regola Zero) sono agnostic. Il framework è ottimizzato per Next.js + Tailwind v4 + shadcn/ui perché è lo stack dove Claude produce meglio nel 2026. Per altri stack, vedi `SETUP.md` → "Adattamento per altri stack".

**Quanto tempo ci vuole per adottarlo?**
Setup iniziale: ~30 minuti (la maggior parte eseguita da Claude). Prima schermata nel browser in EXPLORE: altri 15-30 minuti. Produttività completa: poche sessioni di pratica.

---

## Sulle 3 modalità e scope

**Devo passare da tutte e 3 le modalità?**
No. Un progetto può partire direttamente da EVOLVE (se hai un DS generico da brandizzare) o BUILD (se hai un design completo). Le modalità sono strumenti, non tappe obbligate.

**Posso usare mode diversi contemporaneamente?**
Sì — è il caso più realistico per prodotti maturi. Un prodotto in BUILD può avere **scope** attivi in EXPLORE (per una feature sperimentale) o EVOLVE (per un refresh parziale del brand). Ogni scope vive su un branch Git dedicato. Dettagli: `docs/advanced-scopes.md`.

**Come faccio a sapere in che mode sto lavorando?**
Leggi `.claude/modes.md`. O chiedi a Claude: *"In che mode sto lavorando e quali scope sono attivi?"* — te lo dice leggendo il file e il branch Git corrente.

**Chi decide quando passare di mode o aprire/chiudere uno scope?**
Tu (il designer). Claude esegue la checklist di promozione quando glielo chiedi. Non promuove autonomamente — aspetta sempre la tua conferma.

**Quanto dura un mode tipicamente?**
- EXPLORE: ore o giorni. Finisce quando un concept è validato.
- EVOLVE: giorni o settimane. Finisce quando identità e DS sono consolidati.
- BUILD: dura quanto la produzione. Può essere mesi.

**Uno scope con deadline scaduta, cosa succede?**
Claude te lo segnala all'inizio della sessione: *"Lo scope X ha superato la deadline. Vuoi prolungare, chiudere, o ignorare?"* — decidi tu.

**Quanti scope attivi posso avere?**
Pragma: 1-3 scope gestibili, 4-5 iniziano a confondere. Oltre 5 Claude segnala e suggerisce revisione.

**Posso aprire uno scope senza branch dedicato?**
Tecnicamente sì (campo `branch` puoi anche ometterlo se lo scope è globale al progetto), ma **non è raccomandato**. I branch sono la garanzia di isolamento. Senza branch dedicato, rischi di contaminare il resto.

**Come apro uno scope se non sono tecnico?**
Dichiari l'obiettivo a Claude in linguaggio naturale: *"Voglio esplorare un nuovo flusso di checkout"*. Claude propone un nome scope, crea il branch, aggiorna `modes.md`. Tu confermi.

**Performance, i18n, accessibility — sono scope?**
No. Sono lavori ortogonali al design system. Il framework li riconosce come legittimi ma non richiedono uno scope mode. Si fanno su branch dedicati con il `project_default_mode`.

---

## Sul kit iniziale (EXPLORE)

**Posso non usare shadcn/ui?**
Puoi usare un DS tuo o un altro kit. shadcn/ui è la scelta di default perché è ciò che Claude conosce meglio nel 2026 — ma il framework funziona con qualsiasi DS.

**E se non voglio il look "default shadcn" nel risultato finale?**
Non è un problema: in EVOLVE darai al prodotto la sua identità. Il kit iniziale serve per esplorare rapidamente, non per definire il brand. L'architettura token a 3 livelli permette di cambiare l'identità completamente senza toccare i componenti.

**Il kit iniziale copre ogni tipo di progetto?**
Copre l'80% di ciò che serve per un prototipo di app web moderna. Per cose specifiche (carosello custom, effetti 3D, interazioni elaborate) Claude aggiunge componenti su misura — marcandoli come sperimentali finché non vengono consolidati in EVOLVE.

---

## Sul rito Code→Figma

**Funziona davvero?**
Sì, con una precisazione: fedeltà 85-95% al primo passaggio. Il 5-15% residuo è coperto dal retry loop (tu segnali errori, Claude corregge mirato). Questo è lo stato dell'arte nel 2026 — nessuno strumento fa meglio senza intervento umano.

**Cosa viene generato esattamente?**
Componenti con COMPONENT_SET e varianti, Variables (Primitives e Semantic con modi), stili di testo, autolayout con sizing modes, icone, illustrazioni. Il file Figma risultante è editabile come se fosse stato creato manualmente.

**Cosa NON viene generato bene?**
Prototype interactions (transizioni tra schermate, animazioni complesse), rich text con formattazione inline elaborata, sistemi responsive con breakpoint multipli. Per queste cose serve intervento manuale o sync parziali successivi.

**Quanto ci mette?**
Dipende dalla complessità del DS. Per un prodotto tipico con 30-40 componenti: circa 30-60 minuti per la generazione iniziale, più tempo di retry loop in base a cosa trovi.

**Posso rifarlo più volte?**
Sì, ma non è efficiente. Il rito è progettato per essere fatto **una volta**, alla transizione EXPLORE → EVOLVE. Dopo, le modifiche avvengono in Figma direttamente e si propagano nel codice. Se vuoi rifarlo completo, stai probabilmente ricadendo in EXPLORE — dichiaralo esplicitamente.

---

## Sull'architettura token a 3 livelli

**È complicato?**
Nell'uso quotidiano no. Il designer vede solo "modifico questo colore, tutto si aggiorna". La complessità è nascosta nell'architettura. Per capirlo leggi `.claude/ds-reference.md` — l'analogia dell'armadio a 3 piani chiarisce tutto.

**Funziona con Tailwind v4?**
Perfettamente. Tailwind v4 CSS-first (`@theme` direttiva) supporta nativamente questa architettura: Primitives sono variabili CSS globali, Semantic sono variabili che referenziano Primitives, Component sono variabili locali. Zero setup aggiuntivo.

**E se il mio DS è già fatto "piatto" (senza 3 livelli)?**
Il primo compito in EVOLVE è ristrutturarlo. Claude esegue il refactor automaticamente, preservando i nomi dei token esistenti (così chi è abituato ai nomi non perde la memoria). Richiede qualche ora per un DS di media complessità.

**Cosa succede se un componente deve consumare un Primitive direttamente?**
Quasi mai è la scelta giusta. Se accade, è un segnale che manca un Semantic che andrebbe aggiunto. Il linter lo segnala in EVOLVE/BUILD proprio per forzare questa riflessione.

---

## Su Claude e come usarlo

**Claude capisce sempre quello che chiedo?**
No. A volte fraintende. La strategia giusta: chiedi di vedere il risultato in browser dopo ogni modifica, invece di accumulare richieste senza verificare. Se vede il risultato sbagliato, non peggiora.

**Claude mi parla in tecnichese — cosa faccio?**
Dillo esplicitamente: *"Troppo tecnico, parlami come a un designer."* Se continua, è un bug della sessione — rileggi `CLAUDE.md §8.0` per verificare che le regole di comunicazione siano in vigore.

**Claude fa un errore grosso — come correggo?**
Tre livelli di correzione:
1. Fai una nuova richiesta chiarificatrice
2. Se non basta, dì: *"Ferma, ricominciamo da capo con un altro approccio"*
3. Se non basta, dì: *"Torna alla versione di X iterazioni fa"* — ogni sessione ha una cronologia

**Posso usare Claude senza questo framework?**
Sì, ma i risultati sono più imprevedibili. Il framework è ciò che trasforma Claude da assistente generico a operatore disciplinato. Senza, Claude tende ad approssimare.

---

## Sul linter

**Cos'è esattamente?**
Un controllo automatico che legge il codice e segnala valori visivi scritti a mano (colori, font, raggi, ecc.). La severità dipende dalla fase corrente.

**È noioso?**
All'inizio può sembrare severo. Dopo pochi giorni diventa invisibile — perché scrivi solo con token, e il linter non ha nulla da dire. È un feedback loop che ti addestra.

**Posso disabilitarlo?**
Puoi disabilitarlo per casi singoli (con commento motivato). Non è consigliato farlo globalmente, specialmente in EVOLVE/BUILD — disabilitarlo è equivalente a rimuovere il controllo qualità.

**E in EXPLORE?**
In EXPLORE il linter è tollerante. Segnala warning ma non blocca. È l'ideale per la fase esplorativa: ti lascia lavorare velocemente ma tiene traccia delle deviazioni per EVOLVE.

---

## Sul lavoro di squadra

**Il framework funziona per team o solo per lavoratori singoli?**
Funziona meglio per team piccoli (2-5 persone) che condividono lo stesso Figma e lo stesso repo. Per team più grandi servono adattamenti (es. più file Figma, più rigore nei merge, review process formalizzati).

**Come lavorano in parallelo designer e sviluppatori?**
- In EVOLVE/BUILD: il designer modifica Figma, Claude sincronizza il codice. Gli sviluppatori si occupano della logica (API, dati, business logic) senza toccare la UI.
- In EXPLORE: designer + Claude lavorano in coppia; gli sviluppatori possono lanciarsi in sotto-esplorazioni parallele in branch separati.

**Cosa succede se due persone modificano lo stesso componente?**
Stesso workflow di qualsiasi Git collaboration: feature branches, merge, resolve conflicts. Il framework non cambia le pratiche Git — le assume.

**Serve un tech lead?**
Non obbligatorio, ma per progetti complessi o con molti attori un architetto tecnico aiuta. Per team piccoli, Claude + il designer più senior bastano.

---

## Su quando non usare il framework

**Quando NON ha senso usarlo?**

- **Micro-progetti usa-e-getta** (pagina statica di 5 elementi, landing page una-tantum) — l'overhead di setup non si ripaga
- **Progetti senza design** (API-only, backend pure) — il framework è per UI
- **Design system già maturissimo con tooling proprio** (es. Figma Tokens + Style Dictionary + CI/CD dedicata) — il framework può coesistere ma porta meno valore marginale
- **Sperimentazioni di pochi minuti** — se fai 3 esperimenti estemporanei al giorno, la disciplina del framework è più freno che aiuto

**In tutti gli altri casi**, il framework ripaga l'overhead entro pochi giorni di uso.

---

## Riferimenti

- Panoramica: `README.md`
- Filosofia e principi: `PHILOSOPHY.md`
- Setup: `SETUP.md`
- Guide di fase: `docs/mode-explore.md`, `docs/mode-evolve.md`, `docs/mode-build.md`
- Come parlare con Claude: `docs/designer-guide.md`
