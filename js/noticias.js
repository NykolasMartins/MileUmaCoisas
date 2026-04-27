/* ============================================================
   JORNAL DIGITAL — BANCO DE NOTÍCIAS
   ============================================================
   Para adicionar uma nova notícia:
   1. Copie um objeto existente da seção desejada
   2. Preencha os campos: id, titulo, subtitulo, conteudo,
      autor, data, categoria, imagem, destaque (true/false)
   3. Salve o arquivo — a notícia aparecerá automaticamente

   Campos:
   - id:         número único (incremente o último)
   - titulo:     título principal da notícia
   - subtitulo:  resumo curto (aparece nos cards)
   - conteudo:   texto completo da notícia
   - autor:      nome do autor/redator
   - data:       data no formato "DD Mês AAAA"
   - leitura:    tempo estimado de leitura ("X min")
   - categoria:  "esporte" | "entretenimento" | "eventos" |
                 "alimentacao" | "atualidades"
   - imagem:     caminho da imagem ou URL (deixe "" para placeholder)
   - destaque:   true = aparece em posição de destaque
   - tags:       array de strings com tags relacionadas
   ============================================================ */

const NOTICIAS = [

  /* ════════════════════════════════════════
     ATUALIDADES
  ════════════════════════════════════════ */
  {
    id: 1,
    titulo: "Fuvest faz 50 anos e adapta prova para nova geração",
    subtitulo: "Ocorreram mudanças na estrutura do vestibular e as alterações valem para as provas de 2027 e 2028",
    conteudo: "Ocorreram mudanças na estrutura do vestibular FUVEST. As alterações valem para as provas de 2027 e 2028, as inovações dão continuidade às novas regras estabelecidas em 2024, como a inclusão de novos componentes curriculares, novo programa de conteúdos e ajuste do formato das provas. De acordo com o diretor-executivo da FUVEST, Gustavo Monaco, as novidades mantêm a proposta de ampliar a disciplinaridade, de ajustar a prova conforme a carreira na qual o candidato quer seguir. Na primeira fase, os candidatos enfrentarão dez questões a menos em comparação com os anos anteriores, o total caiu de 90 para 80. Essa mudança foi feita com a justificativa de que a redução permitirá mais tempo para reflexão sobre questões interpretativas que conectam diferentes áreas do conhecimento. Na segunda fase, o total de questões dissertativas passa de 12 para 10. Haverão menos formatos de provas da segunda fase, o número sai de 22 para 6, o tipo será definido pela carreira escolhida pelo candidato, vale ressaltar que a provas personalizadas de acordo com o curso escolhido só serão estabelecidas a partir do exame de 2028. Nos anos seguintes, mais gêneros textuais serão inseridos nas proposta de redação, não foi informado exatamente quando isso irá acontecer. A mudança da segunda fase que irá ocorrer é algo muito desejado pelos estudantes, pois com ela vão poder focar mais em matérias que tem mais proximidade com o curso desejado. Alunos que escolherem a carreira de Direito, por exemplo, na segunda fase irão resolver apenas questões de Matemática, História e Geografia. Essas alterações nos vestibulares mostram o quanto as instituições estão dispostas a valorizar diferentes tipos de capacidade e conhecimento.",
    autor: "Redação Atualidades",
    data: "27 Abr 2026",
    leitura: "5 min",
    categoria: "atualidades",
    imagem: "https://educasc.com.br/wp-content/uploads/2021/11/iStock-497443492-scaled.webp",
    destaque: false,
    tags: ["vestibular", "fuvest", "mudanças", "prova"]
  },
  {
    id: 2,
    titulo: "Trump diz que não quer estender cessar-fogo e que espera 'ótimo acordo' com o Irã; negociação de paz segue incerta",
    subtitulo: "Um dos principais focos é o Estreito de Ormuz, uma rota marítima essencial por onde passa boa parte do petróleo mundial.",
    conteudo: "O Oriente Médio vive mais um momento de grande tensão nesta última semana, com acontecimentos que podem impactar não só a região, mas o mundo todo. Um dos principais focos é o Estreito de Ormuz, uma rota marítima essencial por onde passa boa parte do petróleo mundial. O ex-presidente dos Estados Unidos, Donald Trump, afirmou que os EUA têm “controle total” da área e disse ter autorizado a Marinha a atacar navios que tentarem instalar minas no local. Essa atitude aumenta o risco de confronto direto com o Irã. Enquanto isso, o Irã declarou que já começou a receber dinheiro de embarcações que passam pelo estreito, como se fosse uma espécie de “pedágio”. <br> Essa cobrança gera polêmica, já que muitos países consideram a região uma via internacional que não deveria ser controlada por um único país. Além disso, uma reportagem do The New York Times indica que o poder dentro do Irã está cada vez mais nas mãos dos militares, enquanto os líderes religiosos perderam parte da influência e o governo civil ficou mais limitado a funções administrativas. Ao mesmo tempo, a situação também está tensa entre Israel e Líbano. As negociações que estavam previstas para acontecer podem não ocorrer depois que um ataque israelense matou uma jornalista libanesa. Esse tipo de atitude dificulta o diálogo entre os países e pode piorar ainda mais o clima na região. <br> No geral, todos esses fatos mostram que o Oriente Médio está passando por um período delicado, com disputas políticas, militares e econômicas acontecendo ao mesmo tempo, o que aumenta o risco de novos conflitos e pode trazer consequências para vários países ao redor do mundo.",
    autor: "Redação Atualidades",
    data: "27 Abr 2026",
    leitura: "5 min",
    categoria: "atualidades",
    imagem: "https://iclnoticias.com.br/app/uploads/2025/06/1750687828140-960x540.webp",
    destaque: false,
    tags: ["trump", "cessar-fogo", "israel", "negociação"]
  },
  {
    id: 3,
    titulo: "Entre o Ativismo e a Herança: A Vitória de Ana Paula Renault no BBB 26 e o Fantasma da ARENA",
    subtitulo: "O Big Brother Brasil (BBB) de 2026, que iniciou no dia 12 de janeiro, teve sua final exibida nesta última terça-feira de feriado (21)",
    conteudo: "O Big Brother Brasil (BBB) de 2026, que iniciou no dia 12 de janeiro, teve sua final exibida nesta última terça-feira de feriado (21), consagrando Ana Paula Renault como campeã da temperada. Ana Paula já havia participado do programa dez anos antes, porém, tinha sido expulsa por um ato de agressão e, por incentivos familiares, decidiu voltar este ano para vencer. A edição fez sucesso moderado, mas acabou não surpreendendo tanto a audiência com o resultado que já se mostra óbvio antes do término. A vencedora ganhou um prêmio de R$5,7 milhões, mas, por outro lado, acabou não se despedindo do seu pai - Geraldo Renault - que foi seu grande encorajador e veio a falecer três dias antes do programa acabar. É interessante notar a comoção e empatia que o público teve com tal momento, sem considerar, mesmo em tempo de luto, o que o ex-Deputado Federal representava simbolicamente. A verdade é que Geraldo Renault fora deputado durante a Ditadura Militar pelo partido Arena (partido de sustentação do regime) e era um grande defensor do fim da delimitação de terras indígenas e expansão capital do regime pela Amazônia, ou seja, simbolicamente, ele ainda era a cicatriz viva de um período histórico que torturou e privou a vida de muita gente, pois defendia a legitimidade das instituições militares. Chega a existir um contraste pela forma em que Ana Paula lida com conflitos sociais, demonstrando-se defensora dos direitos humanos e minorias em geral. Vale ressaltar o caso em que ela encontra com Nikolas Ferreira dentro de um avião e grava um vídeo que repercute na internet, onde ela confronta o deputado pelas decisões políticas e se impõe sem hesitar. Isso nos leva, portanto, ao questionamento final: a vitoriosa da casa mais vigiada do Brasil trata-se de uma ativista que dá a volta por cima após dez anos ou somente uma filha de político que nunca trabalhou na vida?",
    autor: "Redação Atualidades",
    data: "27 Abr 2026",
    leitura: "4 min",
    categoria: "atualidades",
    imagem: "https://classic.exame.com/wp-content/uploads/2026/01/Ana-Paula-Renault-2.jpg",
    destaque: false,
    tags: ["bbb", "globo", "anapaula", "vencedora"]
  },
  {
    id: 4,
    titulo: "Barril de Pólvora: A Escalada das Tensões no Oriente Médio e o Risco de um Confronto Mundial",
    subtitulo: "O atual presidente dos Estados Unidos Da América, Donald Trump, afirmou que os EUA têm controle total da área e disse ter autorizado a marinha a atacar navios que tentarem instalar minas no local.",
    conteudo: "Nesta última semana ocorreram mais eventos de grande tensão no Oriente Médio, com acontecimentos que podem impactar não só a região afetada, mas o mundo inteiro. Um dos locais de maior tensão é o Estreito de Ormuz, uma rota marítima essencial por onde passa grande parte do petróleo mundial, um local muito importante para a economia de diversos países. O atual presidente dos Estados Unidos Da América, Donald Trump, afirmou que os EUA têm controle total da área e disse ter autorizado a marinha a atacar navios que tentarem instalar minas no local. Essa atitude aumenta o risco de um confronto direto com o Irã. Enquanto isso, o Irã reclamou que já começou a receber dinheiro de embarcações que passam pelo Estreito como se fosse uma espécie de pedágio. Essa cobrança gera polêmica, já que muitos países consideram a região uma via internacional que não deveria ser controlada por um único país. Além disso uma reportagem do The New York Times (jornal diário dos EUA) indica que o poder dentro do Irã está cada vez mais nas mãos dos militares, enquanto os líderes religiosos perderam parte da influência e o governo civil ficou mais limitado a funções administrativas. Ao mesmo tempo, a situação também está tensa entre Israel e Líbano. As negociações que estavam previstas para acontecer podem não ocorrer depois que um ataque isalerense matou uma jornalista libanesa. Essas atitudes dificultam o diálogo entre os países e podem piorar ainda mais o clima na região. No geral, o mundo passa por uma tensão muito grande, ainda mais se tratando de disputas políticas e econômicas entre países que são grandes potências nucleares e militares e podem trazer consequências para vários países ao redor do mundo; será que uma nova guerra de aproxima?",
    autor: "Redação Atualidades",
    data: "27 Abr 2026",
    leitura: "3 min",
    categoria: "atualidades",
    imagem: "https://www.uff.br/wp-content/uploads/2024/10/atualidadescapa.png",
    destaque: false,
    tags: ["conflito", "politica", "israel", "eua"]
  },
  {
    id: 5,
    titulo: "Siga o nosso Jornal: Perfil oficial no Instagram chega para movimentar a escola",
    subtitulo: "Com foco em interatividade e agilidade, a nova página divulgará digitalmente as nossas edições quinzenais, trazendo as informações em primeira mão.",
    conteudo: "O nosso jornal escolar está no Instagram, consolidando um novo canal de comunicação para que nenhum aluno, professor ou colaborador perca os acontecimentos das últimas semanas. A proposta do perfil é servir como um guia dinâmico das nossas edições quinzenais: por lá, você saberá quais serão os temas das reportagens. Siga o perfil, curta as publicações e divulgue para todo mundo que a Etec Drª Ruth Cardoso tem, sim, um jornal feito por alunos e para alunos!",
    data: "27 Abr 2026",
    leitura: "2 min",
    categoria: "atualidades",
    imagem: "https://t.ctcdn.com.br/OysG1a_ym2NGZB0Ilt5LyUH457U=/1200x675/smart/i849557.png",
    destaque: true,
    tags: ["escola", "comunicação", "instagram", "notícias"]
  },

  /* ════════════════════════════════════════
     ESPORTE
  ════════════════════════════════════════ */
  {
    id: 55,
    titulo: "Lamine Yamal vira dúvida para Copa",
    subtitulo: "Jovem talento e destaque do Barcelona, Lamine Yamal, virou notícia após sofrer uma lesão muscular na parte posterior da coxa esquerda que preocupou torcedores.",
    conteudo: "De acordo com informações, a lesão não foi considerada grave, mas exige cuidados e um período de recuperação. A equipe médica do Barcelona optou por um tratamento priorizando a recuperação completa do atleta antes de seu retorno aos gramados. A situação também levanta discussões sobre seu desempenho na Copa do Mundo e em caso de agravamento, também sua presença na competição.",
    autor: "Redação Esportiva",
    data: "27 Abr 2025",
    leitura: "3 min",
    categoria: "esporte",
    imagem: "https://media.canva.com/v2/image-resize/format:PNG/height:533/quality:100/uri:ifs%3A%2F%2FM%2Fab1a8be6-48ff-480d-9da1-05e4f7970653/watermark:F/width:800?csig=AAAAAAAAAAAAAAAAAAAAANE8kKuVnOwJF4gibZ7oYIDOLxXGdY1pQqDr2fAftg6x&exp=1777255998&osig=AAAAAAAAAAAAAAAAAAAAAC3q2y1zHnu36-K5a0_hYaydR2aVnqKQdNyZg-xLyGzi&signer=media-rpc&x-canva-quality=screen",
    destaque: true,
    tags: ["futebol", "seleção", "espanha", "copa do mundo"]
  },
  {
    id: 66,
    titulo: "Adeus à lenda do basquete brasileiro",
    subtitulo: "Oscar Schmidt, um dos maiores nomes do basquete mundial, faleceu no dia 17 de abril de 2026, aos 68 anos, após uma longa luta contra um tumor cerebral.",
    conteudo: "Conhecido como “Mão Santa”, ele marcou mais de 49 mil pontos ao longo da carreira. O atleta teve destaque no Brasil, além de representar a seleção brasileira em cinco edições dos Jogos Olímpicos. Após se aposentar, continuou próximo ao esporte e se tornou exemplo de superação, Oscar será lembrado tanto por seus recordes no basquete quanto por sua coragem e garra fora das quadras.",
    autor: "Redação Esportiva",
    data: "23 Abr 2025",
    leitura: "3 min",
    categoria: "esporte",
    imagem: "https://www.cob.org.br/_next/image?url=https%3A%2F%2Fadmin.cob.org.br%2Fuploads%2F17_04_MONTAGEM_OSCAR_CARREIRAFEED_f5e0fab7af.png&w=1200&q=75",
    destaque: false,
    tags: ["basquete", "luto", "mundial", "oscar-schmidt"]
  },
  {
    id: 77,
    titulo: "Desfalques da Seleção Brasileira",
    subtitulo: "Jogadores da Seleção Brasileira, viram dúvida entre os nomes cotados para a convocação final para a Copa do Mundo.",
    conteudo: "Com menos de 50 dias para a Copa do Mundo, a Seleção Brasileira enfrenta um cenario preocupante com lesões de jogadores cotados para a convocação final. Jogadores que seriam certeza como: Alisson, Militão e Estêvão, se tornam duvidas para o time que estreia contra o Marrocos, em Junho.",
    autor: "Redação Esportiva",
    data: "22 Abr 2025",
    leitura: "5 min",
    categoria: "esporte",
    imagem: "https://s2-oglobo.glbimg.com/kCTHrtOWOJEVduGyBj39VpFKY08=/0x0:3309x2250/888x0/smart/filters:strip_icc()/i.s3.glbimg.com/v1/AUTH_da025474c0c44edd99332dddb09cabe8/internal_photos/bs/2025/o/1/q4FNSsRe6490kMAcBZtA/113054187-brazils-midfielder-02-eder-militao-reacts-during-the-international-friendly-football-mat.jpg",
    destaque: false,
    tags: ["futebol", "lesão", "copa do mundo", "desfalque"]
  },
  {
    id: 88,
    titulo: "Neymar fora do álbum da Copa do Mundo de 2026",
    subtitulo: "O esperado álbum de figurinhas da Copa do Mundo, que começará a ser comercializado dia 1º de maio, conta com uma informação peculiar e inesperada para os brasileiros.",
    conteudo: "Já circulam amostras do álbum mundo afora, e o que mais chama a nossa atenção é a ausência do jogador Neymar Jr, que vem sendo dúvida para compor o time que será convocado para a Copa do Mundo disputada no Canadá, Estados Unidos e México. Uma controvérsia envolvendo a página da Seleção Brasileira é que jogadores como o Rodrygo, atacante do Real Madrid que atualmente se encontra lesionado, está presente no álbum.",
    autor: "Redação Esportiva",
    data: "21 Abr 2025",
    leitura: "3 min",
    categoria: "esporte",
    imagem: "https://www.diariodocentrodomundo.com.br/wp-content/uploads/2026/04/neymar-fora-album-copa.jpg",
    destaque: false,
    tags: ["futebol", "neymar", "copa do mundo", "álbum"]
  },


  /* ════════════════════════════════════════
     ENTRETENIMENTO
  ════════════════════════════════════════ */
  {
    id: 9,
    titulo: "Wagner Moura entra para a lista das 100 pessoas mais influentes da Time",
    subtitulo: "O ator e diretor brasileiro conquista reconhecimento internacional por seu ativismo e atuação no filme 'O Agente Secreto'.",
    conteudo: "Wagner também estampa uma das capas da edição da revista Time. O perfil destaca sua disposição em discutir questões sociais e políticas sem medo. Descrito como um 'antídoto analógico', o ator de 49 anos chama atenção por não usar redes sociais e manter hábitos como ouvir vinil e dirigir seu Fusca 1959, contrastando com o mundo digital moderno.",
    autor: "Redação Entretenimento",
    data: "27 Abr 2026",
    leitura: "4 min",
    categoria: "entretenimento",
    imagem: "https://cdn.diariodolitoral.com.br/uploads/dn_arquivo/2026/04/bota-na-conta-da-time-wagner-moura-e-eleito-uma-das-100-pessoas2.jpg",
    destaque: true,
    tags: ["cinema", "wagner moura", "time 100", "brasil"]
  },
  {
    id: 10,
    titulo: "Crossover entre Fortnite e The Boys deve chegar em breve",
    subtitulo: "Vazamentos indicam que personagens icônicos da série da Amazon, como Capitão Pátria e Billy Butcher, chegarão ao game.",
    conteudo: "A colaboração está em desenvolvimento e deve ser lançada ainda na atual temporada (Capítulo 7 da 2ª Temporada). Além de skins confirmadas por insiders como Hypex, outros personagens como Starlight e Hughie também são cotados. A parceria promete trazer novos cosméticos que já geraram grande engajamento na comunidade gamer.",
    autor: "Redação Entretenimento",
    data: "27 Abr 2026",
    leitura: "2 min",
    categoria: "entretenimento",
    imagem: "https://criticalhits.com.br/wp-content/webp-express/webp-images/doc-root/wp-content/uploads/2026/04/672095461_1506483604821778_82731-910x512.jpg.webp",
    destaque: false,
    tags: ["fortnite", "the boys", "games", "vazamento"]
  },
  {
    id: 11,
    titulo: "Novo filme de Jogos Vorazes ganha primeiro trailer oficial",
    subtitulo: "'Amanhecer na Colheita' contará a história de Haymitch Abernathy durante o 50º Jogos Vorazes.",
    conteudo: "O novo longa-metragem explora o Segundo Massacre Quaternário, ocorrendo 24 anos antes da trilogia original. A trama foca na juventude de Haymitch no Distrito 12 e na brutalidade que moldou seu personagem. Com direção de Francis Lawrence, o filme tem estreia mundial marcada para 20 de novembro de 2026.",
    autor: "Redação Entretenimento",
    data: "27 Abr 2026",
    leitura: "2 min",
    categoria: "entretenimento",
    imagem: "https://pbs.twimg.com/media/HFt2VQyakAEq3gI?format=jpg&name=900x900",
    destaque: false,
    tags: ["jogos vorazes", "cinema", "lançamento", "haymitch"]
  },
  {
    id: 12,
    titulo: "Madonna anuncia sequência do álbum 'Confessions On A Dance Floor'",
    subtitulo: "Intitulado 'Part II', novo projeto promete transições contínuas e atmosfera de set de DJ.",
    conteudo: "Com lançamento previsto para 3 de julho de 2026, o álbum revisita a era disco que marcou os anos 2000. O disco terá duas versões, com a deluxe contando com 16 faixas. A proposta é manter o fluxo ininterrupto entre as músicas, celebrando o legado sonoro de hits como 'Hung Up'.",
    autor: "Redação Entretenimento",
    data: "27 Abr 2026",
    leitura: "2 min",
    categoria: "entretenimento",
    imagem: "https://portalpopline.com.br/wp-content/uploads/2026/04/1200-900-4-9.png",
    destaque: false,
    tags: ["madonna", "pop", "lançamento", "confessions"]
  },
  {
    id: 133,
    titulo: "Olivia Rodrigo anuncia terceiro álbum e lança novo single",
    subtitulo: "Cantora explora sonoridade pop-rock dos anos 80 no single 'Drop Dead'.",
    conteudo: "O novo álbum, 'you seem pretty sad for a girl so in love', chega às plataformas em 12 de junho. O clipe da faixa promocional foi filmado no Palácio de Versalhes e marca uma evolução estética após o sucesso de 'SOUR' e 'GUTS'.",
    autor: "Redação Entretenimento",
    data: "27 Abr 2026",
    leitura: "2 min",
    categoria: "entretenimento",
    imagem: "https://upload.wikimedia.org/wikipedia/en/thumb/1/18/Olivia_Rodrigo_-_You_Seem_Pretty_Sad_for_a_Girl_So_in_Love.png/250px-Olivia_Rodrigo_-_You_Seem_Pretty_Sad_for_a_Girl_So_in_Love.png",
    destaque: false,
    tags: ["olivia rodrigo", "pop rock", "lançamento"]
  },
  {
    id: 144,
    titulo: "Anitta lança 'EQUILIBRIVM' com foco no mercado brasileiro",
    subtitulo: "Oitavo álbum de estúdio une referências religiosas e parcerias com Luedji Luna e Rincon Sapiência.",
    conteudo: "A primeira parte do projeto foca em músicas em português e elementos do Candomblé, Umbanda e rituais indígenas. O título estilizado em latim indica o posicionamento internacional do álbum, que transita por diversos gêneros e explora a identidade cultural do Brasil.",
    autor: "Redação Entretenimento",
    data: "27 Abr 2026",
    leitura: "2 min",
    categoria: "entretenimento",
    imagem: "https://f.i.uol.com.br/fotografia/2026/04/16/177637500369e154db29c81_1776375003_3x2_md.jpg",
    destaque: false,
    tags: ["anitta", "musica brasileira", "equilibrium", "lançamento"]
  },
  /* ════════════════════════════════════════
     EVENTOS
  ════════════════════════════════════════ */
  {
    id: 13,
    titulo: "A Linha do Clima",
    subtitulo: "30 anos de dados de temperatura em uma obra de crochê.",
    conteudo: "O Brisamar Shopping recebe a exposição \"A Linha do Clima\", uma experiência única que transforma 30 anos de dados de temperatura em uma incrível obra de crochê.\n\nUma experiência manual, terapêutica e de diálogo sobre o clima.\n\nCada linha, um dia do ano\nCada cor, uma temperatura\nCada peça, uma memória viva do nosso clima.\n\n<strong>Local:</strong> Brisamar Shopping, São Vicente\n<strong>Endereço:</strong> R. Frei Gaspar, 365 - Centro, São Vicente - SP, 11310-060\n<strong>Data:</strong> 15/04 a 30/04",
    leitura: "1 min",
    categoria: "eventos", 
    destaque: false,
    imagem: "https://instagram.fssz3-1.fna.fbcdn.net/v/t39.30808-6/672683307_1268530198789339_2957176798999599331_n.jpg?stp=c0.0.1600.1065a_dst-jpg_e35_tt6&_nc_cat=104&ig_cache_key=Mzg3NjUyMDA1Nzg4NzI5MTYxOA%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6InhwaWRzLjE2MDB4MTA2Ni5zZHIuQzMifQ%3D%3D&_nc_ohc=pDA5wjSEK0QQ7kNvwGZZ31v&_nc_oc=AdrbnK07NL7zYfwL-vBUmplbsZWANI2dZgYNu_P7LpI2irVS-hZlirNZNRVAfL9GCozkT0EoHlj-VmQfKduenEaa&_nc_ad=z-m&_nc_cid=0&_nc_zt=23&_nc_ht=instagram.fssz3-1.fna&_nc_gid=h_Ztao3FaYwAovp0yBJlbg&_nc_ss=7a22e&oh=00_Af2Dw1zcw7I7aC_xg0o5qs0yJoMcbGL2WFldvBjewNxhcA&oe=69F47EB6",
    tags: ["exposição", "clima", "crochê"]
  },
  {
    id: 14,
    titulo: "Sabores e Luzes da Coreia",
    subtitulo: "Evento gratuito em Santos celebra a cultura coreana com comidas típicas, apresentações de K-pop e mais de 1.500 lanternas decorativas.",
    conteudo: "<strong>Horário:</strong> 14h às 22hrs\n- Comidas típicas coreanas;\n- Apresentações de K-pop e cultura coreana;\n- Referências aos doramas que conquistaram o mundo;\n- Mais de 1.500 lanternas coreanas decorando o evento;\n- Evento gratuito e para toda família.\n\n<strong>Local:</strong> Emissário (Quebra-Mar), Santos.\n<strong>Endereço:</strong> Av. Pres. Wilson, 170 - José Menino, Santos\n<strong>Data:</strong> 01/05 a 03/05\n\nNossos jornalistas foram ao Korea Fest, que ocorreu em São Vicente do dia 17 até o dia 21 de março. Abaixo estão algumas das percepções que eles tiveram, para te ajudar e orientar caso queira ir a algum dos outros eventos (principalmente o \"Sabores e luzes da Coreia\").\n\n<strong>O que se esperar?</strong>\nUm ambiente familiar, porém lotado. O lugar continha várias barracas com alimentos da cultura coreana, além de barracas que vendiam acessórios, photocards, entre outras coisas.\n\n<strong>Qual o melhor horário para ir?</strong>\nNós indicamos que você vá a partir das 17h, pois antes disso há chances que o lugar esteja monótono, além de que as apresentações começam a acontecer por volta desse horário.\n\n<strong>Considerações finais</strong>\nO ambiente é agradável, mas com certeza se torna mais divertido se você levar amigos ou familiares. No geral, vale a pena ir para curtir toda a experiência.\n\nSe prepare para ficar em pé caso seja necessário, se hidrate e fique seguro!",
    leitura: "3 min",
    categoria: "eventos",
    destaque: true,
    imagem: "https://www.saovicente.sp.gov.br/informacao/sabores-do-mundo-e-clima-de-festa-marcam-abertura-do-korea-fest-e-do-beerland-em-sao-vicente/@@images/image",
    tags: [ "coreia", "familia", "comida", "cultura" ]
  },
  {
    id: 15,
    titulo: "36ª Bienal de São Paulo: Sesc Santos recebe curadoria de Thiago de Paula Souza",
    subtitulo: "Exposição gratuita reúne obras de diversos artistas contemporâneos em uma mostra que explora fotografia, vídeo e instalações.",
    conteudo: "O Sesc Santos apresenta a 36ª Bienal de São Paulo, uma oportunidade imperdível para conferir o trabalho de grandes nomes da arte contemporânea, como Akinbode Akinbiyi, Ming Smith e Manauara Clandestina. Sob a curadoria de Thiago de Paula Souza, a mostra exibe fotografias, vídeos, instalações e esculturas. A visitação segue até 21 de junho de 2026, com entrada gratuita. O Sesc Santos está localizado na Rua Conselheiro Ribas, 136, no bairro Aparecida. O horário de funcionamento é de terça a sexta-feira, das 09h30 às 21h, com horários reduzidos aos finais de semana e feriados.",
    autor: "Redação Eventos",
    data: "27 Abr 2026",
    leitura: "3 min",
    categoria: "eventos",
    imagem: "https://s2-g1.glbimg.com/pGJqQhsfR9-qKU3yMtG3B3Lbkys=/0x0:1440x960/984x0/smart/filters:strip_icc()/i.s3.glbimg.com/v1/AUTH_59edd422c0c84a879bd37670ae4f538a/internal_photos/bs/2026/W/l/9A5zURSHWd3TwN511X4Q/fbsp371953-36bsp-07646-1440x960.jpg",
    destaque: true,
    tags: ["arte", "Bienal", "Santos", "cultura"]
  },
  {
    id: 16,
    titulo: "Burning Fest chega à Praça da Biquinha com o melhor do churrasco",
    subtitulo: "O festival reúne mais de 30 estações de assadores renomados, cerveja gelada e experiências gastronômicas em São Vicente.",
    conteudo: "Prepare-se para uma experiência gastronômica inesquecível! De 30 de abril a 03 de maio, a Praça da Biquinha, em São Vicente, recebe o Burning Fest. O evento contará com mais de 30 estações de churrasco comandadas pelos melhores assadores do país, acompanhadas de muita cerveja gelada e um clima especial. Uma oportunidade única para aproveitar o melhor da culinária de fogo na região. O festival acontece diariamente, das 12h às 22h, na Av. Ayrton Senna da Silva, 550, no bairro Itararé.",
    autor: "Redação Eventos",
    data: "27 Abr 2026",
    leitura: "2 min",
    categoria: "eventos",
    imagem: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?q=80&w=1200&auto=format&fit=crop",
    destaque: false,
    tags: ["gastronomia", "churrasco", "São Vicente", "lazer"]
  },

  /* ════════════════════════════════════════
     ALIMENTAÇÃO
  ════════════════════════════════════════ */
  {
    id: 17,
    titulo: "Diferença entre desinchar e emagrecer",
    subtitulo: "Perda de líquidos pode criar uma falsa sensação de emagrecimento e atrapalhar o processo.",
    conteudo: "De acordo com reportagem da CNN Brasil, é fundamental diferenciar os conceitos de “desinchar” e “emagrecer”. Enquanto o emagrecimento envolve a redução de gordura corporal, o ato de desinchar está relacionado principalmente à perda de líquidos retidos no organismo. Especialistas alertam que a perda de líquidos pode gerar uma falsa sensação de emagrecimento, o que pode confundir pessoas que buscam resultados rápidos. Além disso, o emagrecimento saudável é um processo gradual, que envolve mudanças na alimentação, prática de exercícios e equilíbrio metabólico, diferentemente do desinchaço, que pode ocorrer rapidamente e de forma temporária.",
    autor: "Redação Alimentação",
    data: "27 Abr 2026",
    leitura: "4 min",
    categoria: "alimentacao",
    imagem: "https://admin.cnnbrasil.com.br/wp-content/uploads/sites/12/2023/05/como-fazer-para-perder-gordura-abdominal.jpg?w=1200&h=900&crop=0",
    destaque: true,
    tags: ["Alimentação", "Cuidado com a Saúde", "Emagrecimento"]
  },
  {
    id: 18,
    titulo: "Relação entre controle do apetite e prazer alimentar",
    subtitulo: "Entre avanços da medicina e mudanças culturais silenciosas, a alimentação deixa de ser encontro e passa a ser cálculo – e isso pode redefinir nossa relação com a comida.",
    conteudo: "Outra discussão importante abordada nas reportagens é a relação entre o controle do apetite e o prazer de comer. Em muitos casos, estratégias rígidas de controle alimentar podem levar à perda do prazer associado à comida, o que impacta diretamente o comportamento alimentar. Quando a alimentação é vista apenas como uma obrigação ou algo a ser controlado, pode haver consequências como ansiedade em relação à comida, compulsão alimentar e dificuldade em manter hábitos saudáveis a longo prazo. Esse cenário mostra que o equilíbrio é essencial: controlar o que se come não significa eliminar o prazer, mas sim desenvolver uma relação mais consciente com a alimentação.",
    autor: "Redação Alimentação",
    data: "27 Abr 2026",
    leitura: "3 min",
    categoria: "alimentacao",
    imagem: "https://admin.cnnbrasil.com.br/wp-content/uploads/sites/12/2026/03/GettyImages-674954803.jpg?w=1200&h=900&crop=0",
    destaque: false,
    tags: ["Alimentação", "Brazil Health", "Canetas Emagrecedoras"]
  },
  {
    id: 19,
    titulo: "O que é food noise (ruído alimentar)",
    subtitulo: "Popularizado nas redes sociais, termo divide especialistas entre novidade clínica e releitura de conceitos já conhecidos.",
    conteudo: "Um conceito recente discutido pela ciência é o chamado 'food noise', ou 'ruído alimentar'. Segundo especialistas citados pela CNN Brasil, o termo descreve pensamentos constantes e indesejados sobre comida, que podem gerar impactos negativos na vida do indivíduo. Esses pensamentos não estão necessariamente ligados à fome real; eles podem surgir mesmo após as refeições e estão associados a fatores como emoções (ansiedade, estresse), hábitos alimentares e influências ambientais. O food noise pode causar prejuízos sociais, físicos e mentais, indicando a importância de compreender melhor esse fenômeno e desenvolver estratégias para seu controle.",
    autor: "Redação Alimentação",
    data: "27 Abr 2026",
    leitura: "3 min",
    categoria: "alimentacao",
    imagem: "https://admin.cnnbrasil.com.br/wp-content/uploads/sites/12/2024/04/dieta-adolescente.jpg?w=1200&h=900&crop=0",
    destaque: false,
    tags: ["Alimentação", "Dieta"]
  },
  {
    id: 20,
    titulo: "Unidades de ensino da Prefeitura de Manaus participam de concurso nacional de alimentação escolar",
    subtitulo: "O trabalho desenvolvido na educação básica de Manaus mais uma vez ganha destaque nacional, desta vez, por meio da culinária praticada nas unidades de ensino da capital.",
    conteudo: "A alimentação também desempenha um papel fundamental no ambiente escolar. Uma reportagem recente destaca que escolas públicas de Manaus participaram de um concurso nacional de receitas da alimentação escolar, promovido pelo FNDE. A iniciativa valoriza o trabalho de merendeiras e incentiva o uso de alimentos naturais, regionais e provenientes da agricultura familiar. Além disso, as receitas priorizam ingredientes saudáveis e podem ser incorporadas ao cardápio escolar futuramente. Esse tipo de ação está diretamente ligado ao Programa Nacional de Alimentação Escolar, que busca garantir refeições nutritivas aos estudantes e contribuir para o desenvolvimento físico e cognitivo.",
    autor: "Redação Alimentação",
    data: "27 Abr 2026",
    leitura: "3 min",
    categoria: "alimentacao",
    imagem: "https://www.manaus.am.gov.br/wp-content/uploads/2026/04/55226637250_80656d8d15_c.jpg",
    destaque: false,
    tags: ["Alimentação", "Ensino", "Manaus"]
  },
  {
    id: 21,
    titulo: "Insegurança alimentar e desigualdade",
    subtitulo: "Ana Silvia Senna traz o debate sobre a qualidade dos alimentos e critica apelo publicitário para ultraprocessados.",
    conteudo: "Por outro lado, nem todos têm acesso a uma alimentação adequada. A insegurança alimentar é um problema significativo no Brasil. Segundo reportagem do Brasil de Fato, mais de 60% das famílias em favelas enfrentam algum nível de insegurança alimentar. Além da falta de comida, especialistas destacam que o problema também envolve a dificuldade de acesso a alimentos saudáveis. Muitas vezes, alimentos ultraprocessados são mais baratos e disponíveis, o que impacta negativamente a qualidade da alimentação. Esse cenário evidencia uma contradição: ao mesmo tempo em que há fome, também há aumento de problemas como sobrepeso e obesidade, especialmente entre crianças e adolescentes.",
    autor: "Redação Alimentação",
    data: "27 Abr 2026",
    leitura: "2 min",
    categoria: "alimentacao",
    imagem: "https://www.brasildefato.com.br/wp-content/uploads/2026/04/close-up-blurry-girl-eating-french-fries-2048x1365.webp",
    destaque: false,
    tags: ["Alimentação", "Desigualdade", "Insegurança Alimentar"]
  }

];

/* ============================================================
   FUNÇÕES UTILITÁRIAS
   Não é necessário editar abaixo para adicionar notícias.
   ============================================================ */

/**
 * Retorna todas as notícias de uma categoria.
 * @param {string} categoria
 * @returns {Array}
 */
function getNoticiasPorCategoria(categoria) {
  return NOTICIAS.filter(n => n.categoria === categoria);
}

/**
 * Retorna a notícia em destaque de uma categoria.
 * @param {string} categoria
 * @returns {Object|null}
 */
function getDestaqueCategoria(categoria) {
  return NOTICIAS.find(n => n.categoria === categoria && n.destaque) || null;
}

/**
 * Retorna todas as notícias em destaque.
 * @returns {Array}
 */
function getTodosDestaques() {
  return NOTICIAS.filter(n => n.destaque);
}

/**
 * Retorna as N notícias mais recentes (por ordem no array).
 * @param {number} n
 * @returns {Array}
 */
function getUltimasNoticias(n = 6) {
  return [...NOTICIAS].slice(0, n);
}

/**
 * Retorna notícias por categoria excluindo o destaque.
 * @param {string} categoria
 * @returns {Array}
 */
function getNoticiasSecundarias(categoria) {
  return NOTICIAS.filter(n => n.categoria === categoria && !n.destaque);
}

/**
 * Retorna uma notícia pelo ID.
 * @param {number} id
 * @returns {Object|null}
 */
function getNoticiaPorId(id) {
  return NOTICIAS.find(n => n.id === id) || null;
}

/**
 * Mapa de labels e ícones para cada categoria.
 */
const CATEGORIAS = {
  atualidades:    { label: "Atualidades",    icon: "📰", cor: "#261f60" },
  esporte:        { label: "Esporte",        icon: "⚽", cor: "#261f60" },
  entretenimento: { label: "Entretenimento", icon: "🎬", cor: "#261f60" },
  eventos:        { label: "Eventos",        icon: "📅", cor: "#261f60" },
  alimentacao:    { label: "Alimentação",    icon: "🍽️", cor: "#261f60" }
};
