let botonTema = document.querySelector("#botonTema");

botonTema.addEventListener("click", cambiarTema);

function cambiarTema() {
    document.body.classList.toggle("tema-oscuro");
}
