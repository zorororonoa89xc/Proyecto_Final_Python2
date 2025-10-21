const formBuscar = document.getElementById("formBuscarProveedor");
const tabla = document.getElementById("tablaProveedores");

formBuscar.addEventListener("submit", async (e) => {
    e.preventDefault();
    const criterio = document.getElementById("criterioProveedor").value.trim();

    if (!criterio) {
        alert("Ingresa un ID/NIT, nombre, correo o teléfono para buscar.");
        return;
    }

    const response = await fetch(`/api/proveedores`);
    const data = await response.json();

    const resultados = data.filter(p =>
        p.id_nit.includes(criterio) ||
        p.nombre.toLowerCase().includes(criterio.toLowerCase()) ||
        p.correo.toLowerCase().includes(criterio.toLowerCase()) ||
        p.telefono.includes(criterio)
    );

    mostrarResultados(resultados);
});

function mostrarResultados(proveedores) {
    tabla.innerHTML = "";

    if (proveedores.length === 0) {
        tabla.innerHTML = "<tr><td colspan='6'>No se encontraron resultados</td></tr>";
        return;
    }

    proveedores.forEach(p => {
        const fila = `
            <tr>
                <td>${p.id_nit}</td>
                <td>${p.nombre}</td>
                <td>${p.correo}</td>
                <td>${p.telefono}</td>
                <td><button onclick="actualizarProveedor('${p.id_nit}')">Actualizar</button></td>
                <td><button onclick="eliminarProveedor('${p.id_nit}')">Eliminar</button></td>
            </tr>`;
        tabla.innerHTML += fila;
    });
}

async function eliminarProveedor(id_nit) {
    if (!confirm("¿Seguro que deseas eliminar este proveedor?")) return;

    const response = await fetch(`/api/proveedores/${id_nit}`, { method: "DELETE" });
    const result = await response.json();
    alert(result.message);
    location.reload();
}

async function actualizarProveedor(id_nit) {
    const nombre = prompt("Nuevo nombre:");
    const correo = prompt("Nuevo correo:");
    const telefono = prompt("Nuevo teléfono:");

    if (nombre && correo && telefono) {
        const response = await fetch(`/api/proveedores/${id_nit}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ nombre, correo, telefono })
        });
        const result = await response.json();
        alert(result.message);
        location.reload();
    }
}

document.getElementById("listarTodosProveedores").addEventListener("click", async () => {
    const response = await fetch(`/api/proveedores`);
    const data = await response.json();
    mostrarResultados(data);
});