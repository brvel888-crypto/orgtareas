/* ==========================================================
   TaskFlow - Organizador de Tareas y Progreso Diario
   JavaScript puro (Vanilla JS)
   ========================================================== */

// Se ejecuta cuando el HTML está completamente cargado
document.addEventListener("DOMContentLoaded", () => {

  // ===== 1. Constantes y estado de la aplicación =====
  const CLAVE_TAREAS = "taskflow_tareas"; // Clave en localStorage para las tareas
  const CLAVE_TEMA = "taskflow_tema";     // Clave en localStorage para el tema

  let tareas = cargarTareas();      // Arreglo con todas las tareas
  let filtroEstado = "todas";       // todas | pendientes | completadas
  let filtroCategoria = "todas";    // todas | Estudio | Personal | Proyecto | Hogar

  // ===== 2. Referencias a elementos del DOM =====
  const formTarea = document.getElementById("formTarea");
  const inputTitulo = document.getElementById("tituloTarea");
  const selectCategoria = document.getElementById("categoriaTarea");
  const selectPrioridad = document.getElementById("prioridadTarea");
  const mensajeError = document.getElementById("mensajeError");
  const listaTareas = document.getElementById("listaTareas");
  const listaVacia = document.getElementById("listaVacia");
  const botonesFiltro = document.querySelectorAll(".filtro");
  const selectFiltroCategoria = document.getElementById("filtroCategoria");
  const btnLimpiar = document.getElementById("btnLimpiar");
  const btnTema = document.getElementById("btnTema");
  const menuToggle = document.getElementById("menuToggle");
  const navMenu = document.getElementById("navMenu");
  const enlacesNav = document.querySelectorAll(".nav__link");

  // ===== 3. Persistencia con localStorage =====

  // Lee las tareas guardadas; si no hay o hay un error, devuelve un arreglo vacío
  function cargarTareas() {
    try {
      const datos = JSON.parse(localStorage.getItem(CLAVE_TAREAS));
      return Array.isArray(datos) ? datos : [];
    } catch (error) {
      return [];
    }
  }

  // Guarda el arreglo de tareas como texto JSON
  function guardarTareas() {
    localStorage.setItem(CLAVE_TAREAS, JSON.stringify(tareas));
  }

  // ===== 4. Gestión de tareas =====

  // Agrega una nueva tarea al arreglo
  function agregarTarea(titulo, categoria, prioridad) {
    const nuevaTarea = {
      id: Date.now(),          // ID único basado en la fecha actual
      titulo: titulo,
      categoria: categoria,
      prioridad: prioridad,
      completada: false
    };
    tareas.unshift(nuevaTarea); // Las más recientes aparecen primero
    actualizarApp();
  }

  // Cambia el estado de una tarea entre completada y pendiente
  function alternarTarea(id) {
    tareas = tareas.map((tarea) =>
      tarea.id === id ? { ...tarea, completada: !tarea.completada } : tarea
    );
    actualizarApp();
  }

  // Elimina una tarea por su ID
  function eliminarTarea(id) {
    tareas = tareas.filter((tarea) => tarea.id !== id);
    actualizarApp();
  }

  // Elimina todas las tareas completadas (con confirmación)
  function limpiarCompletadas() {
    const hayCompletadas = tareas.some((tarea) => tarea.completada);
    if (!hayCompletadas) {
      alert("No hay tareas completadas para limpiar.");
      return;
    }
    if (confirm("¿Deseas eliminar todas las tareas completadas?")) {
      tareas = tareas.filter((tarea) => !tarea.completada);
      actualizarApp();
    }
  }

  // ===== 5. Filtros =====

  // Devuelve solo las tareas que cumplen con ambos filtros
  function obtenerTareasFiltradas() {
    return tareas.filter((tarea) => {
      const cumpleEstado =
        filtroEstado === "todas" ||
        (filtroEstado === "pendientes" && !tarea.completada) ||
        (filtroEstado === "completadas" && tarea.completada);

      const cumpleCategoria =
        filtroCategoria === "todas" || tarea.categoria === filtroCategoria;

      return cumpleEstado && cumpleCategoria;
    });
  }

  // ===== 6. Renderizado (dibujar en pantalla) =====

  // Crea el elemento <li> de una tarea
  function crearElementoTarea(tarea) {
    const li = document.createElement("li");
    li.className = `tarea tarea--${tarea.prioridad.toLowerCase()}`;
    if (tarea.completada) li.classList.add("completada");
    li.dataset.id = tarea.id;

    // Casilla para marcar como completada
    const check = document.createElement("input");
    check.type = "checkbox";
    check.className = "tarea__check";
    check.checked = tarea.completada;
    check.setAttribute("aria-label", `Marcar "${tarea.titulo}" como completada`);

    // Contenido: título y etiquetas
    const contenido = document.createElement("div");
    contenido.className = "tarea__contenido";

    const titulo = document.createElement("span");
    titulo.className = "tarea__titulo";
    titulo.textContent = tarea.titulo; // textContent evita inyección de HTML

    const etiquetas = document.createElement("div");
    etiquetas.className = "tarea__etiquetas";
    etiquetas.innerHTML = `
      <span class="etiqueta">📁 ${tarea.categoria}</span>
      <span class="etiqueta">⚡ ${tarea.prioridad}</span>
    `;

    contenido.append(titulo, etiquetas);

    // Botón para eliminar
    const btnEliminar = document.createElement("button");
    btnEliminar.className = "tarea__eliminar";
    btnEliminar.textContent = "🗑️";
    btnEliminar.setAttribute("aria-label", `Eliminar "${tarea.titulo}"`);

    li.append(check, contenido, btnEliminar);
    return li;
  }

  // Dibuja la lista de tareas según los filtros activos
  function renderizarTareas() {
    listaTareas.innerHTML = "";
    const filtradas = obtenerTareasFiltradas();

    filtradas.forEach((tarea) => {
      listaTareas.appendChild(crearElementoTarea(tarea));
    });

    // Muestra el mensaje si no hay tareas visibles
    listaVacia.style.display = filtradas.length === 0 ? "block" : "none";
  }

  // Actualiza contadores y barra de progreso
  function actualizarProgreso() {
    const total = tareas.length;
    const completadas = tareas.filter((tarea) => tarea.completada).length;
    const pendientes = total - completadas;
    const porcentaje = total === 0 ? 0 : Math.round((completadas / total) * 100);

    document.getElementById("totalTareas").textContent = total;
    document.getElementById("tareasCompletadas").textContent = completadas;
    document.getElementById("tareasPendientes").textContent = pendientes;
    document.getElementById("porcentaje").textContent = `${porcentaje}%`;
    document.getElementById("barraProgreso").style.width = `${porcentaje}%`;
    document.getElementById("barraContenedor").setAttribute("aria-valuenow", porcentaje);
  }

  // Función central: guarda y vuelve a dibujar todo
  function actualizarApp() {
    guardarTareas();
    renderizarTareas();
    actualizarProgreso();
  }

  // ===== 7. Validación del formulario =====

  function mostrarError(mensaje) {
    mensajeError.textContent = mensaje;
    inputTitulo.classList.add("invalido");
    inputTitulo.focus();
  }

  function limpiarError() {
    mensajeError.textContent = "";
    inputTitulo.classList.remove("invalido");
  }

  // ===== 8. Modo claro / oscuro =====

  function aplicarTema(tema) {
    const esOscuro = tema === "oscuro";
    document.body.classList.toggle("oscuro", esOscuro);
    btnTema.textContent = esOscuro ? "☀️" : "🌙";
  }

  // ===== 9. Navegación entre secciones =====

  function mostrarSeccion(idSeccion) {
    // Si el ID no existe, regresa a inicio
    const seccionDestino = document.getElementById(idSeccion) ? idSeccion : "inicio";

    document.querySelectorAll(".seccion").forEach((seccion) => {
      seccion.classList.toggle("activa", seccion.id === seccionDestino);
    });

    enlacesNav.forEach((enlace) => {
      enlace.classList.toggle("activo", enlace.dataset.seccion === seccionDestino);
    });

    // Cierra el menú móvil después de navegar
    navMenu.classList.remove("abierto");
    menuToggle.setAttribute("aria-expanded", "false");
  }

  // ===== 10. Eventos =====

  // Envío del formulario
  formTarea.addEventListener("submit", (evento) => {
    evento.preventDefault(); // Evita que la página se recargue
    const titulo = inputTitulo.value.trim();

    if (titulo === "") {
      mostrarError("⚠️ El título no puede estar vacío.");
      return;
    }
    if (titulo.length < 3) {
      mostrarError("⚠️ El título debe tener al menos 3 caracteres.");
      return;
    }

    agregarTarea(titulo, selectCategoria.value, selectPrioridad.value);
    limpiarError();
    formTarea.reset();
    selectPrioridad.value = "Media";
    inputTitulo.focus();
  });

  // Quita el error mientras el usuario escribe
  inputTitulo.addEventListener("input", limpiarError);

  // Delegación de eventos: un solo listener para toda la lista
  listaTareas.addEventListener("click", (evento) => {
    const li = evento.target.closest(".tarea");
    if (!li) return;
    const id = Number(li.dataset.id);

    if (evento.target.classList.contains("tarea__check")) {
      alternarTarea(id);
    } else if (evento.target.classList.contains("tarea__eliminar")) {
      eliminarTarea(id);
    }
  });

  // Filtros por estado
  botonesFiltro.forEach((boton) => {
    boton.addEventListener("click", () => {
      botonesFiltro.forEach((b) => b.classList.remove("activo"));
      boton.classList.add("activo");
      filtroEstado = boton.dataset.filtro;
      renderizarTareas();
    });
  });

  // Filtro por categoría
  selectFiltroCategoria.addEventListener("change", () => {
    filtroCategoria = selectFiltroCategoria.value;
    renderizarTareas();
  });

  // Limpiar completadas
  btnLimpiar.addEventListener("click", limpiarCompletadas);

  // Cambiar tema y guardarlo
  btnTema.addEventListener("click", () => {
    const nuevoTema = document.body.classList.contains("oscuro") ? "claro" : "oscuro";
    aplicarTema(nuevoTema);
    localStorage.setItem(CLAVE_TEMA, nuevoTema);
  });

  // Abrir/cerrar menú en móvil
  menuToggle.addEventListener("click", () => {
    const abierto = navMenu.classList.toggle("abierto");
    menuToggle.setAttribute("aria-expanded", String(abierto));
  });

  // Navegación por hash (#inicio, #como-funciona, #acerca)
  window.addEventListener("hashchange", () => {
    mostrarSeccion(location.hash.slice(1));
  });

  // ===== 11. Inicialización =====
  aplicarTema(localStorage.getItem(CLAVE_TEMA) || "claro");
  mostrarSeccion(location.hash.slice(1) || "inicio");
  document.getElementById("anio").textContent = new Date().getFullYear();
  renderizarTareas();
  actualizarProgreso();
});
