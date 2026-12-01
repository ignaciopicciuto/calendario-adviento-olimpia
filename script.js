
// ELEMENTOS DE LA PÁGINA

const calendario = document.getElementById("calendario");
const ventana = document.getElementById("ventana");

const titulo = document.getElementById("titulo-sorpresa");
const mensaje = document.getElementById("mensaje-sorpresa");
const imagen = document.getElementById("imagen-sorpresa");

const cerrar = document.getElementById("cerrar");

const portada = document.getElementById("portada");
const calendarioSeccion = document.getElementById("calendario-seccion");
const botonEntrar = document.getElementById("entrar");

const MODO_PRUEBA = false;
// COMPROBAR SI UNA PUERTA ESTÁ DESBLOQUEADA

function estaDesbloqueada(dia) {

    if (MODO_PRUEBA) {
        return true;
    }

    const hoy = new Date();

    return hoy.getMonth() === 11 && hoy.getDate() >= dia;
}


// BOTÓN PARA ENTRAR AL CALENDARIO

botonEntrar.addEventListener("click", function () {
    portada.style.display = "none";
    calendarioSeccion.style.display = "block";
    window.scrollTo(0, 0);
});


// SORPRESAS

const sorpresas = [
    { texto: "Una de mis fotografías favoritas con vos. ❤️", foto: "foto1.jpeg" },
    { texto: "Cada momento a tu lado es un recuerdo hermoso.", foto: "foto2.jpeg" },
    { texto: "Gracias por todos los momentos que compartimos.", foto: "foto3.jpeg" },
    { texto: "Quiero seguir creando miles de recuerdos con vos.", foto: "foto4.jpeg" },
    { texto: "Sos una de las personas más importantes de mi vida.", foto: "foto5.jpeg" },
    { texto: "Me encanta poder compartir mis días con vos.", foto: "foto6.jpeg" },
    { texto: "Siempre voy a guardar nuestros recuerdos.", foto: "foto7.jpeg" },
    { texto: "Gracias por cada sonrisa que me regalás." },
    { texto: "Sos una persona increíble." },
    { texto: "No cambiaría nuestros momentos por nada." },
    { texto: "Me encanta nuestra historia." },
    { texto: "Quiero vivir muchísimas aventuras con vos." },
    { texto: "Cada día tengo un nuevo motivo para quererte." },
    { texto: "Gracias por acompañarme siempre." },
    { texto: "Sos una parte muy especial de mi vida." },
    { texto: "Ojalá nunca nos falten momentos para recordar." },
    { texto: "Me encanta hacer planes con vos." },
    { texto: "Tengo muchos recuerdos favoritos, y casi todos son con vos." },
    { texto: "Quiero seguir compartiendo muchísimas Navidades con vos." },
    { texto: "Gracias por hacer tan especiales los días comunes." },
    { texto: "Siempre voy a valorar lo que tenemos." },
    { texto: "Sos uno de mis regalos favoritos de la vida." },
    { texto: "Ya casi llega Navidad. Espero que disfrutes esta sorpresa." },
    { texto: "¡Feliz Navidad! Gracias por formar parte de mi historia. ❤️" }
];


// CREAR LAS 24 PUERTAS

for (let dia = 1; dia <= 24; dia++) {

    const puerta = document.createElement("button");

    puerta.classList.add("puerta");

    const desbloqueada = estaDesbloqueada(dia);

puerta.innerHTML =
    '<span class="numero">' + dia + '</span>' +
    '<span class="regalo">' + (desbloqueada ? '🎁' : '🔒') + '</span>';

if (desbloqueada) {
    puerta.classList.add("desbloqueada");
} else {
    puerta.classList.add("bloqueada");
}

    puerta.addEventListener("click", function () {

        if (!MODO_PRUEBA) {

    const hoy = new Date();

    const mesActual = hoy.getMonth();
    const diaActual = hoy.getDate();

    // Si todavía no es diciembre, todas las puertas están bloqueadas.
    if (mesActual !== 11) {
        alert("¡Todavía no llegó diciembre! 🎄");
        return;
    }

    // Bloquear los días futuros.
    if (dia > diaActual) {
        alert("¡Todavía no llegó el día de abrir esta sorpresa! ❤️");
        return;
    }
}

        // CARTA ESPECIAL DEL DÍA 24

        if (dia === 24) {
            ventana.classList.add("carta-especial");

            titulo.textContent = "Una última sorpresa para vos, Olimpia ❤️";

            mensaje.textContent =
                "¡Feliz Navidad, Olimpia! Quiero agradecerte por cada momento compartido, por las sonrisas y por todos los recuerdos que construimos. Espero que esta Navidad sea una de muchas que podamos compartir. Te deseo toda la felicidad del mundo. ❤️";

            imagen.style.display = "none";

        } else {
            ventana.classList.remove("carta-especial");

            // RESTO DE LAS SORPRESAS

            const sorpresa = sorpresas[dia - 1];

            titulo.textContent = "Día " + dia + " ❤️";

            mensaje.textContent = sorpresa.texto;

            if (sorpresa.foto) {

                imagen.src = "imagenes/" + sorpresa.foto;
                imagen.style.display = "block";

                imagen.onerror = function () {
                    imagen.style.display = "none";
                };

            } else {

                imagen.style.display = "none";

            }
        }

        // ANIMACIÓN

        const contenido = document.querySelector(".contenido-ventana");

       if (dia === 24) {

    contenido.style.animation = "";

} else {

    contenido.style.animation = "none";
    contenido.offsetHeight;
    contenido.style.animation = "aparecer 0.5s ease";

}
        ventana.style.display = "flex";

    });

    calendario.appendChild(puerta);
}


// CERRAR VENTANA

cerrar.addEventListener("click", function () {
    ventana.style.display = "none";
});

ventana.addEventListener("click", function (evento) {

    if (evento.target === ventana) {
        ventana.style.display = "none";
    }

});


// NIEVE

const nieve = document.getElementById("nieve");

for (let i = 0; i < 50; i++) {

    const copo = document.createElement("span");

    copo.classList.add("copo");
    copo.textContent = "❄";

    copo.style.left = Math.random() * 100 + "%";
    copo.style.animationDuration = (5 + Math.random() * 10) + "s";
    copo.style.animationDelay = Math.random() * 10 + "s";
    copo.style.fontSize = (8 + Math.random() * 12) + "px";

    nieve.appendChild(copo);
}