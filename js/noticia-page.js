/* ============================================================
   PÁGINA DE NOTÍCIA — NOTICIA PAGE JS
   Renderiza uma notícia completa em página dedicada
   ============================================================ */

/**
 * Inicializa a página de notícia
 */
function initNoticiaPage() {
  // Inicializar componentes globais
  initComponents(false); // isHome = false
  atualizarData();

  // Obter ID da URL
  const params = new URLSearchParams(window.location.search);
  const noticiaId = params.get("id");

  if (!noticiaId) {
    showErrorPage("Notícia não encontrada");
    return;
  }

  // Buscar notícia
  const noticia = getNoticiaPorId(parseInt(noticiaId));

  if (!noticia) {
    showErrorPage("Notícia não encontrada com esse ID");
    return;
  }

  // Renderizar notícia
  renderNoticiaPage(noticia);

  // Renderizar notícias relacionadas
  renderNoticiasRelacionadas(noticia);

  // Atualizar meta tags para compartilhamento
  updateMetaTags(noticia);
}

/**
 * Renderiza a notícia completa na página
 * @param {Object} noticia - objeto da notícia
 */
function renderNoticiaPage(noticia) {
  const cat = CATEGORIAS[noticia.categoria] || {
    label: noticia.categoria,
    icon: "",
  };

  // Renderizar imagem
  const imageContainer = document.getElementById("noticia-image-container");
  if (imageContainer) {
    if (noticia.imagem) {
      imageContainer.innerHTML = `
        <img src="${noticia.imagem}" alt="${noticia.titulo}" class="noticia-image">
      `;
    } else {
      imageContainer.innerHTML = `
        <div class="noticia-image-placeholder">
          <div>${cat.icon}</div>
          <div>${cat.label}</div>
        </div>
      `;
    }
  }

  // Renderizar header
  const badgeEl = document.getElementById("noticia-badge");
  if (badgeEl) badgeEl.textContent = cat.label;

  const tituloEl = document.getElementById("noticia-titulo");
  if (tituloEl) tituloEl.textContent = noticia.titulo;

  const subtituloEl = document.getElementById("noticia-subtitulo");
  if (subtituloEl) subtituloEl.textContent = noticia.subtitulo;

  const autorEl = document.getElementById("noticia-autor");
  if (autorEl) autorEl.textContent = `Por ${noticia.autor}`;

  const dataEl = document.getElementById("noticia-data");
  if (dataEl) dataEl.textContent = noticia.data;

  const leituraEl = document.getElementById("noticia-leitura");
  if (leituraEl) leituraEl.textContent = noticia.leitura;

  // Renderizar breadcrumb
  const breadcategoria = document.getElementById("breadcrumb-categoria");
  if (breadcategoria) {
    const categoryUrl = getUrlPorCategoria(noticia.categoria);
    breadcategoria.href = categoryUrl;
    breadcategoria.textContent = cat.label;
  }

  const breadtitulo = document.getElementById("breadcrumb-titulo");
  if (breadtitulo)
    breadtitulo.textContent =
      noticia.titulo.substring(0, 50) +
      (noticia.titulo.length > 50 ? "..." : "");

  // Renderizar conteúdo
  const conteudoEl = document.getElementById("noticia-conteudo");
  if (conteudoEl) {
    const paragrafos = noticia.conteudo
      .split("\n")
      .filter((p) => p.trim())
      .map((p) => `<p>${p}</p>`)
      .join("");
    conteudoEl.innerHTML = paragrafos;
  }

  // Renderizar tags
  if (noticia.tags && noticia.tags.length > 0) {
    const tagsSection = document.getElementById("noticia-tags-section");
    if (tagsSection) {
      tagsSection.innerHTML = `
        <div class="noticia-tags__header">
          <h4>Tags</h4>
        </div>
        <div class="noticia-tags__list">
          ${noticia.tags.map((tag) => `<a href="../pages/search.html?q=${encodeURIComponent(tag)}" class="tag">#${tag}</a>`).join("")}
        </div>
      `;
    }
  }

  // Adicionar classe ao body para efeitos
  document.body.classList.add("noticia-page-open");
}

/**
 * Renderiza notícias relacionadas
 * @param {Object} noticia - notícia atual
 */
function renderNoticiasRelacionadas(noticia) {
  // Buscar 3 notícias da mesma categoria (excluindo a atual)
  const relacionadas = getNoticiasPorCategoria(noticia.categoria)
    .filter((n) => n.id !== noticia.id)
    .slice(0, 3);

  const container = document.getElementById("noticia-relacionadas");
  if (!container) return;

  if (relacionadas.length === 0) {
    container.innerHTML = `
      <p style="grid-column: 1/-1; text-align: center; color: #94a3b8;">
        Nenhuma notícia relacionada encontrada
      </p>
    `;
    return;
  }

  container.innerHTML = relacionadas
    .map((n) => renderCardRelacionado(n))
    .join("");

  // Adicionar listeners
  document.querySelectorAll(".card-relacionado").forEach((card) => {
    card.addEventListener("click", () => {
      const id = card.dataset.id;
      window.location.href = `noticia.html?id=${id}`;
    });
  });
}

/**
 * Renderiza um card de notícia relacionada
 * @param {Object} noticia - objeto da notícia
 * @returns {string} - HTML do card
 */
function renderCardRelacionado(noticia) {
  const cat = CATEGORIAS[noticia.categoria] || {
    label: noticia.categoria,
    icon: "",
  };
  const imgHtml = noticia.imagem
    ? `<img src="${noticia.imagem}" alt="${noticia.titulo}" loading="lazy">`
    : `<div class="img-placeholder">${cat.icon} ${cat.label}</div>`;

  return `
    <article class="card-relacionado" data-id="${noticia.id}">
      <div class="card-relacionado__image">
        ${imgHtml}
        <span class="badge">${cat.label}</span>
      </div>
      <div class="card-relacionado__body">
        <h4 class="card-relacionado__title">${noticia.titulo}</h4>
        <p class="card-relacionado__meta">${noticia.data} · ${noticia.leitura}</p>
      </div>
    </article>
  `;
}

/**
 * Obtém a URL para uma categoria
 * @param {string} categoria - categoria
 * @returns {string} - URL da página de categoria
 */
function getUrlPorCategoria(categoria) {
  const urls = {
    atualidades: "../pages/atualidades.html",
    esporte: "../pages/esporte.html",
    entretenimento: "../pages/entretenimento.html",
    eventos: "../pages/eventos.html",
    alimentacao: "../pages/alimentacao.html",
  };
  return urls[categoria] || "../index.html";
}

/**
 * Mostra página de erro
 * @param {string} mensagem - mensagem de erro
 */
function showErrorPage(mensagem) {
  const main = document.getElementById("noticia-main");
  if (main) {
    main.innerHTML = `
      <div class="container" style="padding: 3rem 0; text-align: center;">
        <h1 style="margin-bottom: 1rem;">😔 Notícia não encontrada</h1>
        <p style="margin-bottom: 2rem; color: #64748b;">${mensagem}</p>
        <a href="../index.html" class="btn btn--primary">Voltar para Home</a>
      </div>
    `;
  }
}

/**
 * Atualiza meta tags para compartilhamento
 * @param {Object} noticia - objeto da notícia
 */
function updateMetaTags(noticia) {
  // Atualizar title
  document.title = `${noticia.titulo} — Veredas`;

  // Atualizar meta description
  let metaDesc = document.querySelector('meta[name="description"]');
  if (!metaDesc) {
    metaDesc = document.createElement("meta");
    metaDesc.name = "description";
    document.head.appendChild(metaDesc);
  }
  metaDesc.content = noticia.subtitulo;

  // Open Graph
  updateMetaTag("og:title", noticia.titulo);
  updateMetaTag("og:description", noticia.subtitulo);
  if (noticia.imagem) {
    updateMetaTag("og:image", noticia.imagem);
  }
  updateMetaTag("og:url", window.location.href);

  // Twitter Card
  updateMetaTag("twitter:title", noticia.titulo);
  updateMetaTag("twitter:description", noticia.subtitulo);
  if (noticia.imagem) {
    updateMetaTag("twitter:image", noticia.imagem);
  }
}

/**
 * Atualiza ou cria meta tag
 * @param {string} name - nome da meta tag
 * @param {string} content - conteúdo
 */
function updateMetaTag(name, content) {
  let tag = document.querySelector(
    `meta[property="${name}"], meta[name="${name}"]`,
  );
  if (!tag) {
    tag = document.createElement("meta");
    const isProperty = name.startsWith("og:") || name.startsWith("twitter:");
    if (isProperty) {
      tag.property = name;
    } else {
      tag.name = name;
    }
    document.head.appendChild(tag);
  }
  tag.content = content;
}

/**
 * Compartilhar no Facebook
 */
function shareOnFacebook() {
  const url = encodeURIComponent(window.location.href);
  window.open(`https://www.facebook.com/sharer/sharer.php?u=${url}`, "_blank");
}

/**
 * Compartilhar no Twitter
 */
function shareOnTwitter() {
  const titulo = document.getElementById("noticia-titulo").textContent;
  const url = encodeURIComponent(window.location.href);
  const text = encodeURIComponent(titulo + " — Veredas Jornal Digital");
  window.open(
    `https://twitter.com/intent/tweet?url=${url}&text=${text}`,
    "_blank",
  );
}

/**
 * Compartilhar no WhatsApp
 */
function shareOnWhatsApp() {
  const titulo = document.getElementById("noticia-titulo").textContent;
  const url = window.location.href;
  const mensagem = encodeURIComponent(`Leia: ${titulo}\n\n${url}`);
  window.open(`https://wa.me/?text=${mensagem}`, "_blank");
}

/**
 * Copiar link
 */
function copyLink() {
  const url = window.location.href;
  navigator.clipboard.writeText(url).then(() => {
    const btn = event.target.closest(".share-btn--copy");
    const originalText = btn.textContent;
    btn.textContent = "✓ Copiado!";
    setTimeout(() => {
      btn.textContent = originalText;
    }, 2000);
  });
}

/* ── Inicialização ── */
document.addEventListener("DOMContentLoaded", () => {
  initNoticiaPage();
});
