function register() {
  const name = document.getElementById("nome").value;
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

const regex = /^(?=.[A-Z])(?=.*\d).{6,}$/;


  if (!regex.test(password)) {
    alert("A senha precisa ter 6 caracteres, 1 maiúscula e 1 número.");
    return;
  }

  const user = { nome, email, password };
  localStorage.setItem("user", JSON.stringify(user));

  alert("Registrado com sucesso!");
  window.location.href = "../views/index.html";
}

function login() {
  const email = document.getElementById("emailLogin").value;
  const pass = document.getElementById("passLogin").value;

  const user = JSON.parse(localStorage.getItem("user"));

  if (!user) {
    alert("Nenhum usuário cadastrado.");
    return;
  }

  if (email === user.email && pass === user.password) {
    localStorage.setItem("logged", "true");
    window.location.href = "../views/login.html";
  } else {
    alert("Credenciais inválidas.");
  }
}

function checkAuth() {
  const logged = localStorage.getItem("logged");
  if (logged !== "true") {
    window.location.href = "../views/index.html";
  }
}

function logout() {
  localStorage.removeItem("logged");
  window.location.href = "../views/index.html";
}