// =================================================================
// 1. DADOS E ELEMENTOS DO DOM
// =================================================================

// Dados simulados do Catálogo de Cursos (Para a Busca e Ordenação)
const cursosData = [
    { id: 'eng-inf', nome: 'Engenharia Informática', faculdade: 'Engenharia', duracao: 4, preco: 6500 },
    { id: 'gestao', nome: 'Gestão Empresarial', faculdade: 'Gestao', duracao: 4, preco: 5500 },
    { id: 'ed-fisica', nome: 'Educação Física', faculdade: 'Educação', duracao: 3, preco: 4800 },
    { id: 'contab', nome: 'Contabilidade e Auditoria', faculdade: 'Gestao', duracao: 4, preco: 5500 },
    { id: 'turismo', nome: 'Gestão de Turismo', faculdade: 'Gestao', duracao: 3, preco: 5000 },
    { id: 'direito', nome: 'Direito', faculdade: 'Direito', duracao: 4, preco: 6000 },
    { id: 'pedagogia', nome: 'Pedagogia', faculdade: 'Educação', duracao: 4, preco: 4500 },
    { id: 'medicina', nome: 'Medicina', faculdade: 'Saúde', duracao: 6, preco: 12000 },
    { id: 'enfermagem', nome: 'Enfermagem', faculdade: 'Saúde', duracao: 5, preco: 8000 },
    { id: 'arquitetura', nome: 'Arquitetura e Urbanismo', faculdade: 'Engenharia', duracao: 5, preco: 7000 },
    { id: 'sistemas-info', nome: 'Sistemas de Informação', faculdade: 'Engenharia', duracao: 4, preco: 6500 },
    { id: 'marketing', nome: 'Marketing', faculdade: 'Gestao', duracao: 4, preco: 5500 },
    { id: 'psicologia', nome: 'Psicologia', faculdade: 'Saúde', duracao: 5, preco: 9000 },
    { id: 'jornalismo', nome: 'Jornalismo', faculdade: 'Comunicação', duracao: 4, preco: 5000 },
    { id: 'design-grafico', nome: 'Design Gráfico', faculdade: 'Comunicação', duracao: 4, preco: 5200 },
    { id: 'engenharia-civil', nome: 'Engenharia Civil', faculdade: 'Engenharia', duracao: 5, preco: 7500 },
    { id: 'biomedicina', nome: 'Biomedicina', faculdade: 'Saúde', duracao: 5, preco: 8500 },
    { id: 'relações-internacionais', nome: 'Relações Internacionais', faculdade: 'Gestao', duracao: 4, preco: 6000 },
    { id: 'ciências-computação', nome: 'Ciências da Computação', faculdade: 'Engenharia', duracao: 4, preco: 6800 },
    { id: 'administração-pública', nome: 'Administração Pública', faculdade: 'Gestao', duracao: 4, preco: 5700 },
];

// Captura dos elementos de Filtro e Catálogo
const listaCursosElement = document.getElementById('lista-cursos');
const buscaInput = document.getElementById('busca-curso');
const filtroFaculdade = document.getElementById('filtro-faculdade');
const ordenacaoSelect = document.getElementById('ordenacao-cursos');
let cursosAtuais = [...cursosData]; // Lista usada para filtro e ordenação

// Captura dos elementos da Lista de Interesse (Sidebar)
const listaInteresseUL = document.getElementById('lista-itens-interesse');
const listaVaziaMsg = document.querySelector('.lista-vazia-mensagem');
const btnListaInteresse = document.getElementById('btn-lista-interesse');
const STORAGE_KEY = 'uniscedListaInteresse'; // Chave para o localStorage


// =================================================================
// 2. FUNÇÕES DE PERSISTÊNCIA E CRUD LOCAL (localStorage)
// =================================================================

/**
 * Função Auxiliar: Carrega a lista do localStorage.
 * @returns {Array} A lista de cursos de interesse.
 */
function carregarListaInteresse() {
    const listaJSON = localStorage.getItem(STORAGE_KEY);
    return listaJSON ? JSON.parse(listaJSON) : [];
}

/**
 * Função Auxiliar: Salva a lista no localStorage.
 * @param {Array} lista - A lista de cursos de interesse.
 */
function salvarListaInteresse(lista) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(lista));
}

/**
 * [Funcionalidade 3] Adicionar Item à Lista de Interesse.
 * @param {string} cursoId - ID do curso a ser adicionado.
 */
function adicionarItem(cursoId) {
    const lista = carregarListaInteresse();
    const cursoExistente = lista.find(item => item.id === cursoId);

    if (!cursoExistente) {
        const cursoParaAdicionar = cursosData.find(c => c.id === cursoId);
        if (cursoParaAdicionar) {
            lista.push({ 
                id: cursoParaAdicionar.id, 
                nome: cursoParaAdicionar.nome 
            });
            salvarListaInteresse(lista);
            renderizarListaInteresse();
            alert(`"${cursoParaAdicionar.nome}" adicionado à sua Lista de Interesse!`); 
        }
    } else {
        alert("Este curso já está na sua Lista de Interesse.");
    }
}

/**
 * [Funcionalidade 4] Remover Item da Lista de Interesse.
 * @param {string} cursoId - ID do curso a ser removido.
 */
function removerItem(cursoId) {
    let lista = carregarListaInteresse();
    lista = lista.filter(item => item.id !== cursoId);

    salvarListaInteresse(lista);
    renderizarListaInteresse();
}

/**
 * Renderiza a Lista de Interesse (Sidebar) e atualiza o contador.
 */
function renderizarListaInteresse() {
    const lista = carregarListaInteresse();
    listaInteresseUL.innerHTML = '';

    if (lista.length === 0) {
        listaVaziaMsg.style.display = 'block';
        listaInteresseUL.style.display = 'none';
    } else {
        listaVaziaMsg.style.display = 'none';
        listaInteresseUL.style.display = 'block';

        lista.forEach(item => {
            const li = document.createElement('li');
            li.setAttribute('data-id-interesse', item.id);
            li.innerHTML = `
                ${item.nome}
                <button class="btn-remover" data-id="${item.id}">Remover</button>
            `;
            listaInteresseUL.appendChild(li);
        });
    }

    // Atualiza o contador no botão de navegação
    btnListaInteresse.textContent = `Lista de Interesse (${lista.length})`;
}


// =================================================================
// 3. FUNÇÕES DE BUSCA, FILTRO E ORDENAÇÃO
// =================================================================

/**
 * Renderiza a lista de cursos (Catálogo) no DOM.
 * @param {Array} cursos - A lista de cursos a ser exibida.
 */
function renderizarCursos(cursos) {
    // A manipulação do DOM é centralizada aqui para performance [cite: 139]
    listaCursosElement.innerHTML = '';

    if (cursos.length === 0) {
        // Mensagem de "não encontrado" que abrange toda a largura do grid
        listaCursosElement.innerHTML = '<p style="grid-column: 1 / -1;">Nenhum curso encontrado com os critérios selecionados.</p>';
        return;
    }

    cursos.forEach(curso => {
        const precoFormatado = curso.preco.toLocaleString('pt-MZ', {
            minimumFractionDigits: 0,
            maximumFractionDigits: 0
        });
        
        const cardHTML = `
            <article class="curso-card" 
                     data-nome="${curso.nome}" 
                     data-faculdade="${curso.faculdade}" 
                     data-duracao="${curso.duracao}">
                
                <h3>${curso.nome}</h3>
                <p>Faculdade: ${curso.faculdade} (${curso.duracao} anos)</p>
                <p class="preco">Mensalidade: ${precoFormatado} MT</p>
                
                <button class="btn-adicionar" data-id="${curso.id}">Adicionar à Lista de Interesse</button>
            </article>
        `;
        listaCursosElement.innerHTML += cardHTML;
    });
}

/**
 * [Funcionalidade 2] Ordenação da Lista de Cursos.
 * Utiliza Array.prototype.sort() para ordenação eficiente[cite: 143].
 */
function aplicarOrdenacao() {
    const criterio = ordenacaoSelect.value;
    
    cursosAtuais.sort((a, b) => {
        switch (criterio) {
            case 'nome-asc': // Nome (A-Z)
                return a.nome.localeCompare(b.nome);
            case 'nome-desc': // Nome (Z-A)
                return b.nome.localeCompare(a.nome);
            case 'duracao-asc': // Duração (Menor para Maior)
                return a.duracao - b.duracao;
            case 'duracao-desc': // Duração (Maior para Menor)
                return b.duracao - a.duracao;
            default:
                return 0;
        }
    });

    // Renderiza a lista após a ordenação
    renderizarCursos(cursosAtuais); 
}

/**
 * [Funcionalidade 1] Busca e Filtro de Cursos.
 */
function aplicarFiltros() {
    let cursosFiltrados = [...cursosData];
    const termoBusca = buscaInput.value.toLowerCase().trim();
    
    // 1. FILTRO DE BUSCA POR NOME (String Matching)
    if (termoBusca) {
        cursosFiltrados = cursosFiltrados.filter(curso => 
            curso.nome.toLowerCase().includes(termoBusca)
        );
    }
    
    // 2. FILTRO POR FACULDADE
    const faculdadeSelecionada = filtroFaculdade.value;
    if (faculdadeSelecionada) {
        cursosFiltrados = cursosFiltrados.filter(curso => 
            curso.faculdade === faculdadeSelecionada
        );
    }

    cursosAtuais = cursosFiltrados;
    aplicarOrdenacao(); // Garante que a ordenação seja mantida após o filtro/busca
}


// =================================================================
// 4. INICIALIZAÇÃO E EVENT LISTENERS
// =================================================================

/**
 * Configura todos os Event Listeners (cliques, inputs, mudanças).
 */
function configurarListeners() {
    // 1. Listeners para Filtros e Ordenação
    buscaInput.addEventListener('input', aplicarFiltros); 
    filtroFaculdade.addEventListener('change', aplicarFiltros);
    ordenacaoSelect.addEventListener('change', aplicarOrdenacao);

    // 2. Listeners para CRUD (Delegação de Eventos)
    
    // Listener para a Lista de Cursos (Adicionar Item)
    listaCursosElement.addEventListener('click', (event) => {
        if (event.target.classList.contains('btn-adicionar')) {
            const cursoId = event.target.dataset.id;
            adicionarItem(cursoId);
        }
    });

    // Listener para a Lista de Interesse (Remover Item)
    listaInteresseUL.addEventListener('click', (event) => {
        if (event.target.classList.contains('btn-remover')) {
            const cursoId = event.target.dataset.id;
            removerItem(cursoId);
        }
    });
}


// Inicia o código quando o DOM (HTML) estiver pronto
document.addEventListener('DOMContentLoaded', () => {
    configurarListeners(); // Configura todos os eventos
    aplicarOrdenacao(); // Inicia o catálogo (renderiza os cursos) com a ordenação padrão
    renderizarListaInteresse(); // Carrega a lista do localStorage
});