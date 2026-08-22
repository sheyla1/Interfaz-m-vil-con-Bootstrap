// ==========================================
// FORMULARIO DE CONTACTO
// ==========================================

const formulario = document.getElementById("formContacto");


// Verificamos que exista el formulario

if (formulario) {

    formulario.addEventListener("submit", function(event) {

        // Evita que la página se recargue

        event.preventDefault();


        // Mostrar alerta

        const alerta = document.getElementById("alertaContacto");

        alerta.classList.remove("d-none");


        // Limpiar formulario

        formulario.reset();

    });

}