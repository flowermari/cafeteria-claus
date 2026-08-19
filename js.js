// 1. ALTERNÂNCIA ENTRE AS SEÇÕES PRINCIPAIS (Home / Cardápio / Avaliações)
function mudarSecao(idSecao, elementoClicado) {
    document.querySelectorAll('.section').forEach(secao => {
        secao.classList.remove('active-section');
    });
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
        link.setAttribute('aria-selected', 'false');
    });

    document.getElementById(idSecao).classList.add('active-section');
    elementoClicado.classList.add('active');
    elementoClicado.setAttribute('aria-selected', 'true');

    fecharMenuMobile();
}

// 2. ALTERNÂNCIA ENTRE AS ABAS INTERNAS DO CARDÁPIO (Doces / Salgados / Bebidas)
function mudarAba(idAba, botaoClicado) {
    // 1. Esconde todos os blocos de conteúdo das abas
    document.querySelectorAll('.conteudo-aba').forEach(conteudo => {
        conteudo.classList.remove('active-conteudo');
    });

    // 2. Remove a marcação visual/aria de ativo de todos os botões de aba
    document.querySelectorAll('.btn-aba').forEach(botao => {
        botao.classList.remove('active-aba');
        botao.setAttribute('aria-selected', 'false');
    });

    // 3. Ativa a div correspondente ao ID clicado
    document.getElementById(idAba).classList.add('active-conteudo');

    // 4. Destaca visualmente e semanticamente o botão clicado
    botaoClicado.classList.add('active-aba');
    botaoClicado.setAttribute('aria-selected', 'true');
}

// 3. MENU MOBILE (HAMBÚRGUER)
const menuToggle = document.getElementById('menuToggle');
const menuPrincipal = document.getElementById('menuPrincipal');

function fecharMenuMobile() {
    if (!menuToggle || !menuPrincipal) return;
    menuPrincipal.classList.remove('menu-aberto');
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'Abrir menu de navegação');
}

if (menuToggle && menuPrincipal) {
    menuToggle.addEventListener('click', function () {
        const aberto = menuPrincipal.classList.toggle('menu-aberto');
        menuToggle.setAttribute('aria-expanded', String(aberto));
        menuToggle.setAttribute('aria-label', aberto ? 'Fechar menu de navegação' : 'Abrir menu de navegação');
    });
}

// 4. SANITIZAÇÃO DE TEXTO (evita HTML/script injetado nas avaliações)
function escaparHTML(texto) {
    const div = document.createElement('div');
    div.textContent = texto;
    return div.innerHTML;
}

// 5. PERSISTÊNCIA DAS AVALIAÇÕES COM LOCALSTORAGE
const containerComentarios = document.getElementById('containerComentarios');

const avaliacoesIniciais = [
    { 
        nome: "Beatriz Mendes", 
        nota: "⭐⭐⭐⭐⭐", 
        comentario: "O Entremet Baleia Azul é incrivelmente equilibrado, nada enjoativo. A decoração do lugar transmite muita paz." 
    },
    { 
        nome: "Guilherme Rocha", 
        nota: "⭐⭐⭐⭐⭐", 
        comentario: "Os macarons de pérola chamam muita atenção visualmente e são deliciosos. O detalhe das bolhas no site ficou muito bom!" 
    }
];

function carregarAvaliacoes() {
    if (!containerComentarios) return;
    containerComentarios.innerHTML = "";
    
    let avaliacoes = JSON.parse(localStorage.getItem('claus_coffee_reviews'));
    
    if (!avaliacoes) {
        avaliacoes = avaliacoesIniciais;
        localStorage.setItem('claus_coffee_reviews', JSON.stringify(avaliacoes));
    }

    avaliacoes.forEach(review => {
        const card = document.createElement('div');
        card.classList.add('card-avaliacao');
        // Nome e comentário são escapados para não permitir HTML/script no texto do usuário
        card.innerHTML = `
            <div class="card-header">
                <span>${escaparHTML(review.nome)}</span>
                <span class="estrelas">${escaparHTML(review.nota)}</span>
            </div>
            <p>${escaparHTML(review.comentario)}</p>
        `;
        containerComentarios.appendChild(card);
    });
}

// Evento do Formulário de Avaliações
const form = document.getElementById('formAvaliacao');
const mensagemSucesso = document.getElementById('mensagemSucesso');

if (form) {
    form.addEventListener('submit', function(event) {
        event.preventDefault();

        const nomeInput = document.getElementById('nome').value.trim();
        const notaSelect = document.getElementById('nota').value;
        const comentarioTextarea = document.getElementById('comentario').value.trim();

        if (!nomeInput || !comentarioTextarea) {
            return;
        }

        const novaAvaliacao = {
            nome: nomeInput,
            nota: notaSelect,
            comentario: comentarioTextarea
        };

        let avaliacoes = JSON.parse(localStorage.getItem('claus_coffee_reviews')) || [];
        avaliacoes.unshift(novaAvaliacao); 
        localStorage.setItem('claus_coffee_reviews', JSON.stringify(avaliacoes));

        carregarAvaliacoes();
        form.reset();

        if (mensagemSucesso) {
            mensagemSucesso.textContent = 'Avaliação registrada com sucesso! Obrigado por navegar com a gente. ⚓';
            mensagemSucesso.classList.add('visivel');
            setTimeout(() => {
                mensagemSucesso.classList.remove('visivel');
            }, 4000);
        }
    });
}

// Inicialização automática
carregarAvaliacoes();
