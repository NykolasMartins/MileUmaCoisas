# Mil e Uma Coisas — Jornal Digital

Site de jornal digital moderno desenvolvido em HTML, CSS e JavaScript puro.
Tema claro com destaque em roxo `#261f60`.

---

## Estrutura de Arquivos

```
jornal-digital/
├── index.html              ← Página principal (home)
├── pages/
│   ├── search.html         ← NOVO: Página de busca avançada
│   ├── atualidades.html    ← Seção Atualidades
│   ├── esporte.html        ← Seção Esporte
│   ├── entretenimento.html ← Seção Entretenimento
│   ├── eventos.html        ← Seção Eventos
│   └── alimentacao.html    ← Seção Alimentação
├── css/
│   ├── global.css          ← Variáveis, reset, cards e componentes base
│   ├── layout.css          ← Header, navegação, footer
│   ├── pages.css           ← Grids, sidebar, page hero, filtros
│   └── search.css          ← NOVO: Estilos de busca e modal
└── js/
    ├── noticias.js         ← BANCO DE NOTÍCIAS (edite aqui para atualizar)
    ├── components.js       ← Header e footer dinâmicos
    ├── main.js             ← Lógica de renderização e interatividade
    ├── search.js           ← NOVO: Funções de busca
    └── search-page.js      ← NOVO: Lógica da página de busca
```

---

## 🔍 Sistema de Busca Aprimorado

O site agora possui um sistema completo de busca com página dedicada (`pages/search.html`).

### Recursos

- **Busca por termo**: Procura em títulos, subtítulos, conteúdo e tags
- **Filtros por categoria**: Atualidades, Esporte, Entretenimento, Eventos, Alimentação
- **Ordenação**: Por relevância, recentes ou alfabético
- **Modal interativo**: Clique em qualquer resultado para ler o artigo completo
- **Design responsivo**: Funciona perfeitamente em desktop, tablet e mobile

### Como Usar

1. Digite um termo na barra de busca (presente em todas as páginas)
2. Pressione Enter ou clique no ícone de lupa
3. Você será redirecionado para a página de busca com resultados filtrados
4. Use os filtros laterais para refinar sua busca
5. Clique em qualquer card para abrir o artigo completo em um modal

### URLs de Busca

```
pages/search.html?q=termo+de+busca
pages/search.html?q=futebol&cat=esporte
```

---

Abra o arquivo `js/noticias.js` e adicione um novo objeto ao array `NOTICIAS`:

```javascript
{
  id: 21,                          // número único (incremente o último)
  titulo: "Título da notícia",
  subtitulo: "Resumo curto que aparece nos cards",
  conteudo: "Texto completo da notícia...",
  autor: "Nome do Autor",
  data: "24 Abr 2025",
  leitura: "3 min",
  categoria: "atualidades",        // veja categorias abaixo
  imagem: "",                      // URL ou caminho da imagem (deixe "" para placeholder)
  destaque: false,                 // true = aparece em posição de destaque
  tags: ["tag1", "tag2"]
}
```

### Categorias disponíveis:

- `"atualidades"` — Política, economia, sociedade, tecnologia
- `"esporte"` — Futebol, atletismo, tênis e outros esportes
- `"entretenimento"` — Cinema, música, teatro, streaming
- `"eventos"` — Feiras, festivais, exposições, shows
- `"alimentacao"` — Gastronomia, receitas, tendências

> **Atenção:** Apenas **uma** notícia por categoria deve ter `destaque: true`.
> Ela será exibida no card principal da seção.

---

## Como Adicionar Imagens

No campo `imagem`, coloque:

- Um **caminho relativo**: `"assets/images/minha-foto.jpg"`
- Uma **URL externa**: `"https://exemplo.com/foto.jpg"`

Se o campo estiver vazio (`""`), um placeholder estilizado será exibido automaticamente.

---

## Como Personalizar o Design

Edite as variáveis CSS no início do arquivo `css/global.css`:

```css
:root {
  --color-primary: #261f60; /* Cor de destaque principal */
  --color-primary-light: #3a2f8a; /* Variação mais clara */
  --color-primary-dark: #1a1545; /* Variação mais escura */
  --font-serif: "Playfair Display", Georgia, serif; /* Fonte dos títulos */
  --font-sans: "Inter", system-ui, sans-serif; /* Fonte do corpo */
}
```

---

## Como Alterar o Nome do Jornal

Edite o arquivo `js/components.js`:

1. Procure por `"Veredas"` e substitua pelo nome desejado
2. Procure pela letra `"V"` nos elementos `.site-logo__mark` e `.footer-brand__mark`
   e substitua pela inicial do novo nome

---

## Como Executar Localmente

Abra o arquivo `index.html` diretamente no navegador, ou use um servidor local:

```bash
# Python 3
python3 -m http.server 8080

# Node.js (npx)
npx serve .
```

Acesse: `http://localhost:8080`

---

## Documentação Completa

Para um guia detalhado sobre:

- Como adicionar notícias rapidamente
- Como usar o sistema de busca
- Funções reutilizáveis disponíveis
- Dicas e boas práticas

**Veja o arquivo [`DOCUMENTACAO_BUSCA.md`](DOCUMENTACAO_BUSCA.md)**

---

- **HTML5** semântico
- **CSS3** com variáveis customizadas (CSS Custom Properties)
- **JavaScript** ES6+ vanilla (sem frameworks)
- **Google Fonts**: Playfair Display + Inter
- Totalmente **responsivo** (mobile, tablet e desktop)
