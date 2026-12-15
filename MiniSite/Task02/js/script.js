const noticias = [
    {
        categoria: "Futebol",
        titulo: "Futebol brasileiro",
        descricao: "Acompanhe as principais novidades dos clubes e campeonatos nacionais.",
        imagem: "https://images.unsplash.com/photo-1522778119026-d647f0596c20?w=600"
    },
    {
        categoria: "Basquete",
        titulo: "Basquete mundial",
        descricao: "Fique por dentro dos destaques das quadras e das principais competições.",
        imagem: "https://images.unsplash.com/photo-1546519638-68e109498ffc?w=600"
    },
    {
        categoria: "Tênis",
        titulo: "Tênis internacional",
        descricao: "Confira as novidades dos grandes torneios e dos principais atletas.",
        imagem: "https://images.unsplash.com/photo-1622279457486-62dcc4a431d6?w=600"
    },
    {
        categoria: "Futebol Mundial",
        titulo: "Os grandes campeonatos",
        descricao: "Conheça os principais torneios e acompanhe as disputas pelo título.",
        imagem: "https://images.unsplash.com/photo-1522778119026-d647f0596c20?w=600"
    },
    {
        categoria: "Corrida",
        titulo: "Corrida e atletismo",
        descricao: "Descubra novidades sobre provas, atletas e competições de atletismo.",
        imagem: "https://images.unsplash.com/photo-1530549387789-4c1017266635?w=600"
    },
    {
        categoria: "Academia",
        titulo: "Saúde e desempenho",
        descricao: "Informações sobre preparação física, treinamento e desempenho esportivo.",
        imagem: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=600"
    }
];

const listaNoticias = document.getElementById("lista-noticias");
const listaJogos = document.getElementById("lista-jogos");
const botaoContraste = document.getElementById("botao-contraste");
const botaoAumentar = document.getElementById("aumentar-fonte");
const botaoDiminuir = document.getElementById("diminuir-fonte");
const campoBusca = document.getElementById("busca-noticias");

let escalaFonte = 100;

function exibirNoticias(filtro = "") {
    listaNoticias.innerHTML = "";

    const noticiasFiltradas = noticias.filter((noticia) => {
        const texto = `${noticia.titulo} ${noticia.descricao} ${noticia.categoria}`;
        return texto.toLowerCase().includes(filtro.toLowerCase());
    });

    if (noticiasFiltradas.length === 0) {
        listaNoticias.textContent = "Nenhuma notícia encontrada.";
        return;
    }

    noticiasFiltradas.forEach((noticia) => {
        const card = document.createElement("article");
        card.classList.add("card-noticia");

        const imagem = document.createElement("img");
        imagem.src = noticia.imagem;
        imagem.alt = `Imagem ilustrativa: ${noticia.categoria}`;
        imagem.loading = "lazy";

        const categoria = document.createElement("p");
        categoria.classList.add("categoria-noticia");
        categoria.textContent = noticia.categoria;

        const titulo = document.createElement("h3");
        titulo.textContent = noticia.titulo;

        const descricao = document.createElement("p");
        descricao.textContent = noticia.descricao;

        const botaoCompartilhar = document.createElement("button");
        botaoCompartilhar.textContent = "Compartilhar";
        botaoCompartilhar.type = "button";

        botaoCompartilhar.addEventListener("click", () => {
            compartilhar(noticia.titulo, noticia.descricao);
        });

        card.appendChild(imagem);
        card.appendChild(categoria);
        card.appendChild(titulo);
        card.appendChild(descricao);
        card.appendChild(botaoCompartilhar);

        listaNoticias.appendChild(card);
    });
}

function compartilhar(titulo, descricao) {
    const mensagem = `Arena Sports - ${titulo}\n${descricao}`;
    const link = `https://wa.me/?text=${encodeURIComponent(mensagem)}`;

    window.open(link, "_blank", "noopener,noreferrer");
}

async function buscarJogos() {
    listaJogos.innerHTML = "<p>Buscando partidas na API...</p>";

    try {
        const resposta = await fetch(
            "https://www.thesportsdb.com/api/v1/json/123/eventsnextleague.php?id=4328"
        );

        if (!resposta.ok) {
            throw new Error("Não foi possível consultar a API.");
        }

        const dados = await resposta.json();

        listaJogos.innerHTML = "";

        if (!dados.events || dados.events.length === 0) {
            listaJogos.innerHTML = "<p>Nenhuma partida disponível no momento.</p>";
            return;
        }

        dados.events.slice(0, 9).forEach((jogo) => {
            const card = document.createElement("article");
            card.classList.add("card-noticia");

            const titulo = document.createElement("h3");
            titulo.textContent = jogo.strEvent || "Partida esportiva";

            const campeonato = document.createElement("p");
            campeonato.textContent = jogo.strLeague || "Campeonato";

            const data = document.createElement("p");
            data.textContent = `Data: ${jogo.dateEvent || "Não informada"}`;

            const horario = document.createElement("p");
            horario.textContent = `Horário: ${jogo.strTime || "Não informado"}`;

            card.appendChild(titulo);
            card.appendChild(campeonato);
            card.appendChild(data);
            card.appendChild(horario);

            listaJogos.appendChild(card);
        });

    } catch (erro) {
        listaJogos.innerHTML = `
            <p>Não foi possível carregar os jogos neste momento.</p>
            <button type="button" id="tentar-novamente">Tentar novamente</button>
        `;

        const botaoTentar = document.getElementById("tentar-novamente");
        botaoTentar.addEventListener("click", buscarJogos);

        console.error("Erro na API:", erro);
    }
}

botaoContraste.addEventListener("click", () => {
    const ativado = document.body.classList.toggle("alto-contraste");
    botaoContraste.setAttribute("aria-pressed", ativado);
});

botaoAumentar.addEventListener("click", () => {
    if (escalaFonte < 130) {
        escalaFonte += 10;
        document.body.style.zoom = `${escalaFonte}%`;
    }
});

botaoDiminuir.addEventListener("click", () => {
    if (escalaFonte > 80) {
        escalaFonte -= 10;
        document.body.style.zoom = `${escalaFonte}%`;
    }
});

campoBusca.addEventListener("input", () => {
    exibirNoticias(campoBusca.value.trim());
});

document.getElementById("ano-atual").textContent = new Date().getFullYear();

exibirNoticias();
buscarJogos();
