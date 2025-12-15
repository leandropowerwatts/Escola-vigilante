import {
  collection,
  getDocs,
  query,
  where,
  addDoc
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

import {
  onAuthStateChanged,
  signOut
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";

const escalasRef = collection(window.db, "escalas");
const confirmacoesRef = collection(window.db, "confirmacoes");
const vigilantesRef = collection(window.db, "vigilantes");

let usuarioAtual = null;

/* ================= AUTH ================= */

onAuthStateChanged(window.auth, async (user) => {
  if (!user) {
    window.location.href = "index.html";
    return;
  }

  usuarioAtual = user;
  carregarNome(user.uid);
  carregarMinhasEscalas(user.uid);
  carregarEscalaGeral();
});

/* ================= UI ================= */

async function carregarNome(uid) {
  const snap = await getDocs(vigilantesRef);
  snap.forEach(doc => {
    const v = doc.data();
    if (v.uid === uid) {
      document.getElementById("nomeVigilante").innerText = v.nome;
    }
  });
}

function cardEscala(e) {
  return `
    <div style="border-bottom:1px solid #ccc;padding:8px 0">
      <strong>${e.dia} - ${e.turno}</strong><br>
      ${e.escolaNome}<br>
      ${e.entrada} às ${e.saida}
    </div>
  `;
}

/* ================= ESCALAS ================= */

async function carregarMinhasEscalas(uid) {
  const q = query(escalasRef, where("vigilanteUid", "==", uid));
  const snap = await getDocs(q);

  const div = document.getElementById("minhaEscala");
  div.innerHTML = "";

  snap.forEach(doc => {
    div.innerHTML += cardEscala(doc.data());
  });
}

async function carregarEscalaGeral() {
  const snap = await getDocs(escalasRef);
  const div = document.getElementById("escalaGeral");
  div.innerHTML = "";

  snap.forEach(doc => {
    div.innerHTML += cardEscala(doc.data());
  });
}

/* ================= CONFIRMAÇÃO ================= */

function onScanSuccess(escolaId) {
  addDoc(confirmacoesRef, {
    vigilanteUid: usuarioAtual.uid,
    vigilanteEmail: usuarioAtual.email,
    escolaId,
    dataHora: new Date()
  });

  alert("Presença confirmada com sucesso!");
}

const qr = new Html5Qrcode("reader");
qr.start(
  { facingMode: "environment" },
  { fps: 10, qrbox: 220 },
  onScanSuccess
);

/* ================= LOGOUT ================= */

window.logout = async function () {
  await signOut(window.auth);
  window.location.href = "index.html";
};