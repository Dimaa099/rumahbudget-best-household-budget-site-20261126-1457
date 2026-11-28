// RumahBudget seed data — the Hartono household, a family of four in Depok.
// Real, internally consistent figures for Oct–Nov 2026 so every page, chart
// and total on the site has something true to show on first load.
window.RB_SEED = {
  categories: [
    { name: "Groceries", icon: "🛒", budget: 620 },
    { name: "Housing & rent", icon: "🏠", budget: 950 },
    { name: "Utilities", icon: "💡", budget: 210 },
    { name: "Transport", icon: "🚌", budget: 240 },
    { name: "Kids & school", icon: "🎒", budget: 310 },
    { name: "Health", icon: "🩺", budget: 160 },
    { name: "Eating out", icon: "🍜", budget: 180 },
    { name: "Home & repairs", icon: "🔧", budget: 120 },
    { name: "Fun & streaming", icon: "🎬", budget: 90 },
    { name: "Giving", icon: "🤲", budget: 110 }
  ],
  transactions: [
    // November 2026 income
    { id: "t01", type: "income", desc: "Ari — salary, software company", amount: 2850, category: "Salary", date: "2026-11-01", person: "Ari", note: "Monthly payroll" },
    { id: "t02", type: "income", desc: "Sinta — salary, clinic admin", amount: 1420, category: "Salary", date: "2026-11-01", person: "Sinta", note: "Monthly payroll" },
    { id: "t03", type: "income", desc: "Sinta — weekend tutoring", amount: 180, category: "Side income", date: "2026-11-14", person: "Sinta", note: "Two students" },
    { id: "t04", type: "income", desc: "Sold the old bicycle", amount: 65, category: "Side income", date: "2026-11-09", person: "Ari", note: "" },
    // November 2026 expenses
    { id: "t10", type: "expense", desc: "Rent — November", amount: 950, category: "Housing & rent", date: "2026-11-02", person: "Ari", note: "Paid on time" },
    { id: "t11", type: "expense", desc: "Groceries — Pasar Baru weekly shop", amount: 148.60, category: "Groceries", date: "2026-11-03", person: "Sinta", note: "Rice, chicken, vegetables" },
    { id: "t12", type: "expense", desc: "Electricity token (PLN)", amount: 86.40, category: "Utilities", date: "2026-11-04", person: "Ari", note: "" },
    { id: "t13", type: "expense", desc: "Water bill (PDAM)", amount: 32.10, category: "Utilities", date: "2026-11-05", person: "Ari", note: "" },
    { id: "t14", type: "expense", desc: "Internet — 300 Mbps fibre", amount: 44.99, category: "Utilities", date: "2026-11-06", person: "Ari", note: "" },
    { id: "t15", type: "expense", desc: "Fuel + tolls, first half of month", amount: 96.00, category: "Transport", date: "2026-11-07", person: "Ari", note: "" },
    { id: "t16", type: "expense", desc: "Nadia — school fees", amount: 210, category: "Kids & school", date: "2026-11-08", person: "Sinta", note: "Grade 5" },
    { id: "t17", type: "expense", desc: "Bima — kindergarten fees", amount: 85, category: "Kids & school", date: "2026-11-08", person: "Sinta", note: "" },
    { id: "t18", type: "expense", desc: "Groceries — supermarket top-up", amount: 122.35, category: "Groceries", date: "2026-11-10", person: "Sinta", note: "Milk, eggs, fruit" },
    { id: "t19", type: "expense", desc: "Family dinner — sate & soup", amount: 54.20, category: "Eating out", date: "2026-11-11", person: "Household", note: "Nadia's good report card" },
    { id: "t20", type: "expense", desc: "Pharmacy — vitamins & medicine", amount: 38.75, category: "Health", date: "2026-11-12", person: "Sinta", note: "" },
    { id: "t21", type: "expense", desc: "Streaming bundle (video + music)", amount: 21.98, category: "Fun & streaming", date: "2026-11-13", person: "Ari", note: "" },
    { id: "t22", type: "expense", desc: "Groceries — Pasar Baru weekly shop", amount: 156.90, category: "Groceries", date: "2026-11-15", person: "Sinta", note: "" },
    { id: "t23", type: "expense", desc: "Train passes — KRL monthly x2", amount: 48, category: "Transport", date: "2026-11-16", person: "Household", note: "" },
    { id: "t24", type: "expense", desc: "Leaky tap — plumber visit", amount: 67.50, category: "Home & repairs", date: "2026-11-17", person: "Ari", note: "Kitchen sink, fixed" },
    { id: "t25", type: "expense", desc: "Donation — neighbourhood fund", amount: 50, category: "Giving", date: "2026-11-18", person: "Household", note: "" },
    { id: "t26", type: "expense", desc: "Groceries — wet market & bakery", amount: 131.45, category: "Groceries", date: "2026-11-21", person: "Sinta", note: "" },
    { id: "t27", type: "expense", desc: "Coffee & snacks with cousins", amount: 29.60, category: "Eating out", date: "2026-11-22", person: "Ari", note: "" },
    { id: "t28", type: "expense", desc: "Dentist — Nadia check-up", amount: 45, category: "Health", date: "2026-11-24", person: "Sinta", note: "No cavities" },
    { id: "t29", type: "expense", desc: "Mobile data — two SIMs", amount: 24, category: "Utilities", date: "2026-11-25", person: "Household", note: "" },
    // October 2026 (for month comparison)
    { id: "t40", type: "income", desc: "Ari — salary, software company", amount: 2850, category: "Salary", date: "2026-10-01", person: "Ari", note: "" },
    { id: "t41", type: "income", desc: "Sinta — salary, clinic admin", amount: 1420, category: "Salary", date: "2026-10-01", person: "Sinta", note: "" },
    { id: "t42", type: "income", desc: "Sinta — weekend tutoring", amount: 160, category: "Side income", date: "2026-10-12", person: "Sinta", note: "" },
    { id: "t50", type: "expense", desc: "Rent — October", amount: 950, category: "Housing & rent", date: "2026-10-02", person: "Ari", note: "" },
    { id: "t51", type: "expense", desc: "Groceries — October total shops", amount: 588.20, category: "Groceries", date: "2026-10-20", person: "Sinta", note: "4 weekly shops combined" },
    { id: "t52", type: "expense", desc: "Utilities — October total", amount: 196.30, category: "Utilities", date: "2026-10-20", person: "Ari", note: "Electric, water, internet, data" },
    { id: "t53", type: "expense", desc: "Transport — October total", amount: 228.40, category: "Transport", date: "2026-10-20", person: "Household", note: "" },
    { id: "t54", type: "expense", desc: "School fees — October", amount: 295, category: "Kids & school", date: "2026-10-08", person: "Sinta", note: "" },
    { id: "t55", type: "expense", desc: "Eating out — October", amount: 164.80, category: "Eating out", date: "2026-10-20", person: "Household", note: "" },
    { id: "t56", type: "expense", desc: "Health — October", amount: 92.15, category: "Health", date: "2026-10-20", person: "Sinta", note: "" },
    { id: "t57", type: "expense", desc: "Streaming — October", amount: 21.98, category: "Fun & streaming", date: "2026-10-13", person: "Ari", note: "" },
    { id: "t58", type: "expense", desc: "Giving — October", amount: 100, category: "Giving", date: "2026-10-18", person: "Household", note: "" }
  ],
  bills: [
    { id: "b1", name: "Rent", amount: 950, dueDay: 2, category: "Housing & rent", paidMonths: ["2026-10", "2026-11"] },
    { id: "b2", name: "Electricity token top-up", amount: 86.40, dueDay: 4, category: "Utilities", paidMonths: ["2026-10", "2026-11"] },
    { id: "b3", name: "Water (PDAM)", amount: 32.10, dueDay: 5, category: "Utilities", paidMonths: ["2026-10", "2026-11"] },
    { id: "b4", name: "Internet fibre", amount: 44.99, dueDay: 6, category: "Utilities", paidMonths: ["2026-10", "2026-11"] },
    { id: "b5", name: "Nadia school fees", amount: 210, dueDay: 8, category: "Kids & school", paidMonths: ["2026-10", "2026-11"] },
    { id: "b6", name: "Bima kindergarten", amount: 85, dueDay: 8, category: "Kids & school", paidMonths: ["2026-10", "2026-11"] },
    { id: "b7", name: "Streaming bundle", amount: 21.98, dueDay: 13, category: "Fun & streaming", paidMonths: ["2026-10", "2026-11"] },
    { id: "b8", name: "Home insurance (annual, Dec)", amount: 240, dueDay: 1, category: "Home & repairs", paidMonths: [] },
    { id: "b9", name: "Car tax & service fund (Dec)", amount: 310, dueDay: 15, category: "Transport", paidMonths: [] }
  ],
  goals: [
    { id: "g1", name: "Emergency fund", target: 5000, saved: 3350, monthly: 250, note: "Six months of essentials — the family's safety net first." },
    { id: "g2", name: "Family trip to Yogyakarta", target: 1200, saved: 740, monthly: 120, note: "Train + 4 nights, planned for the June school holiday." },
    { id: "g3", name: "New laptop for Sinta", target: 650, saved: 410, monthly: 60, note: "For clinic admin work and tutoring slides." },
    { id: "g4", name: "Bima's school entry fund", target: 900, saved: 180, monthly: 75, note: "Primary school entry fees, July 2027." }
  ]
};
