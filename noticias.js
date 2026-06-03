// Configuración de la API
const API_KEY = '3511a13dde8dd8866fbdec2c86152c5b';
const URL_BASE = 'https://gnews.io/api/v4/search';
const TEMA_DEFAULT = 'Videojuegos';

// Referencias a elementos del DOM
const contenedorNoticias = document.querySelector('#noticias');
const estado = document.querySelector('#estado');
const buscador = document.querySelector('#buscador');
const btnBuscar = document.querySelector('#btn-buscar');
const btnActualizar = document.querySelector('#btn-actualizar');

// Funcion fetch
async function obtenerNoticias(tema) {
    mostrarEstado('Cargando noticias...');
    contenedorNoticias.innerHTML = '';

    const URL = `${URL_BASE}?q=${tema}&lang=es&max=9&token=${API_KEY}`;

    try {
        const respuesta = await fetch(URL);
        const datos = await respuesta.json();

        if (datos.status === 'error') {
            mostrarEstado('Error al conectar con la API: ' + datos.message);
            return;
        }

        if (datos.articles.length === 0) {
            mostrarEstado('No se encontraron noticias para el tema: ' + tema);
            return;
        }

        mostrarEstado('');
        mostrarNoticias(datos.articles);

    } catch (error) {
        mostrarEstado('Error al obtener noticias: ' + error.message);
        console.log('Error:', error);
    }
}

//Funcion para mensajes de estado
function mostrarEstado(mensaje) {
    estado.textContent = mensaje;
}

//Funcion para formato de fecha MX
function formatearFecha(fechaISO) {
    const fecha = new Date(fechaISO);
    return fecha.toLocaleDateString('es-MX', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
}

//Funcion que genera el HTML de cada noticia
function crearTarjeta(articulo) {
    const imagen = articulo.image
        ? `<img src="${articulo.image}" alt="${articulo.title}">`
        : '';
    
    const fecha = articulo.publishedAt
        ? `<p class="tarjeta-fecha">${formatearFecha(articulo.publishedAt)}</p>`
        : '';
    
    const descripcion = articulo.description
        ? `<p class="tarjeta-descripcion">${articulo.description}</p>`
        : '';

    return `<div class="tarjeta">
        ${imagen}
        <div class="tarjeta-contenido">
            <p class="tarjeta-fuente">${articulo.source.name}</p>
            <a class="tarjeta-titulo" href="${articulo.url}" target="_blank">${articulo.title}</a>
            ${descripcion}
            ${fecha}
            </div>
        </div>`;
}   

//Funcion para mostrar las noticias en el contenedor
function mostrarNoticias(articulos) {
    const html = articulos
        .filter(articulo => articulo.title !== '[Removed]') // Filtrar artículos con título "[Removed]"
        .map(articulo => crearTarjeta(articulo))
        .join('');
    contenedorNoticias.innerHTML = html;
}

//boton buscar
btnBuscar.addEventListener('click', function() {
    const tema = buscador.value.trim();
    if (tema === '') {
        mostrarEstado('Por favor selecciona algo para buscar.');
        return;
    }
    obtenerNoticias(tema);
});

//boton actualizar
btnActualizar.addEventListener('click', function() {
    const tema = buscador.value.trim();
    if (tema !== '') {
        obtenerNoticias(tema);
    } else {
        obtenerNoticias(TEMA_DEFAULT);
    }
});

//Conectar buscar a Enter
buscador.addEventListener('keypress', function(event) {
    if (event.key === 'Enter') {
        btnBuscar.click();
    }
});

//cargar noticias al cargar la pagina
obtenerNoticias(TEMA_DEFAULT);

