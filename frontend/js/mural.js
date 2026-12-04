const lista = document.getElementById("lista");
const aviso = document.getElementById("aviso");
const form = document.getElementById("form-recado");

function mostrarAviso(texto, classe) {
  aviso.textContent = texto;
  aviso.className = classe;
}

async function carregarRecados() {
  try {
    const resposta = await fetch(API_URL + "/recados");
    const recados = await resposta.json();

    lista.innerHTML = "";
    for (const r of recados) {
      lista.innerHTML += `
        <div class="recado">
          <div><strong>${r.nome}</strong>${r.mensagem}</div>
          <button onclick="apagarRecado(${r.id})">Apagar</button>
        </div>`;
    }
    if (aviso.className === "erro") mostrarAviso("", "");
  } catch (erro) {
    mostrarAviso("Não consegui falar com a API. Se ela estava parada, espere cerca de 1 minuto e recarregue.", "erro");
  }
}

form.addEventListener("submit", async (evento) => {
  evento.preventDefault();

  const dados = {
    nome: document.getElementById("nome").value,
    mensagem: document.getElementById("mensagem").value,
  };

  try {
    const resposta = await fetch(API_URL + "/recados", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(dados),
    });

    if (!resposta.ok) {
      mostrarAviso("Dados inválidos. Confira o nome e a mensagem (mínimo 2 letras).", "erro");
      return;
    }

    form.reset();
    mostrarAviso("Recado enviado!", "ok");
    carregarRecados();
  } catch (erro) {
    mostrarAviso("Não consegui falar com a API.", "erro");
  }
});

async function apagarRecado(id) {
  const resposta = await fetch(API_URL + "/recados/" + id, { method: "DELETE" });
  if (resposta.ok) {
    carregarRecados();
  } else {
    mostrarAviso("Não foi possível apagar.", "erro");
  }
}

carregarRecados();
