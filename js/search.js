/* ============================================================
   JORNAL DIGITAL — SISTEMA DE BUSCA
   Módulo centralizado para pesquisa de notícias
   ============================================================ */

/**
 * Busca notícias por termo em título, subtítulo e tags
 * @param {string} termo - termo de busca
 * @returns {Array} - notícias encontradas
 */
function buscarNoticias(termo) {
  if (!termo || termo.trim() === "") return [];

  const termoLower = termo.toLowerCase();

  return NOTICIAS.filter((noticia) => {
    const titulo = noticia.titulo.toLowerCase();
    const subtitulo = noticia.subtitulo.toLowerCase();
    const conteudo = noticia.conteudo.toLowerCase();
    const tags = noticia.tags.map((t) => t.toLowerCase()).join(" ");

    return (
      titulo.includes(termoLower) ||
      subtitulo.includes(termoLower) ||
      conteudo.includes(termoLower) ||
      tags.includes(termoLower)
    );
  });
}

/**
 * Busca notícias por categoria
 * @param {string} categoria - categoria desejada
 * @returns {Array} - notícias da categoria
 */
function buscarPorCategoria(categoria) {
  if (!categoria) return [];
  return NOTICIAS.filter(
    (n) => n.categoria.toLowerCase() === categoria.toLowerCase(),
  );
}

/**
 * Busca notícias por múltiplos critérios
 * @param {Object} filtros - objeto com critérios de busca
 * @param {string} filtros.termo - termo de busca
 * @param {string} filtros.categoria - categoria
 * @param {string} filtros.destaque - apenas destaques? (true/false)
 * @returns {Array} - notícias filtradas
 */
function buscarAvancado(filtros = {}) {
  let resultados = [...NOTICIAS];

  // Filtro por termo
  if (filtros.termo && filtros.termo.trim()) {
    resultados = buscarNoticias(filtros.termo);
  }

  // Filtro por categoria
  if (filtros.categoria) {
    resultados = resultados.filter(
      (n) => n.categoria.toLowerCase() === filtros.categoria.toLowerCase(),
    );
  }

  // Filtro por destaque
  if (filtros.destaque === true) {
    resultados = resultados.filter((n) => n.destaque);
  }

  // Ordenação (padrão: mais recentes primeiro)
  if (filtros.ordenacao === "alfabetica") {
    resultados.sort((a, b) => a.titulo.localeCompare(b.titulo));
  }

  return resultados;
}

/**
 * Gera card de resultado de busca com destaque de termo
 * @param {Object} noticia - objeto da notícia
 * @param {string} termoDestaque - termo para destacar
 * @returns {string} - HTML do card
 */
function renderSearchCard(noticia, termoDestaque = "") {
  const cat = CATEGORIAS[noticia.categoria] || {
    label: noticia.categoria,
    icon: "",
  };
  const imgHtml = noticia.imagem
    ? `<img src="${noticia.imagem}" alt="${noticia.titulo}" loading="lazy">`
    : `<div class="img-placeholder">${cat.icon} ${cat.label}</div>`;

  // Destacar termo de busca no título e subtítulo
  let tituloFormatado = noticia.titulo;
  let subtituloFormatado = noticia.subtitulo;

  if (termoDestaque && termoDestaque.trim()) {
    const regex = new RegExp(`(${termoDestaque})`, "gi");
    tituloFormatado = noticia.titulo.replace(regex, "<mark>$1</mark>");
    subtituloFormatado = noticia.subtitulo.replace(regex, "<mark>$1</mark>");
  }

  return `
    <article class="news-card news-card--search animate-fade-in-up" data-id="${noticia.id}">
      <div class="news-card__image-wrap">
        <span class="badge">${cat.label}</span>
        ${imgHtml}
      </div>
      <div class="news-card__body">
        <div class="news-card__meta">
          <span>${noticia.data}</span>
          <span class="news-card__meta-dot"></span>
          <span>${noticia.leitura} de leitura</span>
        </div>
        <h3 class="news-card__title">${tituloFormatado}</h3>
        <p class="news-card__excerpt">${subtituloFormatado}</p>
        <div class="search-card__tags">
          ${noticia.tags.map((tag) => `<span class="tag">${tag}</span>`).join("")}
        </div>
      </div>
      <div class="news-card__footer">
        <span class="news-card__author">Por ${noticia.autor}</span>
        <button class="news-card__read-more btn-read-more" data-noticia-id="${noticia.id}">
          Ler mais →
        </button>
      </div>
    </article>`;
}

/**
 * Renderiza página completa de resultados de busca
 * @param {Array} resultados - notícias a serem renderizadas
 * @param {string} termo - termo da busca (para exibição)
 * @param {string} containerId - ID do container para renderizar
 */
function renderSearchResults(
  resultados,
  termo = "",
  containerId = "search-results",
) {
  const container = document.getElementById(containerId);
  if (!container) return;

  if (resultados.length === 0) {
    container.innerHTML = `
      <div class="search-empty">
        <div class="search-empty__icon">🔍</div>
        <h3 class="search-empty__title">Nenhum resultado encontrado</h3>
        <p class="search-empty__text">
          Não encontramos notícias para "${termo}". 
          <br>Tente usar palavras-chave diferentes ou explore nossas categorias.
        </p>
        <div class="search-empty__links">
          <a href="../index.html" class="btn btn--primary">Voltar para Home</a>
          <a href="../pages/atualidades.html" class="btn btn--secondary">Explorar Categorias</a>
        </div>
      </div>`;
    return;
  }

  container.innerHTML = resultados
    .map((noticia) => renderSearchCard(noticia, termo))
    .join("");
}

/**
 * Inicializa o sistema de busca no header
 */
function initSearchSystem() {
  const searchInput = document.querySelector(".header-search__input");
  if (!searchInput) return;

  searchInput.addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
      const termo = searchInput.value.trim();
      if (termo) {
        // Redireciona para página de busca com parâmetro
        window.location.href = `../pages/search.html?q=${encodeURIComponent(termo)}`;
      }
    }
  });

  // Também permite busca ao clicar no ícone
  const searchIcon = document.querySelector(".header-search__icon");
  if (searchIcon) {
    searchIcon.parentElement.addEventListener("click", (e) => {
      if (e.target === searchIcon) {
        const termo = searchInput.value.trim();
        if (termo) {
          window.location.href = `../pages/search.html?q=${encodeURIComponent(termo)}`;
        }
      }
    });
  }
}

/**
 * Processa parâmetros de busca da URL
 * @returns {Object} - objeto com parâmetros extraídos
 */
function getSearchParams() {
  const params = new URLSearchParams(window.location.search);
  return {
    termo: params.get("q") || "",
    categoria: params.get("cat") || "",
    destaque: params.get("destaque") === "true",
  };
}

/**
 * Adiciona event listeners aos cards de resultados para abrir detalhes
 */
function initSearchCardListeners() {
  document.querySelectorAll(".btn-read-more").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      const noticiaId = btn.dataset.noticiaId;
      const noticia = getNoticiaPorId(parseInt(noticiaId));
      if (noticia) {
        openNotciaDetails(noticia);
      }
    });
  });

  // Permitir clique no card inteiro para abrir detalhes
  document.querySelectorAll("[data-noticia-id]").forEach((card) => {
    card.addEventListener("click", (e) => {
      if (!e.target.closest(".btn-read-more")) {
        const noticiaId = card.dataset.noticiaId;
        const noticia = getNoticiaPorId(parseInt(noticiaId));
        if (noticia) {
          openNotciaDetails(noticia);
        }
      }
    });
  });
}

/**
 * Abre página dedicada com detalhes completos da notícia
 * @param {Object} noticia - objeto da notícia
 */
function openNotciaDetails(noticia) {
  // Redirecionar para a página dedicada da notícia
  const currentPath = window.location.pathname;
  const basePath = currentPath.includes("/pages/") ? "../" : "./pages/";
  window.location.href = `${basePath}noticia.html?id=${noticia.id}`;
}

/* ── Inicialização ── */
document.addEventListener("DOMContentLoaded", () => {
  initSearchSystem();
});
