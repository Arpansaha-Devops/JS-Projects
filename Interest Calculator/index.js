const amountInput = document.getElementById("amount");
const interestInput = document.getElementById("interest");
const yearInput = document.getElementById("year");
const totalInput = document.getElementById("total");

function calculate() {
    const p = parseFloat(amountInput.value);
    const r = parseFloat(interestInput.value);
    const t = parseFloat(yearInput.value);

    if (isNaN(p) || p < 0) {
        amountInput.value = "";
        totalInput.textContent = "Please enter a valid amount.";
        totalInput.style = "color : red";
        return;
    }
    if (isNaN(r) || r < 0) {
        interestInput.value = "";
        totalInput.textContent = "Please enter a valid interest.";
           totalInput.style = "color : red";
        return;
    }
    if (isNaN(t) || t < 0) {
        yearInput.value = "";
        totalInput.textContent = "Please enter a valid year.";
        totalInput.style = "color : red";
        return;
    }

    const result = (p * r * t) / 100;
    totalInput.innerHTML = `Total : <span style='color: green'>${result.toFixed(2)} $</span>`;

    amountInput.value = "";
    interestInput.value = "";
    yearInput.value = "";
}