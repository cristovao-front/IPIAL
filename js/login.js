document.getElementById('formLogin').addEventListener('submit', function(event){
  event.preventDefault(); // Evita o recarregamento

  const email = document.getElementById('email').value.trim();
  const senha = document.getElementById('senha').value.trim();

  // Login correto — ALTERA para os dados que queres
  const emailCorreto = "grupo2@gmail.com";
  const senhaCorreta = "0000";

  if (email === emailCorreto && senha === senhaCorreta) {
    window.location.href = "estudante_login.html"; // Vai para o painel
  } else {
    alert("Email ou senha incorretos!");
  }
});


