function adicionarComentario() {

  const nome = document.getElementById("nome").value;
  const comentario = document.getElementById("comentario").value;

  if(nome === "" || comentario === ""){
    alert("Preencha todos os campos.");
    return;
  }

  const lista = document.getElementById("listaComentarios");

  const novoComentario = document.createElement("div");

  novoComentario.classList.add("comentario-item");

  novoComentario.innerHTML = `
    <strong>${nome}</strong>
    <p>${comentario}</p>
  `;

  lista.prepend(novoComentario);

  document.getElementById("nome").value = "";
  document.getElementById("comentario").value = "";
}
