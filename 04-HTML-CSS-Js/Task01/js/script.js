let escalaFonte = 1;

const botaoAumentar = document.getElementById("aumentar-fonte");
const botaoDiminuir = document.getElementById("diminuir-fonte");

function atualizarFonte() {
    document.documentElement.style.setProperty("--fonte-escala", escalaFonte);
}

botaoAumentar?.addEventListener("click", () => {
    escalaFonte = Math.min(2, escalaFonte + 0.1);
    atualizarFonte();
});

botaoDiminuir?.addEventListener("click", () => {
    escalaFonte = Math.max(0.8, escalaFonte - 0.1);
    atualizarFonte();
});

const botaoContraste = document.getElementById("alto-contraste");

botaoContraste?.addEventListener("click", () => {
    const ativado = document.body.classList.toggle("alto-contraste");
    botaoContraste.setAttribute("aria-pressed", String(ativado));
});

const anoAtual = document.getElementById("ano-atual");

if (anoAtual) {
    anoAtual.textContent = new Date().getFullYear();
}

const formulario = document.getElementById("form-contato");
const mensagemFormulario = document.getElementById("mensagem-formulario");

formulario?.addEventListener("submit", (evento) => {
    evento.preventDefault();

    if (formulario.checkValidity()) {
        mensagemFormulario.textContent =
            "Formulário validado com sucesso! Esta é uma demonstração: nenhum dado foi enviado.";
        formulario.reset();
    } else {
        formulario.reportValidity();
    }
});

const botaoFiltro = document.getElementById("filtro-imagem");
const bannerPrincipal = document.getElementById("banner-principal");

botaoFiltro?.addEventListener("click", () => {
    if (!bannerPrincipal) return;

    const ativado = bannerPrincipal.classList.toggle("imagem-filtrada");

    botaoFiltro.setAttribute("aria-pressed", String(ativado));

    botaoFiltro.textContent = ativado
        ? "Desativar filtro visual"
        : "Ativar filtro visual";
});
