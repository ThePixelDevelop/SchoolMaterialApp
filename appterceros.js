// Array
const NOTES = [
  "Entregadas las memorias USB a alumnos presentes en el colegio el día 18 de Diembre de 2026."
];

// Arrays con cada objeto de los materiales de clase, debe editarse cada vez que se modifique la carpeta Archivos/
const ARCHIVOS = [
  {
    nombre: "Unidad 1: Libro - Introducción a los Videojuegos",
    imagen: "Archivos/book.gif",
    ruta: "Archivos/guia-unidad1.pdf",
    tipo: "PDF",
    fecha: "2026-11-22",
    descripcion: "Libro de texto de la primera unidad"
  },
  {
    nombre: "Unidad 2: Libro - Creación de videojuegos",
    imagen: "Archivos/book.gif",
    ruta: "Archivos/Tecno3Unidad2DesarrolloGame.pdf",
    tipo: "PDF",
    fecha: "2026-11-22",
    descripcion: "Libro de texto de la segunda unidad"
  },
  {
    nombre: "Actividad escolar 01 - Semana 1",
    imagen: "Archivos/Basecharacter.png",
    ruta: "Archivos/BaseCharacter512px.png",
    tipo: "PNG",
    fecha: "2026-12-08",
    descripcion: "Diseño (frame) del personaje base completamente estático"
  },
  {
    nombre: "Actividad escolar 02 - Semana 1",
    imagen: "Archivos/BaseCharacterParpadea64.gif",
    ruta: "Archivos/PersonajeBaseParpadea.png",
    tipo: "PNG",
    fecha: "2026-11-22",
    descripcion: "Diseño (frames) del personaje parpadeando"
  },
  {
    nombre: "Actividad escolar 03 - Semana 2",
    imagen: "Archivos/BaseCharacterCaminar64.gif",
    ruta: "Archivos/PersonajeBaseCamina.png",
    tipo: "PNG",
    fecha: "2026-11-22",
    descripcion: "Diseño (frames) del personaje caminando"
  },
  {
    nombre: "Actividad escolar 04 - Semana 2",
    imagen: "Archivos/BaseCharacterJump64px.gif",
    ruta: "Archivos/PersonajeBaseSalta.png",
    tipo: "PNG",
    fecha: "2026-11-22",
    descripcion: "Diseño (frames) del personaje saltando"
  },
  {
    nombre: "Actividad escolar 05 - Semana 3",
    imagen: "Archivos/SansSkin64px.png",
    ruta: "Archivos/PersonajeBaseSkin.png",
    tipo: "PNG",
    fecha: "2026-11-22",
    descripcion: "Conjunto de posibles skins para el personaje base"
  },
  {
    nombre: "Video guía 01 'Creando primer juego' - Semana 3",
    imagen: "Archivos/video.gif",
    ruta: "Archivos/juegonuevo.mp4",
    tipo: "MP4",
    fecha: "2026-11-24",
    descripcion: "Video simple e introductorio que explica cómo crear el primer proyecto"
  },
  {
    nombre: "Actividad escolar 06 - Semana 4",
    imagen: "Archivos/JustWater64px.png",
    ruta: "Archivos/Superficies.png",
    tipo: "PNG",
    fecha: "2026-12-02",
    descripcion: "Conjunto de diseños que contiene opciones de superficies para usar dentro del juego"
  },
  {
    nombre: "Video guía 02 'Insertando objetos' - Semana 4",
    imagen: "Archivos/video.gif",
    ruta: "Archivos/Añadeobjetos.mp4",
    tipo: "MP4",
    fecha: "2026-12-09",
    descripcion: "Video introductorio que explica cómo insertar objetos en el proyecto"
  }
];

// Array con las actividades realizadas, aparecen en la segunda vista y en el seguimiento de proceso de los alumnos.
const ACTIVIDADES = [
  "Diseño del personaje base (disponible en el libro) para el videojuego llevando a cabo su diseño estilo pixel art en la app web piskel, el primer archivo debe ser llamado personajebase\"nombredelalumno\" y estar en formato \".piskel\".",
  "Diseño del personaje base hecho en la actividad 1 pero ahora siendo guardado como un archivo imagen \".png\".",
  "Creación de los cuadros de animación para representar el parpadeo del personaje (edición piskel).",
  "Creación de los cuadros de animación para representar el parpadeo del personaje (edición PNG).",
  "Desarrollo de la animación de movimiento para simular que el personaje camina (edición piskel).",
  "Desarrollo de la animación de movimiento para simular que el personaje camina (edición PNG).",
  "Diseño de los cuadros de animación necesarios para representar el salto del personaje (edición piskel).",
  "Diseño de los cuadros de animación necesarios para representar el salto del personaje (edición PNG).",
  "selección de una apariencia (skin) para personalizar al personaje base (edición piskel).",
  "Selección de una apariencia (skin) para personalizar al personaje base (edición PNG).",
  "Creación del primer proyecto de videojuego e inserción de primeros objetos (Personaje base) en el escenario.",
  "Seleccionar y diseñar superficies (suelo y plataforma) que podrán usarse en el escenario del videojuego (dentro de GDevelop).",
  "Mejora del primer proyecto de videojuego (miprimervideojuego) añadiendo las superficies y creando un diseño base estilo super mario bros"
];

// REGISTRO DE ALUMNOS Y ACTIVIDADES COMPLETADAS
// Los nombres de alumnos y el avance de actividades se administra directamente desde este arreglo.
// En "completadas" se debe escribir los índices de las actividades que ya se completaron:
//
// 0 = primera actividad
// 1 = segunda actividad
// 2 = tercera actividad
// Etc...
//
// Ejemplo: completadas: [0, 1, 3]
// significa que completo las actividades 1, 2 y 4.

const ALUMNOS = {
  A: [
    { id: "A01", nombre: "ALVARADO SANTIAGO", completadas: [0,1,2,3], usb: "Entregada" },
    { id: "A02", nombre: "BERMUDEZ NESTOR", completadas: [0,1], usb: "" },
    { id: "A03", nombre: "BLANCO ULISES", completadas: [0,1,2,3,4,5,6,7,8,9,10,11,12], usb: "Entregada" },
    { id: "A04", nombre: "BRICEÑO EMILIANO", completadas: [0,1,2,3,4,5,6,7], usb: "Entregada" },
    { id: "A05", nombre: "BUCK ARIANNE", completadas: [0,1,2,3,4,5,6,7,10], usb: "Entregada" },
    { id: "A06", nombre: "CASTILLO JOSHUA", completadas: [], usb: "" },
    { id: "A07", nombre: "DIOSDADO ARANZA", completadas: [0,2,3,4,5,6,7,11], usb: "Entregada" },
    { id: "A08", nombre: "ESPINOZA LUZ", completadas: [0,1,2,3,4,5,6,7,10,11], usb: "Entregada" },
    { id: "A09", nombre: "FLORES SANTIAGO", completadas: [0,1], usb: "" },
    { id: "A10", nombre: "FUENTES HAZIEL", completadas: [0,1,2,3], usb: "" },
    { id: "A11", nombre: "GALLAGA SAORI", completadas: [2,3,4,5,6,7,10], usb: "Entregada" },
    { id: "A12", nombre: "GARCIA NATHALIA", completadas: [0,1,2,3], usb: "" },
    { id: "A13", nombre: "GONZALEZ VALENTIN", completadas: [0,1,2,3,10], usb: "Entregada" },
    { id: "A14", nombre: "GONZALEZ MONSERRAT", completadas: [0,2,3,4,5,6,7,10,11], usb: "Entregada" },
    { id: "A15", nombre: "HERNANDEZ JOSE", completadas: [0,1,2,3,4,5,6,7,8,9,11], usb: "Entregada" },
    { id: "A16", nombre: "HERNANDEZ MARIA", completadas: [0,1,2,4,10,11], usb: "Entregada" },
    { id: "A17", nombre: "JUAREZ DAVID", completadas: [0,2,3,4,5,6,7,11,12], usb: "Entregada" },
    { id: "A18", nombre: "LEON MAXIMO", completadas: [], usb: "" },
    { id: "A19", nombre: "LEYCEGUI CAROL", completadas: [], usb: "" },
    { id: "A20", nombre: "MACIAS JESUS", completadas: [0,1,2,3,4,5,6,7,8,9,11], usb: "Entregada" },
    { id: "A21", nombre: "MORELES KAROL", completadas: [], usb: "" },
    { id: "A22", nombre: "MUÑOZ VICTOR", completadas: [0,1,2,3,4,5,6,7,10], usb: "Entregado" },
    { id: "A23", nombre: "ORNELAS VICTORIA", completadas: [0,1,2,3], usb: "" },
    { id: "A24", nombre: "ORTEGA BELLA", completadas: [0,1,2,3,4,5,6,7,8,9,10,11,12], usb: "Entregada" },
    { id: "A25", nombre: "ROJAS DOMINIC", completadas: [], usb: "" },
    { id: "A26", nombre: "ROMERO ELIZABETH", completadas: [], usb: "" },
    { id: "A27", nombre: "SOLIS BENJAMIN", completadas: [], usb: "" },
    { id: "A28", nombre: "VIZCAYA IKER", completadas: [0,1,2,3,4,5,6,7,10,11], usb: "Entregada" },
    { id: "A29", nombre: "ZUÑIGA JOSE", completadas: [0,1,2,3,4,5,6,7], usb: "" },
    { id: "A30", nombre: "LEON CARLOS", completadas: [0,1,2,3,4,5,6,7], usb: "" }
  ],

  B: [
    { id: "B01", nombre: "ACOSTA CESAR", completadas: [], usb: "" },
    { id: "B02", nombre: "ALCOCER VIOLETA", completadas: [0,1,2,3,4,5,6,7,10,11,12], usb: "Entregada" },
    { id: "B03", nombre: "CAMACHO EVOLET", completadas: [0,1,2,3,4,5,6,7,8], usb: "Entregada" },
    { id: "B04", nombre: "CAMARILLO VICENTE", completadas: [0,1,2,3,4,5,6,7,10,11,12], usb: "Entregada" },
    { id: "B05", nombre: "CARDENAS JORGE", completadas: [0,1,10,11,12], usb: "Entregada" },
    { id: "B06", nombre: "CARRERA DANNA", completadas: [], usb: "" },
    { id: "B07", nombre: "CELIS JULIAN", completadas: [], usb: "" },
    { id: "B08", nombre: "CORTES MELISSA", completadas: [0,1,2,3,4,5,6,7,8,9,10,11,12], usb: "Entregada" },
    { id: "B09", nombre: "CUEVAS DIANA", completadas: [], usb: "" },
    { id: "B10", nombre: "DELGADO DIEGO", completadas: [0,1,2,3,4,5,6,7,10,11,12], usb: "Entregada" },
    { id: "B11", nombre: "GARCIA DULCE", completadas: [0,1,2,3], usb: "" },
    { id: "B12", nombre: "HERNANDEZ RAFAEL", completadas: [0,1,2,3,4,5,6,7,9,10,11,12], usb: "Entregada" },
    { id: "B13", nombre: "MACIAS SARA", completadas: [], usb: "" },
    { id: "B14", nombre: "MANRIQUEZ LUZ", completadas: [0,1,2,3,4,5,6,7,8,9,10,11,12], usb: "Entregada" },
    { id: "B15", nombre: "MURILLO BRYAN", completadas: [], usb: "" },
    { id: "B16", nombre: "NIEVES ETHAN", completadas: [0,1,2,3,4,5,6,7,10,11,12], usb: "Entregada" },
    { id: "B17", nombre: "OBLEA ANGEL", completadas: [], usb: "" },
    { id: "B18", nombre: "PEREZ WENDY", completadas: [0,2,3,4,5,6,7,8,9,10,11], usb: "Entregada" },
    { id: "B19", nombre: "RAMÍREZ VERONICA", completadas: [2,3,4,5,6,7,8,9,10,11], usb: "Entregada" },
    { id: "B20", nombre: "REYES LUIS", completadas: [0,1,2,3,4,5,6,7,8,9], usb: "Entregada" },
    { id: "B21", nombre: "RIVAS RODRIGO", completadas: [0,1,2,3,4,5,6,7,10,11], usb: "Entregada" },
    { id: "B22", nombre: "RIVAS DANNA", completadas: [], usb: "" },
    { id: "B23", nombre: "RODRIGUEZ ANDREA", completadas: [0,1,2,3,4,5,6,7,8,9,10,11,12], usb: "Entregada" },
    { id: "B24", nombre: "SANCHEZ ANDREA GUADALUPE", completadas: [], usb: "" },
    { id: "B25", nombre: "SANCHEZ CHRISTIAN", completadas: [0,1,4,5,6,7,8,9,10,11], usb: "Entregada" },
    { id: "B26", nombre: "SAUCEDA JUAN", completadas: [2,3,4,5,6,7,8,9,10], usb: "Entregada" },
    { id: "B27", nombre: "SERRATO EMILIANO", completadas: [4,5,6,7,8,9,10], usb: "" },
    { id: "B28", nombre: "VARGAS CAMILA", completadas: [0,1,2,3,4,5,6,7,10,11,12], usb: "Entregada" },
    { id: "B29", nombre: "VEGA TAPIA", completadas: [], usb: "" },
    { id: "B30", nombre: "VENEGAS ROMINA", completadas: [], usb: "" }
  ]
};

const listaEl = document.getElementById("lista-archivos");
const buscadorEl = document.getElementById("buscador");
const listaNotas = document.getElementById("lista-noticias");
const listaActividadesEl = document.getElementById("lista-actividades");
const botonesNavegacion = document.querySelectorAll(".nav-enlace");
const grupoProgresoEl = document.getElementById("grupo-progreso");
const resumenGrupoEl = document.getElementById("resumen-grupo");
const listaProgresoEl = document.getElementById("lista-progreso");

// Vistas dentro de la app
const vistas = {
  notificaciones: document.getElementById("vista-notificacion"),
  materiales: document.getElementById("vista-materiales"),
  actividades: document.getElementById("vista-actividades"),
  progreso: document.getElementById("vista-progreso")
};

const CLAVE_ALMACENAMIENTO = "progresoActividadesTercerGrado_v1";

function escaparHTML(texto) {
  const div = document.createElement("div");
  div.textContent = String(texto);
  return div.innerHTML;
}

// GENERANDO LISTA DE NOTICIAS DE LA CLASE
function renderizarNotas() {
  if (NOTES.length === 0) {
    listaNotas.innerHTML =
      "<li>Aún no se han agregado noticias de la clase.</li>";
    return;
  }

  listaNotas.innerHTML = NOTES
    .map((nota) => `<li>${escaparHTML(nota)}</li>`)
    .join("");
}

// GENERANDO LISTA DE MATERIALES DE CLASE
function renderizar(filtro = "") {
  const consulta = filtro.trim().toLowerCase();

  const filtrados = ARCHIVOS.filter((item) =>
    item.nombre.toLowerCase().includes(consulta) ||
    item.tipo.toLowerCase().includes(consulta) ||
    item.ruta.toLowerCase().includes(consulta) ||
    item.descripcion.toLowerCase().includes(consulta)
  );

  if (filtrados.length === 0) {
    listaEl.innerHTML =
      '<div class="vacio">No se encontraron archivos con ese filtro.</div>';
    return;
  }

  listaEl.innerHTML = filtrados.map((item) => `
    <article class="archivo">
      <div class="archivo-imagen">
        <img src="${escaparHTML(item.imagen)}" alt="" width="64" height="64">
      </div>

      <div class="archivo-informacion">
        <p class="archivo-titulo">${escaparHTML(item.nombre)}</p>
        <div class="archivo-meta">
          ${escaparHTML(item.tipo)} · Subido: ${escaparHTML(item.fecha)}
        </div>
        <div class="archivo-meta">
          ${escaparHTML(item.descripcion)}
        </div>
      </div>

      <a class="btn-descargar" href="${escaparHTML(item.ruta)}" download>
        Descargar
      </a>
    </article>
  `).join("");
}

// GENERANDO LISTA DE ACTIVIDADES DE LAS CLASES
function renderizarActividades() {
  if (ACTIVIDADES.length === 0) {
    listaActividadesEl.innerHTML =
      "<li>Aún no se han agregado actividades.</li>";
    return;
  }

  listaActividadesEl.innerHTML = ACTIVIDADES
    .map((actividad) => `<li>${escaparHTML(actividad)}</li>`)
    .join("");
}

// CALCULANDO PORCENTAJE INDIVIDUAL DE PROGRESO
function porcentajeAlumno(alumno) {
  if (ACTIVIDADES.length === 0) return 0;

  const completadasValidas = new Set(
    (alumno.completadas || []).filter(
      indice =>
        Number.isInteger(indice) &&
        indice >= 0 &&
        indice < ACTIVIDADES.length
    )
  );

  return Math.round(
    (completadasValidas.size / ACTIVIDADES.length) * 100
  );
}

// MOSTRANDO PROGRESO INDIVIDUAL DE LOS ALUMNOS
function renderizarProgreso() {
  const grupo = grupoProgresoEl.value;
  const alumnosGrupo = ALUMNOS[grupo] || [];

  if (alumnosGrupo.length === 0) {
    resumenGrupoEl.textContent = `Grupo ${grupo}`;

    listaProgresoEl.innerHTML = `
      <div class="sin-alumnos">
        Todavía no se han agregado alumnos al Grupo ${grupo}.
        Para registrarlos, edita el arreglo ALUMNOS en el archivo JavaScript.
      </div>
    `;

    return;
  }

  // CALCULANDO PROMEDIO GENERAL DE PROGRESO DEL GRUPO.
  const totalCompletadas = alumnosGrupo.reduce(
    (total, alumno) => total + new Set(
      (alumno.completadas || []).filter(
        indice =>
          Number.isInteger(indice) &&
          indice >= 0 &&
          indice < ACTIVIDADES.length
      )
    ).size,
    0
  );

  const totalPosibles = alumnosGrupo.length * ACTIVIDADES.length;

  const promedio = totalPosibles
    ? Math.round((totalCompletadas / totalPosibles) * 100)
    : 0;

  resumenGrupoEl.textContent =
    `Grupo ${grupo} · ${alumnosGrupo.length} alumno(s) · Avance promedio: ${promedio}%`;

  // CREACION DE TARJETAS INDIVIDUALES PARA CADA ALUMNO.
  listaProgresoEl.innerHTML = alumnosGrupo.map((alumno) => {
    const porcentaje = porcentajeAlumno(alumno);
    const actividadc = alumno.completadas;
    const AC = actividadc.map(numero => numero +1);

    return `
      <article class="alumno-progreso">

        <div class="alumno-cabecera">
          <p class="alumno-nombre">
            ${escaparHTML(alumno.nombre)} /// USB: ${escaparHTML(alumno.usb || "No entregada")}
          </p>

          <span class="alumno-porcentaje">
            ${porcentaje}%
          </span>
        </div>

        <div
          class="barra-progreso"
          role="progressbar"
          aria-label="Progreso de ${escaparHTML(alumno.nombre)}"
          aria-valuemin="0"
          aria-valuemax="100"
          aria-valuenow="${porcentaje}"
        >
          <span style="width: ${porcentaje}%"></span>
        </div>

        <div class="Actividades-entregadas">
          <p> Actividades completadas:
          ${escaparHTML(AC)}
          </p>
        </div>

      </article>
    `;
  }).join("");
}

// NAVEGACIÓN ENTRE LAS TRES VISTAS
function cambiarVista(nombreVista) {
  Object.entries(vistas).forEach(([nombre, elemento]) => {
    const esActiva = nombre === nombreVista;

    elemento.hidden = !esActiva;
    elemento.classList.toggle("activa", esActiva);
  });

  botonesNavegacion.forEach((boton) => {
    const esActivo = boton.dataset.vista === nombreVista;

    boton.classList.toggle("activo", esActivo);
    boton.setAttribute("aria-selected", String(esActivo));
  });

  if (nombreVista === "progreso") {
    renderizarProgreso();
  }
}

// EVENTOS DE NAVEGACIÓN
botonesNavegacion.forEach((boton) => {
  boton.addEventListener("click", () => {
    cambiarVista(boton.dataset.vista);
  });
});

// EVENTO DEL BUSCADOR DE MATERIALES
buscadorEl.addEventListener("input", (evento) => {
  renderizar(evento.target.value);
});

// EVENTO PARA CAMBIAR ENTRE GRUPO A Y GRUPO B
grupoProgresoEl.addEventListener("change", renderizarProgreso);

// INICIALIZAR LAS VISTAS
renderizarNotas();
renderizar();
renderizarActividades();
renderizarProgreso();