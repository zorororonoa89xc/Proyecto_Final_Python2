// Manejar creación de cliente
document.getElementById("formCliente").addEventListener("submit", async (e) => {
    e.preventDefault();

    const data = {
        id_nit: document.getElementById("idCliente").value,
        nombre: document.getElementById("nombreCliente").value,
        correo: document.getElementById("correoCliente").value,
        telefono: document.getElementById("telefonoCliente").value
    };

    const response = await fetch("/api/clientes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data)
    });

    const result = await response.json();
    alert(result.message);

    e.target.reset(); // Limpiar formulario
});

// Manejar creación de proveedor
document.getElementById("formProveedor").addEventListener("submit", async (e) => {
    e.preventDefault();

    const data = {
        id_nit: document.getElementById("idProveedor").value,
        nombre: document.getElementById("nombreProveedor").value,
        correo: document.getElementById("correoProveedor").value,
        telefono: document.getElementById("telefonoProveedor").value
    };

    const response = await fetch("/api/proveedores", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data)
    });

    const result = await response.json();
    alert(result.message);

    e.target.reset(); // Limpiar formulario
});
