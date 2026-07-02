// ==========================================================================
// 1. GESTÃO DE DADOS (CONTEÚDO DINÂMICO)
// ==========================================================================

const dadosDicas = [
    {
        titulo: "Luminosidade Certa",
        descricao: "A maioria das hortaliças precisa de pelo menos 4 a 6 horas diárias de sol direto. Garanta que seu vaso esteja no ponto certo da casa."
    },
    {
        titulo: "Rega Equilibrada",
        descricao: "Nem seca demais, nem encharcada. Coloque o dedo na terra: se sair sujo, está úmida. Se sair limpo, é hora de regar de forma suave."
    },
    {
        titulo: "Solo Nutritivo",
        descricao: "Use uma mistura enriquecida com composto orgânico ou húmus de minhoca. A terra fofa facilita o crescimento das raízes."
    }
];

const dadosPlantas = [
    { nome: "Hortelã", instrucao: "Gosta de umidade e cresce rápido. Atenção: plante em vaso isolado pois ela se espalha muito!" },
    { nome: "Manjericão", instrucao: "Adora sol direto e calor. Regue a base e colha sempre as folhas do topo para estimular o crescimento." },
    { nome: "Alface", instrucao: "Raízes curtas ideais para vasos rasos. Prefira o sol da manhã e mantenha a terra sempre levemente úmida." }
];

const dadosFaq = [
    {
        pergunta: "Como combater pragas de forma natural?",
        resposta: "Utilize uma solução de água morna com sabão neutro de coco ou óleo de Neem borrifado nas folhas ao final do dia (nunca sob sol forte)."
    },
    {
        pergunta: "Qual o melhor tamanho de vaso?",
        resposta: "Para ervas e temperos, vasos com profundidade de 15 a 20cm são suficientes. Raízes maiores (como tomate) pedem recipientes de 30cm ou mais."
    },
    {
        pergunta: "Preciso de furos no fundo do vaso?",
        resposta: "Sim, absolutamente indispensável! Sem furos de drenagem, a água acumula no fundo, apodrecendo as raízes da sua planta."
    }
];

// ==========================================================================
// 2. RENDERIZAÇÃO DINÂMICA
// ==========================================================================

function inicializarConteudo() {
    // Renderizando Cards de Dicas
    const gridDicas = document.getElementById('grid-dicas');
    gridDicas.innerHTML = dadosDicas.map(dica => `
        <article class="card">
            <h3>${dica.titulo}</h3>
            <p>${dica.descricao}</p>
        </article>
    `).join('');

    // Renderizando Slides do Carrossel
    const carrosselTrack = document.getElementById('carousel-track');
    carrosselTrack.innerHTML = dadosPlantas.map((planta, index) => `
        <li class="carousel-slide" role="group" aria-roledescription="slide" aria-label="${index + 1} de ${dadosPlantas.length}">
            <h3>${planta.nome}</h3>
            <p>${planta.instrucao}</p>
        </li>
    `).join('');

    // Renderizando Acordeões (FAQ)
    const accordionContainer = document.getElementById('accordion-container');
    accordionContainer.innerHTML = dadosFaq.map((item, index) => `
        <div class="accordion-item">
            <button class="accordion-trigger" aria-expanded="false" aria-controls="panel-${index}" id="tab-${index}">
                <span>${item.pergunta}</span>
                <span class="accordion-icon" aria-hidden="true">▼</span>
            </button>
            <div id="panel-${index}" class="accordion-panel" role="region" aria-labelledby="tab-${index}">
                <p style="padding: 1rem 0;">${item.resposta}</p>
            </div>
        </div>
    `).join('');
}

// ==========================================================================
// 3. FERRAMENTAS DE ACESSIBILIDADE
// ==========================================================================

function configurarAcessibilidade() {
    // Alto Contraste
    const btnContrast = document.getElementById('btn-high-contrast');
    btnContrast.addEventListener('click', () => {
        document.body.classList.toggle('high-contrast');
        const ativado = document.body.classList.contains('high-contrast');
        btnContrast.setAttribute('aria-pressed', ativado);
    });

    // Controle do Tamanho da Fonte Global
    let currentSize = 100; // Porcentagem inicial
    const step = 10;
    const minSize = 80;
    const maxSize = 150;

    document.getElementById('btn-font-increase').addEventListener('click', () => {
        if (currentSize < maxSize) {
            currentSize += step;
            document.documentElement.style.setProperty('--base-size', `${currentSize}%`);
        }
    });

    document.getElementById('btn-font-decrease').addEventListener('click', () => {
        if (currentSize > minSize) {
            currentSize -= step;
            document.documentElement.style.setProperty('--base-size', `${currentSize}%`);
        }
    });
}

// ==========================================================================
// 4. LÓGICA DOS COMPONENTES (CARROSSEL & ACORDEÃO)
// ==========================================================================

function configurarCarrossel() {
    const track = document.getElementById('carousel-track');
    const nextButton = document.getElementById('carousel-next');
    const prevButton = document.getElementById('carousel-prev');
    let currentIndex = 0;

    const updateCarousel = () => {
        track.style.transform = `translateX(-${currentIndex * 100}%)`;
    };

    nextButton.addEventListener('click', () => {
        currentIndex = (currentIndex + 1) % dadosPlantas.length;
        updateCarousel();
    });

    prevButton.addEventListener('click', () => {
        currentIndex = (currentIndex - 1 + dadosPlantas.length) % dadosPlantas.length;
        updateCarousel();
    });
}

function configurarAcordeao() {
    const triggers = document.querySelectorAll('.accordion-trigger');

    triggers.forEach(trigger => {
        trigger.addEventListener('click', () => {
            const isExpanded = trigger.getAttribute('aria-expanded') === 'true';
            const panel = trigger.nextElementSibling;

            // Fecha todos os painéis abertos antes de abrir o novo (Opcional - Melhora UX)
            triggers.forEach(t => {
                t.setAttribute('aria-expanded', 'false');
                t.nextElementSibling.style.maxHeight = null;
            });

            if (!isExpanded) {
                trigger.setAttribute('aria-expanded', 'true');
                panel.style.maxHeight = panel.scrollHeight + "px";
            } else {
                trigger.setAttribute('aria-expanded', 'false');
                panel.style.maxHeight = null;
            }
        });
    });
}

// ==========================================================================
// 5. ANIMAÇÃO SCROLL REVEAL (INTERSECTION OBSERVER)
// ==========================================================================

function configurarScrollReveal() {
    const elementosParaRevelar = document.querySelectorAll('.reveal');
    
    const observerOptions = {
        root: null,
        threshold: 0.1, // Dispara quando 10% do elemento surge na tela
        rootMargin: "0px 0px -50px 0px"
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target); // Deixa de observar após animar
            }
        });
    }, observerOptions);

    elementosParaRevelar.forEach(el => observer.observe(el));
}

// ==========================================================================
// INICIALIZAÇÃO GERAL
// ==========================================================================
document.addEventListener('DOMContentLoaded', () => {
    inicializarConteudo();
    configurarAcessibilidade();
    configurarCarrossel();
    configurarAcordeao();
    configurarScrollReveal();
});