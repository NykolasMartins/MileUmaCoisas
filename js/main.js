/* ============================================================
   JORNAL DIGITAL — MAIN JS
   Lógica de renderização, interatividade e utilitários.
   ============================================================ */

/* ── Utilitários de Renderização ── */

/**
 * Gera o HTML de um card de notícia padrão.
 */
function renderCard(noticia, tamanho = "normal") {
  const cat = CATEGORIAS[noticia.categoria] || {
    label: noticia.categoria,
    icon: "",
  };
  const imgHtml = noticia.imagem
    ? `<img src="${noticia.imagem}" alt="${noticia.titulo}" loading="lazy">`
    : `<div class="img-placeholder">${cat.icon} ${cat.label}</div>`;

  if (tamanho === "hero") {
    return `
      <article class="news-card news-card--hero animate-fade-in-up" data-id="${noticia.id}">
        <div class="news-card__image-wrap">
          ${imgHtml}
        </div>
        <div class="news-card__body">
          <span class="badge">${cat.label}</span>
          <div class="news-card__meta">
            <span>${noticia.data}</span>
            <span class="news-card__meta-dot"></span>
            <span>${noticia.leitura} de leitura</span>
          </div>
          <h2 class="news-card__title">${noticia.titulo}</h2>
          <p class="news-card__excerpt">${noticia.subtitulo}</p>
        </div>
      </article>`;
  }

  if (tamanho === "horizontal") {
    return `
      <article class="news-card news-card--horizontal animate-fade-in-up" data-id="${noticia.id}">
        <div class="news-card__image-wrap">
          ${imgHtml}
        </div>
        <div class="news-card__body">
          <span class="badge">${cat.label}</span>
          <div class="news-card__meta">
            <span>${noticia.data}</span>
            <span class="news-card__meta-dot"></span>
            <span>${noticia.leitura} de leitura</span>
          </div>
          <h3 class="news-card__title">${noticia.titulo}</h3>
          <p class="news-card__excerpt">${noticia.subtitulo}</p>
        </div>
      </article>`;
  }

  return `
    <article class="news-card animate-fade-in-up" data-id="${noticia.id}">
      <div class="news-card__image-wrap">
        <span class="news-card__badge badge">${cat.label}</span>
        ${imgHtml}
      </div>
      <div class="news-card__body">
        <div class="news-card__meta">
          <span>${noticia.data}</span>
          <span class="news-card__meta-dot"></span>
          <span>${noticia.leitura} de leitura</span>
        </div>
        <h3 class="news-card__title">${noticia.titulo}</h3>
        <p class="news-card__excerpt">${noticia.subtitulo}</p>
      </div>
      <div class="news-card__footer">
        <span class="news-card__author">Por ${noticia.autor}</span>
        <span class="news-card__read-more">Ler mais →</span>
      </div>
    </article>`;
}

/**
 * Gera o HTML de um item da lista popular (sidebar).
 */
function renderPopularItem(noticia, numero) {
  return `
    <div class="popular-item">
      <span class="popular-item__number">${String(numero).padStart(2, "0")}</span>
      <div class="popular-item__content">
        <p class="popular-item__title">${noticia.titulo}</p>
        <span class="popular-item__meta">${noticia.data} · ${noticia.leitura} de leitura</span>
      </div>
    </div>`;
}

/**
 * Gera o HTML do artigo em destaque (featured).
 */
function renderFeatured(noticia) {
  const cat = CATEGORIAS[noticia.categoria] || {
    label: noticia.categoria,
    icon: "",
  };
  const imgHtml = noticia.imagem
    ? `<img src="${noticia.imagem}" alt="${noticia.titulo}" loading="lazy">`
    : `<div class="img-placeholder" style="height:100%;min-height:280px;">${cat.icon} ${cat.label}</div>`;

  return `
    <article class="featured-article animate-fade-in-up" data-id="${noticia.id}"> <div class="featured-article__image">${imgHtml}</div>
      <div class="featured-article__body">
        <div class="featured-article__badge">
          <span class="badge">${cat.label}</span>
        </div>
        <h2 class="featured-article__title">${noticia.titulo}</h2>
        <p class="featured-article__excerpt">${noticia.subtitulo}</p>
        <div class="featured-article__meta">
          <span>Por ${noticia.autor}</span>
          <span>·</span>
          <span>${noticia.data}</span>
          <span>·</span>
          <span>${noticia.leitura} de leitura</span>
        </div>
      </div>
    </article>`;
}

/* ── Atualiza data na topbar ── */
function atualizarData() {
  const el = document.getElementById("topbar-date");
  if (!el) return;
  const opts = {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  };
  el.textContent = new Date().toLocaleDateString("pt-BR", opts);
}

/* ── Mobile Nav ── */
function initMobileNav() {
  const toggle = document.getElementById("nav-toggle");
  const mobileNav = document.getElementById("mobile-nav");
  const closeBtn = document.getElementById("mobile-nav-close");

  if (!toggle || !mobileNav) return;

  toggle.addEventListener("click", () => {
    mobileNav.classList.add("open");
    document.body.style.overflow = "hidden";
  });

  if (closeBtn) {
    closeBtn.addEventListener("click", () => {
      mobileNav.classList.remove("open");
      document.body.style.overflow = "";
    });
  }

  mobileNav.addEventListener("click", (e) => {
    if (e.target === mobileNav) {
      mobileNav.classList.remove("open");
      document.body.style.overflow = "";
    }
  });
}

/* ── Filtros de categoria ── */
function initFiltros() {
  const btns = document.querySelectorAll(".filter-btn");
  const cards = document.querySelectorAll("[data-categoria]");

  btns.forEach((btn) => {
    btn.addEventListener("click", () => {
      btns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      const filtro = btn.dataset.filtro;

      cards.forEach((card) => {
        if (filtro === "todos" || card.dataset.categoria === filtro) {
          card.style.display = "";
        } else {
          card.style.display = "none";
        }
      });
    });
  });
}

/* ── Ticker de breaking news ── */
function initTicker() {
  const track = document.querySelector(".breaking-news__ticker");
  if (!track) return;
  // Duplica o conteúdo para loop contínuo
  track.innerHTML += track.innerHTML;
}

/* ── Newsletter form ── */
function initNewsletter() {
  const forms = document.querySelectorAll(".newsletter-form");
  forms.forEach((form) => {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const input = form.querySelector(".newsletter-form__input");
      if (input && input.value) {
        const btn = form.querySelector(".newsletter-form__btn");
        if (btn) {
          btn.textContent = "✓ Inscrito!";
          btn.style.backgroundColor = "#4ade80";
          btn.style.color = "#fff";
          setTimeout(() => {
            btn.textContent = "Inscrever-se";
            btn.style.backgroundColor = "";
            btn.style.color = "";
            input.value = "";
          }, 3000);
        }
      }
    });
  });
}

/* ── Scroll suave para âncoras ── */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach((a) => {
    a.addEventListener("click", (e) => {
      const target = document.querySelector(a.getAttribute("href"));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  });
}

/* ── Marca o link ativo na nav ── */
function marcarNavAtivo() {
  const path = window.location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".site-nav__link").forEach((link) => {
    const href = link.getAttribute("href");
    if (href === path || (path === "index.html" && href === "index.html")) {
      link.classList.add("active");
    }
  });
}

/* ── Clique em notícia para abrir página dedicada ── */
function initNewsCardClickListeners() {
  document.addEventListener("click", (e) => {
    // ADICIONADO .featured-article NA BUSCA
    const card = e.target.closest(".news-card, .featured-article"); 
    
    if (card && !e.target.closest(".news-card__read-more")) {
      // Procurar por ID no card ou no data-noticia-id
      const id = card.dataset.noticiaId || card.dataset.id;
      if (id) {
        const isHomePage =
          window.location.pathname.includes("index.html") ||
          window.location.pathname.endsWith("/");
        const basePath = isHomePage ? "./pages/" : "./";
        window.location.href = `${basePath}noticia.html?id=${id}`;
      }
    }
  });

  // Também adicionar listeners aos botões "Ler mais"
  document.addEventListener("click", (e) => {
    if (e.target.closest(".news-card__read-more")) {
      const card = e.target.closest(".news-card, .featured-article"); // Atualizado aqui também por precaução
      const id = card.dataset.noticiaId || card.dataset.id;
      if (id) {
        const isHomePage =
          window.location.pathname.includes("index.html") ||
          window.location.pathname.endsWith("/");
        const basePath = isHomePage ? "./pages/" : "./";
        window.location.href = `${basePath}noticia.html?id=${id}`;
      }
    }
  });
}

/* ── Init geral ── */
document.addEventListener("DOMContentLoaded", () => {
  atualizarData();
  initMobileNav();
  initFiltros();
  initTicker();
  initNewsletter();
  initSmoothScroll();
  marcarNavAtivo();
  initNewsCardClickListeners();
});
