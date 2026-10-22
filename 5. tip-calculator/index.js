const billInput = document.getElementById("bill-input");
const tipsContainer = document.getElementById("tips");
const resetButton = document.getElementById("reset-button");
const total = document.getElementById("total");
const subtotal = document.getElementById("subtotal");
const tipAmount = document.getElementById("tip-amount");
const tipRate = document.getElementById("tip-rate");
let selectedTip = 0;

const currency = new Intl.NumberFormat("en-US", {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});
const money = (amount) => `₮${currency.format(amount)}`;

function updateSummary() {
  const bill = Number(billInput.value) || 0;
  const tip = Math.round(bill * selectedTip) / 100;
  subtotal.textContent = money(bill);
  tipAmount.textContent = money(tip);
  tipRate.textContent = `(${selectedTip}%)`;
  total.textContent = money(bill + tip);
  tipsContainer.querySelectorAll("button").forEach((button) => {
    button.setAttribute("aria-pressed", String(Number(button.dataset.tip) === selectedTip));
  });
}

billInput.addEventListener("input", () => {
  // Keep one decimal point, up to two decimal places, and a bounded bill amount.
  const cleaned = billInput.value.replace(/[^\d.]/g, "");
  const [whole, ...fraction] = cleaned.split(".");
  billInput.value = whole.slice(0, 12) + (fraction.length ? "." + fraction.join("").slice(0, 2) : "");
  updateSummary();
});

tipsContainer.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-tip]");
  if (!button || !tipsContainer.contains(button)) return;
  selectedTip = Number(button.dataset.tip);
  updateSummary();
});

resetButton.addEventListener("click", () => {
  billInput.value = "";
  selectedTip = 0;
  updateSummary();
  billInput.focus();
});

updateSummary();
