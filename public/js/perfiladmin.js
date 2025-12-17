            // Delegación de eventos para el botón Editar alojamiento
            document.addEventListener('click', function(e) {
                if (e.target.closest('.edit-alojamiento')) {
                    const btn = e.target.closest('.edit-alojamiento');
                    const alojId = btn.getAttribute('data-id');
                    const row = btn.closest('tr');
                    if (row) {
                        document.getElementById('modalAlojamientoIdDisplay').textContent = alojId;
                        document.getElementById('editAlojamientoId').value = alojId;
                        document.getElementById('editAlojamientoNombre').value = row.children[1].textContent;
                        document.getElementById('editAlojamientoDescripcion').value = row.children[2].textContent;
                        document.getElementById('editAlojamientoUbicacion').value = row.children[3].textContent;
                        document.getElementById('editAlojamientoPrecio').value = row.children[4].textContent.replace(/[^\d.]/g, '');
                        document.getElementById('editAlojamientoCapacidad').value = row.children[5].textContent;
                        document.getElementById('editAlojamientoEstado').value = row.children[6].innerText.trim();
                        // Mostrar el modal
                        const modal = new bootstrap.Modal(document.getElementById('editAlojamientoModal'));
                        modal.show();
                    }
                }
            });
        // Cargar alojamientos reales desde la tabla espacios
        function cargarAlojamientos() {
            fetch('../controllers/alojamiento.controller.php')
                .then(response => response.json())
                .then(data => {
                    if (data.respuesta === 'ok' && Array.isArray(data.datos)) {
                        let content = '';
                        data.datos.forEach(aloj => {
                            content += `
                                <tr>
                                    <td>${aloj.id}</td>
                                    <td>${aloj.nombre}</td>
                                    <td class="text-truncate" style="max-width: 250px;">${aloj.descripcion}</td>
                                    <td>${aloj.ubicacion}</td>
                                    <td class="fw-bold text-success">$${parseFloat(aloj.precio_noche).toFixed(2)}</td>
                                    <td>${aloj.capacidad}</td>
                                    <td><span class="badge text-bg-success">${aloj.estado == 1 ? 'Activo' : 'Inactivo'}</span></td>
                                    <td class="text-center">
                                        <button class="btn btn-sm btn-warning me-2 edit-alojamiento" data-id="${aloj.id}"><i class="fas fa-edit"></i> Editar</button>
                                        <button class="btn btn-sm btn-danger"><i class="fas fa-trash-alt"></i> Eliminar</button>
                                    </td>
                                </tr>
                            `;
                        });
                        const tbody = document.querySelector('#alojamientosContent table tbody');
                        if (tbody) tbody.innerHTML = content;
                    }
                });
        }
        cargarAlojamientos();
    // Guardar cambios de usuario (PUT)
    window.guardarCambiosUsuario = function() {
        const id = document.getElementById('editUserId').value;
        const nombre = document.getElementById('editUserNombre').value;
        const correo = document.getElementById('editUserCorreo').value;
        const cedula = document.getElementById('editUserCedula').value;
        const rol = document.getElementById('editUserRol').value;
        const estado = document.getElementById('editUserEstado').value === 'Activo' ? 1 : 0;
        // No se edita la contraseña aquí
        fetch('../controllers/user.controller.php', {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ id, nombre, correo, cedula, telefono: '', rol, estado })
        })
        .then(r => r.json())
        .then(data => {
            if (data.respuesta === 'ok') {
                cargarUsuarios();
                bootstrap.Modal.getInstance(document.getElementById('editUserModal')).hide();
            } else {
                alert('Error al guardar: ' + (data.mensaje || '')); 
            }
        });
    }

    // Agregar usuario (POST)
    window.crearNuevoUsuario = function() {
        const nombre = document.getElementById('newUserNombre').value;
        const correo = document.getElementById('newUserCorreo').value;
        const cedula = document.getElementById('newUserCedula').value;
        const rol = document.getElementById('newUserRol').value;
        const password = document.getElementById('newUserPassword').value;
        const estado = document.getElementById('newUserEstado').value === 'Activo' ? 1 : 0;
        fetch('../controllers/user.controller.php', {
            method: 'POST',
            headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
            body: `nombre=${encodeURIComponent(nombre)}&correo=${encodeURIComponent(correo)}&password=${encodeURIComponent(password)}&cedula=${encodeURIComponent(cedula)}&telefono=&rol=${encodeURIComponent(rol)}&estado=${estado}`
        })
        .then(r => r.json())
        .then(data => {
            if (data.respuesta === 'ok') {
                cargarUsuarios();
                bootstrap.Modal.getInstance(document.getElementById('createUserModal')).hide();
            } else {
                alert('Error al crear: ' + (data.mensaje || ''));
            }
        });
    }
// Aquí puedes agregar la lógica JS para cargar usuarios y alojamientos dinámicamente en perfiladmin.html
// Por ahora, solo un ejemplo de estructura:

document.addEventListener('DOMContentLoaded', function() {
    // Mostrar solo la sección activa
    function showContent(targetId) {
        document.querySelectorAll('.content-section').forEach(section => {
            section.style.display = 'none';
        });
        const targetSection = document.getElementById(targetId);
        if (targetSection) {
            targetSection.style.display = 'block';
        }
        document.querySelectorAll('.nav-link').forEach(link => {
            link.classList.remove('active');
        });
        const clickedLink = document.querySelector(`[data-target="${targetId}"]`);
        if (clickedLink) {
            clickedLink.classList.add('active');
        }
    }

    // Listeners para el menú lateral
    document.querySelectorAll('.nav-link[data-target]').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('data-target');
            if (targetId) {
                showContent(targetId);
            }
        });
    });

    // Mostrar por defecto la sección de usuarios
    showContent('usuariosContent');

    // Cargar usuarios reales desde la base de datos
    function cargarUsuarios() {
        fetch('../controllers/user.controller.php')
            .then(response => response.json())
            .then(data => {
                if (data.respuesta === 'ok' && Array.isArray(data.datos)) {
                    let content = '';
                    data.datos.forEach(user => {
                        content += `
                            <tr>
                                <td>${user.id}</td>
                                <td>${user.nombre}</td>
                                <td>${user.correo}</td>
                                <td>${user.cedula}</td>
                                <td><span class="badge text-bg-info">${user.rol}</span></td>
                                <td><span class="badge text-bg-success">${user.estado == 1 ? 'Activo' : 'Inactivo'}</span></td>
                                <td class="text-center">
                                    <button class="btn btn-sm btn-warning me-2 edit-user" data-id="${user.id}"><i class="fas fa-edit"></i> Editar</button>
                                    <button class="btn btn-sm btn-danger"><i class="fas fa-trash-alt"></i> Eliminar</button>
                                </td>
                            </tr>
                        `;
                    });
                    const tbody = document.querySelector('#usuariosContent table tbody');
                    if (tbody) tbody.innerHTML = content;
                }
            });
    }
    cargarUsuarios();

    // Delegación de eventos para el botón Editar usuario
    document.addEventListener('click', function(e) {
        if (e.target.closest('.edit-user')) {
            const btn = e.target.closest('.edit-user');
            const userId = btn.getAttribute('data-id');
            // Buscar la fila correspondiente en la tabla
            const row = btn.closest('tr');
            if (row) {
                document.getElementById('modalUserIdDisplay').textContent = userId;
                document.getElementById('editUserId').value = userId;
                document.getElementById('editUserNombre').value = row.children[1].textContent;
                document.getElementById('editUserCorreo').value = row.children[2].textContent;
                document.getElementById('editUserCedula').value = row.children[3].textContent;
                document.getElementById('editUserRol').value = row.children[4].innerText.trim();
                document.getElementById('editUserEstado').value = row.children[5].innerText.trim();
                // Mostrar el modal
                const modal = new bootstrap.Modal(document.getElementById('editUserModal'));
                modal.show();
            }
        }
    });
});
