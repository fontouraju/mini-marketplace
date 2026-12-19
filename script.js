// ===== Etapa 1: Catálogo =====
const produtos = [
  { id: 1, nome: "Teclado Mecânico Rosa", preco: 249.90, imagem: "imagens/teclado.png" },
  { id: 2, nome: "Mouse Sem Fio Rosa", preco: 89.90, imagem: "imagens/mouse.png" },
  { id: 3, nome: "Headphone Gamer Rosa", preco: 189.90, imagem: "imagens/fone.png" },
  { id: 4, nome: "Smartwatch Rosa", preco: 259.90, imagem: "imagens/smartwatch.png" },
  { id: 5, nome: "Headset Gamer Rosa", preco: 159.90, imagem: "imagens/headset.png" },
  { id: 6, nome: "Caixa de Som Rosa", preco: 99.90, imagem: "imagens/caixa de som.png" }
];

// ===== Etapa 2: Carrinho (recuperado do localStorage) =====
let carrinho = JSON.parse(localStorage.getItem("carrinho")) || [];

// Elementos da página
const vitrine = document.getElementById("vitrine");
const painelCarrinho = document.getElementById("carrinho");
const overlay = document.getElementById("overlay");
const contador = document.getElementById("contador");
const itensCarrinho = document.getElementById("itens-carrinho");
const totalEl = document.getElementById("total");
const btnFinalizar = document.getElementById("btn-finalizar");
const msgCarrinho = document.getElementById("msg-carrinho");
const checkout = document.getElementById("checkout");
const resumoTotal = document.getElementById("resumo-total");
const inputCep = document.getElementById("input-cep");
const btnBuscarCep = document.getElementById("btn-buscar-cep");
const msgCep = document.getElementById("msg-cep");
const formCheckout = document.getElementById("form-checkout");
const confirmacao = document.getElementById("confirmacao");
const textoConfirmacao = document.getElementById("texto-confirmacao");

function formatarPreco(valor) {
  return "R$ " + valor.toFixed(2).replace(".", ",");
}

function calcularTotal() {
  return carrinho.reduce((soma, item) => soma + item.preco, 0);
}

function salvarCarrinho() {
  localStorage.setItem("carrinho", JSON.stringify(carrinho));
}

function renderizarProdutos() {
  produtos.forEach((produto) => {
    const card = document.createElement("article");
    card.className = "card";
    card.innerHTML = `
      <img src="${produto.imagem}" alt="${produto.nome}">
      <div class="card-info">
        <h3>${produto.nome}</h3>
        <p class="preco">${formatarPreco(produto.preco)}</p>
        <p class="parcela">ou 3x de ${formatarPreco(produto.preco / 3)} sem juros</p>
      </div>
    `;

    const botao = document.createElement("button");
    botao.textContent = "Adicionar ao Carrinho";
    botao.addEventListener("click", () => adicionarAoCarrinho(produto.id));
    card.querySelector(".card-info").appendChild(botao);

    vitrine.appendChild(card);
  });
}

function adicionarAoCarrinho(id) {
  const produto = produtos.find((p) => p.id === id);
  carrinho.push(produto);
  salvarCarrinho();
  renderizarCarrinho();
  abrirCarrinho();
}

function removerDoCarrinho(posicao) {
  carrinho = carrinho.filter((item, i) => i !== posicao);
  salvarCarrinho();
  renderizarCarrinho();
}

function renderizarCarrinho() {
  itensCarrinho.innerHTML = "";

  if (carrinho.length === 0) {
    itensCarrinho.innerHTML = '<p class="vazio">Seu carrinho está vazio 💗</p>';
  }

  carrinho.forEach((item, posicao) => {
    const div = document.createElement("div");
    div.className = "item";
    div.innerHTML = `<span>${item.nome}<strong>${formatarPreco(item.preco)}</strong></span>`;

    const botao = document.createElement("button");
    botao.textContent = "Remover";
    botao.addEventListener("click", () => removerDoCarrinho(posicao));
    div.appendChild(botao);

    itensCarrinho.appendChild(div);
  });

  totalEl.textContent = "Total: " + formatarPreco(calcularTotal());
  contador.textContent = carrinho.length;
}

// ===== Abrir e fechar painéis =====
function abrirCarrinho() {
  painelCarrinho.classList.add("aberto");
  overlay.hidden = false;
}

function fecharTudo() {
  painelCarrinho.classList.remove("aberto");
  checkout.hidden = true;
  confirmacao.hidden = true;
  overlay.hidden = true;
  msgCarrinho.textContent = "";
}

document.getElementById("btn-abrir-carrinho").addEventListener("click", abrirCarrinho);
document.getElementById("btn-fechar-carrinho").addEventListener("click", fecharTudo);
document.getElementById("btn-fechar-checkout").addEventListener("click", fecharTudo);
document.getElementById("btn-fechar-confirmacao").addEventListener("click", fecharTudo);
overlay.addEventListener("click", fecharTudo);

// ===== Etapa 3: Checkout e ViaCEP =====
btnFinalizar.addEventListener("click", () => {
  if (carrinho.length === 0) {
    msgCarrinho.textContent = "Adicione pelo menos 1 item para finalizar.";
    msgCarrinho.className = "mensagem erro";
    return;
  }
  painelCarrinho.classList.remove("aberto");
  resumoTotal.textContent = "Valor total a pagar: " + formatarPreco(calcularTotal());
  checkout.hidden = false;
});

async function buscarEndereco(cep) {
  // valida 8 dígitos numéricos
  if (!/^\d{8}$/.test(cep)) {
    msgCep.textContent = "CEP inválido. Digite 8 números.";
    msgCep.className = "mensagem erro";
    return;
  }

  msgCep.textContent = "Buscando...";
  msgCep.className = "mensagem";

  try {
    const resposta = await fetch(`https://viacep.com.br/ws/${cep}/json/`);
    if (!resposta.ok) {
      throw new Error("Erro de rede");
    }
    const dados = await resposta.json();

    if (dados.erro) {
      msgCep.textContent = "CEP não encontrado.";
      msgCep.className = "mensagem erro";
      return;
    }

    document.getElementById("rua").value = dados.logradouro;
    document.getElementById("bairro").value = dados.bairro;
    document.getElementById("cidade").value = `${dados.localidade}/${dados.uf}`;
    msgCep.textContent = "Endereço encontrado!";
    msgCep.className = "mensagem sucesso";
  } catch (erro) {
    msgCep.textContent = "Não foi possível buscar o CEP. Tente novamente.";
    msgCep.className = "mensagem erro";
  }
}

btnBuscarCep.addEventListener("click", () => buscarEndereco(inputCep.value.trim()));

// ===== Etapa 4: Conclusão do pedido =====
formCheckout.addEventListener("submit", (event) => {
  event.preventDefault();

  const total = formatarPreco(calcularTotal());
  const rua = document.getElementById("rua").value;
  const numero = document.getElementById("numero").value;
  const cidade = document.getElementById("cidade").value;

  textoConfirmacao.textContent = `Compra realizada com sucesso! Seu pedido no valor de ${total} será enviado para ${rua}, ${numero} - ${cidade}.`;

  carrinho = [];
  localStorage.removeItem("carrinho");
  renderizarCarrinho();

  formCheckout.reset();
  msgCep.textContent = "";
  checkout.hidden = true;
  confirmacao.hidden = false;
});

// ===== Início =====
renderizarProdutos();
renderizarCarrinho();