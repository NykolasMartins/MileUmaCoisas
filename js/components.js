/* ============================================================
   JORNAL DIGITAL — COMPONENTS JS
   Header, nav e footer injetados dinamicamente em todas as páginas.
   Edite aqui para atualizar a estrutura global do site.
   ============================================================ */

const NAV_LINKS = [
  { href: '../index.html',                  label: 'Início',          icon: '🏠', home: true },
  { href: '../pages/atualidades.html',      label: 'Atualidades',     icon: '📰' },
  { href: '../pages/esporte.html',          label: 'Esporte',         icon: '⚽' },
  { href: '../pages/entretenimento.html',   label: 'Entretenimento',  icon: '🎬' },
  { href: '../pages/eventos.html',          label: 'Eventos',         icon: '📅' },
  { href: '../pages/alimentacao.html',      label: 'Alimentação',     icon: '🍽️' },
];

const NAV_LINKS_HOME = [
  { href: 'index.html',                     label: 'Início',          icon: '🏠', home: true },
  { href: 'pages/atualidades.html',         label: 'Atualidades',     icon: '📰' },
  { href: 'pages/esporte.html',             label: 'Esporte',         icon: '⚽' },
  { href: 'pages/entretenimento.html',      label: 'Entretenimento',  icon: '🎬' },
  { href: 'pages/eventos.html',             label: 'Eventos',         icon: '📅' },
  { href: 'pages/alimentacao.html',         label: 'Alimentação',     icon: '🍽️' },
];

const BREAKING_ITEMS = [
  "Seleção brasileira vence amistoso com goleada histórica",
  "Inflação recua pelo terceiro mês consecutivo",
  "Restaurante brasileiro conquista estrela Michelin",
  "Festival de tecnologia confirma edição presencial com 300 expositores",
  "Atleta brasileira quebra recorde sul-americano no Mundial de Atletismo",
  "Produção nacional lidera ranking da Netflix em 12 países",
  "Maratona da cidade bate recorde com 45 mil inscritos",
];

function buildHeader(isHome = false) {
  const links = isHome ? NAV_LINKS_HOME : NAV_LINKS;
  const logoHref = isHome ? 'index.html' : '../index.html';

  const navItems = links.map(l => `
    <li class="site-nav__item">
      <a href="${l.href}" class="site-nav__link${l.home ? ' site-nav__link--home' : ''}">
        <span class="site-nav__icon">${l.icon}</span>${l.label}
      </a>
    </li>`).join('');

  const mobileLinks = links.map(l => `
    <a href="${l.href}" class="mobile-nav__link">
      <span>${l.icon}</span>${l.label}
    </a>`).join('');

  const tickerItems = [...BREAKING_ITEMS, ...BREAKING_ITEMS].map(item =>
    `<span class="breaking-news__item">${item}</span>`
  ).join('');

  return `
    <!-- Top Bar -->
    <div class="topbar">
      <div class="container">
        <div class="topbar__inner">
          <div class="topbar__date">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/>
              <line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>
            </svg>
            <span id="topbar-date">Carregando data...</span>
          </div>
          <div class="topbar__links">
            <a href="#">Sobre nós</a>
            <a href="#">Contato</a>
            <a href="#">Anuncie</a>
          </div>
        </div>
      </div>
    </div>

    <!-- Header -->
    <header class="site-header">
      <div class="container">
        <div class="site-header__inner">
          <a href="${logoHref}" class="site-logo">
            <div class="site-logo__mark">M</div>
            <div class="site-logo__text">
              <span class="site-logo__name">Mil e uma Coisas</span>
              <span class="site-logo__tagline">O jornal que é A Cara do Mil</span>
            </div>
          </a>

          <div class="header-search">
            <svg class="header-search__icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
            </svg>
            <input type="search" class="header-search__input" placeholder="Buscar notícias...">
          </div>

          <button class="nav-toggle" id="nav-toggle" aria-label="Abrir menu">
            <span class="nav-toggle__bar"></span>
            <span class="nav-toggle__bar"></span>
            <span class="nav-toggle__bar"></span>
          </button>
        </div>
      </div>
    </header>

    <!-- Nav Principal -->
    <nav class="site-nav" aria-label="Navegação principal">
      <div class="container">
        <ul class="site-nav__inner">
          ${navItems}
        </ul>
      </div>
    </nav>

    <!-- Breaking News -->
    <div class="breaking-news">
      <div class="container">
        <div class="breaking-news__inner">
          <span class="breaking-news__label">Urgente</span>
          <div class="breaking-news__track">
            <div class="breaking-news__ticker">
              ${tickerItems}
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Mobile Nav -->
    <div class="mobile-nav" id="mobile-nav" role="dialog" aria-modal="true">
      <button class="mobile-nav__close" id="mobile-nav-close" aria-label="Fechar menu">✕</button>
      <div class="mobile-nav__links">
        ${mobileLinks}
      </div>
    </div>`;
}

function buildFooter(isHome = false) {
  const links = isHome ? NAV_LINKS_HOME : NAV_LINKS;
  const footerLinks = links.map(l =>
    `<a href="${l.href}" class="footer-col__link">${l.label}</a>`
  ).join('');

  return `
    <footer class="site-footer">
      <div class="container">
        <div class="site-footer__main">
          <div class="footer-brand">
            <div class="footer-brand__logo">
              <div class="footer-brand__mark">M</div>
              <span class="footer-brand__name">Mil e uma Coisas</span>
            </div>
            <p class="footer-brand__desc">
              O Mil e uma Coisas é um jornal digital comprometido com jornalismo de qualidade,
              informação precisa e cobertura abrangente dos temas que importam para você.
            </p>
            <div class="footer-social">
              <a href="https://www.instagram.com/mileumacoisas.3mil?igsh=YzU1cG1maTRsZm9h" class="footer-social__link" aria-label="Instagram">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4"/>
                  <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/>
                </svg>
              </a>
              <a href="#" class="footer-social__link" aria-label="Twitter/X">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                </svg>
              </a>
              <a href="#" class="footer-social__link" aria-label="YouTube">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46a2.78 2.78 0 0 0-1.95 1.96A29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58A2.78 2.78 0 0 0 3.41 19.6C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.95-1.95A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z"/>
                  <polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02"/>
                </svg>
              </a>
              <a href="#" class="footer-social__link" aria-label="Facebook">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
                </svg>
              </a>
            </div>
          </div>

          <div>
            <h4 class="footer-col__title">Seções</h4>
            <div class="footer-col__links">
              ${footerLinks}
            </div>
          </div>

          <div>
            <h4 class="footer-col__title">Institucional</h4>
            <div class="footer-col__links">
              <a href="#" class="footer-col__link">Sobre o 3MIL</a>
              <a href="#" class="footer-col__link">Nossa equipe</a>
              <a href="#" class="footer-col__link">Política editorial</a>
              <a href="#" class="footer-col__link">Anuncie conosco</a>
              <a href="#" class="footer-col__link">Fale conosco</a>
            </div>
          </div>

          <div>
            <h4 class="footer-col__title">Serviços</h4>
            <div class="footer-col__links">
              <a href="#" class="footer-col__link">Newsletter</a>
              <a href="#" class="footer-col__link">RSS Feed</a>
              <a href="#" class="footer-col__link">Aplicativo</a>
              <a href="#" class="footer-col__link">Política de privacidade</a>
              <a href="#" class="footer-col__link">Termos de uso</a>
            </div>
          </div>
        </div>

        <div class="site-footer__bottom">
          <span>© ${new Date().getFullYear()} Veredas Jornal Digital. Todos os direitos reservados.</span>
          <span>Feito com dedicação ao jornalismo de qualidade.</span>
        </div>
      </div>
    </footer>`;
}

/**
 * Injeta header e footer na página.
 * @param {boolean} isHome - true se for a página index.html
 */
function initComponents(isHome = false) {
  const headerEl = document.getElementById('site-header-placeholder');
  const footerEl = document.getElementById('site-footer-placeholder');

  if (headerEl) headerEl.innerHTML = buildHeader(isHome);
  if (footerEl) footerEl.innerHTML = buildFooter(isHome);
}
