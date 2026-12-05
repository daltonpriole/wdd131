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
            // Capela Tijuco Preto
            {
                titulo: "Atividade Primaria",
                capela: "Tijuco Preto",
                organizacao: "Estaca São Carlos",
                data: "2026-03-15",
                imageUrl: "images/tijuco_primaria.webp"
            },
            {
                titulo: "Encontro de Rapazes e Moças",
                capela: "Tijuco Preto",
                organizacao: "Jovens ORM",
                data: "2026-04-18",
                imageUrl: "images/tijuco_orm.webp"
            },
            {
                titulo: "Atividade Sociedade de Socorro",
                capela: "Tijuco Preto",
                organizacao: "Organização da Sociedade de Socorro",
                data: "2026-05-22",
                imageUrl: "images/tijuco_soc.webp"
            },
            {
                titulo: "Obra Missionária",
                capela: "Tijuco Preto",
                organizacao: "Obra Missionaria",
                data: "2026-06-14",
                imageUrl: "images/tijuco_obra.webp"
            },
            {
                titulo: "Projeto Mãos que Ajudam",
                capela: "Tijuco Preto",
                organizacao: "Lideres de Serviço",
                data: "2026-08-09",
                imageUrl: "images/tijuco_maos.webp"
            },
            {
                titulo: "Atividade Quoruns",
                capela: "Tijuco Preto",
                organizacao: "Quoruns de Elderes e Sumos",
                data: "2026-10-18",
                imageUrl: "images/tijuco_quorum.webp"
            },

            // Capela Jardim Ricetti
            {
                titulo: "Atividade Primaria",
                capela: "Jardim Ricetti",
                organizacao: "Estaca São Carlos",
                data: "2026-03-15",
                imageUrl: "images/ricetti_primaria.webp"
            },
            {
                titulo: "Encontro de Rapazes e Moças",
                capela: "Jardim Ricetti",
                organizacao: "Jovens ORM",
                data: "2026-04-18",
                imageUrl: "images/ricetti_orm.webp"
            },
            {
                titulo: "Atividade Sociedade de Socorro",
                capela: "Jardim Ricetti",
                organizacao: "Organização da Sociedade de Socorro",
                data: "2026-05-22",
                imageUrl: "images/ricetti_soc.webp"
            },
            {
                titulo: "Obra Missionária",
                capela: "Jardim Ricetti",
                organizacao: "Obra Missionaria",
                data: "2026-06-14",
                imageUrl: "images/ricetti_obra.webp"
            },
            {
                titulo: "Projeto Mãos que Ajudam",
                capela: "Jardim Ricetti",
                organizacao: "Lideres de Serviço",
                data: "2026-08-09",
                imageUrl: "images/ricetti_maos.webp"
            },
            {
                titulo: "Atividade Quoruns",
                capela: "Jardim Ricetti",
                organizacao: "Quoruns de Elderes e Sumos",
                data: "2026-10-18",
                imageUrl: "images/ricetti_quorum.webp"
            },

            // Capela Parque Santa Felícia
            {
                titulo: "Atividade Primaria",
                capela: "Parque Santa Felícia",
                organizacao: "Estaca São Carlos",
                data: "2026-03-15",
                imageUrl: "images/santafelicia_primaria.webp"
            },
            {
                titulo: "Encontro de Rapazes e Moças",
                capela: "Parque Santa Felícia",
                organizacao: "Jovens ORM",
                data: "2026-04-18",
                imageUrl: "images/santafelicia_orm.webp"
            },
            {
                titulo: "Atividade Sociedade de Socorro",
                capela: "Parque Santa Felícia",
                organizacao: "Organização da Sociedade de Socorro",
                data: "2026-05-22",
                imageUrl: "images/santafelicia_soc.webp"
            },
            {
                titulo: "Obra Missionária",
                capela: "Parque Santa Felícia",
                organizacao: "Obra Missionaria",
                data: "2026-06-14",
                imageUrl: "images/santafelicia_obra.webp"
            },
            {
                titulo: "Projeto Mãos que Ajudam",
                capela: "Parque Santa Felícia",
                organizacao: "Lideres de Serviço",
                data: "2026-08-09",
                imageUrl: "images/santafelicia_maos.webp"
            },
            {
                titulo: "Atividade Quoruns",
                capela: "Parque Santa Felícia",
                organizacao: "Quoruns de Elderes e Sumos",
                data: "2026-10-18",
                imageUrl: "images/santafelicia_quorum.webp"
            },

            // Capela Vila Prado
            {
                titulo: "Atividade Primaria",
                capela: "Vila Prado",
                organizacao: "Estaca São Carlos",
                data: "2026-03-15",
                imageUrl: "images/vilaprado_primaria.webp"
            },
            {
                titulo: "Encontro de Rapazes e Moças",
                capela: "Vila Prado",
                organizacao: "Jovens ORM",
                data: "2026-04-18",
                imageUrl: "images/vilaprado_orm.webp"
            },
            {
                titulo: "Atividade Sociedade de Socorro",
                capela: "Vila Prado",
                organizacao: "Organização da Sociedade de Socorro",
                data: "2026-05-22",
                imageUrl: "images/vilaprado_soc.webp"
            },
            {
                titulo: "Obra Missionária",
                capela: "Vila Prado",
                organizacao: "Obra Missionaria",
                data: "2026-06-14",
                imageUrl: "images/vilaprado_obra.webp"
            },
            {
                titulo: "Projeto Mãos que Ajudam",
                capela: "Vila Prado",
                organizacao: "Lideres de Serviço",
                data: "2026-08-09",
                imageUrl: "images/vilaprado_maos.webp"
            },
            {
                titulo: "Atividade Quoruns",
                capela: "Vila Prado",
                organizacao: "Quoruns de Elderes e Sumos",
                data: "2026-10-18",
                imageUrl: "images/vilaprado_quorum.webp"
            },

            // Capela Cidade Aracy
            {
                titulo: "Atividade Primaria",
                capela: "Cidade Aracy",
                organizacao: "Estaca São Carlos",
                data: "2026-03-15",
                imageUrl: "images/cidadearacy_primaria.webp"
            },
            {
                titulo: "Encontro de Rapazes e Moças",
                capela: "Cidade Aracy",
                organizacao: "Jovens ORM",
                data: "2026-04-18",
                imageUrl: "images/cidadearacy_orm.webp"
            },
            {
                titulo: "Atividade Sociedade de Socorro",
                capela: "Cidade Aracy",
                organizacao: "Organização da Sociedade de Socorro",
                data: "2026-05-22",
                imageUrl: "images/cidadearacy_soc.webp"
            },
            {
                titulo: "Obra Missionária",
                capela: "Cidade Aracy",
                organizacao: "Obra Missionaria",
                data: "2026-06-14",
                imageUrl: "images/cidadearacy_obra.webp"
            },
            {
                titulo: "Projeto Mãos que Ajudam",
                capela: "Cidade Aracy",
                organizacao: "Lideres de Serviço",
                data: "2026-08-09",
                imageUrl: "images/cidadearacy_maos.webp"
            },
            {
                titulo: "Atividade Quoruns",
                capela: "Cidade Aracy",
                organizacao: "Quoruns de Elderes e Sumos",
                data: "2026-10-18",
                imageUrl: "images/cidadearacy_quorum.webp"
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
