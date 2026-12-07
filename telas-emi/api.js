// Ajudante usado por TODAS as telas. Se a API mudar de endereço, mude só aqui.
const API = "http://localhost:8080";

async function api(caminho, opcoes = {}) {
  let r;
  try {
    r = await fetch(API + caminho, { headers: { "Content-Type": "application/json" }, ...opcoes });
  } catch {
    throw { erro: "Não consegui falar com a API. Ela está ligada em " + API + "?" };
  }
  if (!r.ok) throw await r.json().catch(() => ({ erro: "Erro " + r.status }));
  return r.status === 204 ? null : r.json();
}

const idUsuario = () => localStorage.getItem("idUsuario");
const param = nome => new URLSearchParams(location.search).get(nome);

function exigirLogin() {
  if (!idUsuario()) location.href = "index.html";
}

function el(tag, texto, classe) {          // cria elemento SEM risco de injetar HTML
  const e = document.createElement(tag);
  if (texto != null) e.textContent = texto;
  if (classe) e.className = classe;
  return e;
}
async function sha256(texto) {
  const dados = new TextEncoder().encode(texto);
  const buffer = await crypto.subtle.digest("SHA-256", dados);
  return [...new Uint8Array(buffer)]
    .map(b => b.toString(16).padStart(2, "0"))
    .join("");
}
function avisar(msg, ok) {
  const a = document.getElementById("aviso");
  a.textContent = msg;
  a.className = ok ? "ok" : "";
  a.style.display = "block";
  setTimeout(() => (a.style.display = "none"), 5000);
}

function mostrarErro(e) {
  const campos = e.campos ? " " + Object.values(e.campos).join(" ") : "";
  avisar((e.erro || "Algo deu errado.") + campos);
}

function topo() {
  document.getElementById("topo").innerHTML =
    '<a href="inicio.html">Início</a><a href="perfil.html">Perfil</a><a href="chat.html">Tutora</a>' +
    '<a class="sair" href="index.html" onclick="localStorage.removeItem(\'idUsuario\')">Sair</a>';
}
