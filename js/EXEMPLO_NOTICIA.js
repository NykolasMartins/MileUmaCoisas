/* ============================================================
   EXEMPLO DE USO — COMO ADICIONAR NOTÍCIAS
   Copie e estude este arquivo para entender a estrutura
   ============================================================ */

// Exemplo 1: Notícia COMPLETA com destaque
const exemploNoticia1 = {
  id: 999,                    // IMPORTANTE: Use um número único!
  titulo: "Exemplo: Novo projeto de lei aprovado na câmara",
  subtitulo: "Projeto inovador que regulamenta setor tecnológico passa por votação histórica.",
  
  // Conteúdo pode ter múltiplos parágrafos
  conteudo: `O projeto foi aprovado com apoio de 300 deputados. A votação foi considerada histórica pela relevância do tema.

A aprovação acontece após meses de debate na comissão especial. Especialistas avaliam que a medida traz segurança jurídica para o setor.

O texto agora segue para votação no Senado Federal, onde deve ter tramitação rápida.`,
  
  autor: "João da Silva",
  data: "26 Abr 2025",
  leitura: "5 min",
  
  categoria: "atualidades",   // Obrigatório: atualidades|esporte|entretenimento|eventos|alimentacao
  
  imagem: "",                 // Deixe vazio para placeholder, ou cole uma URL
  
  destaque: true,             // Apenas UMA notícia por categoria!
  
  // Tags são usadas para melhorar a busca
  tags: ["legislação", "câmara", "tecnologia", "votação"]
};

// Exemplo 2: Notícia simples, SEM destaque
const exemploNoticia2 = {
  id: 1000,
  titulo: "Restaurante local recebe prêmio de gastronomia",
  subtitulo: "Estabelecimento é reconhecido por inovação na culinária regional.",
  conteudo: "O restaurante foi escolhido entre 50 candidatos. O prêmio reconhece o trabalho de 5 anos do chef-executivo.",
  autor: "Redação",
  data: "26 Abr 2025",
  leitura: "2 min",
  categoria: "alimentacao",
  imagem: "",
  destaque: false,            // Notícia normal (não em destaque)
  tags: ["gastronomia", "prêmio", "restaurante"]
};

// Exemplo 3: Com imagem externa (URL completa)
const exemploNoticia3 = {
  id: 1001,
  titulo: "Atleta brasileira quebra recorde em competição internacional",
  subtitulo: "Marca histórica é alcançada em campeonato de atletismo na Europa.",
  conteudo: "A atleta marcou novo recorde sul-americano com tempo impressionante. Este é seu terceiro recorde na temporada.",
  autor: "Equipe Esportiva",
  data: "25 Abr 2025",
  leitura: "3 min",
  categoria: "esporte",
  imagem: "https://example.com/imagens/atleta-record.jpg",  // URL externa
  destaque: false,
  tags: ["atletismo", "recorde", "competição internacional"]
};

/* ============================================================
   ONDE COLOCAR ESTAS NOTÍCIAS?
   ============================================================ */

/*
1. Abra o arquivo: js/noticias.js

2. Procure pela seção da categoria desejada:
   -  ATUALIDADES 
   -  ESPORTE 
   - ENTRETENIMENTO 
   - EVENTOS
   - ALIMENTAÇÃO

3. Copie um objeto existente de notícia

4. Cole DENTRO da array NOTICIAS, respeitando a vírgula

5. Modifique os valores conforme seu artigo

6. IMPORTANTE:
   - ID deve ser ÚNICO
   - Incrementar o número do último ID
   - Apenas UMA notícia por categoria com destaque: true
   - Deixar tags relevantes para busca melhor

7. Salve o arquivo

8. Recarregue o navegador - a notícia aparecerá automaticamente!
*/

/* ============================================================
   CHECKLIST ANTES DE SALVAR
   ============================================================ */

/*
□ ID é único (não repete com outros)?
□ Categoria está correta? (sem espaços, em minúsculas)
□ Data no formato correto "DD Mês AAAA"?
□ Título tem até 80 caracteres?
□ Subtítulo tem até 150 caracteres?
□ Conteúdo está bem estruturado?
□ Autor preenchido?
□ Leitura com formato "X min"?
□ Tags são palavras-chave relevantes?
□ Apenas 1 destaque por categoria?
□ Vírgula colocada corretamente?
□ Sem caracteres especiais quebrados?
*/

/* ============================================================
   CATEGORIAS E ÍCONES
   ============================================================ */

/*
ATUALIDADES 📰
- Descrição: Política, economia, sociedade, tecnologia
- Exemplo: Câmara aprova projeto, inflação recua, tecnologia cresce

ESPORTE ⚽
- Descrição: Futebol, atletismo, tênis, outros esportes
- Exemplo: Seleção vence, atleta quebra recorde

ENTRETENIMENTO 🎬
- Descrição: Cinema, TV, música, streaming
- Exemplo: Novo filme lançado, série faz sucesso

EVENTOS 📅
- Descrição: Feiras, festivais, exposições, shows
- Exemplo: Festival de tecnologia, maratona, concurso

ALIMENTAÇÃO 🍽️
- Descrição: Gastronomia, receitas, restaurantes, tendências
- Exemplo: Restaurante premiado, receita de culinária, novo delivery
*/

/* ============================================================
   DICAS IMPORTANTES
   ============================================================ */

/*
1. TAGS:
   - Mínimo: 2 tags
   - Máximo: recomendado 4-5
   - Usar palavras-chave que as pessoas buscam
   - Exemplo: ["futebol", "seleção", "copa do mundo"]

2. CONTEÚDO:
   - Pode ter múltiplos parágrafos
   - Use \n para separar parágrafos
   - Avoid quebras de linha muito curtas

3. IMAGEM:
   - Campo vazio = placeholder automático
   - Caminho relativo: "assets/images/foto.jpg"
   - URL completa: "https://site.com/foto.jpg"
   - Procure por imagens relevantes em:
     * Unsplash.com (grátis, sem atribuição)
     * Pexels.com (grátis)
     * Pixabay.com (grátis)

4. BUSCA:
   - Sistema busca em: título, subtítulo, conteúdo, tags
   - Quanto melhores as tags, melhor a busca
   - Título com palavras-chave aparece primeiro

5. DESTAQUE:
   - Apenas UMA por categoria com destaque: true
   - Notícias com destaque aparecem em posição de honra
   - Posição premium na página
*/

/* ============================================================
   ERROS COMUNS
   ============================================================ */

/*
❌ ERRADO:
{
  id: 50,                     // ← Falta vírgula no objeto anterior
  titulo: "Título",
  ...

✅ CORRETO:
{
  id: 50,
  titulo: "Título",
  ...
},                            // ← Vírgula para separar notícias


❌ ERRADO:
{
  id: 50
  titulo: "Título"            // ← Falta vírgula entre campos
  subtitulo: "..."

✅ CORRETO:
{
  id: 50,
  titulo: "Título",
  subtitulo: "...",


❌ ERRADO:
categoria: "Atualidades"      // ← Maiúscula, com espaço

✅ CORRETO:
categoria: "atualidades"      // ← Minúscula, sem espaço


❌ ERRADO:
destaque: "true"              // ← String em vez de booleano

✅ CORRETO:
destaque: true                // ← Sem aspas (booleano)
*/

/* ============================================================
   SUPORTE E PERGUNTAS
   ============================================================ */

/*
Dúvidas ao salvar?
1. Abra o console do navegador (F12)
2. Procure por mensagens de erro em vermelho
3. O erro vai indicar a linha do problema

Exemplo de erro:
"Unexpected token '}' at line 156"
→ Provavelmente falta uma vírgula na notícia anterior

Tudo parece correto mas não funciona?
1. Verifique se salvou o arquivo
2. Recarregue a página (Ctrl+F5)
3. Limpe o cache do navegador
*/

