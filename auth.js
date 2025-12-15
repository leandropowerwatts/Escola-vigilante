import {
  signInWithEmailAndPassword,
  onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";

const ADMIN_EMAIL = "adm@gmail.com";

window.login = async function () {
  const email = document.getElementById("email").value;
  const senha = document.getElementById("senha").value;
  const erro = document.getElementById("erro");

  erro.innerText = "";

  try {
    await signInWithEmailAndPassword(window.auth, email, senha);
  } catch (e) {
    erro.innerText = "Email ou senha inválidos";
  }
};

onAuthStateChanged(window.auth, (user) => {
  if (!user) return;

  if (user.email === ADMIN_EMAIL) {
    window.location.href = "admin.html";
  } else {
    window.location.href = "vigilante.html";
  }
});