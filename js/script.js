// Currency Conversion Function
function convertCurrency() {
    const usdToIlsRate = 3.8; // Example conversion rate
    const usdAmount = parseFloat(document.getElementById("usd-amount").value);
    if (!isNaN(usdAmount)) {
        const ilsAmount = (usdAmount * usdToIlsRate).toFixed(2);
        document.getElementById("conversion-result").textContent = `${usdAmount} USD is approximately ${ilsAmount} ILS.`;
    } else {
        document.getElementById("conversion-result").textContent = "Please enter a valid number.";
    }
}

// Expense Tracker Functionality
let expenses = [];

function addExpense() {
    const itemName = document.getElementById("item-name").value;
    const costIls = parseFloat(document.getElementById("item-cost-ils").value);
    const costUsd = parseFloat(document.getElementById("item-cost-usd").value);

    if (itemName && !isNaN(costIls) && !isNaN(costUsd)) {
        expenses.push({ itemName, costIls, costUsd });
        updateExpensesTable();
    } else {
        alert("Please fill in all fields with valid data.");
    }
}

function updateExpensesTable() {
    const tableBody = document.querySelector("#expenses-table tbody");
    tableBody.innerHTML = "";

    let totalIls = 0, totalUsd = 0;
    expenses.forEach(expense => {
        totalIls += expense.costIls;
        totalUsd += expense.costUsd;

        const row = document.createElement("tr");
        row.innerHTML = `
            <td>${expense.itemName}</td>
            <td>${expense.costIls.toFixed(2)} ILS</td>
            <td>${expense.costUsd.toFixed(2)} USD</td>
        `;
        tableBody.appendChild(row);
    });

    document.getElementById("total-expenses").textContent = `Total: ${totalIls.toFixed(2)} ILS (${totalUsd.toFixed(2)} USD)`;
}
