
const budgetForm = document.querySelector("#budget-form");
const budgetResults = document.querySelector("#budget-results");
const currentYear = document.querySelector("#current-year");

if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
}

const currency = new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: "NGN",
    maximumFractionDigits: 2
});

const storageKey = "naijaBudget";

// Safely retrieve the previously saved budget.
function getSavedBudget() {
    try {
        const saved = localStorage.getItem(storageKey);
        return saved ? JSON.parse(saved) : null;
    } catch (error) {
        console.error("Unable to retrieve saved budget:", error);
        return null;
    }
}

const savedBudget = getSavedBudget();

// Restore previous budget information.
if (savedBudget && budgetForm) {
    Object.entries(savedBudget).forEach(([name, value]) => {
        const field = budgetForm.elements.namedItem(name);

        if (field && typeof value === "number" && Number.isFinite(value) && value >= 0) {
            field.value = value;
        }
    });
}

function displayBudget(budget) {
    const income = Number(budget.income);

    const expenses = [
        "food",
        "housing",
        "transport",
        "savings",
        "other"
    ];

    const amounts = expenses.map(name => Number(budget[name]));

    if (
        !Number.isFinite(income) ||
        income < 0 ||
        amounts.some(amount => !Number.isFinite(amount) || amount < 0)
    ) {
        return;
    }

    const outgoing = amounts.reduce((total, amount) => total + amount, 0);
    const balance = income - outgoing;

    document.querySelector("#total-income").textContent =
        currency.format(income);

    document.querySelector("#total-outgoing").textContent =
        currency.format(outgoing);

    document.querySelector("#balance").textContent =
        currency.format(balance);

    const message = document.querySelector("#budget-message");

    if (balance > 0) {
        message.textContent =
            "Well done! You have money remaining in your budget.";
    } else if (balance === 0) {
        message.textContent =
            "Your budget is balanced. Every naira has a purpose.";
    } else {
        message.textContent =
            "Your expenses exceed your income. Review your spending.";
    }

    budgetResults.hidden = false;
}

if (budgetForm && budgetResults) {
    budgetForm.addEventListener("submit", event => {
        event.preventDefault();

        if (!budgetForm.reportValidity()) {
            return;
        }

        const formData = new FormData(budgetForm);
        const budget = Object.fromEntries(
            [...formData.entries()].map(([name, value]) => [
                name,
                Number(value)
            ])
        );

        const validAmounts = Object.values(budget).every(
            amount => Number.isFinite(amount) && amount >= 0
        );

        if (!validAmounts) {
            return;
        }

        try {
            localStorage.setItem(storageKey, JSON.stringify(budget));
        } catch (error) {
            console.error("Unable to save budget:", error);
            alert("Your budget could not be saved. Please check your browser storage.");
        }

        displayBudget(budget);
    });

    if (savedBudget) {
        displayBudget(savedBudget);
    }
}
