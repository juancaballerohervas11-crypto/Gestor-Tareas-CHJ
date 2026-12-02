import "./style.css";
import { estado } from "./estado.js";
import {
  agregarTarea,
  toggleTarea,
  borrarTarea,
  borrarCompletadas,
} from "./tareas.js";
import { render } from "./dom.js";

// 1. Pintamos la vista inicial
render();

// 2. Botón de modo oscuro
const btnTema = document.querySelector("#btn-tema");

function cambiarTema() {
  document.body.classList.toggle("oscuro");
  const esOscuro = document.body.classList.contains("oscuro");
  btnTema.textContent = esOscuro ? "☀️ Modo claro" : "🌙 Modo oscuro";
}

// Sin paréntesis: pasamos la función, no la ejecutamos
btnTema.addEventListener("click", cambiarTema);

// Escape: SIEMPRE modo claro (remove, no toggle)
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    document.body.classList.remove("oscuro");
    btnTema.textContent = "🌙 Modo oscuro";
  }
});

// 3. Formulario para crear tareas
const form = document.querySelector("#form-tarea");
const input = document.querySelector("#input-tarea");
const errorForm = document.querySelector("#error-form");

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const texto = input.value.trim();

  // 1. Vacío: aviso y foco al input
  if (!texto) {
    errorForm.textContent = "Escribe una tarea antes de añadir.";
    input.focus();
    return;
  }

  // 2. Duplicada: sin distinguir mayúsculas ni espacios
  const repetida = estado.tareas.some(
    (tarea) => tarea.texto.trim().toLowerCase() === texto.toLowerCase()
  );
  if (repetida) {
    errorForm.textContent = "Esa tarea ya está en la lista.";
    input.focus();
    return;
  }

  // 3. Válida: limpiamos el aviso, añadimos y repintamos
  errorForm.textContent = "";
  estado.tareas = agregarTarea(estado.tareas, texto);
  input.value = "";
  input.focus();
  render();
});

// 4. Delegación de eventos en la lista
const lista = document.querySelector("#lista");

lista.addEventListener("click", (e) => {
  const boton = e.target.closest("button[data-accion]");
  if (!boton) return;

  const li = boton.closest("li");
  const id = Number(li.dataset.id);
  const accion = boton.dataset.accion;

  if (accion === "toggle") {
    estado.tareas = toggleTarea(estado.tareas, id);
    render();
  } else if (accion === "borrar") {
    estado.tareas = borrarTarea(estado.tareas, id);
    render();
  }
});

// 5. Borrar completadas
const btnLimpiar = document.querySelector("#btn-limpiar");

btnLimpiar.addEventListener("click", () => {
  estado.tareas = borrarCompletadas(estado.tareas);
  render();
});