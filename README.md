<!DOCTYPE html>
<html lang="es">
<head>
  <!-- Metadatos básicos y vista adaptable a móviles -->
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="description" content="Organizador de tareas y progreso diario hecho con HTML, CSS y JavaScript puro.">
  <title>TaskFlow | Organizador de Tareas</title>
  <link rel="stylesheet" href="css/styles.css">
</head>
<body>

  <!-- ===== Barra de navegación superior ===== -->
  <header class="header">
    <nav class="nav" aria-label="Navegación principal">
      <a href="#inicio" class="nav__logo">✔ TaskFlow</a>

      <!-- Botón hamburguesa (solo visible en móvil) -->
      <button class="nav__toggle" id="menuToggle" aria-label="Abrir menú" aria-expanded="false">☰</button>

      <ul class="nav__menu" id="navMenu">
        <li><a href="#inicio" class="nav__link activo" data-seccion="inicio">Inicio / Gestor</a></li>
        <li><a href="#como-funciona" class="nav__link" data-seccion="como-funciona">Cómo funciona</a></li>
        <li><a href="#acerca" class="nav__link" data-seccion="acerca">Acerca del proyecto</a></li>
        <li>
          <!-- Botón de modo claro/oscuro -->
          <button class="btn-tema" id="btnTema" aria-label="Cambiar tema">🌙</button>
        </li>
      </ul>
    </nav>
  </header>

  <main class="contenedor">

    <!-- ===== SECCIÓN 1: Gestor de tareas ===== -->
    <section id="inicio" class="seccion activa">

      <!-- Panel de progreso -->
      <article class="panel-progreso" aria-label="Resumen de progreso">
        <div class="estadisticas">
          <div class="estadistica">
            <span class="estadistica__numero" id="totalTareas">0</span>
            <span class="estadistica__texto">Totales</span>
          </div>
          <div class="estadistica">
            <span class="estadistica__numero" id="tareasCompletadas">0</span>
            <span class="estadistica__texto">Completadas</span>
          </div>
          <div class="estadistica">
            <span class="estadistica__numero" id="tareasPendientes">0</span>
            <span class="estadistica__texto">Pendientes</span>
          </div>
        </div>

        <div class="progreso">
          <div class="progreso__info">
            <span>Progreso del día</span>
            <strong id="porcentaje">0%</strong>
          </div>
          <div class="progreso__barra" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0" id="barraContenedor">
            <div class="progreso__relleno" id="barraProgreso"></div>
          </div>
        </div>
      </article>

      <div class="gestor">
        <!-- Formulario para agregar tareas -->
        <form class="formulario" id="formTarea" novalidate>
          <h2>Nueva tarea</h2>

          <label for="tituloTarea">Título</label>
          <input type="text" id="tituloTarea" placeholder="Ej. Estudiar para el examen" maxlength="100">
          <p class="mensaje-error" id="mensajeError" aria-live="polite"></p>

          <label for="categoriaTarea">Categoría</label>
          <select id="categoriaTarea">
            <option value="Estudio">Estudio</option>
            <option value="Personal">Personal</option>
            <option value="Proyecto">Proyecto</option>
            <option value="Hogar">Hogar</option>
          </select>

          <label for="prioridadTarea">Prioridad</label>
          <select id="prioridadTarea">
            <option value="Alta">Alta</option>
            <option value="Media" selected>Media</option>
            <option value="Baja">Baja</option>
          </select>

          <button type="submit" class="btn btn--primario">+ Agregar tarea</button>
        </form>

        <!-- Lista y filtros -->
        <div class="lista-contenedor">
          <div class="filtros">
            <div class="filtros__estado" role="group" aria-label="Filtrar por estado">
              <button class="filtro activo" data-filtro="todas">Todas</button>
              <button class="filtro" data-filtro="pendientes">Pendientes</button>
              <button class="filtro" data-filtro="completadas">Completadas</button>
            </div>

            <label for="filtroCategoria" class="sr-only">Filtrar por categoría</label>
            <select id="filtroCategoria">
              <option value="todas">Todas las categorías</option>
              <option value="Estudio">Estudio</option>
              <option value="Personal">Personal</option>
              <option value="Proyecto">Proyecto</option>
              <option value="Hogar">Hogar</option>
            </select>
          </div>

          <!-- Aquí JavaScript inserta las tareas -->
          <ul class="lista-tareas" id="listaTareas"></ul>
          <p class="lista-vacia" id="listaVacia">No hay tareas para mostrar. ¡Agrega una! 🚀</p>

          <button class="btn btn--secundario" id="btnLimpiar">🧹 Limpiar completadas</button>
        </div>
      </div>
    </section>

    <!-- ===== SECCIÓN 2: Guía de uso ===== -->
    <section id="como-funciona" class="seccion">
      <h2>¿Cómo funciona?</h2>
      <div class="tarjetas">
        <article class="tarjeta">
          <span class="tarjeta__icono">📝</span>
          <h3>1. Agrega</h3>
          <p>Escribe el título, elige una categoría y una prioridad, y presiona "Agregar tarea".</p>
        </article>
        <article class="tarjeta">
          <span class="tarjeta__icono">✅</span>
          <h3>2. Completa</h3>
          <p>Marca la casilla de una tarea para completarla. Vuelve a marcarla para dejarla pendiente.</p>
        </article>
        <article class="tarjeta">
          <span class="tarjeta__icono">🔍</span>
          <h3>3. Filtra</h3>
          <p>Usa los filtros por estado y por categoría para enfocarte en lo importante.</p>
        </article>
        <article class="tarjeta">
          <span class="tarjeta__icono">📊</span>
          <h3>4. Avanza</h3>
          <p>Revisa tu barra de progreso. Tus tareas se guardan automáticamente en el navegador.</p>
        </article>
      </div>
    </section>

    <!-- ===== SECCIÓN 3: Acerca del proyecto ===== -->
    <section id="acerca" class="seccion">
      <h2>Acerca del proyecto</h2>
      <article class="tarjeta tarjeta--ancha">
        <p><strong>TaskFlow</strong> es el Proyecto Final de Desarrollo Web: un organizador de tareas ligero, responsivo y sin frameworks.</p>
        <h3>Tecnologías</h3>
        <ul class="lista-tecnologias">
          <li>HTML5 semántico</li>
          <li>CSS3 (Flexbox, Grid, variables CSS)</li>
          <li>JavaScript puro (Vanilla JS)</li>
          <li>localStorage para persistencia</li>
        </ul>
      </article>
    </section>
  </main>

  <footer class="footer">
    <p>© <span id="anio"></span> TaskFlow · Proyecto Final de Desarrollo Web</p>
  </footer>

  <script src="js/app.js"></script>
</body>
</html>
