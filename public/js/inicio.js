// JS para el formulario de búsqueda en inicio.html

document.addEventListener('DOMContentLoaded', function() {
    const searchForm = document.getElementById('search-form');
    if (searchForm) {
        searchForm.addEventListener('submit', function(e) {
            e.preventDefault();
            // Aquí puedes agregar la lógica para buscar habitaciones
            alert('Búsqueda simulada. Aquí iría la lógica real.');
        });
    }
});
