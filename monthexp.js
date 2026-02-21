let totalExpenses = 0;

function addExpense() {
    const category = document.getElementById('expenseCategory').value;
    const amount = parseFloat(document.getElementById('expenseAmount').value);
    
    if (isNaN(amount) || amount <= 0) {
        alert("Please enter a valid amount.");
        return;
    }

    // Add the expense to the table
    const table = document.getElementById('expenseTable').getElementsByTagName('tbody')[0];
    const newRow = table.insertRow();
    
    const categoryCell = newRow.insertCell(0);
    const amountCell = newRow.insertCell(1);
    const actionCell = newRow.insertCell(2);

    categoryCell.textContent = category;
    amountCell.textContent = amount.toFixed(2);
    actionCell.innerHTML = `<button class="delete" onclick="deleteExpense(this, ${amount})">Delete</button>`;

    // Update total expenses
    totalExpenses += amount;
    document.getElementById('totalExpenses').textContent = totalExpenses.toFixed(2);

    // Clear input fields
    document.getElementById('expenseAmount').value = '';
}

function deleteExpense(button, amount) {
    const row = button.closest('tr');
    row.remove();

    // Subtract the expense from total expenses
    totalExpenses -= amount;
    document.getElementById('totalExpenses').textContent = totalExpenses.toFixed(2);
}
