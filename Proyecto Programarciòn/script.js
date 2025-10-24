
const albumes = [
  {
    titulo: "The College Dropout",
    anio: 2004,
    descripcion: "Álbum debut de Kanye West. Mezcla gospel, soul y hip hop, abordando temas como la educación, la fe y el éxito. Incluye éxitos como 'Jesus Walks' y 'All Falls Down'.",
    imagen: "Imagenes/college.jpg"
  },
  {
    titulo: "My Beautiful Dark Twisted Fantasy",
    anio: 2010,
    descripcion: "Considerado por muchos como su obra maestra. Con producción orquestal y letras introspectivas, este álbum redefine la ambición artística en el hip hop. Incluye 'Power' y 'Runaway'.",
    imagen: "Imagenes/dark.jpg"
  },
  {
    titulo: "Yeezus",
    anio: 2013,
    descripcion: "Un álbum experimental y agresivo con influencias industriales y electrónicas. Crudo, provocador y minimalista. Contiene temas como 'Black Skinhead' y 'Bound 2'.",
    imagen: "Imagenes/yeezus.jpg"
  },
  {
    titulo: "Donda",
    anio: 2021,
    descripcion: "Un tributo espiritual a su madre Donda West. Combina gospel, rap y sonidos etéreos, explorando la pérdida, la redención y la fe. Destacan 'Hurricane' y 'Off the Grid'.",
    imagen: "Imagenes/Donda.jpg"
  }
];


const listaAlbumes = document.getElementById("listaAlbumesInteractiva");

if (listaAlbumes) {
  albumes.forEach(album => {
    const li = document.createElement("li");
    li.classList.add("album-card");
    li.innerHTML = `
      <div class="album-title">${album.titulo}</div>
      <div class="album-year">(${album.anio})</div>
      <div class="album-detalle">
        <img src="${album.imagen}" alt="${album.titulo}">
        <p class="album-descripcion">${album.descripcion}</p>
      </div>
    `;

    
    li.addEventListener("click", () => {
      const detalle = li.querySelector(".album-detalle");
      const visible = detalle.style.display === "block";
      
      
      document.querySelectorAll(".album-detalle").forEach(el => el.style.display = "none");
      
      
      detalle.style.display = visible ? "none" : "block";
    });

    listaAlbumes.appendChild(li);
  });
}


const form = document.getElementById("formContacto");
if (form) {
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const nombre = document.getElementById("nombre").value;
    document.getElementById("respuesta").textContent = `Gracias ${nombre}, tu mensaje fue enviado correctamente.`;
    form.reset();
  });
}
const secciones = document.querySelectorAll("section");

const observer = new IntersectionObserver(
  (entradas) => {
    entradas.forEach((entrada) => {
      if (entrada.isIntersecting) {
        entrada.target.classList.add("visible");
      }
    });
  },
  { threshold: 0.2 }
);

secciones.forEach((sec) => observer.observe(sec));

