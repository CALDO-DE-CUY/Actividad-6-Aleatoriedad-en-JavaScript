const nombreInput = document.querySelector('#inputName');
const agregarBoton = document.querySelector('#addBtn');
const sortearBoton = document.querySelector('#randomBtn');
const listaNombres = document.querySelector('#nameList');

function agregarNombre() {
  const texto = nombreInput.value.trim();
  if (texto === '') return;
  
  const nuevoElemento = document.createElement('li');
  nuevoElemento.textContent = texto;
  listaNombres.appendChild(nuevoElemento);
  
  nombreInput.value = '';
  nombreInput.focus();
}

function manejarAgregar() {
  agregarBoton.addEventListener('click', agregarNombre);
  
  nombreInput.addEventListener('keypress', function(evento) {
    if (evento.key === 'Enter') agregarNombre();
  });
}

function seleccionarAleatorio() {
  const elementos = document.querySelectorAll('#nameList li');
  if (elementos.length === 0) return;
  
  elementos.forEach(elemento => elemento.classList.remove('selected'));
  
  const indiceAleatorio = Math.floor(Math.random() * elementos.length);
  elementos[indiceAleatorio].classList.add('selected');
}

function configurarInteracciones() {
  sortearBoton.addEventListener('click', seleccionarAleatorio);
  
  listaNombres.addEventListener('click', function(evento) {
    if (evento.target.nodeName === 'LI') {
      evento.target.remove();
    }
  });
}

function inicializarAplicacion() {
  manejarAgregar();
  configurarInteracciones();
}

inicializarAplicacion();