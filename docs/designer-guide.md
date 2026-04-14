# Guida per il Designer — Come parlare con Claude

> Questa guida è per te, designer. Ti insegna a dirigere Claude in modo efficace, senza dover imparare nulla di tecnico. Zero gergo, solo pratica.

---

## Il principio fondamentale

Claude è il tuo **operatore tecnico personale**. Tu dirigi con parole tue, in italiano, come parleresti a un collega molto paziente che sa tutto il codice. Lui esegue, spiega, propone alternative, si ferma quando ha dubbi.

**Tu non devi mai:**
- Scrivere codice
- Capire termini tecnici
- Ricordare comandi
- Prendere decisioni su cose che non conosci

**Tu devi:**
- Descrivere cosa vuoi vedere (visivamente, concettualmente)
- Guardare il risultato nel browser e dire se va o meno
- Prendere decisioni su alternative che Claude ti presenta in linguaggio visuale

---

## Le 3 regole d'oro della comunicazione

### Regola 1 — Parla in termini visivi, non tecnici

Claude capisce le descrizioni visuali meglio di quelle tecniche. Se provi a essere tecnico e sbagli un termine, lo confondi.

**Sbagliato:**
> "Usa un flex container con justify-content space-between"

**Giusto:**
> "Il titolo a sinistra, l'icona a destra, spazio tutto quello che serve in mezzo"

### Regola 2 — Se non sai come chiamare una cosa, descrivila

Non serve conoscere il nome giusto. Descrivi.

**Invece di:** "voglio un toast"
**Prova:** "voglio un messaggio che appare in basso per qualche secondo e poi sparisce"

**Invece di:** "un modal con overlay"
**Prova:** "un pannello che si apre sopra tutto, scurisce il resto, si chiude cliccando fuori"

Claude tradurrà in termini tecnici correttamente.

### Regola 3 — Chiedi sempre di vedere

Non accettare spiegazioni senza aver visto il risultato. Chiedi a Claude di mostrarti nel browser o di farti uno screenshot.

**Sempre chiedi:**
- "Fammi vedere com'è ora"
- "Apri il browser, voglio guardarlo"
- "Mostrami 3 versioni diverse"

---

## Come fare richieste efficaci — template collaudati

### Per avviare qualcosa di nuovo

> "Voglio provare [idea]. La schermata principale ha [elemento 1], [elemento 2], [elemento 3]. Costruisci una prima versione usando il kit iniziale."

### Per modificare qualcosa che hai visto

> "Quella [componente] mi convince poco: [cosa non va]. Prova a [direzione]."

Esempi:
> "Quella card mi convince poco: è troppo rigida. Prova a renderla più morbida — angoli più arrotondati e un'ombra leggera."

> "Quel bottone è troppo anonimo: non si vede che è il CTA principale. Prova a dargli più peso visivo."

### Per esplorare alternative

> "Mostrami [numero] versioni diverse di [elemento], ciascuna con un'enfasi diversa: una più [aggettivo], una più [aggettivo], una [altra direzione]."

Esempio:
> "Mostrami 3 versioni diverse della hero, una più editoriale con tanto testo, una più iconica con un'immagine grande, una minimalista con solo titolo e CTA."

### Per decidere e procedere

> "Vado avanti con la versione [quale]. Butta via le altre e lavoriamo su questa."

### Per fermare e ricominciare

> "Non stiamo andando nella direzione giusta. Torniamo alla versione di 3 iterazioni fa e proviamo un altro approccio: [direzione]."

---

## Dichiarare obiettivi e aprire scope

A volte non stai lavorando al progetto in generale — stai lavorando a un **obiettivo specifico** che ha regole proprie. Esempi:

- Vuoi esplorare una nuova feature senza toccare il resto del prodotto stabile
- Vuoi rifrescare solo i colori del brand senza cambiare tutto il DS
- Devi fare un fix urgente in produzione
- Stai facendo un A/B test con due varianti
- Stai portando un componente da un altro progetto

Per questi casi il framework ha gli **scope** — lavori isolati su branch Git dedicati, con regole che possono essere diverse dal resto del progetto.

Tu non devi gestire nulla di tecnico: basta **dichiarare l'obiettivo a Claude**. Lui gestisce branch, aggiornamento del file di configurazione, applicazione delle regole corrette.

### Esempi di dichiarazione di obiettivo

**Esplorare una nuova feature su prodotto maturo:**
> "Voglio esplorare un nuovo flusso di checkout. Il resto del prodotto non deve cambiare."

**Rifrescare solo i colori:**
> "Apri un lavoro di refresh per i soli colori del brand. Tipografia e il resto del DS restano come sono."

**Hotfix urgente:**
> "C'è un bug critico in produzione sulla card prodotto. Apriamo uno scope di hotfix, risolviamo subito."

**A/B test:**
> "Apriamo due versioni del checkout che voglio testare in produzione — variante A con progress bar, variante B con accordion."

**Porting componente:**
> "Voglio portare qui il date picker che abbiamo fatto sul progetto X. Adattalo al nostro DS."

### Cosa succede quando dichiari un obiettivo

Claude risponde con qualcosa del tipo:
> "Ok. Creo uno scope chiamato `feat/nuovo-checkout` in modalità EXPLORE. Lavoreremo su un branch dedicato. Il resto del progetto (in BUILD) resta intoccato. Prevedi una data di chiusura o lasciamo aperto?"

Tu rispondi con deadline (o "nessuna"). Claude configura tutto e parte.

### Chiudere uno scope

Quando l'obiettivo è raggiunto (o abbandonato):

**Se funziona, da integrare:**
> "Il nuovo checkout funziona, portiamolo in Figma e integriamo nel prodotto."

**Se non funziona:**
> "Il concept non convince, chiudiamo lo scope e scartiamo."

**Se funziona ma serve più tempo:**
> "Va bene ma non è ancora pronto. Commit del lavoro, chiudiamo la sessione, riprendiamo domani."

Claude esegue la checklist appropriata e fa quello che serve.

### Domande utili durante il lavoro

- *"In quale scope sto lavorando adesso?"*
- *"Quali scope sono aperti? Ce ne sono di vecchi da chiudere?"*
- *"Questo lavoro che sto facendo appartiene a uno scope o al default del progetto?"*
- *"Se chiudo questo scope ora, cosa resta da fare?"*

Claude risponde leggendo `.claude/modes.md`.

---

## Frasi che fermano Claude (e va bene così)

A volte Claude si fermerà e ti chiederà qualcosa. Non è un problema — è il comportamento corretto. Le risposte efficaci sono brevi e decisive.

### Quando Claude dice "non sono sicuro del valore X, lo verifichiamo in Figma?"

Risposte buone:
- "Sì, vai a vedere in Figma"
- "No, fidati della tua stima per ora, lo verifichiamo dopo"
- "Lascia stare, salta questa parte"

### Quando Claude propone un'alternativa

Risposte buone:
- "Sì, così"
- "No, l'altra"
- "Nessuna delle due — proponimi qualcosa di diverso"

### Quando Claude dice "il linter blocca questa cosa"

Risposte buone:
- "Ok, trova una soluzione pulita"
- "Autorizzato, aggiungi una nota che spiega perché è un'eccezione"
- "Spiegami in parole semplici cosa non va"

### Quando Claude dice "c'è una discrepanza tra Figma e codice"

Risposte buone:
- "Segui Figma, aggiorna il codice"
- "Codice è giusto, aggiorna Figma"
- "Fammi vedere entrambi affiancati, ti dico io"

---

## Come riconoscere quando qualcosa non va

Ci sono segnali chiari che la collaborazione sta andando male:

### Segnale 1 — Claude va troppo veloce senza farti vedere nulla

Se fai una richiesta e Claude scrive 200 righe di codice senza mostrarti il risultato, **ferma e chiedi di vedere**. Non procedere al buio.

> "Fermati. Fammi vedere cos'hai fatto finora, poi decidiamo se continuare."

### Segnale 2 — Ogni richiesta sembra rompere qualcos'altro

Se cambi una cosa e ne si rompono cinque, c'è un problema di base che va risolto prima. Fermati e chiedi:

> "Qui ogni modifica rompe altro. C'è un problema di struttura? Spiegamelo in parole semplici."

### Segnale 3 — Claude ti sta parlando in gergo

Se Claude usa termini che non capisci, **non annuire per cortesia**. Digli:

> "Non so cosa vuol dire [termine]. Spiegamelo come se parlassi a un designer, non a un programmatore."

Claude deve parlare con te senza gergo — se lo fa, è un bug della sessione, correggilo subito.

### Segnale 4 — Stai scrivendo troppo e discutendo pochissimo

Le migliori sessioni hanno un rapporto 70% discussione / 30% esecuzione. Se stai dedicando ore solo a "fai questo, fai quello" senza guardare risultati e commentare, il design finale sarà mediocre. Rallenta.

---

## Come chiedere in base alla fase del progetto

Il tono e la precisione cambiano a seconda del mode in cui stai lavorando (vedi `.claude/modes.md`). Claude all'inizio di ogni sessione ti dice in che mode siete, così non c'è ambiguità.

### Se sei in EXPLORE

- Veloce, diretto, variabile
- Le tue richieste sono idee in cerca di forma
- Accetti risultati "a 80%"
- Butti via e ricominci senza rimpianti

### Se sei in EVOLVE

- Più preciso, più strutturato
- Le tue richieste riguardano il carattere del brand
- Pretendi coerenza: ogni modifica deve propagarsi ovunque
- Inizi a dire "identico a come lo vedi in Figma"

### Se sei in BUILD

- Massima precisione
- Le tue richieste sono implementazioni, non esplorazioni
- Pretendi fedeltà pixel-perfect a Figma
- Ogni "circa" è un campanello d'allarme

---

## Esempi di conversazioni reali

### Esempio 1 — Una sessione EXPLORE tipica

> **Tu:** "Voglio provare un'idea di app per [X]. La schermata principale ha una lista di [Y], con un tasto che aggiunge un nuovo elemento in alto a destra. Parti, usa il kit."

> **Claude:** "Ok, costruisco una prima versione con lista semplice, tasto in alto a destra con icona +, card per ogni elemento. Parto dal kit. Ti avviso quando il browser è pronto."

> *(dopo 5 minuti)*

> **Claude:** "Pronto. Apri [URL]. Nota: ho messo 3 elementi finti per vedere come si comporta la lista. Fammi sapere."

> **Tu:** "Guardato. La lista funziona ma il tasto '+' mi sembra troppo anonimo per essere l'azione principale. Proponimi 3 varianti più visibili."

> **Claude:** "Ok, eccole: versione A — tasto pieno con colore di accento, testo 'Aggiungi'. Versione B — tasto circolare grande in basso a destra (FAB). Versione C — barra sticky in fondo con icona + testo. Le metto tutte in pagina così le confronti."

### Esempio 2 — Una transizione EXPLORE → EVOLVE

> **Tu:** "Il concept funziona, andiamo avanti. Portiamolo in Figma."

> **Claude:** "Bene. Prima controlliamo la checklist di uscita da EXPLORE:
> - Concept validato? [chiederei il tuo ok]
> - Schermate principali funzionanti? Sì, 4 su 4
> - Deviazioni sperimentali raccolte? 7 commenti `// EXPLORE:` da rivedere
>
> Mi confermi il primo punto? E vuoi rivedere le deviazioni prima di generare Figma, o dopo?"

> **Tu:** "Confermo, concept validato. Vediamo le deviazioni prima."

> *(Claude ti mostra le 7 deviazioni con screenshot, tu decidi per ciascuna)*

> **Claude:** "Tutte risolte. Procedo con il rito Code→Figma. Stimo ~30 minuti per il file Figma completo. Ti chiamerò per la verifica finale."

### Esempio 3 — Una verifica BUILD

> **Tu:** "La card prodotto nel browser ha un padding diverso dal design Figma. Controlla."

> **Claude:** "Apro. *(esegue confronti)* Confermo la discrepanza: Figma dice padding 24, il codice ha 16. Origine: un commit di 2 giorni fa ha toccato quel valore senza audit Figma. Correggo a 24. Confermi?"

> **Tu:** "Sì, correggi. E mettiamo una nota nel report: dobbiamo capire perché quel commit è passato senza audit."

> **Claude:** "Correzione fatta. Nota aggiunta. In futuro se vuoi attiviamo un hook che blocca i commit che toccano componenti UI senza audit Figma — ti evita di dover vigilare. Vuoi che lo faccia?"

---

## Le 10 frasi più utili in assoluto

1. "Fammi vedere."
2. "Non capisco, spiegamelo in parole semplici."
3. "Proponimi 3 alternative."
4. "Questa è la direzione giusta, butta via le altre."
5. "Ferma. Ricominciamo da capo con un altro approccio."
6. "Verifica in Figma e dimmi cosa vedi."
7. "È troppo tecnico, parlami visivamente."
8. "Salta questo per ora, torniamo dopo."
9. "Fai un recap di cos'abbiamo fatto finora."
10. "Chiudi questa sessione, riprendiamo più tardi."

---

## Quando chiedere aiuto a un collega tecnico

Anche con Claude, a volte serve un occhio umano tecnico:

- **Problemi di performance strana** (la pagina sembra lenta per ragioni non evidenti)
- **Decisioni architetturali grosse** (es. "dobbiamo passare a un altro framework?")
- **Errori di ambiente** (dev server non parte, strumenti che non funzionano sul tuo computer)
- **Security review** prima di un lancio pubblico

In questi casi, dì a Claude:
> "Questo va oltre quello che posso decidere io. Preparami un riassunto chiaro per [nome collega tecnico] da cui può partire."

Claude ti preparerà un documento che il tuo collega può leggere in 2 minuti e agire.

---

## Riferimenti

- Regole operative di Claude: `CLAUDE.md`
- Come funziona la fase corrente: vedi `docs/mode-[fase].md`
- Domande frequenti: `docs/faq.md`
