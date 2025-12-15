import {
  createUserWithEmailAndPassword,
  sendPasswordResetEmail
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";

import {
  collection,
  addDoc,
  getDocs
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

const vigilantesRef = collection(window.db, "vigilantes");

window.criarVigilante = async function () {
  const nome = document.getElementById("nome").value;
  const email = document.getElementById("email").value;
  const senha = document.getElementById("senha").value;
  const msg = document.getElementById("msg");

  msg.innerText = "";

  if (!nome || !email || !senha) {
    msg.innerText = "Preencha todos os campos";
    return;
  }

  try {
    const cred = await createUserWithEmailAndPassword(
      window.auth,
      email,
      senha
    );

    await addDoc(vigilantesRef, {
      uid: cred.user.uid,
      nome,
      email,
      criadoEm: new Date()
    });

    msg.innerText = "Vigilante criado com sucesso";

    document.getElementById("nome").value = "";
    document.getElementById("email").value = "";
    document.getElementById("senha").value = "";

    listarVigilantes();
  } catch (e) {
    msg.innerText = "Erro ao criar vigilante";
  }
};

async function listarVigilantes() {
  const lista = document.getElementById("listaVigilantes");
  lista.innerHTML = "";

  const snapshot = await getDocs(vigilantesRef);

  snapshot.forEach(doc => {
    const v = doc.data();
    const li = document.createElement("li");

    li.innerHTML = `
      ${v.nome} - ${v.email}
      <button onclick="resetarSenha('${v.email}')">Resetar senha</button>
    `;

    lista.appendChild(li);
  });
}

window.resetarSenha = async function (email) {
  await sendPasswordResetEmail(window.auth, email);
  alert("Email de redefinição enviado");
};

listarVigilantes();