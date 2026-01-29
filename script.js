const form = document.getElementById("registerForm");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const confirmPasswordInput = document.getElementById("confirmPassword");
const successMsg = document.getElementById("successMsg");

form.addEventListener("submit", function (e) {
    e.preventDefault();
    validateForm();
});

function validateForm() {
    checkName();
    checkEmail();
    checkPassword();
    checkConfirmPassword();

    if (
        nameInput.classList.contains("success-border") &&
        emailInput.classList.contains("success-border") &&
        passwordInput.classList.contains("success-border") &&
        confirmPasswordInput.classList.contains("success-border")
    ) {
        successMsg.textContent = "Registration successful!";
        form.reset();

        // Remove green borders after reset
        document.querySelectorAll("input").forEach(input => {
            input.classList.remove("success-border");
        });
    } else {
        successMsg.textContent = "";
    }
}


function showError(input, message) {
    const formGroup = input.parentElement;
    const error = formGroup.querySelector(".error");
    error.textContent = message;
    input.classList.add("error-border");
    input.classList.remove("success-border");
}

function showSuccess(input) {
    const formGroup = input.parentElement;
    const error = formGroup.querySelector(".error");
    error.textContent = "";
    input.classList.add("success-border");
    input.classList.remove("error-border");
}

function checkName() {
    if (nameInput.value.trim() === "") {
        showError(nameInput, "Name is required");
    } else {
        showSuccess(nameInput);
    }
}

function checkEmail() {
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (emailInput.value.trim() === "") {
        showError(emailInput, "Email is required");
    } else if (!emailPattern.test(emailInput.value)) {
        showError(emailInput, "Enter a valid email");
    } else {
        showSuccess(emailInput);
    }
}

function checkPassword() {
    if (passwordInput.value.length < 6) {
        showError(passwordInput, "Password must be at least 6 characters");
    } else {
        showSuccess(passwordInput);
    }
}

function checkConfirmPassword() {
    if (confirmPasswordInput.value !== passwordInput.value || confirmPasswordInput.value === "") {
        showError(confirmPasswordInput, "Passwords do not match");
    } else {
        showSuccess(confirmPasswordInput);
    }
}
