const form = document.querySelector("#form");

const errorMsg = document.querySelector(".error");

form.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = document.querySelector("#name").value.trim().toUpperCase();
    const country = document.querySelector("#country").value.trim().toUpperCase();
    const email = document.querySelector("#email").value.trim().toLowerCase();
    const postalCode = document.querySelector("#postal-code").value.trim();
    const password = document.querySelector("#password").value.trim();



    if (!name) {
        return showError("Name is required");
    }

    if (!country) {
        return showError("Country is required");
    }

    if (!email) {
        return showError("Email is required");
    }

    if (!validatePostal(country, postalCode)) {
        return;
    }

    if (!validatePassword(password)) {
        return;
    }

    errorMsg.textContent = "";
    form.reset();
    alert("Form submitted successfully");
});

function showError(message) {
    errorMsg.textContent = message;
}

function validatePassword(password) {
    if (password.length <= 8) {
        showError("Password must be at least 8 characters long");
        return false;
    }

    if (!/[A-Z]/.test(password)) {
        showError("Password must contain at least one uppercase letter");
        return false;
    }

    if (!/[a-z]/.test(password)) {
        showError("Password must contain at least one lowercase letter");
        return false;
    }

    if (!/[0-9]/.test(password)) {
        showError("Password must contain at least one number");
        return false;
    }

    if (!/[!@#$%^&*]/.test(password)) {
        showError("Password must contain at least one special character");
        return false;
    }

    return true;
}

function validatePostal(country, postalCode) {

    const patterns = {
        USA: /^\d{5}(-\d{4})?$/, // 12345 or 12345-6789
        INDIA: /^\d{6}$/, // 6 digits (India)
    };

    if (!patterns[country].test(postalCode)) {
        showError("Postal code is invalid");
        return false;
    }

    if (!patterns[country]) {
        showError(" No pattern found for country in JS");
        return false;
    }

    return true;
}

