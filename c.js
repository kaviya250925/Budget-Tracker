// Function to format the currency based on selected currency code
function formatCurrency(amount, currencyCode = 'USD') {
    const formatter = new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: currencyCode,
    });
    return formatter.format(amount);
}

// Get references to the elements
const monthSelect = document.getElementById('month-select');
const yearSelect = document.getElementById('year-select');
const currencySelect = document.getElementById('currency-select');
const calendarContainer = document.getElementById('calendar-container');
const selectedDateElement = document.getElementById('selected-date');
const moneySpentElement = document.getElementById('money-spent');
const expenseInput = document.getElementById('expense-amount');
const saveExpenseButton = document.getElementById('save-expense');
let selectedDate = null;
let expenses = {}; // Store expenses for each date
let selectedCurrency = 'USD'; // Default to USD

// Get current date and set the default month and year
const currentDate = new Date();
let currentMonth = currentDate.getMonth();
let currentYear = currentDate.getFullYear();

// Populate year options
for (let i = currentYear - 10; i <= currentYear + 100; i++) {
    const option = document.createElement('option');
    option.value = i;
    option.textContent = i;
    if (i === currentYear) option.selected = true;
    yearSelect.appendChild(option);
}

// Function to generate the calendar for a given month and year
function generateCalendar(month, year) {
    const firstDayOfMonth = new Date(year, month, 1);
    const lastDayOfMonth = new Date(year, month + 1, 0);
    const numDaysInMonth = lastDayOfMonth.getDate();
    const firstDayOfWeek = firstDayOfMonth.getDay(); // 0 = Sunday, 1 = Monday, etc.

    // Clear the calendar
    calendarContainer.innerHTML = '';

    // Add empty days before the first day of the month
    for (let i = 0; i < firstDayOfWeek; i++) {
        const emptyDay = document.createElement('div');
        calendarContainer.appendChild(emptyDay);
    }

    // Add days of the month
    for (let day = 1; day <= numDaysInMonth; day++) {
        const dayElement = document.createElement('div');
        dayElement.classList.add('day');
        dayElement.textContent = day;
        dayElement.dataset.date = `${year}-${month + 1}-${day}`;
        
        // Add event listener to show expenses when clicked
        dayElement.addEventListener('click', () => {
            selectedDate = dayElement.dataset.date;
            selectedDateElement.textContent = `Selected Date: ${selectedDate}`;
            updateExpenseInfo();
            highlightSelectedDay(dayElement);
        });

        // Display the expense if exists
        if (expenses[selectedDate] && expenses[selectedDate][day]) {
            dayElement.style.backgroundColor = "#90EE90"; // Green for days with expenses
        }

        calendarContainer.appendChild(dayElement);
    }
}

// Function to highlight the selected day
function highlightSelectedDay(selectedDayElement) {
    const allDays = document.querySelectorAll('.day');
    allDays.forEach(day => day.classList.remove('selected'));
    selectedDayElement.classList.add('selected');
}

// Update the displayed expense information
function updateExpenseInfo() {
    if (selectedDate) {
        const [year, month, day] = selectedDate.split('-');
        const expense = expenses[selectedDate] && expenses[selectedDate][day] ? expenses[selectedDate][day] : 0;
        moneySpentElement.textContent = `Money Spent: ${formatCurrency(expense, selectedCurrency)}`;
    }
}

// Save expense for selected day
saveExpenseButton.addEventListener('click', () => {
    if (selectedDate && expenseInput.value) {
        const expenseAmount = parseFloat(expenseInput.value);
        const [year, month, day] = selectedDate.split('-');
        if (!expenses[selectedDate]) {
            expenses[selectedDate] = {};
        }
        expenses[selectedDate][day] = expenseAmount;
        updateExpenseInfo();
        generateCalendar(parseInt(month) - 1, parseInt(year));
        expenseInput.value = ''; // Reset expense input
    }
});

// Event listener for currency change
currencySelect.addEventListener('change', () => {
    selectedCurrency = currencySelect.value;
    updateExpenseInfo(); // Update the expense display
});

// Event listener for month and year change
monthSelect.addEventListener('change', () => {
    generateCalendar(parseInt(monthSelect.value), parseInt(yearSelect.value));
});

yearSelect.addEventListener('change', () => {
    generateCalendar(parseInt(monthSelect.value), parseInt(yearSelect.value));
});

// Initialize the calendar and event listeners
generateCalendar(currentMonth, currentYear);
