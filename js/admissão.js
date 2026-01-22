

document.getElementById("formulario").addEventListener("click", function(e) {
  e.preventDefault(); 

  let dados = localStorage.getItem("dados")

  
  if (!dados) {
    localStorage.setItem("dados", '{"listaCandidatos": []}')
    dados = localStorage.getItem("dados")
  }
  
  dados = JSON.parse(dados)
  let listaCandidatos = dados.listaCandidatos
  console.log(listaCandidatos)
  
  const nome = document.getElementById("nome").value
  const idade = document.getElementById("nome").value
  const telefone = document.getElementById("tlfn").value
  const bi = document.getElementById("bi").value
  const sexo = document.getElementById("sexo").value
  const curso = document.getElementById("curso").value

  const candidato = {
    nome: nome,
    idade: idade,
    telefone: telefone,
    bi: bi,
    sexo: sexo,
    curso: curso
  }

  listaCandidatos.push(candidato)
  
  console.log(listaCandidatos)
  

  alert(nome)
  setTimeout(() => {
    window.location.href = "index.html";
  }, 1500);
});









