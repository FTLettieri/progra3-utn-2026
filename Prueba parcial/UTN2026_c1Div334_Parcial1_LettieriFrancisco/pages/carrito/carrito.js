function obtenerCarrito() 
{
    const carrito = JSON.parse(localStorage.getItem("productos"));
    
    return carrito ? carrito : []; // si no hay nada en el localstorage devuelvo array vacio
}

function cargarProductosCarrito() 
{
    let tabla = document.getElementById("tabla-carrito");
    let valorFinal = document.getElementById("valor-final");
    let carrito = obtenerCarrito();
    let precioTotal = 0;
    
    // Vuelvo a dibujar el encabezado porque no lograba que me actualice el carrito en vivo cuando lo borraba
    tabla.innerHTML = `
        <tr class="fila-header-carrito">
            <td class="celda-header-tabla-carrito">Nombre del producto</td>
            <td class="celda-header-tabla-carrito">Cantidad</td>
            <td class="celda-header-tabla-carrito">Precio unitario</td>
        </tr>`;


    carrito.forEach(p => {
        let filaCarrito  = tabla.insertRow();

        let nombreCarrito = filaCarrito.insertCell(0);
        let cantidadCarrito = filaCarrito.insertCell(1);
        let precioCarrito = filaCarrito.insertCell(2);

        nombreCarrito.innerText = p.nombre;
        cantidadCarrito.innerText = p.cantidad;
        precioCarrito.innerText = p.precio;

        precioTotal += (p.cantidad * p.precio); // voy calculando el precio total para el carrito
        
    });

    valorFinal.innerText = `El valor final a pagar es de: $${precioTotal}`
}

function limpiarCarrito() 
{
    localStorage.removeItem("productos");
    alert("Carrito limpiado correctamente")
    cargarProductosCarrito();
}

// Asociar evento al botón cuando la página carga
window.addEventListener("DOMContentLoaded", () =>
{
    cargarProductosCarrito();
    document.querySelector(".btn-limpiar-carrito").addEventListener("click", limpiarCarrito);
});