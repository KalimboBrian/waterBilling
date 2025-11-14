document.getElementById('registerForm').addEventListener('submit', function(e) {
    e.preventDefault();

    const firstName = document.getElementById('firstName').value;
    const lastName = document.getElementById('lastName').value;
    const email = document.getElementById('email').value;
    const phone = document.getElementById('phone').value;
    const idNumber = document.getElementById('idNumber').value;
    const password = document.getElementById('password').value;
    const confirmPassword = document.getElementById('confirmPassword').value;

    let isValid = true;

    if (!firstName.trim()) {
        showError('firstName');
        isValid = false;
    } else {
        hideError('firstName');
    }

    if (!lastName.trim()) {
        showError('lastName');
        isValid = false;
    } else {
        hideError('lastName');
    }

    if (!email || !email.includes('@')) {
        showError('email');
        isValid = false;
    } else {
        hideError('email');
    }

    if (!phone.trim()) {
        showError('phone');
        isValid = false;
    } else {
        hideError('phone');
    }

    if (!idNumber.trim()) {
        showError('idNumber');
        isValid = false;
    } else {
        hideError('idNumber');
    }

    if (!password || password.length < 8) {
        showError('password');
        isValid = false;
    } else {
        hideError('password');
    }

    if (password !== confirmPassword) {
        showError('confirmPassword');
        isValid = false;
    } else {
        hideError('confirmPassword');
    }

    if (isValid) {
        const btn = document.querySelector('.btn-primary');
        btn.textContent = 'Creating account...';
        btn.disabled = true;

        setTimeout(() => {
            const successMsg = document.getElementById('successMessage');
            successMsg.textContent = 'Account created successfully! Redirecting to login...';
            successMsg.classList.add('show');

            setTimeout(() => {
                window.location.href = 'index.html';
            }, 2000);
        }, 1000);
    }
});

function showError(fieldName) {
    const field = document.getElementById(fieldName);
    const formGroup = field.closest('.form-group');
    formGroup.classList.add('error');
    field.classList.add('error');
}

function hideError(fieldName) {
    const field = document.getElementById(fieldName);
    const formGroup = field.closest('.form-group');
    formGroup.classList.remove('error');
    field.classList.remove('error');
}

document.querySelectorAll('input').forEach(input => {
    input.addEventListener('input', function() {
        hideError(this.id);
    });
});
