// archivo.js
document.addEventListener("DOMContentLoaded", function () {
  
  const formulario = document.getElementById("formulario");

  formulario.addEventListener("submit", function (e) {
    e.preventDefault();

    const nombre = document.getElementById("nombre").value;
    const correo = document.getElementById("correo").value;
    const opinion = document.getElementById("opinion").value;

    // Creamos un objeto con los datos
    const datos = {
      nombre: nombre,
      correo: correo,
      opinion: opinion,
      fecha: new Date().toLocaleString()
    };

    // Cargar registros anteriores
    let registros = JSON.parse(localStorage.getItem("formularioDB")) || [];

    // Agregar nuevo registro
    registros.push(datos);

    // Guardar en LocalStorage
    localStorage.setItem("formularioDB", JSON.stringify(registros));

    alert("¡Datos guardados correctamente!");

    formulario.reset();
  });
});
