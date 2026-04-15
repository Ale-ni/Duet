# Fase EVOLVE — Consolidamento e Identità

> La fase del consolidamento. Il concept è validato, il file Figma esiste. Ora diamo al prodotto un'identità propria — e ci prepariamo alla produzione.

---

## A cosa serve questa fase

Sei qui perché succede una di queste due cose:

1. **Vieni da EXPLORE** e hai appena completato il rito Code→Figma. Hai un file Figma con componenti, variabili, stili — tutto generato dal codice esplorativo, tutto ancora con aspetto "neutro". Ora vuoi dargli il tuo brand.

2. **Parti direttamente da qui** perché avevi già un DS generico (es. un kit del team, uno starter condiviso) e serve customizzarlo per un nuovo prodotto.

In entrambi i casi, l'obiettivo di EVOLVE è:
- Dare **identità visiva forte** al prodotto (colori del brand, font caratterizzanti, stile di curve riconoscibile)
- **Consolidare le sperimentazioni** raccolte in EXPLORE dentro il DS (promuovere/rimuovere/modificare)
- **Verificare la coerenza** Figma ↔ codice — 1:1, senza drift
- **Preparare la produzione** — quando la checklist di uscita è completa, si passa a BUILD

**Source of truth in questa fase: Figma.** Il codice si adegua ai cambiamenti del design.

---

## La magia dell'architettura a 3 livelli

EVOLVE funziona solo se il DS è strutturato a 3 livelli (vedi `.claude/ds-reference.md`):

```
Primitives → Semantic → Component
(magazzino)   (regole)    (usi)
```

Il rebranding tocca **solo il Livello 1 (Primitives)**:

- Cambia il blu base → tutto ciò che era "accento" diventa del nuovo blu
- Cambia il font display → tutti i titoli si aggiornano
- Cambia il radius grande → tutte le card si arrotondano diversamente

**I componenti NON vengono riscritti.** Il loro codice resta identico. L'identità del prodotto cambia drasticamente.

Se il progetto non ha questa separazione (es. viene da un codice dove tutto è su un livello solo), la prima cosa che Claude fa in EVOLVE è **il refactor a 3 livelli** — è il singolo più grande investimento strutturale della fase, e l'unico che abilita tutto il resto.

---

## Come parli a Claude in questa fase

### Per dare identità al brand

**"Per il brand voglio:**
- **un colore accento deciso tra il verde bosco e il petrolio**
- **un font elegante con serif leggeri per i titoli**
- **curve morbide, non squadrate — raggio medio-grande**
- **uno sfondo pagina caldo, avorio tenue, non bianco puro"**

Claude traduce questo in Primitives concreti e ti mostra il risultato su componenti-campione (Hero, Card, Button, Input) prima di applicare ovunque.

### Per sistemare le sperimentazioni raccolte in EXPLORE

> "Rivediamo le deviazioni raccolte. Mostrami ogni `// EXPLORE:` con un'anteprima di come sta ora e ti dico cosa fare."

Claude ti presenta una ad una, con screenshot e contesto. Tu decidi: **promuovi / rimuovi / modifica**. Claude esegue.

### Per sincronizzare Figma e codice

> "Ho modificato il radius delle card nelle Variables di Figma. Allineami il codice."

Claude legge le Variables Figma, aggiorna `{{TOKEN_FILE}}` nel codice, rilancia il dev server e ti mostra il confronto prima/dopo.

---

## Il workflow di rebrand — come si cambia identità

### Ordine di operazioni (importante)

L'ordine in cui modifichi l'identità conta. Farlo nell'ordine sbagliato crea caos visivo che poi va corretto.

**1. Tipografia per prima**
Il font porta il 60% della percezione di brand. Cambiarlo raramente rompe layout. Si fa per primo perché il risultato visivo è enorme e il rischio è basso.

**2. Colore semantico di accento**
Il blu che era "accento" diventa il colore del tuo brand. Tutto ciò che era CTA, tab attivo, highlight, cambia colore automaticamente. Zero codice toccato.

**3. Colore semantico di sfondo e testo**
Più delicato — riguarda la sensazione calda/fredda del prodotto. Fare dopo aver stabilizzato l'accento.

**4. Raggi di arrotondamento**
Dà la "sensazione di morbidezza/rigore". Cambio visivamente forte, strutturalmente innocuo.

**5. Spaziatura**
**Toccare solo se davvero necessario.** La spaziatura è l'unico cambio che può rompere layout. Se lo fai, fallo per ultimo, dopo aver consolidato tutto il resto.

### Il ciclo di modifica (sincrono Figma ↔ codice)

```
1. Designer modifica Primitives in Figma (Variables collection)
   ↓
2. Claude legge le Variables aggiornate via get_design_context
   ↓
3. Claude aggiorna {{TOKEN_FILE}} per allineare il codice
   ↓
4. Dev server ricarica, tutti i componenti si aggiornano
   ↓
5. Designer verifica nel browser — 1:1 con Figma?
   ↓
6. Se discrepanze: get_screenshot di confronto + fix mirato
   ↓
7. Commit
```

### Cosa fare con le deviazioni EXPLORE

Se vieni da EXPLORE, hai (potenzialmente) decine di `// EXPLORE:` sparsi nel codice. Claude li raccoglie tutti e te li presenta in batch.

Per ciascuno, le decisioni possibili:

**Promuovi a componente/variante DS**
La sperimentazione era buona, la vogliamo nel kit. Claude la sposta dentro il sistema dei componenti, la documenta in `.claude/ds-reference.md`, la porta su Figma come componente/variante.

**Modifica e promuovi**
L'idea c'è ma va raffinata. Dopo la modifica, procede come sopra.

**Rimuovi**
Era un'idea che abbiamo abbandonato. Claude la cancella dal codice e dalle schermate che la usavano (sostituendole con l'equivalente DS).

**Alla fine della review:** **zero `// EXPLORE:` nel codice EVOLVE.** Questo è un criterio di uscita verso BUILD.

---

## Il Code→Figma continuo — solo su richiesta

In EVOLVE la direzione principale è **Figma → codice**. Ma a volte capita di raffinare qualcosa direttamente in codice (un'interazione, uno stato hover, un dettaglio che si vede solo in uso reale).

**Regola:** ogni modifica visiva fatta in codice va riportata in Figma **prima della fine della giornata**. Mai lasciare codice e Figma disallineati oltre una sessione.

Per queste sincronizzazioni parziali Claude può:
- Aggiornare un singolo componente in Figma (non rigenerare tutto)
- Aggiornare una Variable specifica (non toccare il resto)
- Aggiornare una singola schermata

Questo è simile al rito Code→Figma di fine EXPLORE, ma **mirato**, non totale. Stesso retry loop: ispezioni, segnali macro-errori, Claude corregge.

---

## Il controllo automatico (linter) in EVOLVE

Il linter si fa più severo rispetto a EXPLORE:

**Blocca (errore):**
- Colori hex hardcoded fuori dal file Primitives
- Font scritti come stringhe letterali
- Border decimali
- Raggi scritti come numeri fuori dai Primitives
- Componenti che consumano Primitives direttamente (devono passare da Semantic)

**Segnala (warning):**
- `transition: "all"` (va sostituito con transizioni specifiche)
- Commenti `// EXPLORE:` residui (vanno risolti prima di BUILD)

Questa severità è la garanzia che l'architettura a 3 livelli sia rispettata ovunque — condizione necessaria per poter passare a BUILD senza drift.

---

## La promotion checklist — da EVOLVE a BUILD

BUILD è la fase di produzione. Qui non si sperimenta più, si consegna. La transizione deve essere disciplinata.

### Consolidamento DS

- [ ] Zero commenti `// EXPLORE:` nel codice
- [ ] Architettura token a 3 livelli rispettata ovunque (linter green)
- [ ] Ogni componente del DS ha almeno: default, hover, active, focus, disabled dove applicabili
- [ ] Ogni token Semantic è consumato da almeno 2 componenti (altrimenti non merita l'astrazione)
- [ ] Contrasto AA verificato su tutte le coppie semantic di colore usate

### Coerenza Figma ↔ codice

- [ ] Tutti i componenti del DS esistono in Figma con COMPONENT_SET e varianti corrispondenti
- [ ] Variables Figma allineate 1:1 ai Primitives in codice
- [ ] Text styles Figma allineati ai token tipografici in codice
- [ ] `.claude/figma-map.md` popolato con tutti i node ID verificati
- [ ] Almeno 3 schermate principali verificate pixel-per-pixel (screenshot Figma vs browser)

### Test di rebrand (dry run)

Prima di BUILD, facciamo un test: **il DS sopravvive a un rebrand?**

- [ ] Claude esegue uno swap sperimentale dei Primitives su un ramo di test (es. colore accento diverso, font diverso)
- [ ] Il prodotto si aggiorna visivamente senza errori di compilazione
- [ ] Nessun componente richiede modifiche di codice per accomodare il rebrand
- [ ] Il ramo di test viene scartato dopo la verifica

Questo è il test definitivo dell'architettura a 3 livelli. Se fallisce, EVOLVE non è completo — serve un altro ciclo di consolidamento.

### Accettazione finale — cosa cambia

Con tutta la checklist verde:

1. `project_default_mode` in `.claude/modes.md` passa a `build`
2. Il linter si attiva in modalità severa (nessuna tolleranza)
3. Ogni PR futura viene sottoposta alla verifica Figma pre-PR
4. Le deviazioni (se necessarie) richiedono approvazione esplicita e documentata
5. Claude ti fa un recap scritto della fase completata
6. **Triage apprendimenti** — Claude esegue il rituale di lessons-promotion sulle candidate raccolte durante lo scope (vedi `lessons-promotion.md`). In EVOLVE le lezioni promuovibili sono tipicamente tecniche di porting, pattern di architettura token, workflow di consolidamento. Dialogo proporzionale alla dimensione dello scope.

---

## Scope EVOLVE dentro progetti BUILD

Un progetto può essere globalmente in BUILD ma avere uno scope EVOLVE attivo per rebrand parziali o porting di componenti. Tutto il resto del prodotto resta stabile.

Casi tipici:
- **DS partial refresh** (solo colori, solo tipografia) → Pattern 2 in `advanced-scopes.md`
- **Porting componente da progetto esterno** → Pattern 6
- **Migrazione tecnica incrementale** (es. Tailwind v3→v4) → Pattern 5

Quando un solo tassello del DS va consolidato senza rifare tutto, si apre uno scope EVOLVE mirato. Claude gestisce isolamento su branch, promozione puntuale al merge.

**Avvio:**
> "Rifrescamo solo la palette colori del brand. Il resto del DS deve rimanere come è. Apri uno scope EVOLVE mirato."

Dettagli pattern in **`docs/advanced-scopes.md`**.

---

## Riferimenti

- Regole operative: `CLAUDE.md` §5 (fase EVOLVE)
- Architettura token: `.claude/ds-reference.md`
- Linter: `scripts/check-tokens.config.json` (preset `evolve`)
- Guida completa di comunicazione: `docs/designer-guide.md`
- Fase successiva: `docs/mode-build.md`
