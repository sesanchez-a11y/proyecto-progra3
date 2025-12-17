// JS para login.html: login real y redirección según rol
async function handleLogin() {
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    const btn = document.querySelector('button[type="submit"]');
    btn.disabled = true;
    btn.textContent = 'Ingresando...';

    try {
        const response = await fetch('../controllers/login.controller.php', {
            method: 'POST',
            headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
            body: `correo=${encodeURIComponent(email)}&password=${encodeURIComponent(password)}`
        });
        const result = await response.json();
        if (result.respuesta === 'ok' && result.usuario) {
            // Redirigir según el rol
            if (result.usuario.rol === 'ADMIN') {
                window.location.href = 'perfiladmin.html';
            } else {
                window.location.href = 'perfiluser.html';
            }
        } else {
            showLoginError(result.mensaje || 'Credenciales incorrectas.');
        }
    } catch (error) {
        showLoginError('Error de conexión o del servidor.');
    } finally {
        btn.disabled = false;
        btn.textContent = 'Iniciar Sesión';
    }
}

function showLoginError(msg) {
    let alert = document.getElementById('loginErrorMsg');
    if (!alert) {
        alert = document.createElement('div');
        alert.id = 'loginErrorMsg';
        alert.className = 'alert alert-danger mt-3';
        document.querySelector('.custom-container').prepend(alert);
    }
    alert.textContent = msg;
}
