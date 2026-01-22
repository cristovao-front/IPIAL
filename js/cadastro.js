

document.getElementById("btn-enviar").addEventListener("click", function(e) {
    e.preventDefault(); 
  
    // pegar candidatos
    let dados = localStorage.getItem("candidatos")
    if (!dados) {
      localStorage.setItem("candidatos", '{"listaCandidatos": []}')
      dados = localStorage.getItem("candidatos")
    }
    dados = JSON.parse(dados)
    const candidatos = dados.listaCandidatos
    
    // pegar valores de do formulário
    const nome = document.getElementById("nome").value
    const idade = document.getElementById("idade").value
    const telefone = document.getElementById("tlfn").value
    const bi = document.getElementById("bi").value
    const sexo = document.getElementById("sexo").value
    const curso = document.getElementById("curso").value
    const certificado = document.getElementById("certificado")
  
    // validar valores do formulário
    if(!nome || !idade || !telefone || !bi || !sexo || !curso|| !certificado) {
      alert("Todos campos devem ser preenchidos!")
      return
    } 
    
    // verificar se telefone está livre
    const candidatoComMesmoTelefone = candidatos.find((candidato)=> candidato.telefone === telefone)
    if(candidatoComMesmoTelefone) {
      alert('Já existe alguém com este número de telefone')
      return
    }
  
    // verificar se telefone está livre
    const candidatoComMesmoBi = candidatos.find((candidato)=> candidato.bi === bi)
    if(candidatoComMesmoBi) {
      alert('Já existe alguém com este número de Número de bilhete')
      return
    } 
  
    // montar candidato
    const candidato = {
      nome: nome,
      idade: idade,
      telefone: telefone,
      bi: bi,
      sexo: sexo,
      curso: curso,
      certificado: certificado, 
      estado: "Pendente"
    }
  
    // gravar candidato
    candidatos.push(candidato)
    localStorage.setItem("candidatos", JSON.stringify({listaCandidatos: candidatos}))
  
    
    // voltar pra pagina inicial
    window.location.href = "index.html";
  
  });
  
  
  
  
  
  
  
  
  
  