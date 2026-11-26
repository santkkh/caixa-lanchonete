// os preços ficam em centavos para a conta não ter erro de arredondamento
const produtos = [
    { nome: "X-Salada", preco: 1500, quantidade: 0 },
    { nome: "Pastel", preco: 800, quantidade: 0 },
    { nome: "Suco natural", preco: 700, quantidade: 0 },
    { nome: "Refrigerante", preco: 600, quantidade: 0 }
];

const areaCardapio = document.getElementById("cardapio");
const listaPedido = document.getElementById("pedido");
const formulario = document.getElementById("formulario");
const areaDinheiro = document.getElementById("area-dinheiro");
const campoRecebido = document.getElementById("recebido");
const textoTroco = document.getElementById("troco");
const mensagem = document.getElementById("mensagem");

function emReais(centavos) {
    return (centavos / 100).toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

// transforma o valor digitado em centavos (aceita vírgula ou ponto)
function lerCentavos(texto) {
    if (texto.trim() === "") {
        return NaN;
    }
    const numero = Number(texto.replace(",", "."));
    return Number.isFinite(numero) ? Math.round(numero * 100) : NaN;
}

// soma o pedido e aplica o desconto
function calcular() {
    let subtotal = 0;
    for (let i = 0; i < produtos.length; i++) {
        subtotal += produtos[i].preco * produtos[i].quantidade;
    }

    let desconto = 0;
    if (subtotal >= 5000) {
        desconto = Math.round(subtotal * 10 / 100);
    }

    return { subtotal: subtotal, desconto: desconto, total: subtotal - desconto };
}

function formaDePagamento() {
    return document.querySelector("input[name='pagamento']:checked").value;
}

function atualizarTroco() {
    const total = calcular().total;
    const recebido = lerCentavos(campoRecebido.value);

    if (total > 0 && recebido >= total) {
        textoTroco.textContent = "Troco: " + emReais(recebido - total);
    } else if (total > 0 && recebido >= 0) {
        textoTroco.textContent = "Faltam " + emReais(total - recebido);
    } else {
        textoTroco.textContent = "";
    }
}

function mudarQuantidade(produto, valor) {
    produto.quantidade += valor;
    mensagem.textContent = "";
    atualizarTela();
}

function criarBotao(texto, descricao, acao) {
    const botao = document.createElement("button");
    botao.type = "button";
    botao.textContent = texto;
    botao.setAttribute("aria-label", descricao);
    botao.addEventListener("click", acao);
    return botao;
}

function criarTexto(texto, classe) {
    const elemento = document.createElement("span");
    elemento.textContent = texto;
    elemento.className = classe || "";
    return elemento;
}

function montarCardapio() {
    for (let i = 0; i < produtos.length; i++) {
        const produto = produtos[i];

        const botao = document.createElement("button");
        botao.type = "button";
        botao.className = "item";
        botao.appendChild(criarTexto(produto.nome));
        botao.appendChild(criarTexto("", "pontos"));
        botao.appendChild(criarTexto(emReais(produto.preco), "preco"));
        botao.addEventListener("click", function () {
            mudarQuantidade(produto, 1);
        });

        areaCardapio.appendChild(botao);
    }
}

// redesenha a comanda
function atualizarTela() {
    let qtdItens = 0;
    listaPedido.textContent = "";

    for (let i = 0; i < produtos.length; i++) {
        const produto = produtos[i];

        if (produto.quantidade > 0) {
            qtdItens += produto.quantidade;

            const controles = document.createElement("span");
            controles.className = "controles";
            controles.appendChild(criarBotao("−", "Tirar um " + produto.nome, function () {
                mudarQuantidade(produto, -1);
            }));
            controles.appendChild(criarTexto(produto.quantidade));
            controles.appendChild(criarBotao("+", "Colocar mais um " + produto.nome, function () {
                mudarQuantidade(produto, 1);
            }));

            const linha = document.createElement("li");
            linha.appendChild(criarTexto(produto.nome));
            linha.appendChild(controles);
            linha.appendChild(criarTexto(emReais(produto.preco * produto.quantidade)));
            listaPedido.appendChild(linha);
        }
    }

    const valores = calcular();
    document.getElementById("subtotal").textContent = emReais(valores.subtotal);
    document.getElementById("desconto").textContent = emReais(valores.desconto);
    document.getElementById("total").textContent = emReais(valores.total);
    document.getElementById("vazio").hidden = qtdItens > 0;
    atualizarTroco();
}

function mostrarMensagem(texto, ehErro) {
    mensagem.textContent = texto;
    mensagem.className = ehErro ? "erro" : "";
}

// mostra o campo de valor recebido só quando for dinheiro
formulario.addEventListener("change", function () {
    areaDinheiro.hidden = formaDePagamento() !== "Dinheiro";
});

campoRecebido.addEventListener("input", function () {
    mostrarMensagem("", false); // apaga o aviso antigo enquanto a pessoa corrige
    atualizarTroco();
});

formulario.addEventListener("submit", function (evento) {
    evento.preventDefault(); // não recarrega a página

    const total = calcular().total;
    const pagamento = formaDePagamento();

    if (total === 0) {
        mostrarMensagem("Adicione pelo menos um item antes de fechar.", true);
        return;
    }

    let resultado = "Pedido fechado no " + pagamento + ": " + emReais(total) + ".";

    if (pagamento === "Dinheiro") {
        const recebido = lerCentavos(campoRecebido.value);
        if (!(recebido >= total)) {
            mostrarMensagem("O valor recebido precisa cobrir o total de " + emReais(total) + ".", true);
            return;
        }
        resultado = "Pedido fechado em dinheiro. Troco: " + emReais(recebido - total) + ".";
    }

    // zera o pedido para o próximo cliente
    for (let i = 0; i < produtos.length; i++) {
        produtos[i].quantidade = 0;
    }
    campoRecebido.value = "";
    atualizarTela();
    mostrarMensagem(resultado, false);
});

montarCardapio();
atualizarTela();
