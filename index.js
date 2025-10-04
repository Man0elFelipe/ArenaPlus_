// Abrir modal de configurações
function abrirModalConfiguracoes() {
    var modal = document.getElementById('config-modal');
    if (modal) modal.style.display = 'flex';
}

// Fechar modal de configurações
function fecharModalConfiguracoes() {
    var modal = document.getElementById('config-modal');
    if (modal) modal.style.display = 'none';
}

// Inicializar eventos do modal
function inicializarModalConfiguracoes() {
    var configLinks = document.querySelectorAll('a[href="config.html"], .sidebar-nav a[href="config.html"]');
    configLinks.forEach(function(el){
        el.addEventListener('click', function(e){
            e.preventDefault();
            abrirModalConfiguracoes();
        });
    });
    var closeBtn = document.getElementById('close-config');
    if (closeBtn) {
        closeBtn.addEventListener('click', fecharModalConfiguracoes);
    }
}

// Curtir posts
function inicializarCurtirPosts() {
    var botoesCurtir = document.querySelectorAll('.post-actions button');
    botoesCurtir.forEach(function(btn){
        if(btn.innerText.includes('Curtir')){
            btn.addEventListener('click', function(){
                btn.classList.toggle('liked');
                btn.innerHTML = btn.classList.contains('liked') ? '<i class="fas fa-heart" style="color:red"></i> Curtido' : '<i class="fas fa-heart"></i> Curtir';
            });
        }
    });
}

// Seguir comunidades/usuários
function inicializarSeguir() {
    var botoesSeguir = document.querySelectorAll('.community-card button, .follow-card button');
    botoesSeguir.forEach(function(btn){
        btn.addEventListener('click', function(){
            btn.innerText = 'Seguindo';
            btn.disabled = true;
        });
    });
}

// Função para alternar entre tema claro e escuro e salvar no localStorage
function alternarTema() {
    const root = document.documentElement;
    const temaEscuro = {
        '--bg-light': '#1C1C1C',
        '--card-bg-light': '#23272A', // valor escuro para containers
        '--text-dark': '#FFFFFF',
        '--border-gray': '#444',
        '--primary-blue': '#4b99e8',
        '--secondary-green': '#c6fa45',
        '--highlight-orange': '#FF6B35',
    };
    const temaClaro = {
        '--bg-light': '#F5F7FA',
        '--card-bg-light': '#FFFFFF', // valor claro para containers
        '--text-dark': '#2E2E2E',
        '--border-gray': '#B0B0B0',
        '--primary-blue': '#4b99e8',
        '--secondary-green': '#c6fa45',
        '--highlight-orange': '#FF6B35',
    };
    const temaAtual = localStorage.getItem('tema') || 'light';
    const novoTema = temaAtual === 'dark' ? temaClaro : temaEscuro;
    Object.entries(novoTema).forEach(([key, value]) => {
        root.style.setProperty(key, value);
    });
    const temaFinal = temaAtual === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-tema', temaFinal);
    localStorage.setItem('tema', temaFinal);
}

// Aplica o tema salvo ao carregar a página
function aplicarTemaSalvo() {
    const root = document.documentElement;
    const temaSalvo = localStorage.getItem('tema') || 'light';
    const temaEscuro = {
        '--bg-light': '#1C1C1C',
        '--card-bg-light': '#23272A', // valor escuro para containers
        '--text-dark': '#FFFFFF',
        '--border-gray': '#444',
        '--primary-blue': '#4b99e8',
        '--secondary-green': '#c6fa45',
        '--highlight-orange': '#FF6B35',
    };
    const temaClaro = {
        '--bg-light': '#F5F7FA',
        '--card-bg-light': '#FFFFFF', // valor claro para containers
        '--text-dark': '#2E2E2E',
        '--border-gray': '#B0B0B0',
        '--primary-blue': '#4b99e8',
        '--secondary-green': '#c6fa45',
        '--highlight-orange': '#FF6B35',
    };
    const tema = temaSalvo === 'dark' ? temaEscuro : temaClaro;
    Object.entries(tema).forEach(([key, value]) => {
        root.style.setProperty(key, value);
    });
    root.setAttribute('data-tema', temaSalvo);
}

document.addEventListener('DOMContentLoaded', function() {
    aplicarTemaSalvo();
    var alterarTemaBtn = null;
    document.querySelectorAll('a').forEach(function(a){
        if(a.textContent.includes('Alterar Tema')){
            alterarTemaBtn = a;
        }
    });
    if (alterarTemaBtn) {
        alterarTemaBtn.addEventListener('click', function(e){
            e.preventDefault();
            alternarTema();
        });
    }
    // Alerta para o botão "Criar Publicação"
    document.querySelectorAll('a, button').forEach(function(el) {
        if (el.textContent.includes('Criar Publicação')) {
            el.addEventListener('click', function(e) {
                e.preventDefault();
                alert('Em breve!');
            });
        }
    });
});

// Inicialização geral
function inicializarPerfil() {
    inicializarModalConfiguracoes();
    inicializarCurtirPosts();
    inicializarSeguir();
}

document.addEventListener('DOMContentLoaded', inicializarPerfil);
