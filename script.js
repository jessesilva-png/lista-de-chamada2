const nome = document.getElementById("nome");
const data = document.getElementById("data");
const faculdade = document.getElementById("faculdade");
const lista = document.getElementById("lista");
const contador = document.getElementById("contador");
const mensagem = document.getElementById("mensagem");
const filtroData = document.getElementById("filtroData");
const filtroFaculdade = document.getElementById("filtroFaculdade");
const busca = document.getElementById("busca");

let pessoas = JSON.parse(localStorage.getItem("listaChamada")) || [];

const hoje = new Date();
data.value = hoje.toISOString().slice(0,10);

document.getElementById("btnRegistrar").addEventListener("click", registrar);

function registrar(){
  const n = nome.value.trim();
  const d = data.value;
  const f = faculdade.value;

  if(!n || !d || !f){
    mostrarMensagem("Preencha nome, data e faculdade.", true);
    return;
  }

  pessoas.push({
    id: Date.now(),
    nome: n,
    data: d,
    faculdade: f
  });

  salvar();
  nome.value = "";
  faculdade.value = "";
  mostrarMensagem("Presença registrada!");
  renderizar();
}

function excluir(id){
  if(confirm("Deseja excluir este registro?")){
    pessoas = pessoas.filter(p => p.id !== id);
    salvar();
    renderizar();
  }
}

function salvar(){
  localStorage.setItem("listaChamada", JSON.stringify(pessoas));
}

function mostrarMensagem(texto, erro=false){
  mensagem.textContent = texto;
  mensagem.style.color = erro ? "#dc2626" : "#15803d";
  setTimeout(() => mensagem.textContent = "", 2500);
}

function formatarData(d){
  if(!d) return "";
  const [ano,mes,dia] = d.split("-");
  return `${dia}/${mes}/${ano}`;
}

function renderizar(){
  const fd = filtroData.value;
  const ff = filtroFaculdade.value;
  const q = busca.value.trim().toLowerCase();

  const filtradas = pessoas.filter(p =>
    (!fd || p.data === fd) &&
    (!ff || p.faculdade === ff) &&
    (!q || p.nome.toLowerCase().includes(q))
  );

  contador.textContent = `${filtradas.length} ${filtradas.length === 1 ? "pessoa" : "pessoas"}`;

  if(!filtradas.length){
    lista.innerHTML = '<div class="vazio">Nenhuma pessoa encontrada.</div>';
    return;
  }

  filtradas.sort((a,b) => a.nome.localeCompare(b.nome,'pt-BR'));

  lista.innerHTML = filtradas.map(p => `
    <article class="pessoa">
      <div class="pessoa-topo">
        <strong>${esc(p.nome)}</strong>
        <span class="tag">${esc(p.faculdade)}</span>
      </div>
      <p>Data: ${formatarData(p.data)}</p>
      <button class="excluir" onclick="excluir(${p.id})">Excluir</button>
    </article>
  `).join("");
}

function esc(text){
  return text.replace(/[&<>"']/g, c => ({
    "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#039;"
  }[c]));
}

[filtroData, filtroFaculdade, busca].forEach(el =>
  el.addEventListener("input", renderizar)
);

renderizar();
