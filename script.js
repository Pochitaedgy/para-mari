const simbolos = ['♥', '✦', '✧', '♡', '★'];
const tonosVino = ['#8c2f39', '#6e1e28', '#a33b46', '#59161f'];

function crearDetalleElegante() {
    const elemento = document.createElement('span');
    elemento.classList.add('particula-vino');

    // Elige al azar un corazón o estrella y un tono vino
    elemento.innerText = simbolos[Math.floor(Math.random() * simbolos.length)];
    elemento.style.color = tonosVino[Math.floor(Math.random() * tonosVino.length)];

    // Posición horizontal, tamaño y velocidad aleatorios
    elemento.style.left = Math.random() * 100 + 'vw';
    elemento.style.fontSize = (Math.random() * 14 + 12) + 'px';

    const duracion = Math.random() * 5 + 6; // Tarda entre 6 y 11 segundos en caer (muy suave)
    elemento.style.animationDuration = duracion + 's';

    document.body.appendChild(elemento);

    // Borra el elemento al terminar para que la página nunca se trabe
    setTimeout(() => {
        elemento.remove();
    }, duracion * 1000);
}

// Crea un detalle nuevo cada 700 milisegundos
setInterval(crearDetalleElegante, 700);
const botonSorpresa = document.getElementById('btn-sorpresa');
const mensajeSecreto = document.getElementById('mensaje-secreto');

botonSorpresa.addEventListener('click', () => {
    mensajeSecreto.classList.remove('oculto');
    mensajeSecreto.classList.add('visible');
    botonSorpresa.style.display = 'none'; // Oculta el botón para que quede solo tu frase
});
