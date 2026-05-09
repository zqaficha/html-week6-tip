const bill = document.getElementById("bill");
const people = document.getElementById("people");
const tip_labels = [...document.querySelectorAll(".tip-label")];
const custom_tip = document.getElementById("custom-tip");

const tipAmountDisplay = document.querySelector(".tip-amount");
const totalAmountDisplay = document.querySelector(".total-amount");

const reset_btn = document.querySelector(".reset-btn");

let billValue = 0;
let peopleValue = 0;
let tipValue = 0;

bill.addEventListener("input", () => {
  const num = Number(bill.value);

  if (num < 0) {
    bill.value = "";
    billValue = 0;
  } else {
    billValue = num;
  }

  calculate();
});

for (let i = 0; i < tip_labels.length; i++) {
  const radio = tip_labels[i].querySelector("input");

  radio.addEventListener("input", () => {
    tipValue = Number(radio.value);

    custom_tip.value = "";

    tip_labels.forEach((l) => l.classList.remove("active"));

    tip_labels[i].classList.add("active");

    calculate();
  });
}

people.addEventListener("input", () => {
  const num = Number(people.value);

  if (num < 0) {
    people.value = "";
    peopleValue = 0;
  } else {
    peopleValue = num;
  }

  calculate();
});

custom_tip.addEventListener("input", () => {
  tip_labels.forEach((l) => l.classList.remove("active"));

  const checked_value = document.querySelector('input[type="radio"]:checked');

  if (checked_value !== null) {
    checked_value.checked = false;
  }

  const num = Number(custom_tip.value);

  if (num < 0 || num > 100) {
    custom_tip.value = "";
    tipValue = 0;
  } else {
    tipValue = num / 100;
  }

  calculate();
});

function calculate() {
  reset_btn.disabled = true;

  if (peopleValue <= 0 || billValue <= 0) return;

  reset_btn.disabled = false;

  const tipAmount = (billValue * tipValue) / peopleValue;
  const totalAmount = (billValue + billValue * tipValue) / peopleValue;

  tipAmountDisplay.textContent = `$${tipAmount.toFixed(2)}`;
  totalAmountDisplay.textContent = `$${totalAmount.toFixed(2)}`;
}

reset_btn.addEventListener("click", () => {
  billValue = 0;
  peopleValue = 0;
  tipValue = 0;

  bill.value = "";
  people.value = "";
  custom_tip.value = "";

  tip_labels.forEach((l) => l.classList.remove("active"));

  const checked_value = document.querySelector('input[type="radio"]:checked');

  if (checked_value !== null) {
    checked_value.checked = false;
  }

  tipAmountDisplay.textContent = "$0.00";
  totalAmountDisplay.textContent = "$0.00";

  reset_btn.disabled = true;
});