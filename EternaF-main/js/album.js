function abrirAlbum(nome) {
    const titulo = document.getElementById("titulo-album");
    const fotos = document.getElementById("fotos");
    const galeria = document.getElementById("galeria");
  
    let imagens = [];
  
    if (nome === "makingof") {
      titulo.innerText = "Making Of";
      imagens = ["../assets/casal.jpg", "../assets/casal.jpg", "../assets/casal.jpg"];
    } else if (nome === "cerimonia") {
      titulo.innerText = "Cerimônia";
      imagens = ["../assets/casal.jpg", "../assets/casal.jpg"];
    } else if (nome === "festa") {
      titulo.innerText = "Festa";
      imagens = ["../assets/casal.jpg", "../assets/casal.jpg", "../assets/casal.jpg", "../assets/casal.jpg"];
    }
  
    fotos.innerHTML = "";
    imagens.forEach(src => {
      const img = document.createElement("img");
      img.src = src;
      fotos.appendChild(img);
    });
  
    galeria.style.display = "block";
  }