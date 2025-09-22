let descInput = document.querySelector("#description");
let amountInput = document.querySelector("#amount");
let addTransBtn = document.querySelector("#add-transaction");
let transList = document.querySelector(".left ul");
let balance = document.querySelector(".balance");
let income = document.querySelector(".income");
let expense = document.querySelector(".expense");

let transactions = [];
let type;
let currentBalance = 0;
let totalIncome = 0;
let totalExpense = 0;



function saveToLocalStorage() {
  localStorage.setItem("transactions", JSON.stringify(transactions));
}


function loadFromLocalStorage() {
  const data = localStorage.getItem("transactions");
  if (data) {
    transactions = JSON.parse(data);


    totalIncome = 0;
    totalExpense = 0;
    currentBalance = 0;
    transactions.forEach((t) => {
      if (t.type === "income") {
        totalIncome += t.amount;
        currentBalance += t.amount;
      } else {
        totalExpense += t.amount;
        currentBalance -= t.amount;
      }
    });

    renderTransactions();
  }
}


function renderTransactions() {
  let clutter = "";
  transactions.forEach((history) => {
    let formattedAmount = "₹" + history.amount.toLocaleString("en-IN");
    clutter += `
      <li style="border-left: 5px solid ${
        history.type === "expense" ? "red" : "green"
      };">
        <span>${history.description}</span>
        <span>${formattedAmount}</span>
        <span class="remove">✖</span>
      </li>
    `;
  });
  transList.innerHTML = clutter;


  balance.textContent = "₹" + currentBalance.toLocaleString("en-IN");
  income.textContent = "₹" + totalIncome.toLocaleString("en-IN");
  expense.textContent = "₹" + totalExpense.toLocaleString("en-IN");
}


function addTransaction() {
  const transaction = {
    id: Date.now(),
    description: descInput.value,
    amount: Number(amountInput.value),
    type: type,
  };

  transactions.push(transaction);


  if (transaction.type === "income") {
    totalIncome += transaction.amount;
    currentBalance += transaction.amount;
  } else {
    totalExpense += transaction.amount;
    currentBalance -= transaction.amount;
  }

  renderTransactions();
  saveToLocalStorage(); 

  descInput.value = "";
  amountInput.value = "";
  document.querySelector("#income").checked = false;
  document.querySelector("#expense").checked = false;
}


addTransBtn.addEventListener("click", function () {
  if (descInput.value === "" || amountInput.value === "") {
    alert("Please enter description and amount");
    return;
  }

  if (document.querySelector("#income").checked) {
    type = "income";
  } else if (document.querySelector("#expense").checked) {
    type = "expense";
  } else {
    alert("Please select Income or Expense");
    return;
  }

  addTransaction();
});


transList.addEventListener("click", function (e) {
  if (e.target.classList.contains("remove")) {
    const li = e.target.parentElement;
    const index = Array.from(transList.children).indexOf(li);
    const removed = transactions.splice(index, 1)[0];

    if (removed.type === "income") {
      totalIncome -= removed.amount;
      currentBalance -= removed.amount;
    } else {
      totalExpense -= removed.amount;
      currentBalance += removed.amount;
    }

    renderTransactions();
    saveToLocalStorage();
  }
});

window.addEventListener("DOMContentLoaded", loadFromLocalStorage);


