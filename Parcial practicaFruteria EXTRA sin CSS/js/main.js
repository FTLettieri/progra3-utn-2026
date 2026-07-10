
// Creo el array de objetos con las frutas
let listaFrutas = [
    {id: 1, nombre: "Manzana", precio: 110.00, rutaImagen: "img/manzana.jpg"},
    {id: 2, nombre: "Banana", precio: 85.00, rutaImagen: "img/banana.jpg"},
    {id: 3, nombre: "Pera", precio: 97.00, rutaImagen: "img/pera.jpg"},
    {id: 4, nombre: "Naranja", precio: 32.00, rutaImagen: "img/naranja.jpg"},
    {id: 5, nombre: "Pomelo Amarillo", precio: 28.00, rutaImagen: "img/pomelo-amarillo.jpg"},
    {id: 6, nombre: "Frutilla", precio: 50.00, rutaImagen: "img/frutilla.jpg"},
    {id: 7, nombre: "Sandia", precio: 105.50, rutaImagen: "img/sandia.jpg"},
    {id: 8, nombre: "Pomelo-rojo", precio: 71.20, rutaImagen: "img/pomelo-rojo.jpg"},
    {id: 9, nombre: "Frambuesa", precio: 16.00, rutaImagen: "img/frambuesa.png"},
    {id: 10, nombre: "Anana", precio: 60.00, rutaImagen: "img/anana.jpg"},
    {id: 11, nombre: "Mandarina", precio: 17.00, rutaImagen: "img/mandarina.jpg"},
    {id: 12, nombre: "Arandano", precio: 8.75, rutaImagen: "img/arandano.jpg"},
    {id: 13, nombre: "Kiwi", precio: 109.99, rutaImagen: "img/kiwi.jpg"}
]

// paso el array de objetos a JSON y lo guardo en memoria
let frutasJSON = JSON.stringify(listaFrutas);
localStorage.setItem("frutas", frutasJSON);


//creo el objeto alumno con mis datos
const alumno = {
    dni: 35065990,
    nombre: "Francisco",
    apellido: "Lettieri"
}

let listaCarrito = JSON.parse(localStorage.getItem("carrito")) || [];
let cantCarrito = 0;
let precioTotal = 0;
let prodAct = listaFrutas;

actualizarPrecioTotal();

//Defino la funcion que imprime mis datos
function imprimirDatosAlumno(){

    //Muestro en consola
    console.log(`Nombre del alumno: ${alumno.apellido}, ${alumno.nombre}`);

    //"Selecciono" el contenedor con la clase nombreAlumno
    const contenedorNombre = document.querySelector('.nombreAlumno');

    //Si estoy en el contenedor que quiero insento el texto con mis datos
    if (contenedorNombre) {
        contenedorNombre.textContent = `Nombre del alumno: ${alumno.apellido}, ${alumno.nombre}`
    }
}

//Funcion que imprime las frutas en el HTML, que recibe una lista de frutas como parametro
function imprimirFrutas(listaFrutasFiltrada){
    // let frutasArray = JSON.parse(localStorage.getItem("frutas"));
    
    //Si recibe la lista como parametro (hecho asi para el filtrado) cargo el array desde ahi, si no le llega nada por parametro levanto la del localstorage (la creada al principio)
    let frutasArray = listaFrutasFiltrada || JSON.parse(localStorage.getItem("frutas"));

    //Creamos el bloque HTML para cada fruta de la lista
    let frutasHTML = '';
    frutasArray.forEach(fruta => {
        frutasHTML+= '<div class="card-producto">';
        frutasHTML+=`<img class='img-carrito' src="${fruta.rutaImagen}" alt=Img de ${fruta.nombre}">`;
        frutasHTML+=`<h3>${fruta.nombre}</h3>`;
        frutasHTML+=`<p>$${fruta.precio}</p>`;
        frutasHTML+=`<button class="btn-agregar" id=${fruta.id}> Agregar al carrito </button>`; //agrego el id al boton para poder identificar que fruta se agrega al carrito
        frutasHTML+='</div>';
    });

    // selecciono el contenedor que corresponde e inserto el HTML
    const contenedorFrutas = document.querySelector('.contenedor-productos');

    if (contenedorFrutas) {
        contenedorFrutas.innerHTML = frutasHTML;
    }
    // console.log(frutasHTML);

}

//Funcion para filtrar las frutas con el buscador. Usamos el toLowerCase tanto en el value del evento como en el atributo de la lista para que pueda buscar con o sin mayusculas
function filtrarFrutas(){

    // meto en una variable el value del input del evento que captura el event listener
    const textoBuscador = event.target.value.toLowerCase();

    // filtro en una nueva lista las frutas de la lista original que contienen el texto del buscador en el atributo nombre
    // const listaFrutasFiltrada = listaFrutas.filter(fruta =>{
    prodAct = listaFrutas.filter(fruta =>{
        return fruta.nombre.toLowerCase().includes(textoBuscador);
    });

    // vuelvo a imprimir las frutas con la lista filtrada
    imprimirFrutas(prodAct);
    // imprimirFrutas(listaFrutasFiltrada);
    
}

function botonCarrito(){
    const contenedor = document.querySelector('.contenedor-productos');
    
    contenedor.addEventListener('click', event => {
        if (event.target.classList.contains('btn-agregar')) {
            const idFruta = event.target.id;
            agregarListaCarrito(idFruta);
        }
    })
}

function agregarListaCarrito(id) {
    const existe = listaCarrito.find(fruta => fruta.id == id);
    if (existe){
        existe.cantidad += 1;
        // console.log("La fruta ya fue agregada, para sumar mas cantidad hacerlo desde el carrito")
    } else {
        const frutaAgregar = listaFrutas.find(fruta => fruta.id == id);
        const frutaCant = {...frutaAgregar, cantidad: 1};
        listaCarrito.push(frutaCant);
        // cantCarrito = listaCarrito.length;
    }

    actualizarCarritoStorage();
    actualizarPrecioTotal();
    mostrarCarrito();

    console.log("carrito:");
    console.log(listaCarrito);
}

function mostrarCarrito(){
    const contenedorCarrito = document.getElementById('items-carrito');
    const contenedorCantCarrito = document.getElementById('contador-carrito');
    const contenedorPrecioTotal = document.getElementById('precio-total');
    const seccionBotonVaciar = document.querySelector('.eliminar-carrito');

    if (contenedorCantCarrito) {
        contenedorCantCarrito.textContent = cantCarrito;
    }

    if (contenedorPrecioTotal) {
        contenedorPrecioTotal.textContent = `$${precioTotal}`;
    }

    if (listaCarrito.length == 0) {
        contenedorCarrito.innerHTML = '<img class="img-carrito" src="img/carrito-vacio.png"> <p>No hay elementos en el carrito.</p>'; // en caso de que vaciemos el carrito y el break para que no siga
        seccionBotonVaciar.style.display = 'none';
        return;
    } else {
        seccionBotonVaciar.style.display = 'block';
    }

    let htmlCarrito = '<ul>';

    listaCarrito.forEach(fruta =>{
        htmlCarrito+='<li class="bloque-item">';
        htmlCarrito+=`<p class="nombre-item"> ${fruta.nombre} - $${fruta.precio}</p>`;
        htmlCarrito+=`<button class="boton-sumar" id="${fruta.id}">+</button>`;
        htmlCarrito+=`<p id="cantidad-item"> ${fruta.cantidad} </p>`;
        htmlCarrito+=`<button class="boton-restar" id="${fruta.id}">-</button>`;
        htmlCarrito+=`<button class="boton-eliminar" id="${fruta.id}">Eliminar</button>`;
        htmlCarrito+='</li>';
    })

    htmlCarrito += "</ul>";

    contenedorCarrito.innerHTML = htmlCarrito;
}

function ordenarProductos() {
    const contenedor = document.querySelector('.orden-productos');

    contenedor.addEventListener('click', event => {
        if (event.target.id === 'orden-nombre-az') {
            imprimirFrutas(prodAct.sort((a, b) => {
                return a.nombre.localeCompare(b.nombre);
            }));
        }

        if (event.target.id === 'orden-nombre-za') {
            imprimirFrutas(prodAct.sort((a, b) => {
                return b.nombre.localeCompare(a.nombre);
            }));
        }

        if (event.target.id === 'orden-precio-mayor') {
            imprimirFrutas(prodAct.sort((a, b) => {
                return b.precio - a.precio;
            }));
        }

        if (event.target.id === 'orden-precio-menor') {
            imprimirFrutas(prodAct.sort((a, b) => {
                return a.precio - b.precio;
            }));
        }

        // imprimirFrutas();
    });
}

function ModifProductoCarrito() {
    const contenedor = document.getElementById('items-carrito');

    contenedor.addEventListener('click', event => {
        const idFruta = event.target.id;
        const frutaModif = listaCarrito.find(fruta => fruta.id == idFruta);

        if (!frutaModif) return;

        if (event.target.classList.contains('boton-restar')) {

            if (frutaModif.cantidad > 1) {
                frutaModif.cantidad -= 1;
            } else {
                eliminar(idFruta);
            }
        }

        if (event.target.classList.contains('boton-sumar')) {
            frutaModif.cantidad += 1;
        }

        if (event.target.classList.contains('boton-eliminar')) {
            const idFruta = event.target.id;
            eliminar(idFruta);
        }

        actualizarCarritoStorage();
        actualizarPrecioTotal();
        mostrarCarrito()
    })
}

function eliminar(idFruta){
    const indice = listaCarrito.findIndex(fruta => fruta.id == idFruta);
    listaCarrito.splice(indice, 1);
}

function actualizarCarritoStorage(){
    localStorage.setItem("carrito", JSON.stringify(listaCarrito));
}

function actualizarPrecioTotal(){
    precioTotal = 0;
    cantCarrito = 0;
    listaCarrito.forEach(fruta => {precioTotal += (fruta.precio * fruta.cantidad), cantCarrito += fruta.cantidad});
}

function vaciarCarrito(){
    const contenedor = document.querySelector('.eliminar-carrito');
    
    contenedor.addEventListener('click', event => {
        if (event.target.id === 'boton-eliminar-carrito') {
            listaCarrito.length=0;
            actualizarCarritoStorage();
            actualizarPrecioTotal();
            mostrarCarrito();

        }
    })    
}

function init() {

    // llamo a las funciones para imprimir datos
    imprimirDatosAlumno();
    imprimirFrutas();
    botonCarrito();
    mostrarCarrito();
    ModifProductoCarrito();
    actualizarPrecioTotal();
    ordenarProductos();
    vaciarCarrito();

    // selecciono el contenedor del input * Esto iba en una funcion
    const buscador = document.querySelector(".barra-busqueda");

    //agrego un listener para que cuando haya un imput en el buscador llame a mi funcion para filtrar las frutas
    buscador.addEventListener("input", filtrarFrutas)
}

init();