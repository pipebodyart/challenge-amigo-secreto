// El principal objetivo de este desafío es fortalecer tus habilidades en lógica de programación. Aquí deberás desarrollar la lógica para resolver el problema.
let listaDeNombres = [];

const inputNombre = document.querySelector(".input-nombre");
const botonAdicionar = document.querySelector(".boton-adicionar");
const listaAmigos = document.querySelector(".lista-amigos");
const botonSortear = document.querySelector(".boton-sortear");
const resultado = document.querySelector(".resultado");

function agregarNombre() {
    const nombre = inputNombre.value.trim();

    // Validar si está vacío
    if (nombre === "") {
        alert("Por favor ingresa un nombre.");
        return;
    }

    // Validar que solo contenga letras y espacios
    const soloLetras = /^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/;
    if (!soloLetras.test(nombre)) {
        alert("El nombre solo puede contener letras.");
        return;
    }

    listaDeNombres.push(nombre);
    mostrarNombres();
    inputNombre.value = "";
}

function mostrarNombres() {
    listaAmigos.innerHTML = "";
    listaDeNombres.forEach(nombre => {
        const li = document.createElement("li");
        li.textContent = nombre;
        listaAmigos.appendChild(li);
    });
}

function sortearAmigo() {
    if (listaDeNombres.length === 0) {
        alert("Agrega al menos un nombre antes de sortear.");
        return;
    }

    const indice = Math.floor(Math.random() * listaDeNombres.length);
    const ganador = listaDeNombres[indice];
    resultado.textContent = `🎉 El amigo secreto es: ${ganador}🎉`; 
}

botonAdicionar.addEventListener("click", agregarNombre);
botonSortear.addEventListener("click", sortearAmigo);