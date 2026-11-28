

// Aguarda o carregamento completo do documento HTML
document.addEventListener("DOMContentLoaded", () => {

    // 1. Obtém e exibe o ano atual automaticamente no rodapé
    const anoElemento = document.getElementById("anoatual");
    if (anoElemento) {
        const anoAtual = new Date().getFullYear();
        anoElemento.textContent = anoAtual;
    }

    // 2. Obtém e exibe a data e hora da última modificação do arquivo
    const modificacaoElemento = document.getElementById("ultimaModificacao");
    if (modificacaoElemento) {
        // document.lastModified retorna uma string contendo a data/hora de modificação do arquivo no servidor
        modificacaoElemento.textContent = document.lastModified;
    }
});

// Array de Produtos fornecido
const produtos = [
    {
        id: "fc-1888",
        nome: "capacitor de fluxo",
        classificacaomedia: 4.5
    },
    {
        id: "fc-2050",
        nome: "fios elétricos",
        classificacaomedia: 4.7
    },
    {
        id: "fs-1987",
        nome: "circuitos de tempo",
        classificacaomedia: 3.5
    },
    {
        id: "ac-2000",
        nome: "reator de baixa tensão",
        classificacaomedia: 3.9
    },
    {
        id: "jj-1969",
        nome: "equalizador de distorção",
        classificacaomedia: 5.0
    }
];

// 1. Preencher as opções do <select> (executa apenas se o elemento existir na página)
const selectProduto = document.getElementById("tema");

if (selectProduto) {
    produtos.forEach(produto => {
        const option = document.createElement("option");
        option.value = produto.id;
        option.textContent = produto.nome;
        selectProduto.appendChild(option);
    });
}

// 2. Contador de avaliações com localStorage na página avaliacao.html
const contadorElemento = document.getElementById("contador-avaliacoes");

if (contadorElemento) {
    // Busca o valor salvo no localStorage (ou inicia com 0 se for a primeira vez)
    let totalAvaliacoes = Number(window.localStorage.getItem("numAvaliacoes")) || 0;

    // Soma 1 ao carregar a página de confirmação
    totalAvaliacoes++;

    // Salva o novo valor no localStorage
    window.localStorage.setItem("numAvaliacoes", totalAvaliacoes);

    // Exibe na tela
    contadorElemento.textContent = totalAvaliacoes;
}

// 3. Preenchimento automático do Rodapé (Ano Atual e Última Modificação)
const anoAtual = document.getElementById("anoatual");
if (anoAtual) {
    anoAtual.textContent = new Date().getFullYear();
}

const ultimaModificacao = document.getElementById("ultimaModificacao");
if (ultimaModificacao) {
    ultimaModificacao.textContent = document.lastModified;
}
