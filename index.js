// === State ===
const state = {
  bank: [], // numbers waiting to be sorted
  odds: [], // odd numbers
  evens: [], // even numbers
};

// === Basic helpers (logic only, no DOM) ===
function isEven(n) {
  return n % 2 === 0;
}

function addNumber(value) {
  const num = parseInt(value);
  if (!isNaN(num)) {
    state.bank.push(num);
  }
}

function sortOne() {
  if (state.bank.length === 0) return;
  const n = state.bank.shift();
  if (isEven(n)) {
    state.evens.push(n);
  } else {
    state.odds.push(n);
  }
}

function sortAll() {
  while (state.bank.length > 0) {
    sortOne();
  }
}

function AppHeader() {
  const h1 = document.createElement("h1");
  h1.textContent = "Odds and Evens";
  return h1;
}

function Controls() {
  const section = document.createElement("section");

  const h2 = document.createElement("h2");
  h2.textContent = "Odds and Evens";
  section.appendChild(h2);

  const form = document.createElement("form");

  const label = document.createElement("label");
  label.textContent = "Add a number to the bank ";

  const input = document.createElement("input");
  input.type = "number";

  const addBtn = document.createElement("button");
  addBtn.type = "submit";
  addBtn.textContent = "Add number";

  const sort1Btn = document.createElement("button");
  sort1Btn.type = "button";
  sort1Btn.textContent = "Sort 1";

  const sortAllBtn = document.createElement("button");
  sortAllBtn.type = "button";
  sortAllBtn.textContent = "Sort All";

  form.appendChild(label);
  form.appendChild(input);
  form.appendChild(addBtn);
  form.appendChild(sort1Btn);
  form.appendChild(sortAllBtn);
  section.appendChild(form);

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    addNumber(input.value);
    input.value = "";
    input.focus();
    render();
  });

  sort1Btn.addEventListener("click", function () {
    sortOne();
    render();
  });

  sortAllBtn.addEventListener("click", function () {
    sortAll();
    render();
  });

  return section;
}

function Line(title, numbers) {
  const wrap = document.createElement("section");

  const h3 = document.createElement("h3");
  h3.textContent = title;

  const box = document.createElement("div");
  box.className = "pill";
  box.textContent = numbers.join(" ");

  wrap.appendChild(h3);
  wrap.appendChild(box);
  return wrap;
}

function Layout() {
  const main = document.createElement("main");
  main.appendChild(Controls());
  main.appendChild(Line("Bank", state.bank));
  main.appendChild(Line("Odds", state.odds));
  main.appendChild(Line("Evens", state.evens));
  return main;
}

function render() {
  document.body.innerHTML = "";
  document.body.appendChild(AppHeader());
  document.body.appendChild(Layout());
}

render();
