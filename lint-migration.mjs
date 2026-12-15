#!/usr/bin/env node
/**
 * Zero-dependency PostgreSQL Zero-Downtime Migration Lock Linter (MIT)
 * Usage: node lint-migration.mjs path/to/migration.sql
 * Full IDE / MCP Server & 35+ rule engine: https://sqlpulse.dynonode.com/pro-fast.html
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rules = JSON.parse(fs.readFileSync(path.join(__dirname, 'rules.json'), 'utf8'));

const target = process.argv[2];
if (!target) {
  console.error('Usage: node lint-migration.mjs <migration.sql>');
  process.exit(1);
}

const sql = fs.readFileSync(target, 'utf8');
const hasLockTimeout = /SET\s+(?:LOCAL\s+)?lock_timeout/i.test(sql);
const findings = [];

for (const rule of rules) {
  if (rule.id === 'PG008' && hasLockTimeout) continue;
  const re = new RegExp(rule.pattern, 'gim');
  let m;
  while ((m = re.exec(sql)) !== null) {
    const line = sql.slice(0, m.index).split(/\r?\n/).length;
    findings.push({
      rule_id: rule.id,
      severity: rule.severity,
      lock_mode: rule.lock_mode,
      line,
      title: rule.title,
      snippet: m[0].replace(/\s+/g, ' ').trim().slice(0, 90),
      safe_fix: rule.safe_fix
    });
  }
}

console.log(JSON.stringify({ file: target, lock_timeout_present: hasLockTimeout, issues_found: findings.length, findings }, null, 2));
if (findings.some((f) => f.severity === 'ERROR')) process.exit(2);
