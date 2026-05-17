const titleInput = document.getElementById("title");
const amountInput = document.getElementById("amount");
const addBtn = document.getElementById("addBtn");
const expenseList = document.getElementById("expenseList");
const balanceText = document.getElementById("balance");

function createExpenseTracker() {
    let totalBalance = 0;

    function addExpense(title, amount) {
        totalBalance += amount;

        const div = document.createElement("div");
        div.classList.add("expense-item");

        div.innerHTML = `
      <span>${title}</span>
      <span>₹${amount}</span>
    `;

        expenseList.appendChild(div);

        updateBalance();
    }

    function updateBalance() {
        balanceText.textContent = totalBalance;
    }

    return {
        addExpense
    };
}

const tracker = createExpenseTracker();

addBtn.addEventListener("click", () => {
    const title = titleInput.value.trim();
    const amount = Number(amountInput.value);

    if (title === "" || amount <= 0) {
        alert("Please enter valid details");
        return;
    }

    tracker.addExpense(title, amount);

    titleInput.value = "";
    amountInput.value = "";
});