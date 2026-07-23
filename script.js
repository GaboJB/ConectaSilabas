let puntos = 0;
let tiempo = 15;
let temporizador;
let vidas = 3;

function iniciarTemporizador() {

    temporizador = setInterval(function() {

        tiempo--;

        document.getElementById("tiempo").innerText =
            "Tiempo: " + tiempo;

        if (tiempo <= 0) {

            clearInterval(temporizador);

            alert("⏰ Tiempo agotado\nPuntaje final: " + puntos);

        }

    }, 1000);

}

function enviarRespuesta() {

    let respuesta = document.querySelector("input").value.toLowerCase();

    let terminacion =
        document.getElementById("terminacion")
        .innerText
        .toLowerCase();

    let opciones = terminacion.split(" o ");

if (
    respuesta.startsWith(opciones[0].toLowerCase()) ||
    respuesta.startsWith(opciones[1].toLowerCase())
) {

        alert("✅ Correcto");
        
        puntos += 10;
        
        clearInterval(temporizador);

tiempo = 15;

document.getElementById("tiempo").innerText =
    "Tiempo: " + tiempo;

iniciarTemporizador();

document.getElementById("puntos").innerText =
    "Puntos: " + puntos;

        document.getElementById("palabra").innerText =
            respuesta.toUpperCase();

document.getElementById("historial").innerHTML +=
    "<br>" + respuesta.toUpperCase();
    
        let terminacion2 =
    respuesta.slice(-2).toUpperCase();

let terminacion3 =
    respuesta.slice(-3).toUpperCase();

document.getElementById("terminacion").innerText =
    terminacion2 + " o " + terminacion3;

        document.getElementById("terminacion").innerText =
    terminacion2 + " o " + terminacion3;

        document.querySelector("input").value = "";

    }
    else {

    vidas--;

    if (vidas == 2) {
        document.getElementById("vidas").innerText =
            "❤️❤️🤍";
    }

    if (vidas == 1) {
        document.getElementById("vidas").innerText =
            "❤️🤍🤍";
    }

    if (vidas == 0) {

        document.getElementById("vidas").innerText =
            "🤍🤍🤍";

        clearInterval(temporizador);

        alert(
            "💀 GAME OVER\n\nPuntaje final: "
            + puntos
        );

    }

}

}

iniciarTemporizador();
