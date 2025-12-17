// JS extraído de registro.html
const API_URL = '../controllers/user.controller.php';
const registroForm = document.getElementById('registroForm');
const responseMessage = document.getElementById('responseMessage');
const submitBtn = document.getElementById('submitBtn');

function showMessage(type, message) {
    responseMessage.classList.remove('alert-success', 'alert-danger');
    responseMessage.classList.add(`alert-${type}`);
    responseMessage.textContent = message;
    responseMessage.style.display = 'block';
}

function hideMessage() {
    responseMessage.style.display = 'none';
}

registroForm.addEventListener('submit', async function (event) {
    event.preventDefault();
    hideMessage();
    submitBtn.disabled = true;
    submitBtn.textContent = 'Registrando...';

    const password = document.getElementById('password').value;
    const confirmPassword = document.getElementById('confirm_password').value;
    if (password !== confirmPassword) {
        showMessage('danger', 'Las contraseñas no coinciden.');
        submitBtn.disabled = false;
        submitBtn.textContent = 'Registrarme';
        return;
    }

    const formData = new FormData(registroForm);
    formData.set('password', password);

    try {
        const response = await fetch(API_URL, {
            method: 'POST',
            body: new URLSearchParams(formData)
        });
        const result = await response.json();
        if (result.respuesta === 'ok') {
            showMessage('success', '¡Registro exitoso! Redirigiendo a la página de inicio de sesión...');
            registroForm.reset();
            setTimeout(() => {
                window.location.href = 'login.html';
            }, 2000);
        } else {
            const errorMessage = result.mensaje || 'Error desconocido al registrar el usuario.';
            showMessage('danger', errorMessage);
        }
    } catch (error) {
        console.error('Error de conexión o del servidor:', error);
        showMessage('danger', 'No se pudo conectar al servidor. Inténtalo de nuevo.');
    } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = 'Registrarme';
    }
});
