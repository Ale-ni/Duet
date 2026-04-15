# Fedeltà Figma→Codice — Tecniche Avanzate

> Raccolta di pattern tecnici non ovvi per ottenere parità visiva 1:1 tra Figma e codice. Ogni lezione nasce da casi reali in cui la resa apparentemente plausibile era in realtà sbagliata, e la correzione richiedeva di capire come Figma rappresenta internamente quel valore.

---

## Quando ti serve questa guida

Consultala ogni volta che in BUILD o EVOLVE devi trascrivere valori Figma in codice per:

- Elementi **ruotati** (illustrazioni, badge, stamp, elementi decorativi)
- Elementi con **opacità** — soprattutto quando l'opacità appare annidata (istanza + path interno)
- Testi con **lineHeight** speciali (AUTO, percentuale, valori derivati da metriche del font)
- Qualsiasi valore letto dal Plugin API che **non collima** con quello che vedi nel pannello Design di Figma

Il fil rouge delle 4 lezioni: **il valore "evidente" di Figma non sempre coincide con il valore da scrivere in codice**. La trascrizione letterale senza capire la semantica del dato porta a drift visivo sottile — perfetto solo apparentemente.

---

## §1 — Coordinate e rotazione

Quando un elemento Figma è ruotato, i dati esposti dal Plugin API hanno una semantica precisa:

- `x`, `y` → top-left dell'elemento **non ruotato** nel sistema di coordinate del parent
- `width`, `height` → dimensioni **non ruotate**
- `rotation` → gradi **CCW (antiorari) positivi**

Questa terna — posizione non ruotata + rotazione attorno all'origine locale — definisce univocamente la trasformazione Figma applica all'elemento.

### Il mapping CSS 1:1

La trasformazione inversa in CSS è:

```css
position: absolute;
left: {figma.x}px;
top: {figma.y}px;
width: {figma.width}px;
height: {figma.height}px;
transform: rotate(-{figma.rotation}deg);
transform-origin: 0 0;
```

Due punti chiave:
- `transform-origin: 0 0` — rotazione attorno al top-left locale, **mai** attorno al centro. Corrisponde al modo in cui Figma calcola la trasformazione.
- `rotate(-{rotation}deg)` — segno negato perché Figma usa CCW positivi, CSS usa CW positivi.

### L'errore comune

Il pattern sbagliato più frequente è usare `transform-origin: center center` combinato con i valori della **bounding box ruotata** esposti dalla modalità Dev Mode di Figma. Questo approccio:

1. Richiede conversioni trigonometriche manuali per passare da bbox ruotata a top-left non ruotato
2. Funziona apparentemente bene per piccole rotazioni (< 5°) dove il drift è sotto-pixel
3. Produce drift crescente per rotazioni maggiori — un elemento ruotato di 17° può finire 40+ pixel fuori posizione

Il mapping corretto **non richiede nessun calcolo manuale**: i valori del Plugin API si trascrivono direttamente come in alto.

### Verifica matematica

Per un elemento con Plugin API (x=X, y=Y, w=W, h=H, rotation=θ), il centro apparente in Figma è:

```
cx = X + (W/2)·cos(-θ) + (H/2)·sin(-θ)
cy = Y - (W/2)·sin(-θ) + (H/2)·cos(-θ)
```

(l'inversione del segno di θ è equivalente al passaggio CCW→CW del mapping CSS)

Il centro del rettangolo ruotato in CSS coincide esattamente con questo punto — conferma che `transform-origin: 0 0` + `rotate(-θ)` riproduce esattamente la trasformazione Figma.

---

## §2 — Opacità compound attraverso override annidati

L'opacità di un elemento visibile a schermo può essere composta da più livelli:

- L'opacità del **componente master**
- L'opacità del **nodo istanza** che lo inserisce
- L'opacità di **nodi interni** (vector, sub-frame) eventualmente **overriddati** nella specifica istanza
- L'opacità del **fill** del path (proprietà del paint, non del nodo)

Ogni livello è moltiplicato con i successivi per produrre l'opacità effettiva a schermo.

### Esempio realistico

Un'illustrazione SVG decorativa tipicamente è strutturata così in Figma:

```
Illustrazione (COMPONENT master)  opacity = 0.3 (default di design)
  Vector (path)                   opacity = 1, fill.opacity = 1

Istanza della stessa illustrazione in una schermata:
  Illustrazione (INSTANCE)        opacity = 0.5 (override)
    Vector (interno istanza)      opacity = 0.3 (override)
```

Se lo script di estrazione legge solo `instance.opacity` → ritorna `0.5`. Il codice applicherà 50% di opacità → risultato **3.3× più opaco** di quello visibile in Figma, che è `0.5 × 0.3 = 0.15`.

### La regola

Quando estrai l'opacità di un nodo Figma per trascriverla in codice, **non** leggere solo il nodo radice. Walka l'intera catena discendente e moltiplica tutte le opacità `< 1` che trovi.

Snippet di estrazione minimale (Plugin API):

```js
function effectiveOpacity(node) {
  let op = node.opacity ?? 1;
  if ('children' in node && node.children) {
    for (const child of node.children) {
      op *= effectiveOpacity(child);
    }
  }
  // Nota: per path con fill.opacity < 1 va moltiplicato anche quello
  return op;
}
```

Per illustrazioni single-vector questo approccio è esatto. Per strutture complesse con più path sovrapposti occorre una logica per-path più sofisticata.

### Quando due nodi sono coinvolti

Se un'istanza ha opacità e un path interno ha anch'esso opacità, è spesso segno di **editing "sporco"** in Figma (opacità applicata due volte per intuizione invece che per intenzione). Il modo pulito è:

- Opacità di design inerente all'illustrazione → impostata sul **master**, ereditata dalle istanze
- Opacità contestuale della specifica istanza → impostata solo sull'**istanza**, mai anche sul path interno

Se il designer accetta di "ripulire" in Figma, l'estrazione successiva diventa banale (solo instance opacity). Altrimenti il codice deve comunque riflettere il prodotto effettivo.

---

## §3 — Tipografia: valori speciali di lineHeight

Il campo `lineHeight` di un TEXT Figma può assumere forme diverse che il Plugin API espone come oggetti tipizzati:

- `{ unit: "PIXELS", value: 24 }` → altezza riga fissa in pixel
- `{ unit: "PERCENT", value: 150 }` → percentuale rispetto al font size
- `{ unit: "AUTO" }` → **non un numero** — significa "usa la metrica del font"

### Il trap di AUTO

Quando lineHeight è AUTO, molti sono tentati di trascriverlo in CSS come `line-height: 1` (nessuna spaziatura extra). È **sbagliato**: `line-height: 1` forza un line-box esattamente pari al font-size, tagliando ascendenti e discendenti che Figma invece include nella sua misura AUTO.

L'equivalente CSS corretto è:

```css
line-height: normal;
```

Il valore `normal` delega al browser il calcolo della line-height in base alle metriche del font (ascent + descent + line gap). È esattamente il comportamento che Figma replica quando lineHeight è AUTO.

### Verifica pratica

Se l'header/hero appare "schiacciato" rispetto a Figma (box più basso di quello previsto), il sospetto numero uno è `line-height: 1` applicato a un testo che in Figma ha lineHeight AUTO. Per un Literata Medium 32px, la differenza è di ~15 pixel per riga — visibile a occhio nudo.

### Regola generale sui mapping tipografici

Quando trovi un valore Figma che non è un numero assoluto, **non cercarne uno numerico equivalente**. Cerca l'equivalente CSS semantico:
- AUTO → `normal`
- `{unit: "PERCENT", value: V}` → `V / 100` (es. 150% → 1.5)
- `{unit: "PIXELS", value: V}` → `${V}px`

---

## §4 — Autorità: Plugin API vs UI durante editing

Il Plugin API non legge direttamente lo stato in memoria del file Figma aperto. Legge dal contenuto **sincronizzato** dal client al backend. Tra una modifica utente e la sua persistenza passa un intervallo (spesso sub-secondo, ma talvolta decine di secondi).

### Il caso tipico

Il designer modifica un valore → il pannello Design di Figma mostra subito il nuovo valore → Claude esegue uno script via Plugin API → lo script ritorna il valore **precedente**.

Questa non è un'incoerenza — è la natura asincrona del sync. Nella finestra di editing, la **UI Figma è autoritativa** sullo stato reale del file. Il Plugin API diventa autoritativo solo dopo sync completata.

### Protocollo operativo

Quando il Plugin API restituisce un valore diverso da quello atteso dal designer:

1. **Non cambiare nulla in codice** basandosi sul valore del Plugin API
2. Chiedere al designer di **salvare esplicitamente** il file (Cmd+S) e rileggere dopo qualche secondo
3. Se persiste discrepanza dopo save: chiedere al designer di **confermare visivamente** il valore nel pannello Design (screenshot o descrizione)
4. La UI confermata dal designer è la verità — trascrivere quella
5. Aprire eventualmente una nota di follow-up per rileggere dal Plugin API in una sessione successiva e validare

Questo comportamento è coerente con la Regola Zero: mai scrivere un valore in codice senza una fonte autorevole verificata in sessione. Se le fonti disponibili divergono, il designer è l'arbitro.

### Cosa NON fare

- Non cambiare il codice "assumendo" che il Plugin API si aggiornerà dopo
- Non forzare retry a breve distanza — lag e caching possono durare secondi
- Non contestare il valore UI del designer sulla base del Plugin API: la UI vince sempre durante editing

---

## Appendice — Snippet di estrazione robusto

Un'estrazione che copre le 4 lezioni per un'istanza di illustrazione ruotata:

```js
// Dato un node Figma (istanza di illustrazione decorativa),
// ritorna i valori pronti per trascrizione CSS.
function extractPlacement(node) {
  return {
    // §1 Coordinate e rotazione
    x: +node.x.toFixed(4),
    y: +node.y.toFixed(4),
    width: +node.width.toFixed(4),
    height: +node.height.toFixed(4),
    rotation: +node.rotation.toFixed(4),  // CCW positivo — nel render CSS userai -rotation
    // §2 Opacità compound
    opacity: effectiveOpacity(node),
  };
}

function effectiveOpacity(node) {
  let op = node.opacity ?? 1;
  if ('children' in node && node.children) {
    for (const child of node.children) {
      op *= effectiveOpacity(child);
    }
  }
  return +op.toFixed(4);
}
```

Per la trascrizione CSS risultante:

```jsx
<div style={{
  position: "absolute",
  left: p.x,
  top: p.y,
  width: p.width,
  height: p.height,
  transform: `rotate(${-p.rotation}deg)`,
  transformOrigin: "0 0",
  opacity: p.opacity,
}}>
  {/* contenuto illustrazione */}
</div>
```

Per i testi AUTO (§3), il pattern è analogo ma orientato al tipo del campo `lineHeight`: switch sul `unit` e mapping semantico — mai un numero di fallback.

---

## Contribuire

Le lezioni in questo doc nascono da incidenti reali. Quando incontri un nuovo caso di drift Figma→codice che richiede una tecnica non ovvia:

1. Risolvi nel progetto specifico
2. Astrai la lezione in forma agnostica (nessun nome di componente o prodotto)
3. Aggiungila qui come nuova sezione `§N`
4. Aggiorna il riepilogo iniziale se la lezione introduce una categoria nuova di problema

L'obiettivo è che la prossima volta che qualcuno incontra lo stesso problema — in qualsiasi progetto che usa Duet — la soluzione sia a un'unica consultazione di distanza.
