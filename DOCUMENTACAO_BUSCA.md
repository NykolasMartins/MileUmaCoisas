# 📰 Veredas — Jornal Digital

Sistema de jornal digital com busca avançada e componentização de notícias.

## ✨ Novo: Sistema de Busca Aprimorado

### 🔍 Página de Busca

O sistema agora possui uma página dedicada de busca (`pages/search.html`) com:

- **Busca por termo** - Procura em títulos, subtítulos, conteúdo e tags
- **Filtros por categoria** - Atualidades, Esporte, Entretenimento, Eventos, Alimentação
- **Ordenação** - Por relevância, recentes ou alfabético
- **Modal de detalhes** - Clique em qualquer resultado para ver o artigo completo
- **Design responsivo** - Funciona perfeitamente em mobile e desktop

### 📁 Arquivos de Busca

Novos arquivos adicionados:

```
js/
  search.js           # Funções centralizadas de busca
  search-page.js      # Lógica específica da página de busca
css/
  search.css          # Estilos da página e modal
pages/
  search.html         # Página de resultados de busca
```

## 🎯 Como Usar o Sistema de Busca

### 1. **Buscar na Barra de Pesquisa (Header)**

- Digite um termo no campo de busca no topo de qualquer página
- Pressione Enter ou clique no ícone de lupa
- Você será redirecionado para a página de busca

### 2. **Filtros na Página de Busca**

- **Categorias**: Selecione uma categoria específica
- **Ordenação**: Escolha entre relevância, recentes ou alfabético
- **Apenas destaques**: Marque para ver apenas artigos em destaque

### 3. **Abrir Artigo Completo**

- Clique em qualquer card para abrir o modal com o artigo completo
- O modal exibe o conteúdo integral, data, autor e tags
- Feche clicando no X, no overlay ou pressionando ESC

## 📝 Adicionar/Editar Notícias

### Arquivo: `js/noticias.js`

Este arquivo centraliza todos os dados de notícias em um array `NOTICIAS`. **Não há banco de dados**, tudo é em JavaScript para fácil edição!

### Estrutura de uma Notícia

```javascript
{
  id: 1,                                          // Número único (incremente)
  titulo: "Título principal da notícia",          // Máximo 80 caracteres
  subtitulo: "Resumo curto que aparece nos cards", // Máximo 150 caracteres
  conteudo: "Texto completo da notícia...",       // Pode ter múltiplos parágrafos
  autor: "Nome do autor",                         // Quem escreveu
  data: "24 Abr 2025",                            // Formato: "DD Mês AAAA"
  leitura: "4 min",                               // Tempo estimado
  categoria: "atualidades",                       // Obrigatório: atualidades|esporte|entretenimento|eventos|alimentacao
  imagem: "",                                     // URL da imagem ou "" para placeholder
  destaque: true,                                 // Aparece em posição de destaque?
  tags: ["legislação", "trabalho remoto"]         // Array de tags para busca
}
```

### Categorias Disponíveis

- `atualidades` 📰 - Política, economia, sociedade
- `esporte` ⚽ - Futebol, esportes em geral
- `entretenimento` 🎬 - Cinema, TV, música
- `eventos` 📅 - Eventos da cidade
- `alimentacao` 🍽️ - Gastronomia, restaurantes

### Passo a Passo para Adicionar

1. Abra `js/noticias.js`
2. Encontre a seção desejada (ex: `/* ESPORTE */`)
3. Copie um objeto de notícia existente
4. Atualize os campos:
   - **id**: Use o próximo número após o último (ex: se o último é 50, use 51)
   - **titulo**: Seu título
   - **subtitulo**: Resumo (vai aparecer nos cards)
   - **conteudo**: Texto completo (pode ser múltiplos parágrafos)
   - **autor**: Seu nome ou "Redação"
   - **data**: Data atual no formato correto
   - **categoria**: Uma das 5 categorias
   - **tags**: Array com 2-4 palavras-chave
5. Salve o arquivo
6. **Pronto!** A notícia aparecerá automaticamente

### Exemplo Completo

```javascript
{
  id: 25,
  titulo: "Time local vence de virada em jogo emocionante",
  subtitulo: "Com gol no último minuto, equipe conquista importante vitória no campeonato.",
  conteudo: "O time local surpreendeu ao conseguir a virada no segundo tempo. O jogo começou desfavorável, mas com mudanças táticas inteligentes, conseguiram pressionar o adversário...",
  autor: "João Silva",
  data: "26 Abr 2025",
  leitura: "3 min",
  categoria: "esporte",
  imagem: "https://example.com/foto-jogo.jpg",
  destaque: true,
  tags: ["futebol", "campeonato", "virada"]
}
```

## 🎨 Funções Reutilizáveis

### Busca

```javascript
// Buscar por termo
buscarNoticias("inteligência artificial");

// Buscar por categoria
buscarPorCategoria("esporte");

// Busca avançada com filtros
buscarAvancado({
  termo: "Brasil",
  categoria: "atualidades",
  destaque: true,
});
```

### Renderização

```javascript
// Renderizar card de busca
renderSearchCard(noticia, "termo para destacar");

// Renderizar resultados completos
renderSearchResults(arrayNoticias, "termo", "id-container");

// Abrir modal com artigo completo
openNotciaDetails(noticia);
```

### Utilitários

```javascript
// Obter notícia por ID
getNoticiaPorId(5);

// Obter todas de uma categoria
getNoticiasPorCategoria("esporte");

// Obter destaque de categoria
getDestaqueCategoria("entretenimento");

// Obter todos os destaques
getTodosDestaques();
```

## 📱 Responsividade

Todos os componentes são fully responsive:

- ✅ Desktop (1200px+)
- ✅ Tablet (768px - 1199px)
- ✅ Mobile (até 767px)

Os filtros laterais colapsam em mobile e a busca fica prioritária.

## 🔗 URLs e Navegação

### Busca via Query String

```
pages/search.html?q=inteligência+artificial
pages/search.html?q=brasil&cat=atualidades
```

### Links Diretos para Categorias

```
pages/atualidades.html
pages/esporte.html
pages/entretenimento.html
pages/eventos.html
pages/alimentacao.html
```

## 💡 Dicas

1. **Para edições rápidas**: Use o arquivo `noticias.js` - não precisa mecher em HTML
2. **Para adicionar muitas notícias**: Copie e paste um bloco existente e modifique
3. **Verificar erros**: Abra o console do navegador (F12) - aparecerão erros de sintaxe
4. **Tags são importantes**: Elas melhoram a relevância na busca
5. **Manter ordem dos IDs**: Facilita manutenção futura

## 🚀 Próximas Melhorias Sugeridas

- [ ] Paginação nos resultados
- [ ] Filtro por data
- [ ] Compartilhamento de artigos
- [ ] Comentários de usuários
- [ ] Salvar favoritos (localStorage)
- [ ] Newsletter com temas personalizados

---

**Desenvolvido com ❤️ para Veredas Jornal Digital**
