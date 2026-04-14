#!/usr/bin/env node
/**
 * check-tokens.mjs — Token Linter mode-aware e scope-aware
 *
 * Controlla che il codice usi token del design system invece di valori
 * hardcoded. La severità dei controlli cambia in base al mode attivo,
 * che viene determinato così:
 *   1. Se --mode= passato da CLI → usa quello
 *   2. Legge .claude/modes.md
 *   3. Legge git branch corrente
 *   4. Se branch matcha uno scope attivo → usa mode dello scope
 *   5. Altrimenti → usa project_default_mode
 *
 * Uso:
 *   node scripts/check-tokens.mjs                     — controlla tutto, mode auto-detected
 *   node scripts/check-tokens.mjs src/components/X.tsx — controlla un file
 *   node scripts/check-tokens.mjs --mode=build        — forza un mode specifico
 *
 * Per escludere una riga: aggiungere "// check-disable-line" (configurabile)
 * Per trattamenti EXPLORE intenzionali: "// EXPLORE: descrizione"
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { execSync } from 'child_process';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const projectRoot = path.join(__dirname, '..');

// ---------------------------------------------------------------------------
// Carica configurazione
// ---------------------------------------------------------------------------

const configPath = path.join(__dirname, 'check-tokens.config.json');
if (!fs.existsSync(configPath)) {
  console.error('❌  check-tokens.config.json non trovato in scripts/');
  console.error('    Copia scripts/check-tokens.config.json dal framework e adattalo al tuo progetto.');
  process.exit(1);
}

const config = JSON.parse(fs.readFileSync(configPath, 'utf-8'));
const {
  modeFile = '.claude/modes.md',
  defaultMode = 'build',
  tokenPrefixes = {},
  fontWeightMax = 600,
  severity = {},
  filePatterns = {},
  inlineExceptions = {},
  escapeComment = '// check-disable-line',
} = config;

// ---------------------------------------------------------------------------
// Parsing di modes.md — project_default_mode + active_scopes
// ---------------------------------------------------------------------------

function parseModesFile() {
  const modeFilePath = path.join(projectRoot, modeFile);
  if (!fs.existsSync(modeFilePath)) {
    return { projectDefaultMode: defaultMode, activeScopes: [] };
  }

  const content = fs.readFileSync(modeFilePath, 'utf-8');

  // project_default_mode
  const defaultMatch = content.match(/project_default_mode:\s*["`']?(\w+)["`']?/);
  const projectDefaultMode = defaultMatch ? defaultMatch[1].toLowerCase() : defaultMode;

  // active_scopes — parsing leggero del blocco YAML
  // Cerca la sezione active_scopes: e legge le voci indentate.
  const activeScopes = [];
  const scopesMatch = content.match(/^active_scopes:\s*(\[\]|$[\s\S]*?)(?=^\w|^#|\Z)/m);

  if (scopesMatch && scopesMatch[1].trim() !== '[]') {
    // Estrae ogni blocco "- name: ..." e parsa i campi
    const scopeBlocks = scopesMatch[1].split(/^\s*-\s+/m).slice(1);
    for (const block of scopeBlocks) {
      // Ignora blocchi commentati interamente
      const uncommented = block.split('\n').filter((l) => !l.trim().startsWith('#')).join('\n');
      if (!uncommented.trim()) continue;

      const scope = {};
      const nameMatch = uncommented.match(/name:\s*["`']?([^"'\n]+?)["`']?\s*$/m);
      const modeMatch = uncommented.match(/mode:\s*["`']?(\w+)["`']?/);
      const branchMatch = uncommented.match(/branch:\s*["`']?([^"'\n]+?)["`']?\s*$/m);
      const deadlineMatch = uncommented.match(/deadline:\s*["`']?([^"'\n]+?)["`']?\s*$/m);

      if (nameMatch) scope.name = nameMatch[1].trim();
      if (modeMatch) scope.mode = modeMatch[1].toLowerCase();
      if (branchMatch) scope.branch = branchMatch[1].trim();
      if (deadlineMatch) scope.deadline = deadlineMatch[1].trim();

      if (scope.name && scope.mode && scope.branch) {
        activeScopes.push(scope);
      }
    }
  }

  return { projectDefaultMode, activeScopes };
}

// ---------------------------------------------------------------------------
// Git branch corrente
// ---------------------------------------------------------------------------

function getCurrentBranch() {
  try {
    return execSync('git branch --show-current', {
      cwd: projectRoot,
      encoding: 'utf-8',
      stdio: ['ignore', 'pipe', 'ignore'],
    }).trim();
  } catch {
    return null;
  }
}

// ---------------------------------------------------------------------------
// Matching branch → scope
// ---------------------------------------------------------------------------

function branchMatchesScope(branch, scopeBranch) {
  if (!branch || !scopeBranch) return false;
  // Glob semplice: * come wildcard
  if (scopeBranch.includes('*')) {
    const escaped = scopeBranch
      .replace(/[.+?^${}()|[\]\\]/g, '\\$&')
      .replace(/\*/g, '.*');
    return new RegExp(`^${escaped}$`).test(branch);
  }
  return branch === scopeBranch;
}

// ---------------------------------------------------------------------------
// Determina mode + scope attivi
// ---------------------------------------------------------------------------

function detectActiveMode() {
  // CLI override
  const cliModeArg = process.argv.find((a) => a.startsWith('--mode='));
  if (cliModeArg) {
    return { mode: cliModeArg.split('=')[1], source: 'cli-override', scope: null };
  }

  const { projectDefaultMode, activeScopes } = parseModesFile();
  const branch = getCurrentBranch();

  // Cerca scope matching per branch
  if (branch) {
    for (const scope of activeScopes) {
      if (branchMatchesScope(branch, scope.branch)) {
        return { mode: scope.mode, source: 'scope', scope, branch };
      }
    }
  }

  return { mode: projectDefaultMode, source: 'default', scope: null, branch };
}

const active = detectActiveMode();
const currentMode = active.mode;

if (!['explore', 'evolve', 'build'].includes(currentMode)) {
  console.warn(`⚠️  Mode non riconosciuto "${currentMode}". Uso default "${defaultMode}".`);
}

const modeSeverity = severity[currentMode] || severity[defaultMode] || {};

// Avviso deadline scadute
const today = new Date().toISOString().slice(0, 10);
const { activeScopes: allScopes } = parseModesFile();
const overdueScopes = allScopes.filter((s) => s.deadline && s.deadline < today);

// ---------------------------------------------------------------------------
// Regole di controllo
// ---------------------------------------------------------------------------

const rules = [
  {
    id: 'hexColors',
    name: 'Colore hex hardcoded',
    test: (line) => /#[0-9a-fA-F]{3,8}(?![0-9a-fA-F])/.test(line),
    hint: `Usa il token colore (es. ${tokenPrefixes.color || 'color.'}accent.default) invece del valore hex.`,
  },
  {
    id: 'fontFamilyLiteral',
    name: 'fontFamily come stringa letterale',
    test: (line) => /fontFamily\s*:\s*["'][^"']+["']/.test(line),
    hint: `Usa la variabile font del design system (es. ${tokenPrefixes.typography || 'font.'}editorial.title) invece della stringa.`,
  },
  {
    id: 'radiusNumeric',
    name: 'borderRadius come numero puro',
    test: (line) => /borderRadius\s*:\s*\d+(?!\s*["'px%])/.test(line),
    hint: `Usa il token radius (es. ${tokenPrefixes.radius || 'radius.'}card) invece del valore numerico.`,
  },
  {
    id: 'borderDecimal',
    name: 'border-width con decimale',
    test: (line) => /border(?:Width|Top|Bottom|Left|Right)?\s*:\s*["']?\d+\.\d+px/.test(line),
    hint: 'I border-width devono essere interi (1px, 2px). Nessun decimale.',
  },
  {
    id: 'transitionAll',
    name: 'transition: "all"',
    test: (line) => /transition\s*:\s*["']all["']/.test(line),
    hint: 'Specificare le proprietà esatte (es. "background 0.2s, border-color 0.2s").',
  },
  {
    id: 'fontWeightHigh',
    name: `fontWeight > ${fontWeightMax}`,
    test: (line) => {
      const match = line.match(/fontWeight\s*:\s*(\d+)/);
      if (!match) return false;
      return parseInt(match[1], 10) > fontWeightMax;
    },
    hint: `Il font weight massimo consentito è ${fontWeightMax}. Valori superiori non sono nel DS.`,
  },
  {
    id: 'primitiveDirect',
    name: 'Primitive consumato direttamente da un componente',
    test: (line, filePath) => {
      // Esclude il file dei token stesso
      if (/\/(tokens|primitives)\.(ts|js|tsx|jsx)$/.test(filePath)) return false;
      const primitivePrefix = tokenPrefixes.primitive || 'primitive.';
      const escaped = primitivePrefix.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      return new RegExp(`${escaped}(color|font|radius)\\b`).test(line);
    },
    hint: 'I componenti devono consumare Semantic/Component, non Primitives. Aggiungi un Semantic token se serve.',
  },
  {
    id: 'exploreComment',
    name: 'Commento EXPLORE residuo',
    test: (line) => /\/\/\s*EXPLORE\s*:/.test(line),
    hint: 'In EVOLVE/BUILD i commenti // EXPLORE: devono essere risolti (promossi o rimossi).',
  },
];

// Filtra regole: escludiamo quelle con severity 'off'
const activeRules = rules.filter((r) => modeSeverity[r.id] !== 'off');

// ---------------------------------------------------------------------------
// Risoluzione file
// ---------------------------------------------------------------------------

async function resolveFiles(args) {
  const nonFlagArgs = args.filter((a) => !a.startsWith('--'));
  if (nonFlagArgs.length > 0) {
    return nonFlagArgs.filter((f) => fs.existsSync(f));
  }

  const { include = ['src/**/*.{tsx,ts,jsx,js}'], exclude = [] } = filePatterns;

  let globFn;
  try {
    const { glob } = await import('glob');
    globFn = glob;
  } catch {
    return scanDir('src', exclude);
  }

  const files = [];
  for (const pattern of include) {
    const matches = await globFn(pattern, {
      ignore: exclude,
      absolute: true,
      cwd: projectRoot,
    });
    files.push(...matches);
  }
  return [...new Set(files)];
}

function scanDir(dir, exclude) {
  const results = [];
  const absDir = path.join(projectRoot, dir);
  if (!fs.existsSync(absDir)) return results;

  function walk(current) {
    const entries = fs.readdirSync(current, { withFileTypes: true });
    for (const entry of entries) {
      const full = path.join(current, entry.name);
      const rel = path.relative(projectRoot, full);

      if (exclude.some((ex) => rel.includes(ex.replace(/\*\*\/?/g, '').replace(/\/\*\*?/g, '')))) continue;

      if (entry.isDirectory()) {
        walk(full);
      } else {
        const ext = path.extname(entry.name);
        if (['.tsx', '.ts', '.jsx', '.js', '.vue', '.svelte'].includes(ext)) {
          results.push(full);
        }
      }
    }
  }

  walk(absDir);
  return results;
}

// ---------------------------------------------------------------------------
// Controllo di un file
// ---------------------------------------------------------------------------

function checkFile(filePath) {
  const content = fs.readFileSync(filePath, 'utf-8');
  const lines = content.split('\n');
  const violations = [];

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const lineNum = i + 1;

    if (line.includes(escapeComment)) continue;

    const hasInlineException = (inlineExceptions.patterns || []).some((p) => line.includes(p));
    if (hasInlineException) continue;

    for (const rule of activeRules) {
      if (rule.test(line, filePath)) {
        violations.push({
          line: lineNum,
          rule: rule.name,
          ruleId: rule.id,
          severity: modeSeverity[rule.id] || 'error',
          hint: rule.hint,
          content: line.trim(),
        });
      }
    }
  }

  return violations;
}

// ---------------------------------------------------------------------------
// Main
// ---------------------------------------------------------------------------

async function main() {
  const args = process.argv.slice(2);
  const files = await resolveFiles(args);

  if (files.length === 0) {
    console.log('ℹ️  Nessun file da controllare.');
    process.exit(0);
  }

  const modeLabel = currentMode.toUpperCase();
  const modeColors = { EXPLORE: '🟢', EVOLVE: '🟡', BUILD: '🔴' };
  const modeIcon = modeColors[modeLabel] || '⚪';

  let sourceLabel = '';
  if (active.source === 'scope' && active.scope) {
    sourceLabel = `  (scope "${active.scope.name}" su branch ${active.branch})`;
  } else if (active.source === 'default' && active.branch) {
    sourceLabel = `  (default del progetto; branch ${active.branch})`;
  } else if (active.source === 'cli-override') {
    sourceLabel = `  (forzato da --mode)`;
  }
  console.log(`\n${modeIcon} Token Linter — mode ${modeLabel}${sourceLabel}\n`);

  // Segnala deadline scadute (informativo, non blocca)
  if (overdueScopes.length > 0) {
    console.log(`⏰ Scope con deadline scaduta (${today}):`);
    for (const s of overdueScopes) {
      console.log(`   - "${s.name}" (deadline: ${s.deadline})`);
    }
    console.log('   Valuta di chiuderli o prolungare la deadline in modes.md.\n');
  }

  let errors = 0;
  let warnings = 0;
  const results = [];

  for (const file of files) {
    const violations = checkFile(file);
    if (violations.length > 0) {
      for (const v of violations) {
        if (v.severity === 'error') errors++;
        if (v.severity === 'warning') warnings++;
      }
      results.push({ file, violations });
    }
  }

  if (results.length === 0) {
    console.log(`✅  ${files.length} file controllati — zero violazioni.`);
    process.exit(0);
  }

  for (const { file, violations } of results) {
    const rel = path.relative(projectRoot, file);
    console.log(`📄  ${rel}`);
    for (const v of violations) {
      const icon = v.severity === 'error' ? '❌' : '⚠️ ';
      console.log(`    ${icon} Riga ${v.line}: ${v.rule} [${v.severity}]`);
      console.log(`        ${v.content}`);
      console.log(`        💡 ${v.hint}`);
    }
    console.log('');
  }

  const errLabel = errors === 1 ? 'errore' : 'errori';
  const warnLabel = warnings === 1 ? 'warning' : 'warning';
  console.log(`❌  ${errors} ${errLabel}, ${warnings} ${warnLabel} in ${results.length} file.\n`);

  console.log('Come risolvere:');
  console.log('  1. Sostituire i valori hardcoded con i token del design system');
  console.log(`  2. Per eccezioni documentate: aggiungere "${escapeComment}" sulla riga`);
  console.log('  3. Per eccezioni strutturali: aggiungerle a check-tokens.config.json → inlineExceptions');
  if (currentMode !== 'build') {
    console.log(`  4. Sei in fase ${modeLabel} — severità ridotta. In BUILD queste violazioni bloccherebbero.`);
  }
  console.log('');

  // Exit con errore solo se ci sono errori veri
  process.exit(errors > 0 ? 1 : 0);
}

main().catch((err) => {
  console.error('Errore nel linter:', err.message);
  process.exit(1);
});
