const table = document.getElementById("periodic-table");
const modal = document.getElementById("modal");
const closeBtn = document.getElementById("close-modal");

// Create empty spacer cells
function spacer(count = 1) {
  for (let i = 0; i < count; i++) {
    const el = document.createElement("div");
    el.className = "spacer";
    table.appendChild(el);
  }
}

// Create an element cell
function createCell(el) {
  const cell = document.createElement("div");
  cell.className = `element ${el.cat}`;
  cell.dataset.number = el.n;
  cell.innerHTML = `
    <div class="number">${el.n}</div>
    <div class="symbol">${el.s}</div>
    <div class="name">${el.name}</div>
    <div class="mass">${el.mass}</div>
  `;
  cell.addEventListener("click", () => openModal(el));
  table.appendChild(cell);
}

// Build the classic 18-column periodic table
function buildTable() {
  // ---- Period 1 ----
  createCell(elements[0]);   // H  (col 1)
  spacer(16);                // cols 2-17
  createCell(elements[1]);   // He (col 18)

  // ---- Period 2 ----
  createCell(elements[2]);   // Li
  createCell(elements[3]);   // Be
  spacer(10);                // cols 3-12
  for (let i = 4; i <= 9; i++) createCell(elements[i]); // B → Ne

  // ---- Period 3 ----
  createCell(elements[10]);  // Na
  createCell(elements[11]);  // Mg
  spacer(10);
  for (let i = 12; i <= 17; i++) createCell(elements[i]); // Al → Ar

  // ---- Period 4 ----
  for (let i = 18; i <= 35; i++) createCell(elements[i]); // K → Kr

  // ---- Period 5 ----
  for (let i = 36; i <= 53; i++) createCell(elements[i]); // Rb → Xe

  // ---- Period 6 (main body) ----
  createCell(elements[54]);  // Cs
  createCell(elements[55]);  // Ba

  // Lanthanide placeholder cell
  const laPh = document.createElement("div");
  laPh.className = "element lanthanide";
  laPh.innerHTML = `
    <div class="number">57–71</div>
    <div class="symbol" style="font-size:0.9rem">*</div>
    <div class="name">Lanthanides</div>
  `;
  laPh.style.cursor = "default";
  table.appendChild(laPh);

  for (let i = 71; i <= 85; i++) createCell(elements[i]); // Hf → Rn

  // ---- Period 7 (main body) ----
  createCell(elements[86]);  // Fr
  createCell(elements[87]);  // Ra

  // Actinide placeholder cell
  const acPh = document.createElement("div");
  acPh.className = "element actinide";
  acPh.innerHTML = `
    <div class="number">89–103</div>
    <div class="symbol" style="font-size:0.9rem">**</div>
    <div class="name">Actinides</div>
  `;
  acPh.style.cursor = "default";
  table.appendChild(acPh);

  for (let i = 103; i <= 117; i++) createCell(elements[i]); // Rf → Og

  // ---- Blank row for visual separation ----
  spacer(18);

  // ---- Lanthanides row (La → Lu) ----
  // Leave first 3 columns empty, then place 15 elements
  spacer(3);
  for (let i = 56; i <= 70; i++) createCell(elements[i]); // La → Lu

  // ---- Actinides row (Ac → Lr) ----
  spacer(3);
  for (let i = 88; i <= 102; i++) createCell(elements[i]); // Ac → Lr
}

function openModal(el) {
  document.getElementById("m-symbol").textContent = el.s;
  document.getElementById("m-symbol").className = `modal-symbol ${el.cat}`;
  document.getElementById("m-name").textContent = el.name;
  document.getElementById("m-category").textContent = el.cat.replace(/-/g, " ");
  document.getElementById("m-number").textContent = el.n;
  document.getElementById("m-mass").textContent = el.mass;
  document.getElementById("m-group").textContent = el.group ?? "—";
  document.getElementById("m-period").textContent = el.period;
  document.getElementById("m-config").textContent = el.config;
  document.getElementById("m-state").textContent = el.state;
  document.getElementById("m-desc").textContent = el.desc;

  modal.classList.remove("hidden");
}

closeBtn.addEventListener("click", () => modal.classList.add("hidden"));
modal.addEventListener("click", (e) => {
  if (e.target === modal) modal.classList.add("hidden");
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") modal.classList.add("hidden");
});

buildTable();
