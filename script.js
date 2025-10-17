
let peliculasIniciales = [
  {
    titulo: "Jurassic Park",
    año: "1993",
    descripcion: "El multimillonario John Hammond hace realidad su sueño de clonar dinosaurios del Jurásico y crear con ellos un parque temático en una isla. Antes de abrir el parque al público general, Hammond invita a una pareja de científicos y a un matemático para que comprueben la viabilidad del proyecto.",
    foto: "https://m.media-amazon.com/images/M/MV5BMjM2MDgxMDg0Nl5BMl5BanBnXkFtZTgwNTM2OTM5NDE@._V1_.jpg",
    genero: "Ciencia ficción"
  },
  {
    titulo: "Tiburon",
    año: "1975",
    descripcion: "Un pueblo costero del este de Estados Unidos se ve amenazado por un gigantesco tiburón blanco que ha atacado a varias personas. Este hecho pone en entredicho la seguridad de los bañadores durante la estación veraniega.",
    foto: "https://upload.wikimedia.org/wikipedia/commons/4/40/Jaws_movie_poster.jpg",
    genero: "Drama"
  },
  {
    titulo: "Ocho apellidos vascos",
    año: "2014",
    descripcion: "Rafa, un señorito andaluz que nunca ha salido de Sevilla, decide dejarlo todo para conquistar a Amaia, una chica vasca. Se muda al País Vasco y allí tendrá que adaptarse a un nuevo entorno y hacerse pasar por vasco para ganarse la aprobación del padre de Amaia.",
    foto: "https://m.media-amazon.com/images/M/MV5BMjI5NTM0MDg5Nl5BMl5BanBnXkFtZTgwNjQxNTYxMjE@._V1_.jpg",
    genero: "Comedia"
  },
  {
    titulo: "Interstellar",
    año: "2014",
    descripcion: "Un equipo de exploradores viaja a través de un agujero de gusano en el espacio en un intento de garantizar la supervivencia de la humanidad.",
    foto: "https://m.media-amazon.com/images/M/MV5BYzdjMDAxZGItMjI2My00ODA1LTlkNzItOWFjMDU5ZDJlYWY3XkEyXkFqcGc@._V1_.jpg",
    genero: "Accion"
  },
  {
    titulo: "El resplandor",
    año: "1980",
    descripcion: "Una familia se dirige a un hotel aislado para pasar el invierno. Allí, una presencia espiritual maligna violenta al padre, mientras el hijo, psíquico, tiene horripilantes visiones del pasado y del futuro.",
    foto: "https://es.web.img3.acsta.net/pictures/14/04/15/10/46/568345.jpg",
    genero: "Terror"
  },
  {
    titulo: "Pretty woman",
    año: "1990",
    descripcion: "Durante un viaje de negocios a Los Ángeles, Edward, un ejecutivo que compra y vende empresas, encuentra a la prostituta Vivian. Después de pasar una primera noche con ella, Edward le ofrece dinero para que pase toda la semana con él y le acompañe a diversos actos sociales.",
    foto: "https://pics.filmaffinity.com/Pretty_Woman-468719420-large.jpg",
    genero: "Romantico"
  }
];

//Buscar los elementos en el html
const form = document.getElementById("myForm");
const tabla = document.getElementById("tabla").querySelector("tbody");


//Mostrar las pelis en la tabla
function mostrarPelicula(pelicula, indice) {
  const fila = tabla.insertRow(); //  crea una nueva fila (<tr>)

  fila.insertCell(0).textContent = pelicula.titulo; // crea una nueva celda + asigna el texto que se mostrará
  fila.insertCell(1).textContent = pelicula.año;
  fila.insertCell(2).textContent = pelicula.descripcion;

  const celdaFoto = fila.insertCell(3); // agregar celda en posicion 3
  const img = document.createElement("img");
  img.src = pelicula.foto; //url 
  img.width = 80;
  celdaFoto.appendChild(img); //inserta la imagen en la celda

  fila.insertCell(4).textContent = pelicula.genero;
// Celda para botones
  const celdaAcciones = fila.insertCell(5); //celda para botones eliminar y

  // Botón Borrar
  const botonBorrar = document.createElement("button");
  botonBorrar.textContent = "Eliminar";
  botonBorrar.addEventListener("click", () => {
    if (confirm(`¿Eliminar "${pelicula.titulo}"?`)) {
      peliculasIniciales.splice(indice, 1);
      renderizarPeliculas(); // Actualiza la tabla
    }
  });
  celdaAcciones.appendChild(botonBorrar);

  // Botón Editar
  const botonEditar = document.createElement("button");
  botonEditar.textContent = "Editar";
  botonEditar.addEventListener("click", () => {
    editarPelicula(indice);
  });
  celdaAcciones.appendChild(botonEditar);
}

function renderizarPeliculas() {
  tabla.innerHTML = ""; // limpia la tabla
  peliculasIniciales.forEach((pelicula, indice) => mostrarPelicula(pelicula, indice));
}

function editarPelicula(indice) {
  const pelicula = peliculasIniciales[indice];
  indiceEditando = indice; // guardamos qué película se está editando

  // Cargar datos en el formulario
  document.getElementById("titulo").value = pelicula.titulo;
  document.getElementById("año").value = pelicula.año;
  document.getElementById("descripcion").value = pelicula.descripcion;
  document.getElementById("foto").value = pelicula.foto;
  document.getElementById("genero").value = pelicula.genero;

}

// Mostrar películas iniciales al cargar
window.addEventListener("DOMContentLoaded", () => { //se ejecuta cuando el HTML está completamente cargado.
  peliculasIniciales.forEach(mostrarPelicula); //recorre cada película del array y llama a la función para mostrarla.
});

//validar formulario

form.addEventListener('submit', function(event) {
  event.preventDefault();

  const titulo = document.getElementById("titulo").value.trim();// .trim() para borrar los espacios del principio y final
  const año = document.getElementById("año").value.trim();
  const descripcion = document.getElementById("descripcion").value.trim();
  const foto = document.getElementById("foto").value.trim();
  const genero = document.getElementById("genero").value.trim();

  // Validación titulo
  if (titulo === "") {
    alert("El título no puede estar vacío.");
    return;
  }
  // Validación de año + el año entre 1800 y ahora
    const añoRegex = /^\d{4}$/;
  if (!añoRegex.test(año)) {
    alert("El año no es válido. Debe tener 4 dígitos.");
    return;
  } if (año <= 1800 || año >= 2025){
    alert(`El año debe estar entre 1800 y 2025.`);
    return;
  }


  //Validar descripcion
    if (descripcion.length < 10) {
    alert("La descripción debe tener al menos 10 caracteres.");
    return;
  }
  //Validar url
    const urlRegex = /^(https?:\/\/)?(www\.)?[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}(\S*)?$/;
  if (!urlRegex.test(foto)) {
    alert("La URL no es válida.");
    return;
  }

  alert('Formulario enviado correctamente.');

  const nuevaPelicula = { titulo, año, descripcion, foto, genero };
  peliculasIniciales.push(nuevaPelicula);
  mostrarPelicula(nuevaPelicula);


  form.reset();

});

