
// Naija Money Guide - Homepage JavaScript

// Mobile navigation
const menuToggle = document.querySelector("#menu-toggle");
const primaryNavigation = document.querySelector("#primary-navigation");

if (menuToggle && primaryNavigation) {
    menuToggle.addEventListener("click", () => {
        const isOpen = primaryNavigation.classList.toggle("is-open");

        menuToggle.setAttribute("aria-expanded", String(isOpen));
        menuToggle.setAttribute(
            "aria-label",
            isOpen ? "Close navigation menu" : "Open navigation menu"
        );
    });

    primaryNavigation.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => {
            primaryNavigation.classList.remove("is-open");
            menuToggle.setAttribute("aria-expanded", "false");
            menuToggle.setAttribute("aria-label", "Open navigation menu");
        });
    });
}

// Information modal
const informationModal = document.querySelector("#information-modal");
const learnMoreButton = document.querySelector("#learn-more-button");
const modalCloseButton = document.querySelector("#modal-close");

if (informationModal && learnMoreButton && modalCloseButton) {
    learnMoreButton.addEventListener("click", () => {
        informationModal.showModal();
    });

    modalCloseButton.addEventListener("click", () => {
        informationModal.close();
    });

    informationModal.addEventListener("click", (event) => {
        if (event.target === informationModal) {
            informationModal.close();
        }
    });
}

// Automatic copyright year
const currentYear = document.querySelector("#current-year");

if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
}
