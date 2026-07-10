//--- Funcion que obtiene el carrito del LocalStorage, lo parsea a un array y lo retorna ---//
function obtenerCarrito() 
{
    let carrito = JSON.parse(localStorage.getItem("productos")) || []; // si no hay nada en el localstorage devuelve array vacio
    return carrito;
}

let carrito = obtenerCarrito(); // cargamos el carrito del localStorage

//--- Funcion que guarda el carrito recibido al LocalStorage, previamente transformado a string ---//
function guardarCarrito(carrito) 
{
    if (carrito.length === 0) {
        console.log("---- CARRITO VACIO ----");
    } else {
        console.log("---- CARRITO ----");
    }
    
    carrito.forEach(producto => {
        console.log(`Producto: ${producto.nombre}, Precio: $${producto.precio}, cantidad: ${producto.cantidad}`);
    });

    let carritoStorage = JSON.stringify(carrito);
    localStorage.setItem("productos", carritoStorage);
}

function sumarAlCarrito(e) 
{
    //--- Obtengo la referencia al elemento clickeado desde en base al evento (Propiedad exclusivamente de todos los Events) ---//
    let elementoClickeado = e.target;

    // subo un nivel en el HTML para poder identificar sobre que producto estamos trabajando
    const prodSeleccionado = elementoClickeado.parentElement;

    // extraigo los datos
    const nombreProd = prodSeleccionado.querySelector(".nombre-producto").innerText;
    const precioProd = prodSeleccionado.querySelector(".precio-producto").innerText;
    const precioParseado = parseFloat(precioProd.replace("$", "").trim());

    //reviso si ya lo tengo en el carrito
    let existe = carrito.find(p => p.nombre === nombreProd);


    if (!existe) {          //si no esta, lo agregamos
        // creo un objeto con los datos y la cantidad para poder guardar en el array
        const nuevoProducto = {nombre: nombreProd, precio: precioParseado, cantidad: 1};
        //lo agrego al carrito y llamo a la funcion para guardar en LocalStorage
        carrito.push(nuevoProducto);
    } else {                // si ya esta, le sumamos a la cantidad
        existe.cantidad++;
    }
    guardarCarrito(carrito);

    //Mostramos la alerta de producto agregado
    alert(`Un/una: ${nombreProd} fue agregado al carrito`);
}

function restarDelCarrito(e) 
{
    //--- Obtengo la referencia al elemento clickeado desde en base al evento (Propiedad exclusivamente de todos los Events) ---//
    let elementoClickeado = e.target;

    // subo un nivel en el HTML para poder identificar sobre que producto estamos trabajando
    const prodSeleccionado = elementoClickeado.parentElement;

    // extraigo los datos
    const nombreProd = prodSeleccionado.querySelector(".nombre-producto").innerText;
    const precioProd = prodSeleccionado.querySelector(".precio-producto").innerText;
    

    if (carrito.length === 0) {   // si el carrito esta vacio mostramos el mensaje de que esta vacio
        alert("No hay ningún producto guardado en el carrito");
    } else { 
        // Busco el indice del producto para saber cual eliminar si es el ultimo
        let indice = carrito.findIndex(p => p.nombre === nombreProd);

        //reviso si ya lo tengo en el carrito
        let existe = carrito.find(p => p.nombre === nombreProd);


        if (!existe) {          //si no esta, tiramos el alert
            alert(`No hay mas ${nombreProd} en el carrito`);
        } else {                // si ya esta, le restamos 1 a la cantidad
            existe.cantidad--;
            if (existe.cantidad === 0){  //si despues de restar vemos que no queda ninguno, lo borramos de la lista con el indice que sacamos arriba.
                carrito.splice(indice, 1);
            }
            alert(`Un/una: ${nombreProd} fue eliminado del carrito`);
        }

        guardarCarrito(carrito); 
    }
}

//--- [EVENTOS] Asociacion del evento "click" a los botones "+" y "-" con la funcion manejadora del evento ---//
window.addEventListener("DOMContentLoaded", () => 
{
    const botonesSumar = document.querySelectorAll(".btn-sumar-a-carrito");
    const botonesRestar = document.querySelectorAll(".btn-restar-a-carrito");

    botonesSumar.forEach(btn => btn.addEventListener("click", sumarAlCarrito));
    botonesRestar.forEach(btn => btn.addEventListener("click", restarDelCarrito));
});
