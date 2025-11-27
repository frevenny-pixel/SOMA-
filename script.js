// ========================================
// SOMA - JavaScript para Interatividade
// ========================================

// ========================================
// MENU RESPONSIVO
// ========================================

const navToggle = document.getElementById('navToggle');
const navMenu = document.getElementById('navMenu');

if (navToggle) {
    navToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        navToggle.textContent = navMenu.classList.contains('active') ? '✕ Fechar' : '☰ Menu';
    });

    // Fechar menu ao clicar em um link
    const navLinks = navMenu.querySelectorAll('a');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            navToggle.textContent = '☰ Menu';
        });
    });
}

// ========================================
// ABAS / TABS
// ========================================

const tabButtons = document.querySelectorAll('.tab-button');
const tabContents = document.querySelectorAll('.tab-content');

tabButtons.forEach(button => {
    button.addEventListener('click', () => {
        // Remove classe active de todos os botões e conteúdos
        tabButtons.forEach(btn => btn.classList.remove('active'));
        tabContents.forEach(content => content.classList.remove('active'));

        // Adiciona classe active ao botão clicado
        button.classList.add('active');

        // Mostra o conteúdo correspondente
        const tabName = button.getAttribute('data-tab');
        const tabContent = document.getElementById(tabName);
        if (tabContent) {
            tabContent.classList.add('active');
        }
    });
});

// ========================================
// FAQ - ACORDEÃO
// ========================================

const faqQuestions = document.querySelectorAll('.faq-question');

faqQuestions.forEach(question => {
    question.addEventListener('click', () => {
        const faqItem = question.parentElement;
        const isActive = faqItem.classList.contains('active');

        // Fecha todos os itens
        document.querySelectorAll('.faq-item').forEach(item => {
            item.classList.remove('active');
        });

        // Abre o item clicado se não estava ativo
        if (!isActive) {
            faqItem.classList.add('active');
        }
    });
});

// ========================================
// BOTÃO VOLTAR AO TOPO
// ========================================

const backToTopButton = document.getElementById('backToTop');

window.addEventListener('scroll', () => {
    if (window.pageYOffset > 300) {
        backToTopButton.classList.add('show');
    } else {
        backToTopButton.classList.remove('show');
    }
});

if (backToTopButton) {
    backToTopButton.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// ========================================
// ANIMAÇÕES AO ROLAR
// ========================================

const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observar cards
document.querySelectorAll('.card, .step, .team-member, .download-card').forEach(element => {
    element.style.opacity = '0';
    element.style.transform = 'translateY(20px)';
    element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(element);
});

// ========================================
// BUSCA / FILTRO DE CARTAS
// ========================================

function filterCartas(searchTerm) {
    const cartas = document.querySelectorAll('.carta');
    searchTerm = searchTerm.toLowerCase();

    cartas.forEach(carta => {
        const pergunta = carta.querySelector('.carta-pergunta').textContent.toLowerCase();
        if (pergunta.includes(searchTerm)) {
            carta.style.display = 'block';
        } else {
            carta.style.display = 'none';
        }
    });
}

// Adicionar campo de busca dinamicamente (opcional)
function addSearchFeature() {
    const cartasSection = document.getElementById('cartas');
    if (cartasSection) {
        const searchContainer = document.createElement('div');
        searchContainer.className = 'search-container';
        searchContainer.style.cssText = `
            margin: 20px 0;
            text-align: center;
        `;

        const searchInput = document.createElement('input');
        searchInput.type = 'text';
        searchInput.placeholder = 'Buscar perguntas...';
        searchInput.style.cssText = `
            padding: 10px 20px;
            width: 100%;
            max-width: 400px;
            border: 2px solid #ECF0F1;
            border-radius: 5px;
            font-size: 1rem;
        `;

        searchInput.addEventListener('input', (e) => {
            filterCartas(e.target.value);
        });

        searchContainer.appendChild(searchInput);
        cartasSection.insertBefore(searchContainer, cartasSection.querySelector('.tabs'));
    }
}

// Chamar função de busca
addSearchFeature();

// ========================================
// SMOOTH SCROLL PARA LINKS ÂNCORA
// ========================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href !== '#' && document.querySelector(href)) {
            e.preventDefault();
            const target = document.querySelector(href);
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ========================================
// CONTADOR DE SEÇÕES VISITADAS
// ========================================

const sections = document.querySelectorAll('section[id]');
const visitedSections = new Set();

const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            visitedSections.add(entry.target.id);
            localStorage.setItem('visitedSections', JSON.stringify([...visitedSections]));
        }
    });
}, { threshold: 0.5 });

sections.forEach(section => {
    sectionObserver.observe(section);
});

// ========================================
// CARREGAMENTO DE PÁGINA
// ========================================

window.addEventListener('load', () => {
    console.log('SOMA - Site carregado com sucesso!');
    console.log('Versão: 2.0 - Completa e Intuitiva');
});

// ========================================
// TRATAMENTO DE ERROS
// ========================================

window.addEventListener('error', (event) => {
    console.error('Erro detectado:', event.error);
});

// ========================================
// FUNÇÕES UTILITÁRIAS
// ========================================

// Função para copiar texto
function copyToClipboard(text) {
    navigator.clipboard.writeText(text).then(() => {
        alert('Texto copiado!');
    }).catch(() => {
        console.error('Erro ao copiar texto');
    });
}

// Função para compartilhar
function shareContent(title, text) {
    if (navigator.share) {
        navigator.share({
            title: title,
            text: text,
            url: window.location.href
        }).catch(err => console.log('Erro ao compartilhar:', err));
    } else {
        alert('Compartilhamento não suportado neste navegador');
    }
}

// ========================================
// VALIDAÇÃO DE FORMULÁRIOS (se necessário)
// ========================================

function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

// ========================================
// INICIALIZAÇÃO
// ========================================

document.addEventListener('DOMContentLoaded', () => {
    console.log('DOM carregado - SOMA pronto para uso');
    
    // Restaurar seções visitadas
    const saved = localStorage.getItem('visitedSections');
    if (saved) {
        const saved_sections = JSON.parse(saved);
        console.log('Seções visitadas anteriormente:', saved_sections);
    }
});

// ========================================
// MODO ESCURO (Opcional)
// ========================================

function toggleDarkMode() {
    document.body.classList.toggle('dark-mode');
    localStorage.setItem('darkMode', document.body.classList.contains('dark-mode'));
}

// Verificar preferência de modo escuro do sistema
if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
    // Sistema está em modo escuro
    // Você pode ativar modo escuro aqui se desejar
}

// ========================================
// PERFORMANCE
// ========================================

// Lazy loading de imagens
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.add('loaded');
                observer.unobserve(img);
            }
        });
    });

    document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
    });
}

// ========================================
// ANALYTICS (Opcional)
// ========================================

function trackEvent(category, action, label) {
    console.log(`Evento rastreado: ${category} > ${action} > ${label}`);
    // Aqui você pode integrar com Google Analytics ou similar
}

// Rastrear cliques em botões
document.querySelectorAll('.btn').forEach(button => {
    button.addEventListener('click', () => {
        trackEvent('Button', 'Click', button.textContent);
    });
});

// ========================================
// NOTIFICAÇÕES (Opcional)
// ========================================

function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 15px 20px;
        background-color: ${type === 'success' ? '#27AE60' : type === 'error' ? '#E74C3C' : '#3498DB'};
        color: white;
        border-radius: 5px;
        z-index: 10000;
        animation: slideIn 0.3s ease;
    `;
    notification.textContent = message;
    document.body.appendChild(notification);

    setTimeout(() => {
        notification.remove();
    }, 3000);
}

// ========================================
// FIM DO SCRIPT
// ========================================
