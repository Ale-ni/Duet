# Figma Map — {{PROJECT_NAME}}

> Valori verificati durante le sessioni. Aggiornare dopo ogni verifica (Checklist A §5).
> NON usare come sostituto di get_design_context — usare per evitare ridiscovery di ID già noti.
> Come trovare un node ID: seleziona elemento in Figma → clic destro → "Copy link to selection" → node-id=XXX-YYY → convertire `-` in `:` → XXX:YYY

---

## File & Pagine

- **File key:** `{{FIGMA_FILE_KEY}}`
- **Pagina DS:** `{{FIGMA_DS_PAGE}}`
<!-- Aggiungere altre pagine man mano che vengono importate -->

---

## Frame Schermate

<!--
  Compilare man mano che le schermate vengono importate in Figma.
  Una riga per schermata/vista principale.
-->

| Schermata | Node ID | Note |
|-----------|---------|------|
| | | |

---

## Componenti DS — Node IDs

<!--
  Compilare man mano che i componenti vengono creati/verificati.
  ID verificati = testati con get_design_context in sessione.
-->

| Componente | Node ID | Ultima verifica |
|-----------|---------|----------------|
| | | |

---

## Color Variables — VariableID

<!--
  Compilare man mano che le variabili vengono usate negli script.
  VariableID formato: VariableID:XX:YY
-->

| Token | VariableID |
|-------|-----------|
| | |

---

## Text Styles — StyleID

<!--
  Compilare man mano che gli stili vengono applicati.
  StyleID formato: S:hash,
  Come trovarlo: figma.getLocalTextStyles() nello script, poi cercare per name.
-->

| Token | StyleID |
|-------|---------|
| | |

---

## Note di sessione

<!--
  Spazio per annotazioni temporanee tra sessioni.
  Documentare: punto di interruzione, prossimo step, ID da verificare.
  Pulire ad inizio sessione dopo aver letto le note.
-->
