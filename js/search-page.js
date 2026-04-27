/* ============================================================
   PÁGINA DE BUSCA — SEARCH PAGE JS
   Lógica de renderização e filtros da página de busca
   ============================================================ */

/**
 * Inicializa a página de busca
 */
function initSearchPage() {
  // Inicializar componentes globais
  initComponents(false); // isHome = false
  atualizarData();

  // Processar busca inicial
  processSearch();

  // Configurar listeners
  setupSearchListeners();
}

/**
 * Processa a busca inicial baseada nos parâmetros da URL
 */
function processSearch() {
  const params = getSearchParams();
  const termo = params.termo;

  // Atualizar campo de entrada
  const searchInput = document.getElementById("expanded-search-input");
  if (searchInput && termo) {
    searchInput.value = termo;
  }

  // Executar busca
  executeSearch(termo);

  // Atualizar info de busca
  updateSearchInfo(termo);
}

/**
 * Executa a busca com termo atual
 * @param {string} termo - termo de busca
 */
function executeSearch(termo) {
  const resultados = buscarNoticias(termo);
  renderSearchResults(resultados, termo, "search-results");

  // Inicializar listeners dos cards
  setTimeout(() => {
    initSearchCardListeners();
  }, 0);
}

/**
 * Atualiza a informação de busca exibida
 * @param {string} termo - termo buscado
 */
function updateSearchInfo(termo) {
  const infoEl = document.getElementById("search-info");
  if (!infoEl) return;

  if (termo) {
    const resultados = buscarNoticias(termo);
    const plural = resultados.length === 1 ? "resultado" : "resultados";
    infoEl.innerHTML = `
      <p>Mostrando <strong>${resultados.length}</strong> ${plural} para <strong>"${termo}"</strong></p>
    `;
  } else {
    infoEl.innerHTML = `
      <p>Digite um termo para buscar notícias</p>
    `;
  }
}

/**
 * Configura todos os listeners da página de busca
 */
function setupSearchListeners() {
  // Listener para o botão de busca expandido
  const searchBtn = document.getElementById("expanded-search-btn");
  const searchInput = document.getElementById("expanded-search-input");

  if (searchBtn && searchInput) {
    searchBtn.addEventListener("click", () => {
      performNewSearch(searchInput.value);
    });

    searchInput.addEventListener("keypress", (e) => {
      if (e.key === "Enter") {
        performNewSearch(searchInput.value);
      }
    });
  }

  // Listeners para filtros de categoria
  document.querySelectorAll('input[name="categoria"]').forEach((radio) => {
    radio.addEventListener("change", applyFilters);
  });

  // Listeners para filtros de ordenação
  document.querySelectorAll('input[name="ordem"]').forEach((radio) => {
    radio.addEventListener("change", applyFilters);
  });

  // Listener para checkbox de destaque
  const destaqueCheckbox = document.querySelector('input[name="destaque"]');
  if (destaqueCheckbox) {
    destaqueCheckbox.addEventListener("change", applyFilters);
  }
}

/**
 * Realiza uma nova busca
 * @param {string} termo - novo termo de busca
 */
function performNewSearch(termo) {
  if (!termo || termo.trim() === "") {
    alert("Digite um termo para buscar");
    return;
  }

  // Resetar filtros
  document
    .querySelectorAll('input[name="categoria"]')
    .forEach((r) => (r.checked = false));
  document.querySelector('input[name="categoria"]').checked = true;

  document
    .querySelectorAll('input[name="ordem"]')
    .forEach((r) => (r.checked = false));
  document.querySelector('input[name="ordem"][value="relevancia"]').checked =
    true;

  // Atualizar URL
  window.history.pushState(
    null,
    document.title,
    `?q=${encodeURIComponent(termo)}`,
  );

  // Executar busca
  executeSearch(termo);
  updateSearchInfo(termo);
}

/**
 * Aplica filtros selecionados aos resultados
 */
function applyFilters() {
  const searchInput = document.getElementById("expanded-search-input");
  const termo = searchInput.value || getSearchParams().termo;

  const categoriaSelect = document.querySelector(
    'input[name="categoria"]:checked',
  );
  const ordemSelect = document.querySelector('input[name="ordem"]:checked');
  const destaqueCheckbox = document.querySelector(
    'input[name="destaque"]:checked',
  );

  const categoria = categoriaSelect?.value || "";
  const ordem = ordemSelect?.value || "relevancia";
  const destaque = !!destaqueCheckbox;

  // Buscar com filtros
  let resultados = buscarNoticias(termo);

  // Aplicar filtro de categoria
  if (categoria) {
    resultados = resultados.filter(
      (n) => n.categoria.toLowerCase() === categoria.toLowerCase(),
    );
  }

  // Aplicar filtro de destaque
  if (destaque) {
    resultados = resultados.filter((n) => n.destaque);
  }

  // Aplicar ordenação
  if (ordem === "alfabetica") {
    resultados.sort((a, b) => a.titulo.localeCompare(b.titulo));
  } else if (ordem === "recentes") {
    // Já está em ordem de adição (mais recentes primeiro)
  }

  // Renderizar resultados filtrados
  renderSearchResults(resultados, termo, "search-results");

  // Reinicializar listeners dos cards
  setTimeout(() => {
    initSearchCardListeners();
  }, 0);
}

/* ── Inicialização ── */
document.addEventListener("DOMContentLoaded", () => {
  initSearchPage();
});
