
const currentYear = document.querySelector("#current-year");

if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
}

const submissionDetails = document.querySelector("#submission-details");

if (submissionDetails) {
    const parameters = new URLSearchParams(window.location.search);

    const fields = [
        ["name", "Your name"],
        ["email", "Email address"],
        ["goal", "Financial goal"],
        ["message", "Additional information"]
    ];

    const hasSubmission = fields.some(([key]) => parameters.has(key));

    if (hasSubmission) {
        submissionDetails.replaceChildren();

        fields.forEach(([key, label]) => {
            if (parameters.has(key)) {
                const paragraph = document.createElement("p");
                const strong = document.createElement("strong");

                strong.textContent = `${label}: `;
                paragraph.append(strong, document.createTextNode(parameters.get(key) || "Not provided"));
                submissionDetails.append(paragraph);
            }
        });
    } else {
        submissionDetails.textContent = "No form information was received. Please return to the home page and submit the form.";
    }
}
