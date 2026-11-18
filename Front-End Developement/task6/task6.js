const form = document.getElementById('registrationForm');
const successMsg = document.getElementById('successMessage');

form.addEventListener('submit', function(event) {
    event.preventDefault();

    const username = document.getElementById('username');
    const email = document.getElementById('email');
    const password = document.getElementById('password');

    let isFormValid = true;

    if (username.value.trim() === "") {
        showError(username, 'nameError');
        isFormValid = false;
    } else {
        hideError(username, 'nameError');
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email.value)) {
        showError(email, 'emailError');
        isFormValid = false;
    } else {
        hideError(email, 'emailError');
    }

    if (password.value.length < 8) {
        showError(password, 'passError');
        isFormValid = false;
    } else {
        hideError(password, 'passError');
    }

    if (isFormValid) {
        successMsg.classList.remove('hidden');
        form.reset();
        console.log("Form Data:", {
            name: username.value,
            email: email.value
        });
    }
});

function showError(input, errorId) {
    input.classList.add('invalid');
    document.getElementById(errorId).style.display = 'block';
}

function hideError(input, errorId) {
    input.classList.remove('invalid');
    document.getElementById(errorId).style.display = 'none';
}