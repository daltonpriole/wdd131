document.addEventListener("DOMContentLoaded", () => {
    // 1. Menu Hambúrguer Responsivo
    const hamButton = document.querySelector("#menu");
    const navigation = document.querySelector(".navigation");

    if (hamButton && navigation) {
        hamButton.addEventListener("click", () => {
            navigation.classList.toggle("open");
            hamButton.classList.toggle("open");
        });
    }

    // 2. Rodapé Dinâmico (Ano Atual e Última Modificação)
    const anoElemento = document.getElementById("anoatual");
    if (anoElemento) {
        anoElemento.textContent = new Date().getFullYear();
    }

    const modificacaoElemento = document.getElementById("ultimaModificacao");
    if (modificacaoElemento) {
        modificacaoElemento.textContent = document.lastModified;
    }

    // 3. Galeria de Fotos e Filtros por Capela (Executa apenas em albumfotos.html)
    const gridFotos = document.querySelector(".res-grid");
    if (gridFotos) {
        const atividades = [
            {
                titulo: "Conferência da Estaca São Carlos",
                capela: "Tijuco Preto",
                organizacao: "Estaca São Carlos",
                data: "2026-03-15",
                imageUrl: "images/brasil-medio.webp"
            },
            {
                titulo: "Encontro de Jovens e Seminário",
                capela: "Jardim Ricetti",
                organizacao: "Jovens e Instituto",
                data: "2026-04-18",
                imageUrl: "images/brasil-menor.webp"
            },
            {
                titulo: "Acampamento dos Rapazes e Moças",
                capela: "Parque Santa Felícia",
                organizacao: "Organização dos Jovens",
                data: "2026-05-22",
                imageUrl: "images/brasil-medio.webp"
            },
            {
                titulo: "Noite Familiar e Integração",
                capela: "Vila Prado",
                organizacao: "Sociedade de Socorro",
                data: "2026-06-14",
                imageUrl: "images/brasil-menor.webp"
            },
            {
                titulo: "Projeto Mãos que Ajudam",
                capela: "Cidade Aracy",
                organizacao: "Quórum de Élderes",
                data: "2026-08-09",
                imageUrl: "images/brasil-medio.webp"
            },
            {
                titulo: "Apresentação da Primária",
                capela: "Tijuco Preto",
                organizacao: "Primária",
                data: "2026-10-18",
                imageUrl: "images/brasil-menor.webp"
            }
        ];

        function renderizarCards(lista) {
            gridFotos.innerHTML = "";
            lista.forEach(item => {
                const card = document.createElement("section");
                card.innerHTML = `
                    <h3>${item.titulo}</h3>
                    <p><span class="label">Capela:</span> ${item.capela}</p>
                    <p><span class="label">Organização:</span> ${item.organizacao}</p>
                    <p><span class="label">Data:</span> ${item.data}</p>
                    <img src="${item.imageUrl}" alt="${item.titulo}" loading="lazy">
                `;
                gridFotos.appendChild(card);
            });
        }

        function setFilter(seletor, filterFunction) {
            const botao = document.querySelector(seletor);
            if (!botao) return;

            botao.addEventListener("click", (event) => {
                event.preventDefault();
                document.querySelectorAll(".filter-navigation a").forEach(link => {
                    link.classList.remove("active-filter");
                });
                botao.classList.add("active-filter");
                renderizarCards(atividades.filter(filterFunction));
            });
        }

        setFilter("#all", () => true);
        setFilter("#tijuco", item => item.capela === "Tijuco Preto");
        setFilter("#ricetti", item => item.capela === "Jardim Ricetti");
        setFilter("#santafelicia", item => item.capela === "Parque Santa Felícia");
        setFilter("#vilaprado", item => item.capela === "Vila Prado");
        setFilter("#aracy", item => item.capela === "Cidade Aracy");

        renderizarCards(atividades);
    }

    // 4. Select Dinâmico das 5 Capelas (Executa apenas em formulario.html)
    const selectCapela = document.getElementById("tema");
    if (selectCapela) {
        const capelas = [
            { id: "tijuco-preto", nome: "Capela Tijuco Preto (Sede da Estaca)" },
            { id: "jardim-ricetti", nome: "Capela Jardim Ricetti" },
            { id: "parque-santa-felicia", nome: "Capela Parque Santa Felícia" },
            { id: "vila-prado", nome: "Capela Vila Prado" },
            { id: "cidade-aracy", nome: "Capela Cidade Aracy" },
            { id: "estaca-geral", nome: "Estaca São Carlos (Assuntos Gerais)" }
        ];

        capelas.forEach(capela => {
            const option = document.createElement("option");
            option.value = capela.id;
            option.textContent = capela.nome;
            selectCapela.appendChild(option);
        });
    }

    // 5. Validação: exige Celular OU E-mail preenchido antes do envio
    const formContato = document.getElementById("formContato");
    if (formContato) {
        formContato.addEventListener("submit", (event) => {
            const celular = document.getElementById("celular").value.trim();
            const email = document.getElementById("email").value.trim();

            if (!celular && !email) {
                event.preventDefault();
                alert("Por favor, informe pelo menos um meio de contato (Celular/WhatsApp ou E-mail) para podermos responder.");
            }
        });
    }

    // 6. Contador de Mensagens Enviadas (Executa apenas em avaliacao.html)
    const contadorElemento = document.getElementById("contador-avaliacoes");
    if (contadorElemento) {
        let totalEnvios = Number(window.localStorage.getItem("numContatosZionSud")) || 0;
        totalEnvios++;
        window.localStorage.setItem("numContatosZionSud", totalEnvios);
        contadorElemento.textContent = totalEnvios;
    }
});
