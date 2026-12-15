//costantes de aqui a..
const alumnos = [
  { nombre: "Adriel", apellido: "Rios", grupo: "3ATAE", c1: 10, c2: 10, c3: 10 },
  { nombre: "Adriel JR", apellido: "Campos", grupo: "3ATP", c1: 6, c2: 6, c3: 6 },
  { nombre: "Adriel JR de los JR", apellido: "Rios de los camposs", grupo: "3BTAE", c1: 5, c2: 6, c3: 6 }
];
let seleccionado = 0;
const tabCalificaciones = document.getElementById("btn-tab-calificaciones");
const tabInstrucciones = document.getElementById("btn-tab-instrucciones");
const calificaciones = document.getElementById("vista-calificaciones");
const instrucciones = document.getElementById("vista-instrucciones");
const tabla = document.getElementById("cuerpo-tabla");
const datosAlumno = document.getElementById("info-estudiante");
//aqui
//funcion de cambiar de pestaña
function cambiarPestana(ver) {
  calificaciones.classList.toggle("oculto", ver);
  instrucciones.classList.toggle("oculto", !ver);
  tabCalificaciones.classList.toggle("activo", !ver);
  tabInstrucciones.classList.toggle("activo", ver);
}
//aqui termina las funciones de cambiar de pestaña
//llamando a la funcion de cambiar de pestaña
tabCalificaciones.addEventListener("click", function() { cambiarPestana(false); });
tabInstrucciones.addEventListener("click", function() { cambiarPestana(true); });
//aqui termina la llamada
//funcion de calcular promedio y el estado
function calcular(alumno) {
  let nota1 = alumno.c1 < 6 ? 5 : Math.round(alumno.c1);
  let nota2 = alumno.c2 < 6 ? 5 : Math.round(alumno.c2);
  let nota3 = alumno.c3 < 6 ? 5 : Math.round(alumno.c3);
  const total = nota1 + nota2 + nota3;
  const promedioExacto = total / 3;
  const promedio = (Math.floor(promedioExacto * 10 + 0.000000001) / 10).toFixed(1);
  const estado = total >= 18 && promedioExacto >= 6 ? "APROBADO" : "RECUPERACIÓN (R)";
  return { total, promedioExacto, promedio, estado };
}
//aqui termina la funcion de calcular promedio y el estado
//funcion de revisar nota, esta es para que no haya negativos ni mayores a 10 y que no haya letras
function revisarNota(valor) {
  const texto = valor.trim();
  const numero = Number(texto);
  if (texto === "" || texto.includes("-") || isNaN(numero) || numero < 0) return 0;
  if (numero > 10) return 10;
  return Math.floor(numero * 10) / 10;
}
//aqui termina la funcion de revisar nota
//esta es la funcion para añadir a la lista de alumnos y que se pueda editar las notas
function crearNota(alumno, campo, numero) {
  const input = document.createElement("input");
  input.type = "number";
  input.min = "0";
  input.max = "10";
  input.step = "0.1";
  input.value = alumno[campo];
  input.addEventListener("keydown", function(e) {
    if (e.key === "-" || e.key === "e" || e.key === "E") e.preventDefault();
  });
  input.addEventListener("input", function() {
    const nota = revisarNota(input.value);
    if (input.value.includes("-")) input.value = nota;
    alumno[campo] = nota;
    seleccionado = numero;
    marcarSeleccion();
    verDatos();
  });
  input.addEventListener("blur", function() {
    const nota = revisarNota(input.value);
    alumno[campo] = nota;
    input.value = nota;
    verDatos();
  });
  return input;
}
//aqui termina la funcion para añadir a la lista de alumnos y que se pueda editar las notas
//esta funcion es para mostrar la tabla de alumnos y sus notas
function mostrarTabla() {
  tabla.innerHTML = "";
  const campos = ["c1", "c2", "c3"];
  for (let i = 0; i < alumnos.length; i++) {
    const alumno = alumnos[i];
    const fila = document.createElement("tr");
    if (i === seleccionado) fila.classList.add("fila-seleccionada");
    const nombre = document.createElement("td");
    nombre.textContent = alumno.nombre + " " + alumno.apellido;
    const grupo = document.createElement("td");
    grupo.textContent = alumno.grupo;
    fila.append(nombre, grupo);
    for (let j = 0; j < campos.length; j++) {
      const celda = document.createElement("td");
      celda.appendChild(crearNota(alumno, campos[j], i));
      fila.appendChild(celda);
    }
    fila.addEventListener("click", function() {
      seleccionado = i;
      marcarSeleccion();
      verDatos();
    });
    tabla.appendChild(fila);
  }
}
//aqui termiona la funcion de mostrar la tabla de alumnos y sus notas
//funcion para marcar la fila seleccionada
function marcarSeleccion() {
  const filas = tabla.getElementsByTagName("tr");
  for (let i = 0; i < filas.length; i++) {
    filas[i].classList.toggle("fila-seleccionada", i === seleccionado);
  }
}
//aqui termina la funcion para marcar la fila seleccionada
//funcion para ver los datos
function verDatos() {
  const alumno = alumnos[seleccionado];
  if (!alumno || seleccionado < 0) {
    datosAlumno.innerHTML = "<p class='texto-ayuda'>No hay alumno seleccionado.</p>";
    return;
  }
 //aqui termina la funcion para ver los datos
 //aqui llamo a la funcion de calcular y le meto un alumno para que me los muestre en mi tablilla, esos p es pq los crea
  const datos = calcular(alumno);
  datosAlumno.innerHTML =
    '<p class="dato-detalle">Nombre: ' + alumno.nombre + " " + alumno.apellido + "</p>" +
    '<p class="dato-detalle">Grupo: ' + alumno.grupo + "</p>" +
    '<p class="dato-detalle">Puntos totales: ' + datos.total + "</p>" +
    '<p class="dato-detalle">Promedio: ' + datos.promedio + "</p>" +
    '<p class="estado-etiqueta">' + datos.estado + "</p>";
}
//aqui termina la funcion de ver los datos
//esto es para ps meter los alumnos a la lista y editar datos
document.getElementById("btn-agregar").addEventListener("click", function() {
  const nombre = prompt("Ingresa el nombre del alumno:");
  if (!nombre || !nombre.trim()) return alert("Debes escribir un nombre.");
  const apellido = prompt("Ingresa el apellido del alumno:");
  if (!apellido || !apellido.trim()) return alert("Debes escribir un apellido.");
  const grupo = prompt("Ingresa el grupo del alumno:");
  if (!grupo || !grupo.trim()) return alert("Debes escribir un grupo.");
  alumnos.push({
    nombre: nombre.trim(),
    apellido: apellido.trim(),
    grupo: grupo.trim(),
    c1: 0, c2: 0, c3: 0
  });
  seleccionado = alumnos.length - 1;
  mostrarTabla();
  verDatos();
});
//aqui termina
//esta es la funcion para ordenarlos de mayor a menos y vice
function ordenarAlumnos(deMayor) {
  const alumnoActual = alumnos[seleccionado];
  for (let i = 0; i < alumnos.length - 1; i++) {
    for (let j = 0; j < alumnos.length - 1 - i; j++) {
      const promedio1 = calcular(alumnos[j]).promedioExacto;
      const promedio2 = calcular(alumnos[j + 1]).promedioExacto;
      const cambiar = deMayor ? promedio1 < promedio2 : promedio1 > promedio2;
      if (cambiar) {
        const temporal = alumnos[j];
        alumnos[j] = alumnos[j + 1];
        alumnos[j + 1] = temporal;
      }
    }
  }
  for (let i = 0; i < alumnos.length; i++) {
    if (alumnos[i] === alumnoActual) seleccionado = i;
  }
  mostrarTabla();
  verDatos();
}
//y ps aqui acaba la funcion
//aqui las llamas por medio de los botones con esos nombres en el html
document.getElementById("btn-mayor-menor").addEventListener("click", function() { ordenarAlumnos(true); });
document.getElementById("btn-menor-mayor").addEventListener("click", function() { ordenarAlumnos(false); });

mostrarTabla();
verDatos()
