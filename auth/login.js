document.getElementById('loginForm').addEventListener('submit', function(e) {
    e.preventDefault();

    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;

    let isValid = true;

    if (!email || !email.includes('@')) {
        showError('email');
        isValid = false;
    } else {
        hideError('email');
    }

    if (!password || password.length < 6) {
        showError('password');
        isValid = false;
    } else {
        hideError('password');
    }

    if (isValid) {
        const btn = document.querySelector('.btn-primary');
        btn.textContent = 'Signing in...';
        btn.disabled = true;

        setTimeout(() => {
            window.location.href = '../dashboard/home.html';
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
