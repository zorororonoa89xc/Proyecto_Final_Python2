const formBuscar = document.getElementById("formBuscarCliente");
const tabla = document.getElementById("tablaClientes");

formBuscar.addEventListener("submit", async (e) => {
    e.preventDefault();
    const criterio = document.getElementById("criterioCliente").value.trim();

    if (!criterio) {
        alert("Ingresa un ID/NIT, nombre, correo o teléfono para buscar.");
        return;
    }

    const response = await fetch(`/api/clientes`);
    const data = await response.json();

    // Filtrar coincidencias
    const resultados = data.filter(c =>
        c.id_nit.includes(criterio) ||
        c.nombre.toLowerCase().includes(criterio.toLowerCase()) ||
        c.correo.toLowerCase().includes(criterio.toLowerCase()) ||
        c.telefono.includes(criterio)
    );

    mostrarResultados(resultados);
});

function mostrarResultados(clientes) {
    tabla.innerHTML = "";

    if (clientes.length === 0) {
        tabla.innerHTML = "<tr><td colspan='6'>No se encontraron resultados</td></tr>";
        return;
    }

    clientes.forEach(c => {
        const fila = `
            <tr>
                <td>${c.id_nit}</td>
                <td>${c.nombre}</td>
                <td>${c.correo}</td>
                <td>${c.telefono}</td>
                <td><button onclick="actualizarCliente('${c.id_nit}')">Actualizar</button></td>
                <td><button onclick="eliminarCliente('${c.id_nit}')">Eliminar</button></td>
            </tr>`;
        tabla.innerHTML += fila;
    });
}

async function eliminarCliente(id_nit) {
    if (!confirm("¿Seguro que deseas eliminar este cliente?")) return;

    const response = await fetch(`/api/clientes/${id_nit}`, { method: "DELETE" });
    const result = await response.json();
    alert(result.message);
    location.reload();
}

async function actualizarCliente(id_nit) {
    const nombre = prompt("Nuevo nombre:");
    const correo = prompt("Nuevo correo:");
    const telefono = prompt("Nuevo teléfono:");

    if (nombre && correo && telefono) {
        const response = await fetch(`/api/clientes/${id_nit}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ nombre, correo, telefono })
        });
        const result = await response.json();
        alert(result.message);
        location.reload();
    }
}

document.getElementById("listarTodosClientes").addEventListener("click", async () => {
    const response = await fetch(`/api/clientes`);
    const data = await response.json();
    mostrarResultados(data);
});