---
title: "<Nome progetto> — Home"
type: home
tags: [home, dashboard]
---

# <Nome progetto> — Home

> La vista d'insieme del progetto. Scope attivo, backlog, decisioni recenti. Aggiornata automaticamente da Claude e dalle query Dataview.

---

## 🔄 Scope attivo

```dataview
TABLE mode, priority, effort, started, summary
FROM "04-scopes/active"
WHERE type = "scope"
```

## 📋 Prossimi nel backlog

```dataview
TABLE priority, effort, depends_on, summary
FROM "04-scopes/backlog"
WHERE type = "scope"
SORT priority ASC, effort ASC
LIMIT 5
```

## 💡 Idee da valutare

```dataview
LIST summary
FROM "04-scopes/ideas"
WHERE type = "scope"
```

## 🧭 Ultime decisioni (ADR)

```dataview
TABLE date, status, impact
FROM "05-decisions"
WHERE file.name != "_template"
SORT date DESC
LIMIT 5
```

## ✅ Ultimi scope chiusi

```dataview
TABLE closed_on, mode, outcome
FROM "04-scopes/closed"
WHERE type = "scope"
SORT closed_on DESC
LIMIT 5
```

---

## 📚 Mappa della KB

- **[[01-foundation/project-description|Chi siamo e cosa facciamo]]**
- **[[01-foundation/value-proposition|Perché esiste il progetto]]**
- **[[02-architecture/tech-stack|Stack tecnologico]]**
- **[[03-roadmap/kanban|Kanban board]]**

*Aggiungere qui i pointer ai file KB man mano che vengono scritti.*

---

## 🔎 Fallback statico (se Dataview non disponibile)

### Scope attivo
- *(aggiornare a mano quando cambia)*

### Backlog
- *(aggiornare a mano)*

### Decisioni recenti (ADR)
- *(aggiornare a mano)*

### Chiusi recentemente
- *(aggiornare a mano)*

---

*Il fallback statico è importante perché molte sessioni Claude avvengono senza Obsidian aperto. Tenere sincronizzate le due sezioni (Dataview + statica) è un piccolo costo che restituisce leggibilità sempre.*
