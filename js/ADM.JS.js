// pegar lista de candidatos
function pegarCandidatos() {
  let dados = localStorage.getItem("candidatos");

  if (!dados) {
    localStorage.setItem("candidatos", '{"listaCandidatos": []}');
    dados = localStorage.getItem("candidatos");
  }

  dados = JSON.parse(dados);
  
  return dados.listaCandidatos
}

function montarCorpoTabela () {
  const corpoDaTabela = document.getElementById("corpoTabela")

  const candidatos = pegarCandidatos()
  console.log(candidatos)

  // montandoCorpo da tabela 
  candidatos.forEach(linha => {

    // criando linha
    const linhaDoCorpo = document.createElement('tr')

    // adicionando valores da linha
    // coluna nome
    const colunaNome = document.createElement('td')
    colunaNome.textContent = linha.nome 
    linhaDoCorpo.appendChild(colunaNome)

    // coluna bi
    const colunaBi = document.createElement('td')
    colunaBi.textContent = linha.bi 
    linhaDoCorpo.appendChild(colunaBi)

    // coluna curso
    const colunaCurso = document.createElement('td')
    colunaCurso.textContent = linha.curso 
    linhaDoCorpo.appendChild(colunaCurso)

    // coluna Status
    const colunaEstado = document.createElement('td')
    colunaEstado.textContent = linha.estado 
    linhaDoCorpo.appendChild(colunaEstado)
  
    corpoDaTabela.appendChild(linhaDoCorpo)
  });
}


montarCorpoTabela()

