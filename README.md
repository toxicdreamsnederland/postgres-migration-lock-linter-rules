# PostgreSQL Zero-Downtime Migration Lock Linter (2026)

Zero-dependency Node.js CLI & open-source JSON rule set to catch **table-locking PostgreSQL 16/17 migrations** before they cause production downtime in CI or pull requests.

## Quick Start (Zero Dependencies)

```bash
git clone https://github.com/toxicdreamsnederland/postgres-migration-lock-linter-rules.git
cd postgres-migration-lock-linter-rules
node lint-migration.mjs examples/unsafe_vs_safe.sql
```

Exit code `2` is returned when any `ERROR`-level locking pattern is detected — ready for GitHub Actions.

## Included Open Rules (`rules.json`)

| Rule | Severity | Lock Mode | What It Catches |
|---|---|---|---|
| `PG001` | ERROR | `SHARE` | `CREATE INDEX` without `CONCURRENTLY` |
| `PG002` | ERROR | `ACCESS EXCLUSIVE` | `DROP INDEX` without `CONCURRENTLY` |
| `PG003` | ERROR | `ACCESS EXCLUSIVE` | `ADD CONSTRAINT FOREIGN KEY` without `NOT VALID` |
| `PG004` | ERROR | `ACCESS EXCLUSIVE` | `ADD CONSTRAINT CHECK` without `NOT VALID` |
| `PG005` | ERROR | `ACCESS EXCLUSIVE` | `ALTER COLUMN TYPE` table rewrite |
| `PG006` | ERROR | `ACCESS EXCLUSIVE` | `SET NOT NULL` without pre-validated CHECK |
| `PG007` | WARN | `ACCESS EXCLUSIVE` | `ADD COLUMN` with volatile `DEFAULT` |
| `PG008` | WARN | `ACCESS EXCLUSIVE` | Missing `SET lock_timeout` guard before `ALTER TABLE` |
| `PG009–PG014` | ERROR/WARN | `ACCESS EXCLUSIVE` / `SHARE` | `VACUUM FULL`, `CLUSTER`, `RENAME`, `DROP COLUMN`, `TRUNCATE`, `REINDEX` |

## Need Live EXPLAIN ANALYZE + Claude / Cursor MCP Integration?

This open repository ships the core 14 static DDL rules under MIT. For **35+ rules, read-only `EXPLAIN ANALYZE` index diagnostics, and direct Claude/Cursor MCP integration** (zero rows/PII leave your VPC):

- **Interactive Analyzer:** https://sqlpulse.dynonode.com/
- **SQLPulse MCP Pro (€19/quarter or €49/year):** https://sqlpulse.dynonode.com/pro-fast.html

## License

MIT — Operated by Toxic Dreams Engineering (KvK 74716344, Netherlands).
