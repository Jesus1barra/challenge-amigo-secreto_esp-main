//let textoIndicador = document.querySelector('h2');
let listaAmigos = [];
const inputAmigo = document.getElementById('amigo');
const listaAmigosUl = document.getElementById('listaAmigos');
const resultadoUl = document.getElementById('resultado');

function agregarAmigo() {
    const nombre = inputAmigo.value.trim();
    
    if (nombre === '') {
        alert('¡Error! No puedes dejar el campo vacío');
        return;
    }
    
    if (/^\s+$/.test(nombre)) {
        alert('¡Error! No puedes ingresar solo espacios');
        inputAmigo.value = '';
        return;
    }
    
    if (listaAmigos.includes(nombre)) {
        alert('¡Este nombre ya está en la lista!');
        return;
    }
    
    listaAmigos.push(nombre);
    inputAmigo.value = '';
    actualizarLista();
}

function sortearAmigo() {
    if (listaAmigos.length === 0) {
        alert('¡Agrega al menos un amigo para sortear!');
        return;
    }
    
    resultadoUl.innerHTML = '';
    
    const indiceAleatorio = Math.floor(Math.random() * listaAmigos.length);
    const amigoSorteado = listaAmigos[indiceAleatorio];
    
    const li = document.createElement('li');
    li.textContent = `¡El ganador es: ${amigoSorteado}!`;
    li.classList.add('result-item');
    resultadoUl.appendChild(li);
}

function actualizarLista() {
    listaAmigosUl.innerHTML = '';
    listaAmigos.forEach((amigo, index) => {
        const li = document.createElement('li');
        li.textContent = `${index + 1}. ${amigo}`;
        li.classList.add('list-item');
        listaAmigosUl.appendChild(li);
    });
}

inputAmigo.addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        agregarAmigo();
    }
});


//Apartir de la segunda captura
//textoIndicador.innerHTML = 'ingresa el nombre de tu nuevo amigo.'
