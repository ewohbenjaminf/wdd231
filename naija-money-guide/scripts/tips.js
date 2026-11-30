
const tipsContainer = document.querySelector("#tips-container");
const categoryFilter = document.querySelector("#category-filter");

async function loadMoneyTips() {
    try {
        const response = await fetch("data/money-tips.json");

        if (!response.ok) {
            throw new Error(`Unable to load money tips: ${response.status}`);
        }

        const tips = await response.json();

        displayMoneyTips(tips);

        if (categoryFilter) {
            const categories = [...new Set(tips.map(tip => tip.category))];

            categoryFilter.innerHTML = `
                <option value="all">All Categories</option>
                ${categories.map(category => `
                    <option value="${category}">${category}</option>
                `).join("")}
            `;

            categoryFilter.addEventListener("change", () => {
                const selectedCategory = categoryFilter.value;

                const filteredTips = selectedCategory === "all"
                    ? tips
                    : tips.filter(tip => tip.category === selectedCategory);

                displayMoneyTips(filteredTips);
            });
        }
    } catch (error) {
        console.error("Error loading money tips:", error);

        if (tipsContainer) {
            tipsContainer.innerHTML = `
                <p class="error-message">
                    Sorry, money tips could not be loaded. Please try again later.
                </p>
            `;
        }
    }
}

function displayMoneyTips(tips) {
    if (!tipsContainer) return;

    tipsContainer.innerHTML = tips.map(tip => `
        <article class="tip-card">
            <p class="tip-category">${tip.category}</p>
            <h3>${tip.title}</h3>
            <p>${tip.description}</p>
            <p class="tip-action"><strong>Try this:</strong> ${tip.action}</p>
            <span class="tip-level">${tip.level}</span>
        </article>
    `).join("");
}

loadMoneyTips();
