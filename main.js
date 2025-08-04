// --- Lógica de Autenticación y Visibilidad ---
document.addEventListener("DOMContentLoaded", () => {
  const token = localStorage.getItem("authToken");
  const userRole = localStorage.getItem("userRole");
  const username = localStorage.getItem("username");

  if (!token) {
    window.location.href = "login.html";
    return;
  }

  document.getElementById("userInfo").textContent = username;
  document.getElementById("userRole").textContent = userRole;

  // Ajustar visibilidad de elementos según el rol
  setupUIVisibility(userRole);

  // Cargar datos
  cargarClientes();
  cargarAlquileres();
  cargarReparaciones();
  cargarReservas();
  cargarVehiculos();
  // ... llamar a las demás funciones de carga
});

document.getElementById("logoutButton").addEventListener("click", () => {
  localStorage.clear();
  window.location.href = "login.html";
});

function getAuthHeaders() {
  const token = localStorage.getItem("authToken");
  return {
    "Content-Type": "application/json",
    Authorization: `Bearer ${token}`,
  };
}

function handleAuthError(res) {
  if (res.status === 401 || res.status === 403) {
    localStorage.clear();
    window.location.href = "login.html";
    return true;
  }
  return false;
}

function setupUIVisibility(role) {
  // Ocultar todo por defecto
  const sections = [
    "clienteForm",
    "clientesTable",
    "alquilerForm",
    "alquileresTable",
    "reparacionForm",
    "reparacionesTable",
    "reservaForm",
    "reservasTable",
    "vehiculoForm",
    "vehiculosTable",
  ];
  // ... y los botones de reportes y búsqueda
  sections.forEach((section) => {
    document.getElementById(section).style.display = "none";
  });

  // Mostrar secciones según el rol
  if (role === "empleado") {
    // Mostrar Clientes, Alquileres, Reservas
    sections.forEach((section) => {
      if (
        section.includes("cliente") ||
        section.includes("alquiler") ||
        section.includes("reserva")
      ) {
        document.getElementById(section).style.display = "block";
      } else {
        document.getElementById(section).style.display = "none";
      }
    });
  } else if (role === "encargado") {
    // Mostrar Vehículos, Reparaciones
    sections.forEach((section) => {
      if (section.includes("vehiculo") || section.includes("reparacion")) {
        document.getElementById(section).style.display = "block";
      } else {
        document.getElementById(section).style.display = "none";
      }
    });
  } else if (role === "dueño") {
    // Mostrar todo
    sections.forEach((section) => {
      document.getElementById(section).style.display = "block";
    });
  }
}

// =======================
// CRUD CLIENTES (RF01)
// =======================
let editandoCliente = false;
let idEditandoCliente = null;

async function cargarClientes() {
  const res = await fetch("/api/clientes");
  const clientes = await res.json();
  const tbody = document.querySelector("#clientesTable tbody");
  tbody.innerHTML = "";
  if (clientes.length === 0) {
    const tr = document.createElement("tr");
    tr.innerHTML = "<td colspan='8'>No hay clientes registrados</td>";
    tbody.appendChild(tr);
    return;
  }
  clientes.forEach((c) => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${c.id_cliente}</td>
      <td>${c.apellido}</td>
      <td>${c.nombre}</td>
      <td>${c.direccion}</td>
      <td>${c.nro_documento}</td>
      <td>${c.profesion}</td>
      <td>${c.nro_licencia}</td>
      <td>
        <button onclick="editarCliente('${c._id}')">Editar</button>
        <button onclick="eliminarCliente('${c._id}')">Eliminar</button>
      </td>
    `;
    tbody.appendChild(tr);
  });
}

document.getElementById("clienteForm").onsubmit = async function (e) {
  e.preventDefault();
  const cliente = {
    id_cliente: document.getElementById("cliente_id_cliente").value,
    apellido: document.getElementById("cliente_apellido").value,
    nombre: document.getElementById("cliente_nombre").value,
    direccion: document.getElementById("cliente_direccion").value,
    nro_documento: document.getElementById("cliente_nro_documento").value,
    profesion: document.getElementById("cliente_profesion").value,
    nro_licencia: document.getElementById("cliente_nro_licencia").value,
  };

  if (editandoCliente) {
    await fetch(`/api/clientes/${idEditandoCliente}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(cliente),
    });
    editandoCliente = false;
    idEditandoCliente = null;
    document.getElementById("cancelarEdicionCliente").style.display = "none";
  } else {
    await fetch("/api/clientes", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(cliente),
    });
  }
  this.reset();
  cargarClientes();
};

window.editarCliente = async function (id) {
  const res = await fetch(`/api/clientes/${id}`);
  const c = await res.json();
  document.getElementById("cliente_id_cliente").value = c.id_cliente;
  document.getElementById("cliente_apellido").value = c.apellido;
  document.getElementById("cliente_nombre").value = c.nombre;
  document.getElementById("cliente_direccion").value = c.direccion;
  document.getElementById("cliente_nro_documento").value = c.nro_documento;
  document.getElementById("cliente_profesion").value = c.profesion;
  document.getElementById("cliente_nro_licencia").value = c.nro_licencia;
  editandoCliente = true;
  idEditandoCliente = id;
  document.getElementById("cancelarEdicionCliente").style.display = "inline";
};

window.eliminarCliente = async function (id) {
  if (confirm("¿Seguro que deseas eliminar este cliente?")) {
    await fetch(`/api/clientes/${id}`, { method: "DELETE" });
    cargarClientes();
  }
};

document.getElementById("cancelarEdicionCliente").onclick = function () {
  editandoCliente = false;
  idEditandoCliente = null;
  document.getElementById("clienteForm").reset();
  this.style.display = "none";
};

// =======================
// CRUD ALQUILERES (RF05, RF08, RF09)
// =======================
let editandoAlquiler = false;
let idEditandoAlquiler = null;

async function cargarAlquileres() {
  const res = await fetch("/api/alquileres");
  const alquileres = await res.json();
  const tbody = document.querySelector("#alquileresTable tbody");
  tbody.innerHTML = "";
  if (alquileres.length === 0) {
    const tr = document.createElement("tr");
    tr.innerHTML = "<td colspan='10'>No hay alquileres registrados</td>";
    tbody.appendChild(tr);
    return;
  }
  alquileres.forEach((a) => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${a.id_alquiler}</td>
      <td>${a.id_cliente}</td>
      <td>${a.id_vehiculo}</td>
      <td>${a.fecha_renta ? a.fecha_renta.substring(0, 10) : ""}</td>
      <td>${a.dias_renta}</td>
      <td>${a.kilometraje_inicio}</td>
      <td>${a.kilometraje_fin || ""}</td>
      <td>${a.tanque_lleno ? "Sí" : "No"}</td>
      <td>${a.estado_devolucion || ""}</td>
      <td>
        <button onclick="editarAlquiler('${a._id}')">Editar/Devolución</button>
        <button onclick="eliminarAlquiler('${a._id}')">Eliminar</button>
      </td>
    `;
    tbody.appendChild(tr);
  });
}

document.getElementById("alquilerForm").onsubmit = async function (e) {
  e.preventDefault();
  const alquiler = {
    id_alquiler: document.getElementById("alquiler_id_alquiler").value,
    id_cliente: document.getElementById("alquiler_id_cliente").value,
    id_vehiculo: document.getElementById("alquiler_id_vehiculo").value,
    fecha_renta: document.getElementById("alquiler_fecha_renta").value,
    dias_renta: document.getElementById("alquiler_dias_renta").value,
    kilometraje_inicio: document.getElementById("alquiler_kilometraje_inicio")
      .value,
    kilometraje_fin: document.getElementById("alquiler_kilometraje_fin").value,
    tanque_lleno:
      document.getElementById("alquiler_tanque_lleno").value === "true",
    estado_devolucion: document.getElementById("alquiler_estado_devolucion")
      .value,
  };

  // RF08: Alerta sobre vehículos que se devuelven en mal estado.
  if (
    editandoAlquiler &&
    alquiler.estado_devolucion &&
    alquiler.estado_devolucion.toLowerCase().includes("mal")
  ) {
    alert("ALERTA: El vehículo se está devolviendo en mal estado.");
  }

  if (editandoAlquiler) {
    await fetch(`/api/alquileres/${idEditandoAlquiler}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(alquiler),
    });
    editandoAlquiler = false;
    idEditandoAlquiler = null;
    document.getElementById("cancelarEdicionAlquiler").style.display = "none";
  } else {
    await fetch("/api/alquileres", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(alquiler),
    });
  }
  this.reset();
  cargarAlquileres();
};

window.editarAlquiler = async function (id) {
  const res = await fetch(`/api/alquileres/${id}`);
  const a = await res.json();
  document.getElementById("alquiler_id_alquiler").value = a.id_alquiler;
  document.getElementById("alquiler_id_cliente").value = a.id_cliente;
  document.getElementById("alquiler_id_vehiculo").value = a.id_vehiculo;
  document.getElementById("alquiler_fecha_renta").value = a.fecha_renta
    ? a.fecha_renta.substring(0, 10)
    : "";
  document.getElementById("alquiler_dias_renta").value = a.dias_renta;
  document.getElementById("alquiler_kilometraje_inicio").value =
    a.kilometraje_inicio;
  document.getElementById("alquiler_kilometraje_fin").value =
    a.kilometraje_fin || "";
  document.getElementById("alquiler_tanque_lleno").value = a.tanque_lleno
    ? "true"
    : "false";
  document.getElementById("alquiler_estado_devolucion").value =
    a.estado_devolucion || "";
  editandoAlquiler = true;
  idEditandoAlquiler = id;
  document.getElementById("cancelarEdicionAlquiler").style.display = "inline";
};

window.eliminarAlquiler = async function (id) {
  if (confirm("¿Seguro que deseas eliminar este alquiler?")) {
    await fetch(`/api/alquileres/${id}`, { method: "DELETE" });
    cargarAlquileres();
  }
};

document.getElementById("cancelarEdicionAlquiler").onclick = function () {
  editandoAlquiler = false;
  idEditandoAlquiler = null;
  document.getElementById("alquilerForm").reset();
  this.style.display = "none";
};

// =======================
// CRUD REPARACIONES (RF03, RF04)
// =======================
let editandoReparacion = false;
let idEditandoReparacion = null;

async function cargarReparaciones(query = "") {
  const res = await fetch(`/api/reparaciones${query}`);
  const reparaciones = await res.json();
  const tbody = document.querySelector("#reparacionesTable tbody");
  tbody.innerHTML = "";
  if (reparaciones.length === 0) {
    const tr = document.createElement("tr");
    tr.innerHTML = "<td colspan='7'>No hay reparaciones registradas</td>";
    tbody.appendChild(tr);
    return;
  }
  reparaciones.forEach((r) => {
    const tr = document.createElement("tr");
    // RF03: No se eliminan las reparaciones, se quita el botón.
    tr.innerHTML = `
      <td>${r.id_reparacion}</td>
      <td>${r.id_vehiculo}</td>
      <td>${r.fecha ? r.fecha.substring(0, 10) : ""}</td>
      <td>${r.motivo}</td>
      <td>${r.costo}</td>
      <td>${r.dias_fuera_servicio}</td>
      <td>
        <button onclick="editarReparacion('${r._id}')">Editar</button>
      </td>
    `;
    tbody.appendChild(tr);
  });
}

document.getElementById("reparacionForm").onsubmit = async function (e) {
  e.preventDefault();
  const reparacion = {
    id_reparacion: document.getElementById("reparacion_id_reparacion").value,
    id_vehiculo: document.getElementById("reparacion_id_vehiculo").value,
    fecha: document.getElementById("reparacion_fecha").value,
    motivo: document.getElementById("reparacion_motivo").value,
    costo: document.getElementById("reparacion_costo").value,
    dias_fuera_servicio: document.getElementById(
      "reparacion_dias_fuera_servicio"
    ).value,
  };

  if (editandoReparacion) {
    await fetch(`/api/reparaciones/${idEditandoReparacion}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(reparacion),
    });
    editandoReparacion = false;
    idEditandoReparacion = null;
    document.getElementById("cancelarEdicionReparacion").style.display = "none";
  } else {
    await fetch("/api/reparaciones", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(reparacion),
    });
  }
  this.reset();
  cargarReparaciones();
};

window.editarReparacion = async function (id) {
  const res = await fetch(`/api/reparaciones/${id}`);
  const r = await res.json();
  document.getElementById("reparacion_id_reparacion").value = r.id_reparacion;
  document.getElementById("reparacion_id_vehiculo").value = r.id_vehiculo;
  document.getElementById("reparacion_fecha").value = r.fecha
    ? r.fecha.substring(0, 10)
    : "";
  document.getElementById("reparacion_motivo").value = r.motivo;
  document.getElementById("reparacion_costo").value = r.costo;
  document.getElementById("reparacion_dias_fuera_servicio").value =
    r.dias_fuera_servicio;
  editandoReparacion = true;
  idEditandoReparacion = id;
  document.getElementById("cancelarEdicionReparacion").style.display = "inline";
};

// RF03: Función eliminarReparacion eliminada.

document.getElementById("cancelarEdicionReparacion").onclick = function () {
  editandoReparacion = false;
  idEditandoReparacion = null;
  document.getElementById("reparacionForm").reset();
  this.style.display = "none";
};

// RF04: Consultar reparaciones por período y monto
document.getElementById("reparacionesSearchForm").onsubmit = function (e) {
  e.preventDefault();
  const fechaInicio = document.getElementById("search_fecha_inicio").value;
  const fechaFin = document.getElementById("search_fecha_fin").value;
  const monto = document.getElementById("search_monto").value;
  let query = "?";
  if (fechaInicio) query += `fechaInicio=${fechaInicio}&`;
  if (fechaFin) query += `fechaFin=${fechaFin}&`;
  if (monto) query += `monto=${monto}&`;
  cargarReparaciones(query.slice(0, -1));
};

document.getElementById("resetReparaciones").onclick = function () {
  document.getElementById("reparacionesSearchForm").reset();
  cargarReparaciones();
};

// =======================
// CRUD RESERVAS
// =======================
// (Código sin cambios)
let editandoReserva = false;
let idEditandoReserva = null;

async function cargarReservas() {
  const res = await fetch("/api/reservas");
  const reservas = await res.json();
  const tbody = document.querySelector("#reservasTable tbody");
  tbody.innerHTML = "";
  if (reservas.length === 0) {
    const tr = document.createElement("tr");
    tr.innerHTML = "<td colspan='7'>No hay reservas registradas</td>";
    tbody.appendChild(tr);
    return;
  }
  reservas.forEach((r) => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${r.id_reserva}</td>
      <td>${r.id_cliente}</td>
      <td>${r.id_vehiculo}</td>
      <td>${r.fecha_reserva ? r.fecha_reserva.substring(0, 10) : ""}</td>
      <td>${r.dias_renta}</td>
      <td>${r.estado_reserva}</td>
      <td>
        <button onclick="editarReserva('${r._id}')">Editar</button>
        <button onclick="eliminarReserva('${r._id}')">Eliminar</button>
      </td>
    `;
    tbody.appendChild(tr);
  });
}

document.getElementById("reservaForm").onsubmit = async function (e) {
  e.preventDefault();
  const reserva = {
    id_reserva: document.getElementById("reserva_id_reserva").value,
    id_cliente: document.getElementById("reserva_id_cliente").value,
    id_vehiculo: document.getElementById("reserva_id_vehiculo").value,
    fecha_reserva: document.getElementById("reserva_fecha_reserva").value,
    dias_renta: document.getElementById("reserva_dias_renta").value,
    estado_reserva: document.getElementById("reserva_estado_reserva").value,
  };

  if (editandoReserva) {
    await fetch(`/api/reservas/${idEditandoReserva}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(reserva),
    });
    editandoReserva = false;
    idEditandoReserva = null;
    document.getElementById("cancelarEdicionReserva").style.display = "none";
  } else {
    await fetch("/api/reservas", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(reserva),
    });
  }
  this.reset();
  cargarReservas();
};

window.editarReserva = async function (id) {
  const res = await fetch(`/api/reservas/${id}`);
  const r = await res.json();
  document.getElementById("reserva_id_reserva").value = r.id_reserva;
  document.getElementById("reserva_id_cliente").value = r.id_cliente;
  document.getElementById("reserva_id_vehiculo").value = r.id_vehiculo;
  document.getElementById("reserva_fecha_reserva").value = r.fecha_reserva
    ? r.fecha_reserva.substring(0, 10)
    : "";
  document.getElementById("reserva_dias_renta").value = r.dias_renta;
  document.getElementById("reserva_estado_reserva").value = r.estado_reserva;
  editandoReserva = true;
  idEditandoReserva = id;
  document.getElementById("cancelarEdicionReserva").style.display = "inline";
};

window.eliminarReserva = async function (id) {
  if (confirm("¿Seguro que deseas eliminar esta reserva?")) {
    await fetch(`/api/reservas/${id}`, { method: "DELETE" });
    cargarReservas();
  }
};

document.getElementById("cancelarEdicionReserva").onclick = function () {
  editandoReserva = false;
  idEditandoReserva = null;
  document.getElementById("reservaForm").reset();
  this.style.display = "none";
};

// =======================
// CRUD VEHICULOS (RF02, RF07)
// =======================
let editandoVehiculo = false;
let idEditandoVehiculo = null;

async function cargarVehiculos(query = "") {
  const res = await fetch(`/api/vehiculos${query}`);
  const vehiculos = await res.json();
  const tbody = document.querySelector("#vehiculosTable tbody");
  tbody.innerHTML = "";
  if (vehiculos.length === 0) {
    const tr = document.createElement("tr");
    tr.innerHTML = "<td colspan='7'>No hay vehículos registrados</td>";
    tbody.appendChild(tr);
    return;
  }
  vehiculos.forEach((v) => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${v.id_vehiculo}</td>
      <td>${v.codigo}</td>
      <td>${v.descripcion}</td>
      <td>${v.marca}</td>
      <td>${v.modelo}</td>
      <td>${v.estado}</td>
      <td>
        <button onclick="editarVehiculo('${v._id}')">Editar</button>
        <button onclick="eliminarVehiculo('${v._id}')">Eliminar</button>
      </td>
    `;
    tbody.appendChild(tr);
  });
}

document.getElementById("vehiculoForm").onsubmit = async function (e) {
  e.preventDefault();
  const vehiculo = {
    id_vehiculo: document.getElementById("vehiculo_id_vehiculo").value,
    codigo: document.getElementById("vehiculo_codigo").value,
    descripcion: document.getElementById("vehiculo_descripcion").value,
    marca: document.getElementById("vehiculo_marca").value,
    modelo: document.getElementById("vehiculo_modelo").value,
    estado: document.getElementById("vehiculo_estado").value,
  };

  if (editandoVehiculo) {
    await fetch(`/api/vehiculos/${idEditandoVehiculo}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(vehiculo),
    });
    editandoVehiculo = false;
    idEditandoVehiculo = null;
    document.getElementById("cancelarEdicionVehiculo").style.display = "none";
  } else {
    await fetch("/api/vehiculos", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(vehiculo),
    });
  }
  this.reset();
  cargarVehiculos();
};

window.editarVehiculo = async function (id) {
  const res = await fetch(`/api/vehiculos/${id}`);
  const v = await res.json();
  document.getElementById("vehiculo_id_vehiculo").value = v.id_vehiculo;
  document.getElementById("vehiculo_codigo").value = v.codigo;
  document.getElementById("vehiculo_descripcion").value = v.descripcion;
  document.getElementById("vehiculo_marca").value = v.marca;
  document.getElementById("vehiculo_modelo").value = v.modelo;
  document.getElementById("vehiculo_estado").value = v.estado;
  editandoVehiculo = true;
  idEditandoVehiculo = id;
  document.getElementById("cancelarEdicionVehiculo").style.display = "inline";
};

window.eliminarVehiculo = async function (id) {
  if (confirm("¿Seguro que deseas eliminar este vehículo?")) {
    await fetch(`/api/vehiculos/${id}`, { method: "DELETE" });
    cargarVehiculos();
  }
};

document.getElementById("cancelarEdicionVehiculo").onclick = function () {
  editandoVehiculo = false;
  idEditandoVehiculo = null;
  document.getElementById("vehiculoForm").reset();
  this.style.display = "none";
};

// RF07: Búsqueda de un vehículo disponible
document.getElementById("buscarDisponibles").onclick = function () {
  cargarVehiculos("?estado=disponible");
};

document.getElementById("resetVehiculos").onclick = function () {
  cargarVehiculos();
};

// =======================
// REPORTES
// =======================
document.getElementById("consultarMasRentados").onclick = async function () {
  const res = await fetch("/api/reportes/mas-rentados-total"); // Asume este nuevo endpoint en el backend
  const data = await res.json();
  const tbody = document.querySelector("#masRentadosTable tbody");
  tbody.innerHTML = "";
  if (data.length === 0) {
    const tr = document.createElement("tr");
    tr.innerHTML = "<td colspan='4'>No hay datos de alquileres.</td>";
    tbody.appendChild(tr);
    return;
  }
  data.forEach((item) => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${item.id_vehiculo}</td>
      <td>${item.marca}</td>
      <td>${item.modelo}</td>
      <td>${item.total_rentas}</td>
    `;
    tbody.appendChild(tr);
  });
};

// =======================
// Cargar todas las tablas al iniciar
// =======================
window.onload = () => {
  cargarClientes();
  cargarAlquileres();
  cargarReparaciones();
  cargarReservas();
  cargarVehiculos();
};
