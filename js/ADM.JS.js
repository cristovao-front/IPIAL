let candidatos = JSON.parse(localStorage.getItem("inscritos")) || [];

function mostrarLista(lista = candidatos) {
  const corpo = document.getElementById("corpoTabela");
  corpo.innerHTML = "";

  lista.forEach(c => {
    const linha = document.createElement("tr");
    linha.innerHTML = `
      <td>c.nome</td>
      <td>{c.bi}</td>
      <td>c.curso</td>
      <td>{c.status || "Pendente"}</td>
    `;
    corpo.appendChild(linha);
  });
}

function filtrarAprovados() {
  const aprovados = candidatos.filter(c => c.status === "Aprovado");
  mostrarLista(aprovados);
}
function filtrarReprovados() {
  const reprovados = candidatos.filter(c => c.status === "Reprovado");
  mostrarLista(reprovados);
}

function ordenarPorNome() {
  const ordenados = [...candidatos].sort((a, b) => a.nome.localeCompare(b.nome));
  mostrarLista(ordenados);
}

function gerarPDF() {
  const relatorio = document.getElementById("relatorio");
  html2pdf().from(relatorio).save("relatorio.pdf");
}

window.onload = mostrarLista;
