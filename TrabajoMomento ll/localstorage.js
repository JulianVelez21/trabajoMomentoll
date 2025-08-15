// Variables
const d = document;
let clienteInput = d.querySelector(".cliente");
let productoInput = d.querySelector(".producto");
let precioInput = d.querySelector(".precio");
let imagenInput = d.querySelector(".imagen");
let observacionInput = d.querySelector(".observacion");
let btnGuardar = d.querySelector(".btn-guardar");
let btnActualizar = d.querySelector(".btn-actualizar");
let table = d.querySelector(".table > tbody");

// Evento click del botón del formulario
btnGuardar.addEventListener("click", () => {
    let datos = validarFormulario();
    if (datos != null) {
        guardarDatos(datos);
    }        
    borrarTabla();
    mostrarDatos();
});

// Función para validar los campos del formulario
function validarFormulario() {
    let datosForm;
    if (
        clienteInput.value === "" ||
        productoInput.value === "" ||
        imagenInput.value === ""
    ) {
        alert("Todos los campos son obligatorios");
        return null;
    } else {
        datosForm = {
            cliente: clienteInput.value,
            producto: productoInput.value,
            precio: precioInput.value,
            imagen: imagenInput.value,
            observacion: observacionInput.value,
        };

        console.log(datosForm);

        clienteInput.value = "";
        productoInput.value = "";
        precioInput.value = "";
        imagenInput.value = "";
        observacionInput.value = "";

        return datosForm;
    }
}

// Guardar datos en localStorage
const listadoPedidos = "listadoPedidos";
function guardarDatos(datos) {
    if (!datos) return;

    let pedidos = [];
    let pedidosPrevios = JSON.parse(localStorage.getItem(listadoPedidos));
    if (pedidosPrevios != null) {
        pedidos = pedidosPrevios;
    }

    pedidos.push(datos);
    localStorage.setItem(listadoPedidos, JSON.stringify(pedidos));

    alert("Datos guardados con éxito");
    mostrarDatos();
}

// Función para mostrar los datos en la tabla
function mostrarDatos() {
    let pedidos = [];
    let pedidosPrevios = JSON.parse(localStorage.getItem(listadoPedidos));
    if (pedidosPrevios != null) {
        pedidos = pedidosPrevios;
    }

    let tabla = document.querySelector("tbody");
    tabla.innerHTML = "";

    pedidos.forEach((p, i) => {
        let fila = document.createElement("tr");
        fila.innerHTML = `
            <td>${i + 1}</td>
            <td>${p.cliente}</td>
            <td>${p.producto}</td>
            <td>$${p.precio}</td>
            <td><img src="${p.imagen}" alt="imagen" width="50"></td>
            <td>${p.observacion}</td>
            <td>
                <span onclick="actualizarPedido(${i})" class="btn btn-warning btn-sm">Editar</span>
                <span onclick="eliminarPedido(${i})" class="btn-eliminar btn btn-danger">Eliminar</span>
            </td>
        `;
        tabla.appendChild(fila);
    });
}   

function eliminarPedido(pos) {
    let pedidos = [];
    let pedidosPrevios = JSON.parse(localStorage.getItem(listadoPedidos));
    if (pedidosPrevios != null) {
        pedidos = pedidosPrevios;
    }
    // Confirmar pedido al eliminar
    let confirmar = confirm("¿Deseas eliminar el pedido del cliente: " + pedidos[pos].cliente + "?");
    if (confirmar) {
        pedidos.splice(pos, 1);
        alert("Pedido eliminado con éxito");
        localStorage.setItem(listadoPedidos, JSON.stringify(pedidos));
        borrarTabla();
        mostrarDatos();
    }
}

// quitar los datos de la tabla
function borrarTabla() {
    let filas = d.querySelectorAll(".table tbody tr");
    filas.forEach(fila => fila.remove());
}

// Actualizar pedido de localStorage
function actualizarPedido(pos) {
    let pedidos = [];
    let pedidosPrevios = JSON.parse(localStorage.getItem(listadoPedidos));
    if (pedidosPrevios != null) {
        pedidos = pedidosPrevios;
    }

    // Pasar los datos al formulario para editarlos
    clienteInput.value = pedidos[pos].cliente;
    productoInput.value = pedidos[pos].producto;
    precioInput.value = pedidos[pos].precio;
    imagenInput.value = pedidos[pos].imagen;
    observacionInput.value = pedidos[pos].observacion;

    // Mostrar botón actualizar y ocultar guardar
    btnActualizar.classList.toggle("d-none");
    btnGuardar.classList.toggle("d-none");

    // Evitar múltiples listeners duplicados
    let nuevoBtnActualizar = btnActualizar.cloneNode(true);
    btnActualizar.parentNode.replaceChild(nuevoBtnActualizar, btnActualizar);
    btnActualizar = nuevoBtnActualizar;

    // Agregar evento al botón de actualizar
    btnActualizar.addEventListener("click", function () {
        pedidos[pos].cliente = clienteInput.value;
        pedidos[pos].producto = productoInput.value;
        pedidos[pos].precio = precioInput.value;
        pedidos[pos].imagen = imagenInput.value;
        pedidos[pos].observacion = observacionInput.value;

        // Guardar los datos editados en localStorage
        localStorage.setItem(listadoPedidos, JSON.stringify(pedidos));
        alert("El pedido fue actualizado con éxito");

        clienteInput.value = "";
        productoInput.value = "";
        precioInput.value = "";
        imagenInput.value = "";
        observacionInput.value = "";

        btnActualizar.classList.toggle("d-none");
        btnGuardar.classList.toggle("d-none");

        borrarTabla();
        mostrarDatos();
    });
}

// mostrar los datos al recargar la pagina
d.addEventListener("DOMContentLoaded", function () {
    borrarTabla();
    mostrarDatos();
});


// Barra buscadora
let buscadorInput = d.querySelector("#buscador");
buscadorInput.style.border = "1px solid black";

buscadorInput.addEventListener("input", function () {
    let texto = buscadorInput.value.toLowerCase();
    let filas = d.querySelectorAll(".table tbody tr");

    filas.forEach(fila => {
        let cliente = fila.children[1].textContent.toLowerCase();
        let producto = fila.children[2].textContent.toLowerCase();
        if (cliente.includes(texto) || producto.includes(texto)) {
            fila.style.display = "";
        } else {
            fila.style.display = "none";
        }
    });
});


//Descargar archivo en PDF
document.querySelector("#btnPDF").addEventListener("click", () => {
    const tabla = document.querySelector("#tablaPedidos");

//////////////////////////
    setTimeout(() => {
        html2pdf().from(tabla).save();
    }, 100);
});



