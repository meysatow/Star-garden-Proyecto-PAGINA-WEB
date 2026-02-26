// Obtener carrito del LocalStorage
let carrito = JSON.parse(localStorage.getItem("carrito")) || [];

const contador = document.getElementById("contador");
const listaCarrito = document.getElementById("lista-carrito");
const totalElemento = document.getElementById("total");

// Actualizar contador
function actualizarContador() {
    if(contador){
        contador.textContent = carrito.length;
    }
}

// Mostrar productos
function mostrarCarrito(){
    if(!listaCarrito) return;

    listaCarrito.innerHTML = "";
    let total = 0;

    carrito.forEach((producto, index) => {

        total += producto.precio;

        listaCarrito.innerHTML += `
            <div class="carrito-item">
                <div>
                    <h4>${producto.nombre}</h4>
                    <p>$${producto.precio}</p>
                </div>
                <button onclick="eliminarProducto(${index})">Eliminar</button>
            </div>
        `;
    });

    totalElemento.textContent = "Total: $" + total;
}

// Eliminar producto
function eliminarProducto(index){
    carrito.splice(index,1);
    localStorage.setItem("carrito", JSON.stringify(carrito));
    mostrarCarrito();
    actualizarContador();
}

actualizarContador();
mostrarCarrito();