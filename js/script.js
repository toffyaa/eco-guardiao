// menu hamburguer no celular
var btnMenu = document.getElementById("btnMenu");
var menu = document.getElementById("menu");

if (btnMenu && menu) {
  btnMenu.onclick = function () {
    menu.classList.toggle("aberto");
    if (menu.classList.contains("aberto")) {
      btnMenu.innerText = "X";
    } else {
      btnMenu.innerText = "☰";
    }
  };
}

// validacao do formulario de contato
var form = document.getElementById("formulario");

if (form) {
  form.onsubmit = function (event) {
    event.preventDefault();

    var nome = document.getElementById("nome").value.trim();
    var email = document.getElementById("email").value.trim();
    var assunto = document.getElementById("assunto").value;
    var mensagem = document.getElementById("mensagem").value.trim();

    var boxErro = document.getElementById("erro");
    var boxResultado = document.getElementById("resultado");

    if (nome == "" || email == "" || assunto == "" || mensagem == "") {
      boxErro.innerText = "Preencha todos os campos antes de enviar.";
      boxErro.style.display = "block";
      boxResultado.style.display = "none";
      alert("Por favor, preencha todos os campos do formulario.");
      return;
    }

    if (email.indexOf("@") == -1 || email.indexOf(".") == -1) {
      boxErro.innerText = "Digite um e-mail valido.";
      boxErro.style.display = "block";
      boxResultado.style.display = "none";
      alert("Digite um e-mail valido.");
      return;
    }

    boxErro.style.display = "none";

    // mostra os dados no alert e tambem na pagina
    alert(
      "Dados enviados!\n\n" +
      "Nome: " + nome + "\n" +
      "E-mail: " + email + "\n" +
      "Assunto: " + assunto + "\n" +
      "Mensagem: " + mensagem
    );

    document.getElementById("outNome").innerText = nome;
    document.getElementById("outEmail").innerText = email;
    document.getElementById("outAssunto").innerText = assunto;
    document.getElementById("outMensagem").innerText = mensagem;

    boxResultado.style.display = "block";
    form.reset();
  };
}
