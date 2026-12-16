// Edita este arreglo cada vez que agregues o quites archivos en la carpeta "Archivos/".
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

// Modifica este arreglo para agregar, quitar o cambiar las descripciones.
// Cada elemento se muestra automáticamente como un punto numerado.
const ACTIVIDADES = [
  "Diseño del personaje base para el videojuego.",
  "Creación de los cuadros de animación para representar el parpadeo del personaje.",
  "Desarrollo de la animación de movimiento para simular que el personaje camina.",
  "Diseño de los cuadros de animación necesarios para representar el salto del personaje.",
  "Exploración y selección de diferentes apariencias (skins) para personalizar al personaje.",
  "Diseño y selección de superficies que podrán utilizarse en el escenario del videojuego.",
  "Creación del primer proyecto de videojuego e inserción de objetos en el escenario.",
  "Diseño y selección de enemigos que podrán utilizarse en el escenario del videojuego."
];

const listaEl = document.getElementById("lista-archivos");
const buscadorEl = document.getElementById("buscador");
const listaActividadesEl = document.getElementById("lista-actividades");
const botonesNavegacion = document.querySelectorAll(".nav-enlace");
const vistas = {
  materiales: document.getElementById("vista-materiales"),
  actividades: document.getElementById("vista-actividades")
};

function escaparHTML(texto) {
  const div = document.createElement("div");
  div.textContent = String(texto);
  return div.innerHTML;
}

function renderizar(filtro = "") {
  const consulta = filtro.trim().toLowerCase();
  const filtrados = ARCHIVOS.filter((item) =>
    item.nombre.toLowerCase().includes(consulta) ||
    item.tipo.toLowerCase().includes(consulta) ||
    item.ruta.toLowerCase().includes(consulta) ||
    item.descripcion.toLowerCase().includes(consulta)
  );

  if (filtrados.length === 0) {
    listaEl.innerHTML = '<div class="vacio">No se encontraron archivos con ese filtro.</div>';
    return;
  }

  listaEl.innerHTML = filtrados.map((item) => `
    <article class="archivo">
      <div class="archivo-imagen">
        <img src="${escaparHTML(item.imagen)}" alt="" width="64" height="64">
      </div>
      <div class="archivo-informacion">
        <p class="archivo-titulo">${escaparHTML(item.nombre)}</p>
        <div class="archivo-meta">${escaparHTML(item.tipo)} · Subido: ${escaparHTML(item.fecha)}</div>
        <div class="archivo-meta">${escaparHTML(item.descripcion)}</div>
      </div>
      <a class="btn-descargar" href="${escaparHTML(item.ruta)}" download>Descargar</a>
    </article>
  `).join("");
}

function renderizarActividades() {
  if (ACTIVIDADES.length === 0) {
    listaActividadesEl.innerHTML = "<li>Aún no se han agregado actividades.</li>";
    return;
  }

  listaActividadesEl.innerHTML = ACTIVIDADES
    .map((actividad) => `<li>${escaparHTML(actividad)}</li>`)
    .join("");
}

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
}

botonesNavegacion.forEach((boton) => {
  boton.addEventListener("click", () => cambiarVista(boton.dataset.vista));
});

buscadorEl.addEventListener("input", (evento) => renderizar(evento.target.value));

renderizar();
renderizarActividades();
