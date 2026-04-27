# 🚀 Referência Rápida — Veredas

## 📱 URLs Principais

| Página         | URL                         |
| -------------- | --------------------------- |
| Home           | `index.html`                |
| Busca          | `pages/search.html?q=termo` |
| Atualidades    | `pages/atualidades.html`    |
| Esporte        | `pages/esporte.html`        |
| Entretenimento | `pages/entretenimento.html` |
| Eventos        | `pages/eventos.html`        |
| Alimentação    | `pages/alimentacao.html`    |

## 🔍 Exemplos de URLs de Busca

```
pages/search.html?q=brasil
pages/search.html?q=futebol&cat=esporte
pages/search.html?q=receita&cat=alimentacao
```

## 📝 Adicionar Notícia — Passos

1. Abra: `js/noticias.js`
2. Procure a categoria (ex: `/* ESPORTE */`)
3. Copie um objeto existente
4. Mude os valores:
   - `id`: novo número único
   - `titulo`: seu título (máx 80 char)
   - `subtitulo`: resumo (máx 150 char)
   - `conteudo`: texto completo
   - `autor`: nome
   - `data`: "26 Abr 2025"
   - `leitura`: "X min"
   - `categoria`: atualidades|esporte|entretenimento|eventos|alimentacao
   - `imagem`: URL ou vazio
   - `destaque`: true|false (só uma por categoria!)
   - `tags`: ["tag1", "tag2"]
5. Salve
6. Recarregue o navegador

## 🎨 Estrutura CSS

```
css/
├── global.css      # Variáveis, reset, cards
├── layout.css      # Header, nav, footer
├── pages.css       # Pages, grids, sidebar
└── search.css      # Busca, modal
```

## ⚙️ Estrutura JavaScript

```
js/
├── noticias.js     # Dados (array NOTICIAS)
├── components.js   # Header/footer dinâmicos
├── main.js         # Lógica renderização
├── search.js       # Funções de busca
└── search-page.js  # Página de busca
```

## 🔎 Funções Principais

### Busca

```javascript
buscarNoticias("termo");
buscarPorCategoria("esporte");
buscarAvancado({ termo, categoria, destaque });
```

### Acesso aos Dados

```javascript
getNoticiaPorId(1);
getNoticiasPorCategoria("esporte");
getDestaqueCategoria("esporte");
getTodosDestaques();
getUltimasNoticias(6);
```

### Renderização

```javascript
renderCard(noticia, tamanho); // normal|hero|horizontal
renderSearchCard(noticia, termo);
renderSearchResults(array, termo, id);
renderFeatured(noticia);
renderPopularItem(noticia, numero);
```

### Modal

```javascript
openNotciaDetails(noticia);
```

## 🎯 Categorias (5 total)

| ID  | Categoria      | Ícone | Cor     |
| --- | -------------- | ----- | ------- |
| 1   | atualidades    | 📰    | #261f60 |
| 2   | esporte        | ⚽    | #261f60 |
| 3   | entretenimento | 🎬    | #261f60 |
| 4   | eventos        | 📅    | #261f60 |
| 5   | alimentacao    | 🍽️    | #261f60 |

## 🛠️ Variáveis CSS Principais

```css
:root {
  --color-primary: #261f60; /* Roxo escuro */
  --color-primary-light: #3a2f8a;
  --color-primary-dark: #1a1545;
  --color-gray-50: #f9fafb;
  --color-gray-100: #f3f4f6;
  --color-gray-200: #e5e7eb;
  --color-dark: #1e293b;
  --color-light: #64748b;
  --font-serif: "Playfair Display", Georgia, serif;
  --font-sans: "Inter", system-ui, sans-serif;
}
```

## 💾 Objetos de Notícia

### Estrutura Completa

```javascript
{
  id: 1,                          // Número único (incrementar)
  titulo: "Título",               // String, máx 80 chars
  subtitulo: "Resumo",            // String, máx 150 chars
  conteudo: "Texto...",           // String (pode quebrar linhas)
  autor: "Nome",                  // String
  data: "26 Abr 2025",            // String, formato "DD Mês AAAA"
  leitura: "3 min",               // String, formato "X min"
  categoria: "atualidades",       // String (minúscula)
  imagem: "",                     // String (URL ou vazio)
  destaque: false,                // Boolean (true/false)
  tags: ["tag1", "tag2"]          // Array de strings
}
```

## 🔄 Fluxo de Busca

1. Usuário digita na barra de busca
2. Pressiona Enter
3. Redireciona para `pages/search.html?q=termo`
4. `search-page.js` executa `processSearch()`
5. Busca por `getSearchParams()` extrai o termo
6. Executa `buscarNoticias(termo)`
7. Renderiza resultados com `renderSearchResults()`
8. Usuário clica em card → `openNotciaDetails()` abre modal
9. Modal renderiza artigo completo com tags

## ✅ Checklist de Adição de Notícia

- [ ] ID único?
- [ ] Categoria correta (minúscula, sem espaço)?
- [ ] Data formato "DD Mês AAAA"?
- [ ] Título até 80 caracteres?
- [ ] Subtítulo até 150 caracteres?
- [ ] Conteúdo bem estruturado?
- [ ] Apenas 1 destaque por categoria?
- [ ] Tags relevantes (2-4)?
- [ ] Vírgulas no lugar certo?
- [ ] Sem caracteres quebrados?

## 🐛 Erros Comuns

| Erro                        | Solução                              |
| --------------------------- | ------------------------------------ |
| "Unexpected token '}'"      | Falta vírgula entre objetos          |
| Notícia não aparece         | ID duplicado ou categoria errada     |
| Busca não funciona          | Script search.js não incluído        |
| Modal não abre              | Verificar console do navegador (F12) |
| Categorias aparecem erradas | Verificar sintaxe em noticias.js     |

## 📦 Dependências Externas

- **Fontes Google**: Playfair Display + Inter
- **Ícones**: SVG inline no código
- **Frameworks**: Nenhum! Vanilla JavaScript

## 🌐 Browser Support

- ✅ Chrome 90+
- ✅ Firefox 88+
- ✅ Safari 14+
- ✅ Edge 90+
- ✅ Mobile (iOS Safari, Chrome Mobile)

---

**Para documentação completa:** Veja [`DOCUMENTACAO_BUSCA.md`](DOCUMENTACAO_BUSCA.md)

**Para começar:** Veja [`COMECE_AQUI.md`](COMECE_AQUI.md)

**Exemplos de notícia:** Veja [`js/EXEMPLO_NOTICIA.js`](js/EXEMPLO_NOTICIA.js)
