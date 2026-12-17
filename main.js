const form = document.getElementById("contact-form");
const status = document.getElementById("form-status");
const fields = Array.from(form.querySelectorAll(".item"));

function checkInputs() {
    let valid = true;

    for (const field of fields) {
        const fieldValid = field.checkValidity();
        field.classList.toggle("error", !fieldValid);
        field.parentElement.classList.toggle("error", !fieldValid);
        valid = valid && fieldValid;
    }

    return valid;
}

for (const field of fields) {
    field.addEventListener("input", () => {
        const fieldValid = field.checkValidity();
        field.classList.toggle("error", !fieldValid);
        field.parentElement.classList.toggle("error", !fieldValid);
    });
}

form.addEventListener("submit", (event) => {
    event.preventDefault();
    status.textContent = "";

    if (!checkInputs()) {
        status.textContent = "Please complete all required fields correctly.";
        fields.find((field) => !field.checkValidity())?.focus();
        return;
    }

    const subject = document.getElementById("subject").value.trim();
    const body = [
        `Full name: ${document.getElementById("name").value.trim()}`,
        `Email: ${document.getElementById("email").value.trim()}`,
        `Phone number: ${document.getElementById("phone").value.trim()}`,
        "",
        document.getElementById("message").value.trim()
    ].join("\n");

    window.location.href = `mailto:yellewatarsizio@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
});