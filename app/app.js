// RumahBudget — all logic. State lives in localStorage; seed loads once.
(function () {
  "use strict";
  const KEY = "rumahbudget-v1";
  let state;
  try { state = JSON.parse(localStorage.getItem(KEY)) || null; } catch (e) { state = null; }
  if (!state || !state.transactions) {
    state = JSON.parse(JSON.stringify(window.RB_SEED));
    state.settings = { currency: "$", household: "Hartono", savingsTargetPct: 20 };
    save();
  }
  function save() { localStorage.setItem(KEY, JSON.stringify(state)); }

  const $ = (s, el) => (el || document).querySelector(s);
  const view = $("#view");
  const fmt = (n) => (state.settings.currency || "$") + Number(n).toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const monthOf = (d) => d.slice(0, 7);
  const months = [...new Set(state.transactions.map((t) => monthOf(t.date)))].sort().reverse();
  let curMonth = months.includes("2026-11") ? "2026-11" : months[0];

  const mSel = $("#monthSelect");
  function renderMonths() {
    const ms = [...new Set(state.transactions.map((t) => monthOf(t.date)))].sort().reverse();
    mSel.innerHTML = ms.map((m) => {
      const [y, mo] = m.split("-");
      const label = new Date(y, mo - 1, 1).toLocaleDateString("en-GB", { month: "long", year: "numeric" });
      return `<option value="${m}" ${m === curMonth ? "selected" : ""}>${label}</option>`;
    }).join("");
  }
  renderMonths();
  mSel.addEventListener("change", () => { curMonth = mSel.value; route(); });

  const inMonth = (t) => monthOf(t.date) === curMonth;
  const txMonth = () => state.transactions.filter(inMonth);
  const sum = (arr) => arr.reduce((a, t) => a + Number(t.amount), 0);
  const income = () => sum(txMonth().filter((t) => t.type === "income"));
  const spent = () => sum(txMonth().filter((t) => t.type === "expense"));
  const byCat = () => {
    const m = {};
    txMonth().filter((t) => t.type === "expense").forEach((t) => { m[t.category] = (m[t.category] || 0) + Number(t.amount); });
    return m;
  };
  function toast(msg) { const t = $("#toast"); t.textContent = msg; t.classList.add("show"); setTimeout(() => t.classList.remove("show"), 2600); }

  // ---------- Charts (canvas, no libraries) ----------
  function doughnut(canvas, entries) {
    const ctx = canvas.getContext("2d"); const total = entries.reduce((a, e) => a + e[1], 0) || 1;
    const colors = ["#c2571b", "#2e7d4f", "#2563a8", "#b98a1c", "#7c4dab", "#0f766e", "#be3e6b", "#5b6b2e", "#8a5a2b", "#475569"];
    let a = -Math.PI / 2; const cx = 110, cy = 110, r = 92, ir = 56;
    ctx.clearRect(0, 0, 220, 220);
    entries.forEach((e, i) => {
      const sweep = (e[1] / total) * Math.PI * 2;
      ctx.beginPath(); ctx.arc(cx, cy, r, a, a + sweep); ctx.arc(cx, cy, ir, a + sweep, a, true); ctx.closePath();
      ctx.fillStyle = colors[i % colors.length]; ctx.fill(); a += sweep;
    });
    ctx.fillStyle = "#222"; ctx.font = "bold 17px system-ui"; ctx.textAlign = "center";
    ctx.fillText(fmt(total), cx, cy + 2); ctx.font = "11px system-ui"; ctx.fillStyle = "#666"; ctx.fillText("spent", cx, cy + 18);
    return entries.map((e, i) => `<li><span class="dot" style="background:${colors[i % colors.length]}"></span>${esc(e[0])} — <b>${fmt(e[1])}</b> (${Math.round((e[1] / total) * 100)}%)</li>`).join("");
  }
  function bars(canvas, labels, aVals, bVals) {
    const ctx = canvas.getContext("2d"); const W = canvas.width, H = canvas.height;
    const max = Math.max(...aVals, ...bVals, 1) * 1.15; ctx.clearRect(0, 0, W, H);
    const bw = Math.min(34, (W - 40) / (labels.length * 2.4));
    labels.forEach((lab, i) => {
      const x = 30 + i * ((W - 40) / labels.length);
      const h1 = (aVals[i] / max) * (H - 50), h2 = (bVals[i] / max) * (H - 50);
      ctx.fillStyle = "#c2571b"; ctx.fillRect(x, H - 26 - h1, bw, h1);
      ctx.fillStyle = "#2e7d4f"; ctx.fillRect(x + bw + 3, H - 26 - h2, bw, h2);
      ctx.fillStyle = "#555"; ctx.font = "10px system-ui"; ctx.textAlign = "center";
      ctx.fillText(lab, x + bw, H - 10);
    });
  }

  // ---------- Views ----------
  function dashboard() {
    const inc = income(), sp = spent(), left = inc - sp;
    const rate = inc ? Math.max(0, Math.round((left / inc) * 100)) : 0;
    const cats = Object.entries(byCat()).sort((a, b) => b[1] - a[1]);
    const over = state.categories.filter((c) => (byCat()[c.name] || 0) > c.budget);
    const upcoming = state.bills.filter((b) => !b.paidMonths.includes(curMonth))
      .sort((a, b) => a.dueDay - b.dueDay).slice(0, 4);
    const recent = [...txMonth()].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 6);
    const monthName = new Date(curMonth + "-01T00:00:00").toLocaleDateString("en-GB", { month: "long" });
    view.innerHTML = `
    <section class="hero">
      <h1>${monthName} money, under control.</h1>
      <p>The Hartono household has earned <b>${fmt(inc)}</b> this month, spent <b>${fmt(sp)}</b>, and kept <b>${fmt(left)}</b> — a savings rate of <b>${rate}%</b> against a ${state.settings.savingsTargetPct}% target.</p>
    </section>
    <section class="cards">
      <article class="card"><h3>Income</h3><p class="big green">${fmt(inc)}</p><p>${txMonth().filter(t => t.type === "income").length} payments in</p></article>
      <article class="card"><h3>Spent</h3><p class="big red">${fmt(sp)}</p><p>${txMonth().filter(t => t.type === "expense").length} expenses out</p></article>
      <article class="card"><h3>Left to allocate</h3><p class="big">${fmt(left)}</p><p>Savings rate ${rate}% · target ${state.settings.savingsTargetPct}%</p></article>
      <article class="card"><h3>Budgets over limit</h3><p class="big ${over.length ? "red" : "green"}">${over.length}</p><p>${over.length ? esc(over.map(c => c.name).join(", ")) : "Every category is inside its budget"}</p></article>
    </section>
    <section class="grid2">
      <article class="panel"><h2>Where the money went</h2><div class="chart-wrap"><canvas id="donut" width="220" height="220"></canvas><ul class="legend" id="donutLegend"></ul></div></article>
      <article class="panel"><h2>Still to pay this month</h2>
        ${upcoming.length ? `<ul class="list">${upcoming.map(b => `<li><span><b>${esc(b.name)}</b><br><small>Due day ${b.dueDay} · ${esc(b.category)}</small></span><b>${fmt(b.amount)}</b></li>`).join("")}</ul>` : "<p>Every recurring bill for this month is marked paid. 🎉</p>"}
        <p><a class="btn" href="#/bills">Open bills &amp; calendar</a></p>
      </article>
    </section>
    <section class="panel"><h2>Recent activity</h2>
      <ul class="list">${recent.map(t => `<li><span><b>${esc(t.desc)}</b><br><small>${t.date} · ${esc(t.category)} · ${esc(t.person)}</small></span><b class="${t.type === "income" ? "green" : "red"}">${t.type === "income" ? "+" : "−"}${fmt(t.amount)}</b></li>`).join("")}</ul>
      <p><a class="btn" href="#/transactions">See all transactions</a> <a class="btn" href="#/goals">Check savings goals</a></p>
    </section>`;
    $("#donutLegend").innerHTML = doughnut($("#donut"), cats);
  }

  function transactions() {
    const q = new URLSearchParams(location.hash.split("?")[1] || "");
    const fCat = q.get("cat") || "", fType = q.get("type") || "", fQ = q.get("q") || "";
    let rows = [...txMonth()].sort((a, b) => b.date.localeCompare(a.date));
    if (fCat) rows = rows.filter((t) => t.category === fCat);
    if (fType) rows = rows.filter((t) => t.type === fType);
    if (fQ) rows = rows.filter((t) => (t.desc + " " + t.note).toLowerCase().includes(fQ.toLowerCase()));
    const cats = [...new Set([...state.categories.map(c => c.name), "Salary", "Side income"])];
    view.innerHTML = `
    <section class="panel"><h1>Transactions</h1>
      <form id="filterForm" class="filters">
        <label>Search <input name="q" value="${esc(fQ)}" placeholder="groceries, rent…"></label>
        <label>Category <select name="cat"><option value="">All categories</option>${cats.map(c => `<option ${c === fCat ? "selected" : ""}>${esc(c)}</option>`).join("")}</select></label>
        <label>Type <select name="type"><option value="">Both</option><option value="expense" ${fType === "expense" ? "selected" : ""}>Expense</option><option value="income" ${fType === "income" ? "selected" : ""}>Income</option></select></label>
        <button class="btn" type="submit">Filter</button>
        <button class="btn primary" type="button" id="addBtn2">+ Add</button>
      </form>
      <p><b>${rows.length}</b> transactions · in <span class="green">${fmt(sum(rows.filter(t => t.type === "income")))}</span> · out <span class="red">${fmt(sum(rows.filter(t => t.type === "expense")))}</span></p>
      <div class="tablewrap"><table><thead><tr><th>Date</th><th>Description</th><th>Category</th><th>Who</th><th class="r">Amount</th><th></th></tr></thead>
      <tbody>${rows.map(t => `<tr><td>${t.date}</td><td><b>${esc(t.desc)}</b>${t.note ? `<br><small>${esc(t.note)}</small>` : ""}</td><td>${esc(t.category)}</td><td>${esc(t.person)}</td><td class="r ${t.type === "income" ? "green" : "red"}">${t.type === "income" ? "+" : "−"}${fmt(t.amount)}</td><td class="r"><button class="btn small" data-edit="${t.id}">Edit</button> <button class="btn small danger" data-del="${t.id}">Delete</button></td></tr>`).join("") || `<tr><td colspan="6">No transactions match. Add one — it will appear here instantly.</td></tr>`}</tbody></table></div>
    </section>`;
    $("#filterForm").addEventListener("submit", (e) => { e.preventDefault(); const fd = new FormData(e.target); location.hash = "#/transactions?" + new URLSearchParams(fd).toString(); });
    $("#addBtn2").addEventListener("click", () => openTx());
    view.querySelectorAll("[data-edit]").forEach((b) => b.addEventListener("click", () => openTx(state.transactions.find((t) => t.id === b.dataset.edit))));
    view.querySelectorAll("[data-del]").forEach((b) => b.addEventListener("click", () => {
      state.transactions = state.transactions.filter((t) => t.id !== b.dataset.del); save(); toast("Transaction deleted"); route();
    }));
  }

  function budgets() {
    const bc = byCat();
    view.innerHTML = `<section class="panel"><h1>Category budgets</h1>
    <p>Monthly limits for ${esc(curMonth)}. Bars turn amber at 85% and red when a category goes over — edit any limit and the dashboard updates immediately.</p>
    ${state.categories.map((c) => {
      const used = bc[c.name] || 0, pct = c.budget ? Math.min(100, Math.round((used / c.budget) * 100)) : 0;
      const cls = used > c.budget ? "over" : pct >= 85 ? "warn" : "ok";
      return `<article class="budget-row"><div class="budget-head"><span>${c.icon} <b>${esc(c.name)}</b></span><span>${fmt(used)} of ${fmt(c.budget)} · <b class="${cls === "over" ? "red" : ""}">${c.budget ? Math.round((used / c.budget) * 100) : 0}%</b>${used > c.budget ? ` · <span class="red">${fmt(used - c.budget)} over</span>` : ` · ${fmt(c.budget - used)} left`}</span></div>
      <div class="bar ${cls}"><span style="width:${pct}%"></span></div>
      <form class="budget-edit" data-cat="${esc(c.name)}"><label>New limit $ <input type="number" min="0" step="1" value="${c.budget}"></label><button class="btn small" type="submit">Update limit</button>
      <a class="btn small" href="#/transactions?cat=${encodeURIComponent(c.name)}">See spending</a></form></article>`;
    }).join("")}</section>`;
    view.querySelectorAll(".budget-edit").forEach((f) => f.addEventListener("submit", (e) => {
      e.preventDefault(); const c = state.categories.find((x) => x.name === f.dataset.cat);
      c.budget = Number(f.querySelector("input").value) || 0; save(); toast(`Budget for ${c.name} updated`); route();
    }));
  }

  function bills() {
    const rows = [...state.bills].sort((a, b) => a.dueDay - b.dueDay);
    const unpaid = rows.filter((b) => !b.paidMonths.includes(curMonth));
    view.innerHTML = `<section class="panel"><h1>Bills &amp; calendar</h1>
    <p>Every recurring bill for the household, by due day. <b>${unpaid.length} unpaid</b> this month, totalling <b>${fmt(sum(unpaid.map(b => ({ amount: b.amount }))))}</b>. Marking a bill paid also records it as a transaction, so budgets and reports stay true.</p>
    <div class="tablewrap"><table><thead><tr><th>Due</th><th>Bill</th><th>Category</th><th class="r">Amount</th><th>Status</th><th></th></tr></thead><tbody>
    ${rows.map((b) => { const paid = b.paidMonths.includes(curMonth); return `<tr><td>Day ${b.dueDay}</td><td><b>${esc(b.name)}</b></td><td>${esc(b.category)}</td><td class="r">${fmt(b.amount)}</td><td>${paid ? '<span class="green">Paid ✓</span>' : '<span class="red">Unpaid</span>'}</td><td class="r">${paid ? "" : `<button class="btn small primary" data-pay="${b.id}">Mark paid</button>`}</td></tr>`; }).join("")}
    </tbody></table></div>
    <h2>Add a recurring bill</h2>
    <form id="billForm" class="filters"><label>Name <input name="name" required placeholder="e.g. Gym membership"></label>
    <label>Amount $ <input name="amount" type="number" min="0.01" step="0.01" required></label>
    <label>Due day <input name="dueDay" type="number" min="1" max="28" required value="1"></label>
    <label>Category <select name="category">${state.categories.map(c => `<option>${esc(c.name)}</option>`).join("")}</select></label>
    <button class="btn primary" type="submit">Add bill</button></form></section>`;
    view.querySelectorAll("[data-pay]").forEach((btn) => btn.addEventListener("click", () => {
      const b = state.bills.find((x) => x.id === btn.dataset.pay); b.paidMonths.push(curMonth);
      state.transactions.push({ id: "t" + Date.now(), type: "expense", desc: b.name + " (bill)", amount: b.amount, category: b.category, date: `${curMonth}-${String(b.dueDay).padStart(2, "0")}`, person: "Household", note: "Recurring bill" });
      save(); toast(`${b.name} marked paid`); route();
    }));
    $("#billForm").addEventListener("submit", (e) => { e.preventDefault(); const fd = new FormData(e.target);
      state.bills.push({ id: "b" + Date.now(), name: fd.get("name"), amount: Number(fd.get("amount")), dueDay: Number(fd.get("dueDay")), category: fd.get("category"), paidMonths: [] });
      save(); toast("Bill added"); route(); });
  }

  function goals() {
    view.innerHTML = `<section class="panel"><h1>Savings goals</h1>
    <p>The family saves toward these first, before fun money. Add a contribution and watch the bar — and the finish date — move.</p>
    <div class="goal-grid">${state.goals.map((g) => {
      const pct = Math.min(100, Math.round((g.saved / g.target) * 100));
      const monthsLeft = g.monthly > 0 ? Math.ceil((g.target - g.saved) / g.monthly) : "—";
      return `<article class="card goal"><h3>${esc(g.name)}</h3><p class="big">${fmt(g.saved)} <small>of ${fmt(g.target)}</small></p>
      <div class="bar ok"><span style="width:${pct}%"></span></div><p>${pct}% there · ${fmt(g.monthly)}/month · about <b>${monthsLeft} months</b> to go</p><p><small>${esc(g.note)}</small></p>
      <form class="goal-add" data-goal="${g.id}"><label>Add $ <input type="number" min="1" step="1" value="${g.monthly}"></label><button class="btn small primary" type="submit">Contribute</button></form></article>`;
    }).join("")}</div>
    <h2>New goal</h2><form id="goalForm" class="filters"><label>Name <input name="name" required placeholder="e.g. School holiday fund"></label>
    <label>Target $ <input name="target" type="number" min="1" step="1" required></label><label>Monthly $ <input name="monthly" type="number" min="0" step="1" required value="50"></label>
    <button class="btn primary" type="submit">Create goal</button></form></section>`;
    view.querySelectorAll(".goal-add").forEach((f) => f.addEventListener("submit", (e) => { e.preventDefault();
      const g = state.goals.find((x) => x.id === f.dataset.goal); g.saved = Math.min(g.target, g.saved + Number(f.querySelector("input").value || 0)); save(); toast(`Added to ${g.name}`); route(); }));
    $("#goalForm").addEventListener("submit", (e) => { e.preventDefault(); const fd = new FormData(e.target);
      state.goals.push({ id: "g" + Date.now(), name: fd.get("name"), target: Number(fd.get("target")), saved: 0, monthly: Number(fd.get("monthly")), note: "" }); save(); toast("Goal created"); route(); });
  }

  function reports() {
    const ms = [...new Set(state.transactions.map((t) => monthOf(t.date)))].sort();
    const incArr = ms.map((m) => sum(state.transactions.filter((t) => monthOf(t.date) === m && t.type === "income")));
    const expArr = ms.map((m) => sum(state.transactions.filter((t) => monthOf(t.date) === m && t.type === "expense")));
    const cats = Object.entries(byCat()).sort((a, b) => b[1] - a[1]);
    const people = ["Ari", "Sinta", "Household"].map((p) => [p, sum(txMonth().filter((t) => t.type === "expense" && t.person === p))]);
    view.innerHTML = `<section class="panel"><h1>Reports</h1>
    <h2>Income vs spending, by month</h2><canvas id="monthBars" width="640" height="240" class="wide-chart"></canvas>
    <p><span class="dot" style="background:#c2571b"></span> Spending &nbsp; <span class="dot" style="background:#2e7d4f"></span> Income</p>
    <div class="tablewrap"><table><thead><tr><th>Month</th><th class="r">Income</th><th class="r">Spent</th><th class="r">Kept</th><th class="r">Savings rate</th></tr></thead><tbody>
    ${ms.map((m, i) => `<tr><td>${m}</td><td class="r green">${fmt(incArr[i])}</td><td class="r red">${fmt(expArr[i])}</td><td class="r">${fmt(incArr[i] - expArr[i])}</td><td class="r">${incArr[i] ? Math.round(((incArr[i] - expArr[i]) / incArr[i]) * 100) : 0}%</td></tr>`).join("")}
    </tbody></table></div>
    <h2>This month by category</h2><div class="tablewrap"><table><thead><tr><th>Category</th><th class="r">Spent</th><th class="r">Budget</th><th class="r">Share</th></tr></thead><tbody>
    ${cats.map(([c, v]) => { const b = (state.categories.find((x) => x.name === c) || {}).budget; return `<tr><td>${esc(c)}</td><td class="r">${fmt(v)}</td><td class="r">${b ? fmt(b) : "—"}</td><td class="r">${spent() ? Math.round((v / spent()) * 100) : 0}%</td></tr>`; }).join("")}
    </tbody></table></div>
    <h2>Who spent what (this month)</h2><ul class="list">${people.map(([p, v]) => `<li><span><b>${p}</b></span><b>${fmt(v)}</b></li>`).join("")}</ul>
    <p><button class="btn" id="csvBtn" type="button">Download this month as CSV</button></p></section>`;
    bars($("#monthBars"), ms, expArr, incArr);
    $("#csvBtn").addEventListener("click", () => {
      const csv = "date,type,description,category,person,amount\n" + txMonth().map((t) => [t.date, t.type, '"' + String(t.desc).replace(/"/g, '""') + '"', t.category, t.person, t.amount].join(",")).join("\n");
      const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([csv], { type: "text/csv" })); a.download = `rumahbudget-${curMonth}.csv`; a.click(); URL.revokeObjectURL(a.href);
    });
  }

  function settings() {
    view.innerHTML = `<section class="panel"><h1>Settings &amp; backup</h1>
    <form id="setForm" class="filters"><label>Currency symbol <input name="currency" maxlength="3" value="${esc(state.settings.currency)}"></label>
    <label>Savings target % <input name="savingsTargetPct" type="number" min="0" max="90" value="${state.settings.savingsTargetPct}"></label>
    <button class="btn primary" type="submit">Save settings</button></form>
    <h2>Your data</h2><p>${state.transactions.length} transactions, ${state.bills.length} bills and ${state.goals.length} goals, stored only in this browser.</p>
    <p><button class="btn" id="exportBtn" type="button">Export backup (JSON)</button>
    <label class="btn file-btn">Import backup <input type="file" id="importFile" accept="application/json" hidden></label>
    <button class="btn danger" id="resetBtn" type="button">Reset to the demo household</button></p>
    <h2>About RumahBudget</h2><p>Built for one job: a household that can see, in under a minute, what came in, what went out, what is still due, and whether the savings goals are on track. Every control on every page works — add, edit, delete, filter, pay a bill, fund a goal, change a budget — and everything recalculates instantly.</p></section>`;
    $("#setForm").addEventListener("submit", (e) => { e.preventDefault(); const fd = new FormData(e.target);
      state.settings.currency = fd.get("currency") || "$"; state.settings.savingsTargetPct = Number(fd.get("savingsTargetPct")) || 20; save(); toast("Settings saved"); route(); });
    $("#exportBtn").addEventListener("click", () => { const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([JSON.stringify(state, null, 2)], { type: "application/json" })); a.download = "rumahbudget-backup.json"; a.click(); URL.revokeObjectURL(a.href); });
    $("#importFile").addEventListener("change", (e) => { const f = e.target.files[0]; if (!f) return; f.text().then((txt) => { try { const d = JSON.parse(txt); if (!d.transactions) throw new Error("bad"); state = d; save(); renderMonths(); toast("Backup imported"); route(); } catch (err) { toast("That file is not a RumahBudget backup"); } }); });
    $("#resetBtn").addEventListener("click", () => { localStorage.removeItem(KEY); location.hash = "#/"; location.reload(); });
  }

  // ---------- Transaction dialog ----------
  const dlg = $("#txDialog"); let editing = null;
  function fillCats() { $("#fCategory").innerHTML = [...state.categories.map(c => c.name), "Salary", "Side income"].map((c) => `<option>${esc(c)}</option>`).join(""); }
  function openTx(tx) {
    editing = tx || null; fillCats();
    $("#txDialogTitle").textContent = tx ? "Edit transaction" : "Add transaction";
    $("#fType").value = tx ? tx.type : "expense"; $("#fDesc").value = tx ? tx.desc : "";
    $("#fAmount").value = tx ? tx.amount : ""; $("#fCategory").value = tx ? tx.category : "Groceries";
    $("#fDate").value = tx ? tx.date : `${curMonth}-01`; $("#fPerson").value = tx ? tx.person : "Household"; $("#fNote").value = tx ? tx.note : "";
    dlg.showModal();
  }
  $("#quickAddBtn").addEventListener("click", () => openTx());
  $("#txCancel").addEventListener("click", () => dlg.close());
  $("#txForm").addEventListener("submit", (e) => {
    e.preventDefault(); const fd = new FormData(e.target);
    const rec = { type: fd.get("type"), desc: fd.get("desc"), amount: Number(fd.get("amount")), category: fd.get("category"), date: fd.get("date"), person: fd.get("person"), note: fd.get("note") || "" };
    if (editing) Object.assign(editing, rec); else state.transactions.push(Object.assign({ id: "t" + Date.now() }, rec));
    save(); renderMonths(); dlg.close(); toast(editing ? "Transaction updated" : "Transaction added"); route();
  });

  // ---------- Router ----------
  const routes = { "": dashboard, transactions, budgets, bills, goals, reports, settings };
  function route() {
    const name = (location.hash.replace(/^#\//, "").split("?")[0]) || "";
    document.querySelectorAll("[data-nav]").forEach((a) => a.classList.toggle("active", a.dataset.nav === (name || "dashboard")));
    (routes[name] || dashboard)(); view.focus({ preventScroll: true }); window.scrollTo(0, 0);
  }
  window.addEventListener("hashchange", route);
  route();
})();
