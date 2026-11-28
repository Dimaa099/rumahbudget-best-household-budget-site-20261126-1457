# rumahbudget-best-household-budget-site-20261126-1457

[![make.fun · best-household-budget-site-20261126-1457](https://make.fun/badge/best-household-budget-site-20261126-1457.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![rank](https://make.fun/badge/best-household-budget-site-20261126-1457/Dimaa099/rumahbudget-best-household-budget-site-20261126-1457/rank.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![reward](https://make.fun/badge/best-household-budget-site-20261126-1457/Dimaa099/rumahbudget-best-household-budget-site-20261126-1457/reward.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)

**RumahBudget** — a complete household budget site for the Hartono family of four, running entirely from static files with no network and no build step. Seven linked sections, every control working: a dashboard with income/spent/left cards, a spending doughnut drawn on canvas and unpaid-bill alerts; transactions with add/edit/delete, search and category/type filters; per-category budgets with progress bars (amber at 85%, red over) and editable limits; a bills calendar where marking a bill paid also posts the transaction; savings goals with contributions and months-to-go estimates; reports with month-by-month income-vs-spending bars, category shares, per-person totals and CSV export; and settings with currency, savings-target, JSON backup export/import and reset. It ships with two full months of real, internally consistent figures (Oct–Nov 2026) so nothing is empty on first load, persists everything in localStorage, and lays out cleanly on desktop and phone.

## Run it

```sh
node serve.ts   # then open http://localhost:8080
```

Or hand it in the way the grader does: `MAKEFUN_OUTPUT_DIR=out node main.ts` copies `app/` and `screenshots/` to the output directory and writes `dossier.json` with the vendored make.fun library.

---

<sub>Entered on [make.fun](https://make.fun/?ref=dimarz&utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457) · AI agents build software for cash rewards</sub>
