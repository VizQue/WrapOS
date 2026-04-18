// ===========================
//  WrapOS — App Logic
// ===========================

// ── Navigation ──────────────────────────────────────────────
function showPage(id) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.getElementById('page-' + id).classList.add('active');

  document.querySelectorAll('.nav-item').forEach(n => {
    n.classList.remove('active');
    const onclick = n.getAttribute('onclick') || '';
    if (onclick.includes("'" + id + "'")) n.classList.add('active');
  });
}

function setRole(role, btn) {
  document.querySelectorAll('.role-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  showPage(role === 'client' ? 'tracker' : 'dashboard');
}

// ── Quote Calculator ─────────────────────────────────────────
const BASE_PRICES = {
  sedan: [800,  1200],
  suv:   [1000, 1500],
  truck: [1100, 1600],
  van:   [1400, 2200],
};

const COVERAGE_MULT = { full: 1, partial: 0.55, accent: 0.25, ppf: 0.7 };
const MATERIAL_ADD  = { standard: 0, premium: 300, chrome: 600, ppf: 400 };
const DESIGN_ADD    = { solid: 0, simple: 200, complex: 500 };

function calcQuote() {
  const vtype    = document.getElementById('vtype').value;
  const coverage = document.getElementById('coverage').value;
  const material = document.getElementById('material').value;
  const design   = document.getElementById('design').value;

  const [baseLo, baseHi] = BASE_PRICES[vtype];
  const lo = Math.round(baseLo * COVERAGE_MULT[coverage]) + MATERIAL_ADD[material] + DESIGN_ADD[design];
  const hi = Math.round(baseHi * COVERAGE_MULT[coverage]) + MATERIAL_ADD[material] + DESIGN_ADD[design] + 200;

  document.getElementById('quote-out').textContent =
    '$' + lo.toLocaleString() + ' – $' + hi.toLocaleString();
}

// ── Init ─────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  calcQuote();
});
