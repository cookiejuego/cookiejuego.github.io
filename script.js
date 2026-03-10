// --- VARIABLES DEL JUEGO (Cargar datos guardados o empezar de 0) ---
let galletas = parseFloat(localStorage.getItem('galletas')) || 0;
let poderClic = parseInt(localStorage.getItem('poderClic')) || 1;
let galletasPorSegundo = parseInt(localStorage.getItem('gps')) || 0;

let precioMejoraClic = parseInt(localStorage.getItem('precioClic')) || 10;
let precioAutoClick = parseInt(localStorage.getItem('precioAuto')) || 100;

// --- ELEMENTOS DE LA PANTALLA ---
const display = document.getElementById('contador');
const btnGalleta = document.getElementById('galleta');
const btnMejora = document.getElementById('boton-mejora');
const btnAuto = document.getElementById('boton-auto');
const panelTienda = document.getElementById('panel-tienda');
const btnAbrir = document.getElementById('abrir-tienda');
const btnCerrar = document.getElementById('cerrar-tienda');

// Inicializar textos de los botones al cargar
actualizarPantalla();
btnMejora.innerText = `Coste: ${precioMejoraClic} (+1 por clic)`;
btnAuto.innerText = `Coste: ${precioAutoClick} (+1 pasivo)`;

// --- TIENDA DESPLEGABLE ---
btnAbrir.onclick = () => panelTienda.classList.add('abierta');
btnCerrar.onclick = () => panelTienda.classList.remove('abierta');

// --- ACCIONES ---
btnGalleta.onclick = () => {
    galletas += poderClic;
    actualizarPantalla();
};

btnMejora.onclick = () => {
    if (galletas >= precioMejoraClic) {
        galletas -= precioMejoraClic;
        poderClic++;
        precioMejoraClic = Math.round(precioMejoraClic * 1.5);
        actualizarPantalla();
        btnMejora.innerText = `Coste: ${precioMejoraClic} (+1 por clic)`;
        guardarProgreso();
    }
};

btnAuto.onclick = () => {
    if (galletas >= precioAutoClick) {
        galletas -= precioAutoClick;
        galletasPorSegundo++;
        precioAutoClick = Math.round(precioAutoClick * 1.5);
        actualizarPantalla();
        btnAuto.innerText = `Coste: ${precioAutoClick} (+1 pasivo)`;
        guardarProgreso();
    }
};

// --- BUCLE Y GUARDADO ---
setInterval(() => {
    if (galletasPorSegundo > 0) {
        galletas += galletasPorSegundo;
        actualizarPantalla();
    }
}, 1000);

// Guardar automáticamente cada 30 segundos por si acaso
setInterval(guardarProgreso, 30000);

function actualizarPantalla() {
    display.innerText = Math.floor(galletas);
}

function guardarProgreso() {
    localStorage.setItem('galletas', galletas);
    localStorage.setItem('poderClic', poderClic);
    localStorage.setItem('gps', galletasPorSegundo);
    localStorage.setItem('precioClic', precioMejoraClic);
    localStorage.setItem('precioAuto', precioAutoClick);
}
