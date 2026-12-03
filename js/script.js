const $ = id => document.getElementById(id);
const brl = n => n.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
const valor = n => n > 0 ? brl(n) : "Consulte o valor";   // preço 0 = ainda sem preço
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;" }[c]));
const norm = s => String(s).normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
const texto = (id, t) => { const el = $(id); if (el) el.textContent = t; };
const guardar = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };
const ler = (k, padrao) => { try { return JSON.parse(localStorage.getItem(k)) ?? padrao; } catch (e) { return padrao; } };

const PAGAMENTOS = CONFIG.pagamentos || ["Pix", "Cartão", "Dinheiro"];

let categoria = "Todos", sub = "Todos", busca = "";
let carrinho = ler("carrinho", {});     // { "id|tamanho": quantidade }
let dados = ler("dados", {});           // nome, endereço, entrega e pagamento do cliente
const escolha = {};                     // { idDoProduto: tamanho escolhido }
let visiveis = [], zoomPos = 0, linkZap = "";

const salvar = () => guardar("carrinho", carrinho);
const chave = (id, tam) => id + "|" + (tam || "");
const esgotadoTam = (p, t) => (p.tamanhosEsgotados || []).includes(t);

document.title = CONFIG.titulo || (CONFIG.loja + " – Catálogo");
texto("loja", CONFIG.loja);
texto("frase", CONFIG.frase || "");

/* ---------- Abas, busca e grade ---------- */
function desenharTabs() {
  const ativas = CATEGORIAS.filter(c => PRODUTOS.some(p => p.categoria === c));
  $("tabs").innerHTML = ["Todos", ...ativas].map(c =>
    `<button class="tab" type="button" data-c="${esc(c)}" aria-pressed="${c === categoria}">${esc(c)}</button>`).join("");
}

function desenharSub() {
  const nomes = categoria === "Todos" ? [] : [...new Set(PRODUTOS.filter(p => p.categoria === categoria).map(p => p.nome))];
  $("subtabs").innerHTML = nomes.length > 1 && !busca
    ? ["Todos", ...nomes].map(n => `<button class="sub" type="button" data-sub="${esc(n)}" aria-pressed="${n === sub}">${esc(n)}</button>`).join("")
    : "";
}

function desenharGrid() {
  const q = norm(busca.trim());
  visiveis = PRODUTOS.filter(p => q
    ? norm(p.codigo + " " + p.nome + " " + p.categoria).includes(q)
    : (categoria === "Todos" || p.categoria === categoria) && (sub === "Todos" || p.nome === sub));
  if (!visiveis.length) { $("grid").innerHTML = '<p class="vazio">Nenhum produto encontrado.</p>'; return; }
  $("grid").innerHTML = visiveis.map(p => `
    <article class="item${p.esgotado ? " fora" : ""}">
      <button class="thumb" type="button" data-zoom="${p.id}" aria-label="Ampliar foto de ${esc(p.codigo || p.nome)}">
        ${p.img ? `<img src="${esc(p.img)}" alt="${esc((p.codigo ? p.codigo + " – " : "") + p.nome)}" loading="lazy">` : (ICONES[p.categoria] || "🛍️")}
        ${p.codigo ? `<span class="codigo">${esc(p.codigo)}</span>` : ""}
        ${p.esgotado ? '<span class="esgotado">Esgotado</span>' : ""}
      </button>
      <div class="info">
        <span class="cat">${esc(p.categoria)}</span>
        <span class="nome">${esc(p.nome)}</span>
        <span class="preco">${valor(p.preco)}</span>
        ${p.detalhes && p.detalhes.length ? `<details class="detalhes"><summary>Ver detalhes</summary><ul>${p.detalhes.map(d => `<li>${esc(d)}</li>`).join("")}</ul></details>` : ""}
        ${p.tamanhos && p.tamanhos.length ? `
          <div class="tamanhos" id="tam-${p.id}" role="group" aria-label="Tamanho">
            <span class="tam-rot">Tamanho</span>
            <div class="tam-lista">${p.tamanhos.map(t => `<button type="button" class="tam" data-tam="${esc(t)}" data-p="${p.id}" aria-pressed="${escolha[p.id] === t}"${esgotadoTam(p, t) ? " disabled title=\"Esgotado\"" : ""}>${esc(t)}</button>`).join("")}</div>
          </div>` : ""}
        <button class="add" type="button" data-add="${p.id}"${p.esgotado ? " disabled" : ""}>${p.esgotado ? "Esgotado" : "Adicionar ao pedido"}</button>
      </div>
    </article>`).join("");
  protegerFotos();
}

/* Se uma foto não carregar (nome errado, arquivo faltando), mostra o ícone da categoria no lugar */
function protegerFotos() {
  $("grid").querySelectorAll(".thumb img").forEach(img => img.addEventListener("error", () => {
    const btn = img.closest(".thumb");
    const p = PRODUTOS.find(x => x.id == btn.dataset.zoom);
    img.remove();
    btn.insertBefore(document.createTextNode((p && ICONES[p.categoria]) || "🛍️"), btn.firstChild);
  }, { once: true }));
}

/* ---------- Foto ampliada ---------- */
function abrirZoom(id) {
  zoomPos = Math.max(0, visiveis.findIndex(p => p.id == id));
  mostrarZoom(0);
  $("zoom").hidden = false;
}
function mostrarZoom(delta) {
  const com = visiveis.filter(p => p.img);
  if (!com.length) return;
  const atual = visiveis[zoomPos];
  let i = com.indexOf(atual);
  if (i < 0) i = 0;
  const p = com[(i + delta + com.length) % com.length];
  zoomPos = visiveis.indexOf(p);
  $("zoomImg").src = p.img;
  $("zoomImg").alt = p.nome;
  texto("zoomCap", (p.codigo ? p.codigo + " – " : "") + p.nome + " – " + valor(p.preco));
}
const fecharZoom = () => { $("zoom").hidden = true; };

/* ---------- Carrinho ---------- */
function itens() {
  return Object.entries(carrinho).map(([k, q]) => {
    const [id, tam = ""] = k.split("|");
    return { k, p: PRODUTOS.find(x => x.id == id), tam, q };
  }).filter(i => i.p && i.q > 0);
}

function desenharCarrinho() {
  const it = itens();
  const qtd = it.reduce((s, i) => s + i.q, 0);
  const total = it.reduce((s, i) => s + i.q * i.p.preco, 0);
  $("badge").hidden = qtd === 0;
  $("badge").textContent = qtd;
  $("abrir").setAttribute("aria-label", "Abrir meu pedido (" + qtd + (qtd === 1 ? " item)" : " itens)"));
  $("total").textContent = brl(total);
  $("lista").innerHTML = it.length ? it.map(({ k, p, tam, q }) => `
    <li class="linha">
      <span class="n">${esc((p.codigo ? p.codigo + " – " : "") + p.nome)}${tam ? `<small class="tam-linha">Tamanho ${esc(tam)}</small>` : ""}</span>
      <span class="p">${valor(p.preco * q)}</span>
      <div class="qtd">
        <button type="button" data-menos="${esc(k)}" aria-label="Diminuir">−</button>
        <span>${q}</span>
        <button type="button" data-mais="${esc(k)}" aria-label="Aumentar">+</button>
        <button type="button" class="remover" data-remover="${esc(k)}">Remover</button>
      </div>
    </li>`).join("") : '<li class="vazio">Seu pedido está vazio. Adicione produtos do catálogo.</li>';
  $("enviar").disabled = !it.length;
}

function mudar(k, delta) {
  carrinho[k] = Math.max(0, (carrinho[k] || 0) + delta);
  if (!carrinho[k]) delete carrinho[k];
  salvar(); desenharCarrinho();
}
function remover(k) { delete carrinho[k]; salvar(); desenharCarrinho(); }

function adicionar(btn) {
  const p = PRODUTOS.find(x => x.id == btn.dataset.add);
  if (!p || p.esgotado) return;
  if (p.tamanhos && p.tamanhos.length && !escolha[p.id]) { $("tam-" + p.id).classList.add("erro"); return; }
  mudar(chave(p.id, escolha[p.id]), 1);
  btn.textContent = "Adicionado ✓";
  setTimeout(() => { btn.textContent = "Adicionar ao pedido"; }, 1200);
}

function escolherTamanho(btn) {
  const id = btn.dataset.p;
  escolha[id] = btn.dataset.tam;
  const grupo = $("tam-" + id);
  grupo.classList.remove("erro");
  grupo.querySelectorAll(".tam").forEach(b => b.setAttribute("aria-pressed", b === btn));
}

/* ---------- Gaveta, dados do cliente e envio ---------- */
function abrirGaveta() {
  $("pedido").hidden = false; $("confirma").hidden = true;
  $("fundo").classList.add("on"); $("gaveta").classList.add("on");
}
function fecharGaveta() { $("fundo").classList.remove("on"); $("gaveta").classList.remove("on"); }

function prepararCampos() {
  $("pagamento").innerHTML = PAGAMENTOS.map(f => `<option>${esc(f)}</option>`).join("");
  $("nome").value = dados.nome || "";
  $("endereco").value = dados.endereco || "";
  if (dados.pagamento && PAGAMENTOS.includes(dados.pagamento)) $("pagamento").value = dados.pagamento;
  const r = document.querySelector(`input[name="entrega"][value="${dados.entrega || "Entrega"}"]`);
  if (r) r.checked = true;
  atualizarEntrega();
}
const entregaAtual = () => document.querySelector('input[name="entrega"]:checked').value;
function atualizarEntrega() { $("lblEnd").hidden = entregaAtual() === "Retirada"; }
function guardarDados() {
  dados = { nome: $("nome").value.trim(), endereco: $("endereco").value.trim(), entrega: entregaAtual(), pagamento: $("pagamento").value };
  guardar("dados", dados);
}

function enviar() {
  const it = itens();
  if (!it.length) return;
  guardarDados();
  const falta = !dados.nome ? "nome" : (dados.entrega === "Entrega" && !dados.endereco ? "endereco" : "");
  if (falta) { const c = $(falta); c.classList.add("erro-campo"); c.focus(); return; }
  const linhas = it.map(({ p, tam, q }) =>
    `• ${q}x ${p.codigo ? p.codigo + " – " : ""}${p.nome}${tam ? " (tam. " + tam + ")" : ""} – ${valor(p.preco * q)}`);
  const total = it.reduce((s, i) => s + i.q * i.p.preco, 0);
  const consultar = it.some(i => !(i.p.preco > 0)) ? " + itens a consultar" : "";
  const receber = dados.entrega === "Entrega" ? `Entrega – ${dados.endereco}` : "Retirada";
  const msg = `Olá! Me chamo ${dados.nome} e quero fazer este pedido:\n\n${linhas.join("\n")}\n\nTotal: ${brl(total)}${consultar}\n\nRecebimento: ${receber}\nPagamento: ${dados.pagamento}`;
  linkZap = `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(msg)}`;
  $("abrirZap").href = linkZap;
  $("pedido").hidden = true; $("confirma").hidden = false;
  window.open(linkZap, "_blank");   // se o navegador bloquear, o botão "Abrir WhatsApp" resolve
}

function jaEnviei() { carrinho = {}; salvar(); desenharCarrinho(); fecharGaveta(); }

/* ---------- Eventos ---------- */
document.addEventListener("click", e => {
  const t = e.target.closest("button");
  if (!t) return;
  if (t.dataset.zoom) abrirZoom(t.dataset.zoom);
  else if (t.dataset.z) mostrarZoom(+t.dataset.z);
  else if (t.dataset.c) { categoria = t.dataset.c; sub = "Todos"; desenharTabs(); desenharSub(); desenharGrid(); }
  else if (t.dataset.sub) { sub = t.dataset.sub; desenharSub(); desenharGrid(); }
  else if (t.dataset.tam) escolherTamanho(t);
  else if (t.dataset.add) adicionar(t);
  else if (t.dataset.mais) mudar(t.dataset.mais, 1);
  else if (t.dataset.menos) mudar(t.dataset.menos, -1);
  else if (t.dataset.remover) remover(t.dataset.remover);
});
$("busca").addEventListener("input", e => { busca = e.target.value; desenharSub(); desenharGrid(); });
document.querySelectorAll('input[name="entrega"]').forEach(r => r.addEventListener("change", () => { atualizarEntrega(); guardarDados(); }));
["nome", "endereco"].forEach(id => $(id).addEventListener("input", e => e.target.classList.remove("erro-campo")));
$("abrir").onclick = abrirGaveta;
$("fechar").onclick = fecharGaveta;
$("fundo").onclick = fecharGaveta;
$("enviar").onclick = enviar;
$("jaEnviei").onclick = jaEnviei;
$("voltar").onclick = () => { $("pedido").hidden = false; $("confirma").hidden = true; };
$("limpar").onclick = () => { carrinho = {}; salvar(); desenharCarrinho(); };
$("zoomX").onclick = fecharZoom;
$("zoom").addEventListener("click", e => { if (e.target.id === "zoom") fecharZoom(); });
document.addEventListener("keydown", e => {
  if (e.key === "Escape") { fecharZoom(); fecharGaveta(); }
  if (!$("zoom").hidden && e.key === "ArrowRight") mostrarZoom(1);
  if (!$("zoom").hidden && e.key === "ArrowLeft") mostrarZoom(-1);
});

prepararCampos();
desenharTabs(); desenharSub(); desenharGrid(); desenharCarrinho();