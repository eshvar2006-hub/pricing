"use strict";

// All prices come from data-monthly / data-yearly attributes in the HTML.
// data-yearly is the per-month price when billed yearly.
const toggle = document.getElementById("billing-toggle");
const labelMonthly = document.getElementById("label-monthly");
const labelYearly = document.getElementById("label-yearly");
const plans = document.querySelectorAll(".plan");

const formatINR = new Intl.NumberFormat("en-IN");
let yearly = false;

function render() {
  plans.forEach((plan) => {
    const monthly = Number(plan.dataset.monthly);
    const yearlyPerMonth = Number(plan.dataset.yearly);
    const amount = plan.querySelector(".amount");
    const note = plan.querySelector(".billing-note");
    const save = plan.querySelector(".save");

    amount.textContent = formatINR.format(yearly ? yearlyPerMonth : monthly);
    note.textContent = yearly
      ? "Billed \u20B9" + formatINR.format(yearlyPerMonth * 12) + " per year"
      : "Billed monthly";

    const percent = Math.round((1 - yearlyPerMonth / monthly) * 100);
    save.textContent = yearly ? "Save " + percent + "%" : "";

    // Restart the small fade-in so the change is easy to notice.
    amount.classList.remove("swap");
    void amount.offsetWidth;
    amount.classList.add("swap");
  });

  toggle.setAttribute("aria-checked", String(yearly));
  labelMonthly.classList.toggle("is-active", !yearly);
  labelYearly.classList.toggle("is-active", yearly);
}

toggle.addEventListener("click", () => {
  yearly = !yearly;
  render();
});

render();
