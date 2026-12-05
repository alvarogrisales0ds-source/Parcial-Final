document.addEventListener("DOMContentLoaded", () => {

    // si no encuentra la foto pongo las iniciales
    const foto = document.getElementById("perfil");
    const iniciales = document.getElementById("iniciales");

    foto.addEventListener("error", () => {
        foto.style.display = "none";
        iniciales.style.display = "block";
    });

    // al dar click en la foto se agranda un poco
    let grande = false;
    foto.addEventListener("click", () => {
        grande = !grande;
        foto.style.transform = grande ? "scale(1.15)" : "scale(1)";
    });

    // cambiar el titulo al dar click
    const titulo = document.getElementById("titulo");
    const nombreOriginal = titulo.textContent;
    titulo.addEventListener("click", () => {
        if (titulo.textContent === nombreOriginal) {
            titulo.textContent = "¡Bienvenido a mi hoja de vida!";
        } else {
            titulo.textContent = nombreOriginal;
        }
    });

    // contar las secciones
    const secciones = document.getElementsByClassName("seccion");
    console.log("Secciones en la pagina:", secciones.length);

    const listas = document.querySelectorAll("ul");
    console.log("Listas en la pagina:", listas.length);

    // pie de pagina creado desde js
    const pie = document.getElementById("pie");
    const textoPie = document.createElement("p");
    textoPie.textContent = "Alvaro Jose Grisales Peña - " + new Date().getFullYear();
    pie.appendChild(textoPie);

    // formulario
    const formulario = document.getElementById("formularioContacto");
    const error = document.getElementById("error");
    const confirmacion = document.getElementById("mensajeConfirmacion");

    // si ya habia escrito el nombre y correo antes, los cargo
    document.getElementById("nombre").value = localStorage.getItem("nombre") || "";
    document.getElementById("correo").value = localStorage.getItem("correo") || "";

    formulario.addEventListener("submit", (e) => {
        e.preventDefault();

        const nombre = document.getElementById("nombre").value.trim();
        const correo = document.getElementById("correo").value.trim();
        const asunto = document.getElementById("asunto").value;
        const mensaje = document.getElementById("mensaje").value.trim();

        if (nombre === "" || correo === "" || asunto === "" || mensaje === "") {
            error.textContent = "Por favor llena todos los campos.";
            return;
        }

        if (!correo.includes("@") || !correo.includes(".")) {
            error.textContent = "El correo no es válido.";
            return;
        }

        error.textContent = "";

        localStorage.setItem("nombre", nombre);
        localStorage.setItem("correo", correo);

        console.log("Mensaje de:", nombre, "-", correo);
        console.log("Asunto:", asunto);
        console.log("Mensaje:", mensaje);

        confirmacion.style.display = "block";
        document.getElementById("asunto").value = "";
        document.getElementById("mensaje").value = "";

        setTimeout(() => {
            confirmacion.style.display = "none";
        }, 4000);
    });

});
