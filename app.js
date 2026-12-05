
// =====================================
// NAVEGACION ENTRE LAS DOS PAGINAS
// =====================================

const portada = document.getElementById("portada");
const carta = document.getElementById("carta");

function mostrarCarta() {

    portada.classList.remove("activa");
    carta.classList.add("activa");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}

function mostrarPortada() {

    carta.classList.remove("activa");
    portada.classList.add("activa");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}

// BOTONES DE NAVEGACION

document.getElementById("abrirCarta")
    .addEventListener("click", mostrarCarta);

document.getElementById("volverInicio")
    .addEventListener("click", mostrarPortada);

document.getElementById("volverAbajo")
    .addEventListener("click", mostrarPortada);


// =====================================
// REPRODUCTOR DE MUSICA
// =====================================

const musica = document.getElementById("musica");
const botonMusica = document.getElementById("botonMusica");
const disco = document.getElementById("disco");

// REPRODUCIR MUSICA

botonMusica.addEventListener("click", async function() {

    if (musica.paused) {

        try {

            await musica.play();

        } catch (error) {

            alert("No se pudo reproducir la música. Revisa tu archivo MP3.");

        }

    } else {

        musica.pause();

    }

});

// ACTUALIZAR EL BOTON CUANDO EMPIEZA LA MUSICA

musica.addEventListener("play", function() {

    botonMusica.textContent = "Ⅱ";
    botonMusica.setAttribute("aria-label", "Pausar música");

    disco.classList.add("reproduciendo");

});

// ACTUALIZAR EL BOTON CUANDO SE PAUSA

musica.addEventListener("pause", function() {

    botonMusica.textContent = "▶";
    botonMusica.setAttribute("aria-label", "Reproducir música");

    disco.classList.remove("reproduciendo");

});
