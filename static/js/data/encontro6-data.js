/**
 * Base de Dados Unificada – Módulo do Encontro 6 (17 Slides)
 * Portal de Apoio Docente: Inteligência Artificial: Fundamentos e Boas Práticas (32h)
 * 
 * ARQUIVO GERADO AUTOMATICAMENTE POR: scripts/build_data.py
 * FONTE ÚNICA DA VERDADE: static/js/data/encontro-6/
 * Edite os submódulos em static/js/data/encontro-6/ e execute 'python scripts/build_data.py'
 */

(function (global) {
  'use strict';

  // 1. Metadados Curriculares
  /**
 * Módulo 6 – Metadados Curriculares
 * Portal de Apoio Docente: Inteligência Artificial: Fundamentos e Boas Práticas (32h)
 */

const moduloInfo = {
  numero: 6,
  titulo: "Encontro 6: IAs para Criação Visual na Prática – Do Ruído à Composição Orientada por Prompts",
  cargaHoraria: "04/12/2026 • 3h Presenciais (180 min)"
};

  // 2. Fio da Meada e Narrativa Pedagógica
  /**
 * Módulo 6 – Fio da Meada e Narrativa Pedagógica
 * Portal de Apoio Docente: Inteligência Artificial: Fundamentos e Boas Práticas (32h)
 */

const fioDaMeada = {
  objetivoCentral: "Desmistificar como modelos generativos criam imagens (do ruído à composição orientada por padrões), desenvolver olhar crítico sobre a 'Cara de IA' e o Vale da Estranheza, dominar a direção artística com C-T-R-F Visual (com referências e instruções semânticas positivas) e justificar a escolha de ChatGPT e Google Gemini na bancada.",
  mensagemChave: "A IA não 'enxerga' nem recorta fotos prontas — ela esculpe padrões visuais a partir de ruído guiada pela sua direção artística. Quanto mais concretos forem o ambiente, a luz, o estilo e o enquadramento no seu prompt, menos 'cara de IA' terá o resultado.",
  explicacaoObjetivo: "No Encontro 4, a turma dominou a estruturação textual com C-T-F-R; no Encontro 5, escolheu o tema de Criação Visual por IA em votação aberta. No Encontro 6, conectamos essa jornada à linguagem visual em 4 módulos progressivos: (1) ciência intuitiva da geração por difusão com Maria; (2) leitura crítica da perfeição excessiva e do Vale da Estranheza com Laura; (3) direção artística com C-T-R-F Visual, imagens de referência e instruções positivas com Maria; e (4) mapa comparativo entre ChatGPT, Google Gemini, Claude e Midjourney justificando o uso conversacional gratuito de ChatGPT e Gemini na aula com Laura.",
  atos: [
    {
      ato: 1,
      titulo: "Como a IA Gera Imagens — A Ciência por Trás da Mágica",
      tempo: "20 min (Maria)",
      desc: "Explicação intuitiva de como o modelo aprende padrões visuais (formas, texturas, luz e relações espaciais) sem guardar um banco de fotos para copiar. Demonstração da geração progressiva por difusão — do ruído aleatório até os primeiros contornos e a composição final — mostrando como o prompt atua como leme que direciona cada passo do refinamento.",
      gatilho: "A IA não busca uma imagem pronta na internet nem faz colagem: ela começa no ruído puro e vai esculpindo uma imagem nova, passo a passo, obedecendo às pistas do seu texto."
    },
    {
      ato: 2,
      titulo: "Por que Existe a 'Cara de IA'? Perfeição Excessiva & Vale da Estranheza",
      tempo: "25 min (Laura)",
      desc: "Análise crítica do padrão estético artificial gerado por padrão pelos modelos: pele excessivamente lisa e plástica, simetria irreal e iluminação cinematográfica exagerada. Introdução ao conceito de Vale da Estranheza (Uncanny Valley) — o desconforto causado por figuras quase humanas — e identificação de pistas visuais clássicas (mãos, olhos, reflexos, texturas repetitivas e texto distorcido), além de estratégias práticas para pedir imperfeições naturais.",
      gatilho: "Quando tudo na imagem parece liso, simétrico e iluminado demais, o cérebro percebe que algo não fecha. Fugir da 'cara de IA' começa por pedir textura real, contexto cotidiano e imperfeições humanas."
    },
    {
      ato: 3,
      titulo: "Direção Artística e Engenharia Visual (C-T-R-F Visual & Controle Avançado)",
      tempo: "Direção Visual (Maria)",
      desc: "Transição do comando genérico para instruções visuais precisas e controladas. Contraste direto entre Prompt de Chat (estrutura da informação, argumento e formato de texto) e Prompt de Imagem (aparência estática, composição visual, luz e enquadramento). Adaptação da estrutura para C-T-R-F Visual: C (Contexto: finalidade e ambiente da cena), T (Tarefa/Sujeito: objeto ou personagem e ação), R (Restrições e Estilo: linguagem visual como fotografia documental, aquarela, flat design ou sketch, paleta e proibições) e F (Formato técnico: aspect ratio 16:9, 1:1 ou 9:16, ângulo de câmera como plano médio, macro ou 45º e iluminação). Fechamento com controle avançado por imagens de referência e instruções semânticas positivas ('rua vazia e deserta' em vez de 'sem carros').",
      gatilho: "No chat você organiza ideias; na imagem você dirige uma cena parada. Se você disser apenas 'não quero carros', a IA lê a palavra 'carros' e pode colocá-los lá — descreva sempre o que você quer ver."
    },
    {
      ato: 4,
      titulo: "Comparação entre Modelos e Escolha das Ferramentas da Aula",
      tempo: "Ecossistema & Bancada (Laura)",
      desc: "Mapeamento objetivo de 4 referências do ecossistema: ChatGPT (modelos GPT Image integrados à conversa, geração rápida e edição pontual), Google Gemini (modelos nativos Nano Banana 2 e Pro, alta fidelidade de texto, modo thinking e consistência com até 14 referências), Claude (raciocínio textual e visão multimodal para analisar imagens ou criar diagramas em SVG/HTML, sem geração nativa de fotos ou ilustrações) e Midjourney (direção de arte avançada com parâmetros como --iw e --ow para designers). Justificativa pedagógica para usar ChatGPT e Gemini na bancada: acessibilidade e gratuidade, ambiente conversacional único já dominado pela turma e demonstração explícita de que o Claude analisa imagens, mas não gera arte sintética.",
      gatilho: "Não basta saber pedir uma imagem: é preciso saber qual ferramenta abrir. ChatGPT e Gemini permitem criar e refinar por diálogo gratuito no chat, enquanto o Claude enxerga e analisa imagens, mas não pinta fotos nem ilustrações."
    }
  ],
  glossario: [
    {
      termo: "Difusão (Do Ruído à Imagem)",
      def: "Mecanismo pelo qual modelos generativos visuais partem de um padrão de ruído aleatório e removem esse ruído em etapas sucessivas até formar contornos, texturas e uma cena coerente com o prompt."
    },
    {
      termo: "Vale da Estranheza (Uncanny Valley)",
      def: "Fenômeno perceptivo em que figuras humanas ou quase humanas com aparência muito próxima da real, mas com falhas sutis (pele plástica, olhar fixo, mãos ou proporções anômalas), provocam estranhamento em vez de empatia."
    },
    {
      termo: "C-T-R-F Visual",
      def: "Adaptação do método estruturado de prompts para criação de imagens: Contexto (para onde serve e ambiente), Tarefa/Sujeito (objeto/personagem e ação), Restrições e Estilo (linguagem visual, paleta e proibições) e Formato técnico (proporção de tela, ângulo de câmera e iluminação)."
    },
    {
      termo: "Instrução Semântica Positiva",
      def: "Técnica de descrever positivamente o que deve aparecer na cena (ex.: 'uma rua vazia e deserta') em vez de usar negações ('sem carros'), que frequentemente confundem o modelo visual e acabam incluindo o elemento indesejado."
    },
    {
      termo: "Imagem de Referência (Consistência Visual)",
      def: "Uso de uma ou mais imagens base enviadas junto ao comando para preservar traços de personagem, identidade visual ou estilo artístico entre diferentes gerações — recurso presente no ChatGPT e com suporte a até 14 referências no Gemini (Nano Banana)."
    },
    {
      termo: "Visão Multimodal vs. Geração Nativa de Imagem",
      def: "Diferença técnica entre modelos capazes de ler e interpretar imagens enviadas pelo usuário (como o Claude, que analisa fotos e gera diagramas SVG/HTML) e modelos com geração nativa de pixels para fotos e ilustrações (como ChatGPT GPT Image, Gemini Nano Banana e Midjourney)."
    }
  ]
};

  // 3. Slides com Notas da Professora
  /**
 * Módulo 6 – Deck de Slides com Ficha Técnica Conceitual Docente para o Projetor
 * Portal de Apoio Docente: Inteligência Artificial: Fundamentos e Boas Práticas (32h)
 *
 * Tema: Geração de Imagens por IA – Fundamentos, Estética, Direção Visual e Modelos
 * Data: 04/12/2026 • 3 horas presenciais
 * Design System: CKW Design System (16:9 Widescreen Nativo, Clean Light)
 */

const slidesComNotas = [
  // =========================================================================
  // ABERTURA DA AULA E INTRODUÇÃO AO BLOCO 1 (Slides 1 e 2)
  // =========================================================================
  {
    numero: 1,
    id: 1,
    bloco: 1,
    tipo: "capa",
    categoria: "Abertura",
    titulo: "IAs para Criação Visual na Prática",
    subtitulo: "Encontro 6 • Como a IA gera imagens, como driblar a 'cara de IA' e dirigir cenas com ChatGPT e Gemini",
    detalhes: [
      "32 Horas Certificadas • Encontro 6 de 7",
      "04/12/2026 • 3 Horas Presenciais",
      "Docência: Laura & Maria",
      "Coordenação: Prof. Lúcio Rodrigo"
    ],
    conducao: "Co-docência (Laura & Maria)",
    notasProfessora: {
      tempoSugerido: "4 min (00:00 - 00:04)",
      objetivoSlide: "Dar as boas-vindas à penúltima aula do curso, celebrar o tema escolhido pela votação da turma no Encontro 5 e apresentar o mapa da jornada visual de hoje.",
      conceito: {
        titulo: "Da Linguagem Textual à Geração Multimodal de Imagens",
        definicao: "Após dominarmos texto e pesquisa fundamentada nos Encontros 4 e 5, avançamos para a síntese visual: compreender como modelos transformam descrições em pixels com intencionalidade estética e ética."
      },
      mecanica: "Capa oficial do Encontro 6 em Clean Light. Acolher a turma lembrando que este tema venceu a escolha coletiva da aula passada e anunciar a divisão entre fundamentos, estética, engenharia visual e prática no ChatGPT e Gemini.",
      armadilhaComum: "Entrar direto nas ferramentas gerando imagens aleatórias por tentativa e erro sem antes entender por que a IA acerta, distorce ou padroniza cenas.",
      faqAlunos: [
        {
          pergunta: "Preciso saber desenhar ou entender de fotografia profissional para acompanhar a aula?",
          resposta: "De jeito nenhum! Vamos traduzir toda a direção visual usando a mesma estrutura simples do C-T-R-F que vocês já dominam nos prompts de texto."
        }
      ]
    }
  },
  {
    numero: 2,
    id: 2,
    bloco: 1,
    tipo: "secao",
    categoria: "Bloco 1 • Como a IA Gera Imagens",
    badge: "BLOCO 1 • A CIÊNCIA POR TRÁS DA MÁGICA",
    titulo: "Como a IA Gera Imagens?",
    citacao: "A IA não desenha traço por traço como um artista humano: ela aprende padrões visuais e esculpe novas composições a partir do ruído.",
    subtitulo: "Entendendo sem jargões o caminho que transforma estática aleatória em uma cena guiada pelo seu prompt",
    pills: [
      { tipo: "real", texto: "💧 Padrões Visuais & Ruído" },
      { tipo: "real", texto: "🔄 Do Caos à Forma em Etapas" },
      { tipo: "real", texto: "🎯 O Prompt como Bússola" }
    ],
    conducao: "Maria",
    notasProfessora: {
      tempoSugerido: "2 min (00:04 - 00:06)",
      objetivoSlide: "Marcar a entrada no Bloco 1 e despertar a curiosidade da turma sobre o que acontece nos bastidores quando pedimos uma imagem à IA.",
      conceito: {
        titulo: "Desmistificação do Mecanismo Gerador Visual",
        definicao: "Compreender o princípio de reconstrução a partir do ruído desmonta dois mitos opostos: o de que a máquina 'tem inspiração artística' e o de que ela 'recorta e cola fotos prontas da internet'."
      },
      mecanica: "Slide divisor de seção conduzido pela Maria. Ler a ideia central e apontar as 3 pílulas na base como o roteiro rápido dos próximos três slides visuais.",
      armadilhaComum: "Antecipar explicações matemáticas pesadas logo na abertura do bloco; aqui o papel é criar imagem mental clara e curiosidade.",
      faqAlunos: [
        {
          pergunta: "Esse funcionamento vale tanto para o ChatGPT quanto para o Gemini e o Midjourney?",
          resposta: "Sim! Embora cada empresa use variações próprias de arquitetura, todos partem do aprendizado de padrões visuais e da construção progressiva guiada pelo prompt."
        }
      ]
    }
  },

  // =========================================================================
  // BLOCO 1: COMO A IA GERA IMAGENS – A CIÊNCIA POR TRÁS DA MÁGICA (Slides 3 a 5)
  // =========================================================================
  {
    numero: 3,
    id: 3,
    bloco: 1,
    tipo: "conceito-analogia",
    categoria: "Bloco 1 • Como a IA Gera Imagens",
    titulo: "Como a IA aprende a criar imagens?",
    subtitulo: "A IA não desenha como um humano: ela aprende padrões visuais.",
    conducao: "Maria",
    imagem: "/static/img/encontro-6/ink_drop_water.jpg",
    imagemLegenda: "Gota de tinta dispersando na água até virar névoa",
    comparacaoTitulo: "Do organizado ao ruído",
    comparacaoVisual: [
      {
        imagem: "/static/img/encontro-6/slide1_organizada.jpg",
        rotulo: "1. Organizada"
      },
      {
        imagem: "/static/img/encontro-6/slide1_embaralhada.jpg",
        rotulo: "2. Embaralhada"
      },
      {
        imagem: "/static/img/encontro-6/slide1_ruido.jpg",
        rotulo: "3. Ruído puro"
      }
    ],
    fraseCentral: "Imagine uma imagem sendo desmontada em ruído e depois reconstruída.",
    perguntaProvocadora: "Como transformar ruído em uma imagem de algo que a máquina nunca viu?",
    notasProfessora: {
      tempoSugerido: "5 min (00:00 - 00:05)",
      objetivoSlide: "Introduzir intuitivamente a lógica da geração de imagens por meio de analogia visual acessível.",
      conceito: {
        titulo: "Aprendizado de Padrões Visuais",
        definicao: "Modelos de geração aprendem padrões presentes em muitas imagens e usam esse aprendizado para produzir novas composições, sem enxergar ou desenhar por intenção como uma pessoa."
      },
      mecanica: "Utilizar a analogia da gota de tinta na água à esquerda para explicar a dispersão gradual de uma imagem organizada até o ruído, preparando a pergunta provocadora à direita antes de avançar para o Slide 2.",
      armadilhaComum: "Não sugerir que a IA compreende imagens exatamente como uma pessoa, nem que ela busca fotos prontas numa galeria secreta.",
      faqAlunos: [
        {
          pergunta: "A IA guarda todas as imagens da internet dentro dela e só recorta pedaços?",
          resposta: "Não! Ela não armazena um álbum de fotos para copiar e colar. Durante o treinamento, ela aprende padrões visuais (formas, cores, texturas e relações espaciais) e usa esses padrões para construir uma imagem nova."
        }
      ]
    }
  },
  {
    numero: 4,
    id: 4,
    bloco: 1,
    tipo: "sequencia-visual",
    categoria: "Bloco 1 • Como a IA Gera Imagens",
    titulo: "Do ruído à imagem: o caminho da criação",
    subtitulo: "A imagem nasce do caos e ganha forma aos poucos.",
    conducao: "Maria",
    etapas: [
      {
        titulo: "Ruído aleatório",
        imagem: "/static/img/encontro-6/slide2_etapa1_ruido.jpg",
        desc: "Estática visual pura, sem formas definidas."
      },
      {
        titulo: "Primeiros contornos",
        imagem: "/static/img/encontro-6/slide2_etapa2_contornos.jpg",
        desc: "Formas e blocos de cor começam a aparecer."
      },
      {
        titulo: "Composição reconhecível",
        imagem: "/static/img/encontro-6/slide2_etapa3_composicao.jpg",
        desc: "Objetos e cenário se definem com clareza."
      },
      {
        titulo: "Imagem final",
        imagem: "/static/img/encontro-6/slide2_etapa4_final.jpg",
        desc: "Detalhes, cores, luz e texturas refinados."
      }
    ],
    legendaFinal: "A IA começa com ruído e o transforma gradualmente em uma imagem.",
    notasProfessora: {
      tempoSugerido: "7 min (00:05 - 00:12)",
      objetivoSlide: "Explicar de maneira intuitiva o processo de geração em etapas progressivas.",
      conceito: {
        titulo: "Geração Progressiva a Partir do Ruído",
        definicao: "Na geração, o modelo parte de um ruído aleatório e o transforma progressivamente em uma imagem coerente, refinando primeiro a estrutura global e depois os detalhes finos."
      },
      mecanica: "Apresentar a ideia de adicionar ruído a uma imagem durante o aprendizado (como vimos no Slide 1) e, depois, aprender a fazer o caminho inverso — percorrendo da esquerda para a direita as 4 etapas até o farol finalizado.",
      armadilhaComum: "Evitar termos como distribuição gaussiana, latent space e arquitetura neural. O foco é compreender o processo intuitivo, não memorizar nomenclaturas técnicas.",
      faqAlunos: [
        {
          pergunta: "Por que às vezes a imagem gerada sai com mãos estranhas ou objetos fundidos?",
          resposta: "Porque o modelo reconstrói padrões estatísticos a partir do ruído etapa por etapa; se os padrões locais não se encaixam bem nas últimas passadas de refinamento, surgem distorções anatômicas ou de textura."
        }
      ]
    }
  },
  {
    numero: 5,
    id: 5,
    bloco: 1,
    tipo: "comparacao-prompt-visual",
    categoria: "Bloco 1 • Como a IA Gera Imagens",
    titulo: "O prompt guia a criação",
    subtitulo: "O ruído é aleatório, mas a direção da criação não.",
    conducao: "Maria",
    ladoA: {
      rotulo: "Prompt A • Comando Vago",
      prompt: "Um gato.",
      imagem: "/static/img/encontro-6/cat_prompt_a.jpg",
      observacao: "Resultado genérico: a IA preenche cenário, luz e estilo no piloto automático."
    },
    ladoB: {
      rotulo: "Prompt B • Cena Direcionada",
      prompt: "Um gato laranja sentado em uma poltrona azul, luz natural entrando pela janela, fotografia editorial.",
      imagem: "/static/img/encontro-6/cat_prompt_b.jpg",
      observacao: "Resultado intencional: sujeito, cor, mobília, iluminação e estética obedecem à direção."
    },
    fraseDestaque: "O prompt orienta quais padrões a IA deve buscar enquanto constrói a imagem.",
    perguntaTurma: "O que mudou quando deixamos de pedir apenas um gato e descrevemos a cena?",
    notasProfessora: {
      tempoSugerido: "8 min (00:12 - 00:20)",
      objetivoSlide: "Relacionar o texto do prompt à orientação da geração visual.",
      conceito: {
        titulo: "Direcionamento da Geração pelo Prompt",
        definicao: "O prompt influencia os elementos, características e relações que aparecem na imagem. Fechamento-chave: \"A IA não copia simplesmente uma imagem pronta: ela constrói uma nova composição orientada pelo que aprendeu e pelo que pedimos.\""
      },
      mecanica: "Explicar que o sistema transforma o texto em representações matemáticas e usa essas informações para orientar cada etapa da reconstrução do ruído. Comparar lado a lado o Prompt A e o Prompt B e abrir a pergunta provocadora para a turma.",
      armadilhaComum: "Não prometer correspondência perfeita entre prompt e resultado. A IA interpreta padrões e pode omitir ou distorcer instruções, especialmente em cenas com muitos detalhes simultâneos.",
      faqAlunos: [
        {
          pergunta: "Se eu usar exatamente o mesmo prompt duas vezes, vai sair a mesma imagem?",
          resposta: "Não! Como o ponto de partida é um ruído aleatório diferente a cada tentativa, o mesmo prompt gera composições novas com os mesmos elementos orientadores."
        }
      ]
    }
  },

  // =========================================================================
  // BLOCO 2: POR QUE EXISTE A "CARA DE IA"? (Slides 6 a 9)
  // =========================================================================
  {
    numero: 6,
    id: 6,
    bloco: 2,
    tipo: "secao",
    categoria: "Bloco 2 • Por que Existe a Cara de IA?",
    badge: "BLOCO 2 • OLHAR CRÍTICO & ESTÉTICA",
    titulo: "Por que Existe a \"Cara de IA\"?",
    citacao: "Quando pedimos uma imagem sem direção estética, a IA entrega a média mais polida da internet: bonita de longe, artificial de perto.",
    subtitulo: "Do aspecto plástico e do Vale da Estranheza às escolhas simples que devolvem naturalidade à cena",
    pills: [
      { tipo: "real", texto: "✨ Perfeição Plástica & Média" },
      { tipo: "real", texto: "🕵️ Vale da Estranheza & Pistas" },
      { tipo: "real", texto: "🌿 Como Ganhar Naturalidade" }
    ],
    conducao: "Laura",
    notasProfessora: {
      tempoSugerido: "2 min (00:24 - 00:26)",
      objetivoSlide: "Abrir o Bloco 2 fazendo a passagem de bastão da Maria para a Laura e provocando o olhar crítico da turma sobre a estética padronizada das IAs.",
      conceito: {
        titulo: "Literacia Estética e Percepção de Artificialidade",
        definicao: "Antes de aprender a escrever prompts longos, o estudante precisa treinar o olho para perceber os vícios visuais automáticos dos modelos geradores e saber o que evitar."
      },
      mecanica: "Slide divisor de seção conduzido pela Laura. Conectar a pergunta 'já repararam que dá para bater o olho e saber que é IA?' às três pílulas que estruturam o bloco.",
      armadilhaComum: "Tratar a 'cara de IA' como defeito inevitável da tecnologia, quando na maioria das vezes ela decorre de prompts vagos sem direção de luz e textura.",
      faqAlunos: [
        {
          pergunta: "Ter 'cara de IA' é sempre um problema?",
          resposta: "Depende do objetivo! Para brincar pode não importar, mas em apresentações, materiais didáticos e comunicação institucional o aspecto plástico tira credibilidade."
        }
      ]
    }
  },
  {
    numero: 7,
    id: 7,
    bloco: 2,
    tipo: "apresentacao",
    categoria: "Bloco 2 • Por que Existe a Cara de IA?",
    titulo: "O que cria a \"Cara de IA\"?",
    subtitulo: "Por que reconhecemos de longe tantas imagens sintéticas nas redes sociais?",
    conducao: "Laura",
    itensDestaque: [
      {
        icone: "✨",
        titulo: "Perfeição Excessiva",
        desc: "Pele lisa e plástica sem poros, simetria facial artificial e iluminação cinematográfica dramática aplicada a qualquer cena simples."
      },
      {
        icone: "🔍",
        titulo: "Ausência de Micro-Imperfeições",
        desc: "Faltam marcas reais da vida cotidiana: fios de cabelo soltos, dobras irregulares no tecido, poeira, sombras duras ou objetos fora do lugar."
      },
      {
        icone: "📊",
        titulo: "Tendência à Média Estética",
        desc: "Sem direção específica, o modelo converge para o padrão mais repetido nos bancos de imagem: cores saturadas, brilho dourado e poses de comercial."
      }
    ],
    notasProfessora: {
      tempoSugerido: "8 min (00:20 - 00:28)",
      objetivoSlide: "Identificar os três fatores visuais e estatísticos que produzem o aspecto artificial conhecido como 'cara de IA'.",
      conceito: {
        titulo: "Regressão à Média Estética em Modelos Visuais",
        definicao: "Como os geradores são treinados e ajustados com milhões de fotos publicitárias e avaliados por preferência estética humana (RLHF visual), prompts abertos puxam a imagem para um padrão hiperpolido, plástico e homogêneo."
      },
      mecanica: "Percorrer os 3 cartões da esquerda para a direita, pedindo exemplos rápidos à turma de imagens com aspecto plástico que eles já viram em anúncios ou redes sociais.",
      armadilhaComum: "Achar que 'cara de IA' significa apenas defeito técnico (como 6 dedos); hoje o sinal mais forte de artificialidade é justamente o excesso de perfeição plástica.",
      faqAlunos: [
        {
          pergunta: "Por que a IA sempre coloca aquela luz alaranjada e brilhante se eu não pedir nada?",
          resposta: "Porque fotos de estúdio e golden hour receberam notas altas durante o ajuste estético do modelo, tornando-se o 'piloto automático' quando o usuário não especifica a iluminação."
        }
      ]
    }
  },
  {
    numero: 8,
    id: 8,
    bloco: 2,
    tipo: "comparativo",
    categoria: "Bloco 2 • Por que Existe a Cara de IA?",
    titulo: "O Vale da Estranheza (Uncanny Valley)",
    subtitulo: "O desconforto humano diante do 'quase real' e as pistas visuais para auditar imagens.",
    conducao: "Laura",
    colunas: [
      {
        tag: "😰 Por que causa estranhamento?",
        icone: "🧠",
        tipo: "alerta",
        bullet: "!",
        itens: [
          "Quanto mais uma imagem se aproxima de um rosto humano real sem ser 100% natural, maior o desconforto instintivo.",
          "Nosso cérebro é especialista em ler microexpressões: um olhar vidrado ou sorriso rígido aciona alerta imediato.",
          "A iluminação perfeita demais entra em conflito com a física real do ambiente ao redor.",
          "Gera sensação de 'boneco de cera' ou manequim digital: bonito à primeira vista, mas frio de perto."
        ]
      },
      {
        tag: "🕵️ Pistas Visuais Clássicas",
        icone: "🔎",
        tipo: "azul",
        bullet: "•",
        itens: [
          "Mãos e extremidades: dedos extras, articulações impossíveis ou objetos segurados sem apoio físico.",
          "Olhos e reflexos: pupilas assimétricas, brilhos de luz em direções opostas e óculos fundidos à pele.",
          "Texturas repetitivas: tijolos, folhagens, cabelos ou dentes que se misturam em padrões borrados.",
          "Texto distorcido ao fundo: placas, rótulos e camisetas com letras inventadas ou sílabas trocadas."
        ]
      }
    ],
    notasProfessora: {
      tempoSugerido: "9 min (00:28 - 00:37)",
      objetivoSlide: "Explicar o fenômeno do Vale da Estranheza e treinar o olhar crítico da turma para reconhecer artefatos sintéticos.",
      conceito: {
        titulo: "Uncanny Valley (Mori, 1970) e Literacia Visual Crítica",
        definicao: "Formulado por Masahiro Mori na robótica, o Vale da Estranheza descreve a queda abrupta de empatia quando uma figura sintética parece quase humana, mas exibe sutis incongruências anatômicas ou ópticas."
      },
      mecanica: "Contrastar a coluna esquerda (reação perceptiva e psicológica ao quase-humano) com o checklist prático de inspeção forense básica na coluna direita.",
      armadilhaComum: "Confiar apenas na regra antiga de 'contar os dedos': modelos recentes erram menos nas mãos, exigindo observar fundo, reflexos, coerência de sombras e letreiros.",
      faqAlunos: [
        {
          pergunta: "Já existem imagens de IA onde nenhuma dessas pistas aparece?",
          resposta: "Em retratos simples, sim, está cada vez mais difícil detectar só no olho. Por isso combinamos inspeção visual com checagem da fonte e contexto de publicação."
        }
      ]
    }
  },
  {
    numero: 9,
    id: 9,
    bloco: 2,
    tipo: "apresentacao",
    categoria: "Bloco 2 • Por que Existe a Cara de IA?",
    titulo: "Como quebrar a \"Cara de IA\"",
    subtitulo: "Três ajustes simples de direção para sair do plástico publicitário e ganhar naturalidade.",
    conducao: "Laura",
    itensDestaque: [
      {
        icone: "🌿",
        titulo: "1. Pedir Imperfeições Naturais",
        desc: "Inclua textura real de pele, marcas de expressão, objetos levemente desalinhados na mesa e tecidos com amassados naturais de uso."
      },
      {
        icone: "☀️",
        titulo: "2. Iluminação Documental e Cotidiana",
        desc: "Troque 'luz épica cinematográfica' por luz natural de janela nublada, lâmpada fluorescente de sala de aula ou foto espontânea sem retoque."
      },
      {
        icone: "📍",
        titulo: "3. Contexto Real Específico",
        desc: "Ancore a cena no mundo concreto: descreva o ambiente brasileiro, materiais simples, enquadramento casual e ação cotidiana genuína."
      }
    ],
    notasProfessora: {
      tempoSugerido: "8 min (00:37 - 00:45)",
      objetivoSlide: "Fornecer três diretrizes práticas de vocabulário para reduzir a estética artificial nos prompts dos alunos.",
      conceito: {
        titulo: "Desvio Intencional do Padrão Publicitário",
        definicao: "Para evitar o hiperpolimento padrão do modelo, o usuário precisa substituir adjetivos superlativos ('perfeito, ultra HD, épico') por descritores observacionais concretos de fotografia documental e cotidiano."
      },
      mecanica: "Apresentar os 3 cartões como antídotos diretos aos 3 problemas vistos no Slide 4, preparando a ponte para o Bloco 3 com a Maria sobre engenharia visual.",
      armadilhaComum: "Usar palavras como 'ultra-realista, 8k, obra-prima': ironicamente, esses termos costumam puxar estética de videogame e CGI em vez de foto natural.",
      faqAlunos: [
        {
          pergunta: "E se eu não quiser foto realista, posso assumir um estilo ilustrado de vez?",
          resposta: "Excelente saída! Escolher aquarela, colagem, xilogravura ou ilustração flat foge totalmente do Vale da Estranheza e costuma gerar materiais didáticos muito mais elegantes."
        }
      ]
    }
  },

  // =========================================================================
  // BLOCO 3: DIREÇÃO ARTÍSTICA E ENGENHARIA VISUAL (Slides 10 a 13)
  // =========================================================================
  {
    numero: 10,
    id: 10,
    bloco: 3,
    tipo: "secao",
    categoria: "Bloco 3 • Direção Artística & Prompt",
    badge: "BLOCO 3 • ENGENHARIA VISUAL",
    titulo: "Direção Artística e Prompt Visual",
    citacao: "Descrever uma boa imagem não é decorar códigos secretos: é traduzir ideias abstratas no que pode ser visto diante da lente.",
    subtitulo: "Como adaptar o C-T-R-F para cenas visuais, usar imagens de referência e dar instruções positivas",
    pills: [
      { tipo: "real", texto: "📷 Texto vs. Cena Visível" },
      { tipo: "real", texto: "📐 Estrutura C-T-R-F Visual" },
      { tipo: "real", texto: "✅ Referências & Foco Positivo" }
    ],
    conducao: "Maria",
    notasProfessora: {
      tempoSugerido: "2 min (00:49 - 00:51)",
      objetivoSlide: "Introduzir o Bloco 3 retomando a condução com a Maria e conectando o diagnóstico estético do Bloco 2 às técnicas práticas de comando visual.",
      conceito: {
        titulo: "Direção de Arte Intencional por Linguagem Natural",
        definicao: "Engenharia de prompt visual consiste em assumir o papel de diretor de cena: escolher sujeito, ambiente, estilo, luz e enquadramento em vez de delegar essas decisões ao acaso estatístico."
      },
      mecanica: "Slide divisor do Bloco 3. Mostrar pelas 3 pílulas que a turma reaproveitará a estrutura C-T-R-F já conhecida, somada a duas técnicas avançadas de controle.",
      armadilhaComum: "Achar que prompt de imagem exige termos técnicos de cinema em inglês; clareza visual concreta em português funciona muito melhor.",
      faqAlunos: [
        {
          pergunta: "Um prompt de imagem precisa ser gigante para funcionar bem?",
          resposta: "Não! Três a quatro linhas bem organizadas com sujeito, cenário, estilo e luz costumam superar parágrafos confusos e cheios de adjetivos vagos."
        }
      ]
    }
  },
  {
    numero: 11,
    id: 11,
    bloco: 3,
    tipo: "comparativo",
    categoria: "Bloco 3 • Direção Artística & Prompt",
    titulo: "Prompt de Chat vs. Prompt de Imagem",
    subtitulo: "Mudar de ferramenta exige mudar o modo de pensar: da lógica do texto para o olhar da cena.",
    conducao: "Maria",
    colunas: [
      {
        tag: "💬 Prompt de Chat (Texto)",
        icone: "📝",
        tipo: "azul",
        bullet: "•",
        itens: [
          "Foco na estrutura da informação, raciocínio lógico e encadeamento de ideias.",
          "Trabalha com argumentos, explicações passo a passo, tom de voz e síntese.",
          "Define formato textual de saída: tabela, tópicos, e-mail, resumo ou roteiro.",
          "Verbos de comando cognitivo: 'explique, compare, resuma, organize em 5 passos'."
        ]
      },
      {
        tag: "🎨 Prompt de Imagem (Visual)",
        icone: "📷",
        tipo: "positivo",
        bullet: "✓",
        itens: [
          "Foco na aparência estática: o que pode ser visto em um único quadro congelado.",
          "Trabalha com composição visual, cores, texturas, materiais e atmosfera.",
          "Define enquadramento de câmera, direção da luz, profundidade e proporção.",
          "Descrição concreta de cena: 'plano médio, luz lateral suave, fundo desfocado'."
        ]
      }
    ],
    notasProfessora: {
      tempoSugerido: "7 min (00:45 - 00:52)",
      objetivoSlide: "Diferenciar a lógica discursiva/abstrata do prompt textual da lógica descritiva/espacial do prompt de imagem.",
      conceito: {
        titulo: "Tradução de Conceitos Abstratos em Evidência Visível",
        definicao: "Modelos de imagem não desenham intenções abstratas ('faça uma imagem sobre ética e inovação'); eles precisam da tradução concreta do que aparece fisicamente diante da lente ou no papel."
      },
      mecanica: "Comparar lado a lado o hábito que a turma já construiu no Encontro 4 (prompt de texto) com a mudança de chave necessária para descrever cenas visuais.",
      armadilhaComum: "Pedir conceitos abstratos no prompt de imagem ('gere uma foto sobre empatia escolar') sem dizer quem está na cena, fazendo o quê e em qual lugar.",
      faqAlunos: [
        {
          pergunta: "Preciso escrever prompts em inglês para gerar boas imagens?",
          resposta: "Nos modelos atuais do ChatGPT e do Gemini, não! Eles compreendem português com ótima precisão, pois traduzem ou interpretam semanticamente sua descrição antes de gerar."
        }
      ]
    }
  },
  {
    numero: 12,
    id: 12,
    bloco: 3,
    tipo: "apresentacao",
    layout: "2x2",
    categoria: "Bloco 3 • Direção Artística & Prompt",
    titulo: "Adaptando a estrutura C-T-R-F para o Visual",
    subtitulo: "A mesma espinha dorsal que você já domina, agora traduzida para direção de arte.",
    conducao: "Maria",
    itensDestaque: [
      {
        icone: "🌍",
        titulo: "C • Contexto e Ambiente",
        desc: "Para onde serve a imagem (slide, cartaz, capa) e qual o cenário onde tudo acontece: biblioteca pública iluminada, laboratório escolar, praça."
      },
      {
        icone: "🎯",
        titulo: "T • Tarefa / Sujeito Principal",
        desc: "Quem ou qual é o objeto central e o que ele está fazendo concretamente: professora explicando maquete para dois estudantes atentos."
      },
      {
        icone: "🎨",
        titulo: "R • Restrições e Estilo Visual",
        desc: "Linguagem visual (fotografia documental, aquarela, flat design, sketch), paleta de cores desejada e elementos que devem ficar de fora."
      },
      {
        icone: "📐",
        titulo: "F • Formato Técnico e Luz",
        desc: "Proporção de tela (16:9, 1:1, 9:16), ângulo de câmera (plano médio, macro, 45º) e iluminação (luz suave difusa, luz natural ou estúdio)."
      }
    ],
    notasProfessora: {
      tempoSugerido: "10 min (00:52 - 01:02)",
      objetivoSlide: "Reaproveitar o repertório C-T-R-F da turma, convertendo cada letra em decisões práticas de composição visual.",
      conceito: {
        titulo: "Transferência de Andaime Cognitivo (C-T-R-F Visual)",
        definicao: "Adaptar um framework já consolidado reduz a carga cognitiva do iniciante: Contexto vira cenário/finalidade, Tarefa vira sujeito/ação, Restrições viram estilo/paleta e Formato vira proporção/câmera/luz."
      },
      mecanica: "Percorrer a grade 2x2 mostrando como quatro frases curtas cobrem 100% da cena sem precisar decorar listas gigantes de jargões fotográficos.",
      armadilhaComum: "Esquecer a proporção de tela (Formato): gerar imagem quadrada 1:1 quando ela será usada num slide widescreen 16:9 ou num story vertical 9:16.",
      faqAlunos: [
        {
          pergunta: "Preciso usar as quatro letras sempre, até num teste rápido?",
          resposta: "Você pode começar só com Sujeito + Estilo para rascunhar rápido e adicionar Ambiente, Luz e Proporção no segundo turno quando gostar da ideia."
        }
      ]
    }
  },
  {
    numero: 13,
    id: 13,
    bloco: 3,
    tipo: "comparativo",
    categoria: "Bloco 3 • Direção Artística & Prompt",
    titulo: "Controle de Características Avançado",
    subtitulo: "Duas técnicas profissionais para manter consistência visual e evitar confusões do modelo.",
    conducao: "Maria",
    colunas: [
      {
        tag: "🖼️ Imagens de Referência",
        icone: "📎",
        tipo: "azul",
        bullet: "•",
        itens: [
          "Anexe uma imagem-base no chat para guiar o traço, a paleta de cores ou o clima visual.",
          "Ideal para manter consistência de um mesmo personagem ou mascote em vários slides.",
          "Ajuda a mostrar composições difíceis de explicar apenas com palavras.",
          "Atenção ética: use referências próprias ou livres de direitos, evitando copiar artistas vivos."
        ]
      },
      {
        tag: "✅ Instruções Semânticas Positivas",
        icone: "💡",
        tipo: "positivo",
        bullet: "✓",
        itens: [
          "Evite negações diretas ('uma rua sem carros'): ao ler 'carros', o modelo ativa esse padrão visual.",
          "Funciona como dizer 'não pense em um elefante rosa': a palavra citada ganha peso na cena.",
          "Substitua pelo estado positivo visível: peça 'uma rua vazia, silenciosa e deserta ao amanhecer'.",
          "Em vez de 'mesa sem bagunça e sem papéis', descreva 'mesa minimalista limpa apenas com um notebook'."
        ]
      }
    ],
    notasProfessora: {
      tempoSugerido: "8 min (01:02 - 01:10)",
      objetivoSlide: "Ensinar o uso de imagens de referência para consistência e a substituição de negações por descrições afirmativas.",
      conceito: {
        titulo: "Ancoragem Visual por Referência e Atenção Positiva por Tokens",
        definicao: "Em modelos guiados por atenção textual, palavras precedidas por 'sem' ou 'não' ainda ativam seus vetores visuais associados; descrever afirmativamente o espaço vazio evita a contaminação semântica."
      },
      mecanica: "Demonstrar o clássico efeito 'não pense num elefante rosa' para explicar por que 'rua sem carros' costuma encher a rua de carros, contrastando com a solução positiva.",
      armadilhaComum: "Escrever uma lista longa de proibições ('sem texto, sem pessoas, sem árvores, sem nuvens') e ver vários desses itens aparecerem na imagem gerada.",
      faqAlunos: [
        {
          pergunta: "Posso mandar uma foto minha como referência para criar um avatar?",
          resposta: "Tecnicamente funciona, mas lembre da Regra do Cartão-Postal e da LGPD: nunca envie fotos de alunos, crianças ou terceiros sem autorização e evite expor imagens sensíveis."
        }
      ]
    }
  },

  // =========================================================================
  // BLOCO 4: COMPARAÇÃO ENTRE MODELOS E ESCOLHA DAS FERRAMENTAS (Slides 14 a 17)
  // =========================================================================
  {
    numero: 14,
    id: 14,
    bloco: 4,
    tipo: "secao",
    categoria: "Bloco 4 • Modelos & Ferramentas",
    badge: "BLOCO 4 • ECOSSISTEMA NA BANCADA",
    titulo: "Qual Ferramenta Abrir para Criar?",
    citacao: "Nem toda IA que enxerga imagens consegue criá-las: conhecer o papel de cada modelo economiza tempo e frustração.",
    subtitulo: "Comparativo direto entre ChatGPT, Google Gemini, Claude e Midjourney para nossa prática gratuita",
    pills: [
      { tipo: "real", texto: "💬 ChatGPT (GPT Image)" },
      { tipo: "real", texto: "🍌 Gemini (Nano Banana)" },
      { tipo: "real", texto: "⚖️ Limites de Claude & Midjourney" }
    ],
    conducao: "Laura",
    notasProfessora: {
      tempoSugerido: "2 min (01:16 - 01:18)",
      objetivoSlide: "Abrir o Bloco 4 preparando a transição da teoria de direção visual para a escolha consciente das plataformas que serão usadas no laboratório.",
      conceito: {
        titulo: "Curadoria de Ferramentas Multimodais por Caso de Uso",
        definicao: "Assim como fizemos no Encontro 5 entre Perplexity e NotebookLM, na criação visual também escolhemos a ferramenta conforme acesso gratuito, fidelidade de texto e facilidade iterativa."
      },
      mecanica: "Slide divisor conduzido pela Laura. Antecipar pelas 3 pílulas a comparação prática entre os quatro grandes nomes do mercado.",
      armadilhaComum: "Tentar usar qualquer chatbot para gerar fotos sem verificar antes se ele possui motor nativo de síntese de imagem.",
      faqAlunos: [
        {
          pergunta: "Vamos testar mais de uma ferramenta hoje no computador?",
          resposta: "Sim! Vamos focar em ChatGPT e Google Gemini justamente porque ambos são gratuitos, conversacionais e permitem comparar resultados lado a lado."
        }
      ]
    }
  },
  {
    numero: 15,
    id: 15,
    bloco: 4,
    tipo: "quadro-comparativo",
    estiloColunas: "ferramentas",
    iconesColunas: ["⚙️", "🖼️", "🎯"],
    categoria: "Bloco 4 • Modelos & Ferramentas",
    titulo: "Comparação entre Modelos para Criação Visual",
    subtitulo: "Nem toda IA faz tudo: entenda o papel de cada plataforma antes de abrir a bancada.",
    conducao: "Laura",
    colunasTabela: ["Modelo", "Capacidade Principal", "Geração Direta?", "Perfil de Uso"],
    linhasTabela: [
      {
        criterio: "ChatGPT",
        col1: "Modelos GPT Image integrados à conversa",
        col2: "Sim",
        col3: "Geração rápida, edição pontual, facilidade de uso direto no chat"
      },
      {
        criterio: "Google Gemini",
        col1: "Modelos nativos Nano Banana (Nano Banana 2 e Pro)",
        col2: "Sim",
        col3: "Alta fidelidade de texto, modo thinking, consistência com até 14 referências"
      },
      {
        criterio: "Claude",
        col1: "Raciocínio textual e visão multimodal para analisar imagens",
        col2: "Não (analisa imagens ou cria SVG/HTML)",
        col3: "Não gera ilustrações ou fotos nativamente"
      },
      {
        criterio: "Midjourney",
        col1: "Direção de arte avançada e controle de parâmetros",
        col2: "Sim",
        col3: "Plataforma especializada com parâmetros (--iw, --ow), voltada para designers"
      }
    ],
    notasProfessora: {
      tempoSugerido: "8 min (01:10 - 01:18)",
      objetivoSlide: "Mapear objetivamente as quatro principais plataformas do mercado quanto à capacidade real de geração de imagens.",
      conceito: {
        titulo: "Multimodalidade de Entrada (Visão) vs. Multimodalidade de Saída (Síntese Visual)",
        definicao: "Enxergar imagens (ler um gráfico ou foto enviada) é diferente de sintetizar pixels: o Claude possui excelente visão multimodal e gera código vetorial SVG/HTML, mas não gera fotos sintéticas nativas como GPT Image, Nano Banana (Gemini) ou Midjourney."
      },
      mecanica: "Ler o quadro linha por linha, destacando especialmente a diferença entre ChatGPT/Gemini (conversacionais acessíveis), Claude (analista/diagramador em código) e Midjourney (estúdio pago especializado).",
      armadilhaComum: "Pedir uma fotografia realista no Claude e estranhar quando ele recusa ou entrega apenas um desenho geométrico simples em código SVG.",
      faqAlunos: [
        {
          pergunta: "Qual é melhor para colocar palavras escritas certinhas num cartaz: ChatGPT ou Gemini?",
          resposta: "Ambos evoluíram muito! Tanto o GPT Image no ChatGPT quanto a família Nano Banana no Gemini hoje acertam títulos curtos em português com alta fidelidade, valendo sempre revisar a ortografia final."
        }
      ]
    }
  },
  {
    numero: 16,
    id: 16,
    bloco: 4,
    tipo: "comparacao-prompt-visual",
    categoria: "Bloco 4 • Modelos & Ferramentas",
    titulo: "Teste real: \"Gere um gato\" no Claude vs. ChatGPT e Gemini",
    subtitulo: "O mesmo pedido simples mostra na prática quem desenha via código e quem sintetiza imagem nativa.",
    conducao: "Laura",
    ladoA: {
      rotulo: "Claude • Código SVG",
      prompt: "Gere um gato",
      imagem: "/static/img/encontro-6/teste_gato_claude.png",
      observacao: "Sem gerador de fotos: improvisa programando círculos e triângulos em código SVG."
    },
    ladoB: {
      rotulo: "ChatGPT & Gemini • Nativos",
      prompt: "Gere um gato",
      imagem: "/static/img/encontro-6/teste_gato_chat_gemini.jpg",
      observacao: "Geradores nativos de imagem: criam fotografias realistas com pelagem, sombra e profundidade."
    },
    fraseDestaque: "Claude enxerga fotos e desenha diagramas em código, mas não gera fotografias.",
    perguntaTurma: "Para criar um ícone simples ou fluxograma, o código SVG do Claude pode ajudar?",
    notasProfessora: {
      tempoSugerido: "4 min (01:18 - 01:22)",
      objetivoSlide: "Comprovar visualmente a linha da tabela anterior mostrando o resultado real do comando 'Gere um gato' no Claude ao lado do ChatGPT e do Gemini.",
      conceito: {
        titulo: "Geração Vetorial por Código (SVG) vs. Síntese de Pixels por Difusão/Autorregressão",
        definicao: "Quando solicitado a 'gerar uma imagem', um LLM puramente textual como o Claude recorre à escrita de código SVG (formas geométricas matemáticas), enquanto ChatGPT e Gemini acionam modelos dedicados de síntese de pixels."
      },
      mecanica: "Apontar o gatinho geométrico laranja feito pelo Claude à esquerda (arrancando boas risadas da turma) e contrastar com os gatos fotográficos gerados por ChatGPT (topo) e Google Gemini (base) à direita.",
      armadilhaComum: "Concluir que o Claude 'é mais fraco': explicar que ele apenas tem outra especialidade (texto, análise visual, raciocínio e diagramas/interfaces em HTML/SVG).",
      faqAlunos: [
        {
          pergunta: "Por que o Claude fez um desenho infantil em vez de avisar que não gera fotos?",
          resposta: "Porque ele tenta ajudar usando a ferramenta que possui (geração de código visual em Artifact SVG), montando o gato com círculos, arcos e triângulos!"
        }
      ]
    }
  },
  {
    numero: 17,
    id: 17,
    bloco: 4,
    tipo: "apresentacao",
    categoria: "Bloco 4 • Modelos & Ferramentas",
    titulo: "Por que usaremos ChatGPT e Gemini nesta aula?",
    subtitulo: "Critérios pedagógicos e práticos para nossa oficina mão na massa no laboratório.",
    conducao: "Laura",
    itensDestaque: [
      {
        icone: "🔓",
        titulo: "Acessibilidade e Gratuidade",
        desc: "Ambos oferecem geração e edição em contas gratuitas de entrada, sem exigir assinatura paga ou servidores externos como o Midjourney."
      },
      {
        icone: "💬",
        titulo: "Ambiente Conversacional Único",
        desc: "Vocês já dominam a interface de chat e podem usar diálogo iterativo em português para ajustar detalhes sem decorar códigos complexos."
      },
      {
        icone: "🧭",
        titulo: "Claude Não Gera Imagens",
        desc: "Embora seja excelente para analisar fotos, gráficos e documentos visuais, o Claude não produz fotografias ou ilustrações sintéticas."
      }
    ],
    notasProfessora: {
      tempoSugerido: "7 min (01:18 - 01:25)",
      objetivoSlide: "Justificar a escolha das duas ferramentas da oficina prática pela inclusão gratuita, continuidade didática e adequação técnica.",
      conceito: {
        titulo: "Escolha Tecnológica Centrada na Acessibilidade e Continuidade Pedagógica",
        definicao: "Em formação docente e cidadã, priorizam-se ferramentas gratuitas, conversacionais e já integradas às contas existentes dos alunos, reduzindo atrito operacional antes da prática em bancada."
      },
      mecanica: "Conectar os 3 cartões à realidade imediata da turma no laboratório: todos já têm login Google (Gemini) e conta no ChatGPT prontos para abrir e testar.",
      armadilhaComum: "Achar que ferramentas gratuitas produzem resultados ruins: bem direcionados com C-T-R-F visual, ChatGPT e Gemini entregam qualidade profissional para aulas e apresentações.",
      faqAlunos: [
        {
          pergunta: "Tem limite de quantas imagens posso gerar de graça por dia?",
          resposta: "No ChatGPT gratuito há uma cota diária menor de imagens; já o Gemini costuma permitir mais testes seguidos. Por isso planejamos o prompt com cuidado antes de gerar!"
        }
      ]
    }
  }
];

  // 4. Atividades Práticas e Laboratório
  /**
 * Módulo 6 – Atividades Práticas e Laboratório
 * Portal de Apoio Docente: Inteligência Artificial: Fundamentos e Boas Práticas (32h)
 */

const oficinaPratica = {
  isDiagnostica: false,
  titulo: "",
  tema: "",
  duracao: "180 min",
  peso: "",
  conducao: "Co-docência (Laura & Maria)",
  ferramenta: "",
  objetivo: "",
  situacaoProblema: null,
  comoExecutar: null,
  gabarito: null,
  desafioExtra: null
};

  // 5. Perguntas dos Alunos e Dúvidas Frequentes
  /**
 * Módulo 6 – Perguntas dos Alunos e Dúvidas Frequentes
 * Portal de Apoio Docente: Inteligência Artificial: Fundamentos e Boas Práticas (32h)
 */

const perguntasAlunos = [];

  // 6. Divisão de Papéis e Co-Docência
  /**
 * Módulo 6 – Divisão de Papéis e Momentos da Co-Docência (Laura & Maria)
 * Portal de Apoio Docente: Inteligência Artificial: Fundamentos e Boas Práticas (32h)
 */

const divisaoPapeis = [];

  // Normalização determinística de numeração e IDs dos slides no bundle
  if (Array.isArray(slidesComNotas)) {
    slidesComNotas.forEach(function (slide, idx) {
      slide.numero = idx + 1;
      slide.id = idx + 1;
    });
  }

  const ENCONTRO_6_DATA = {
    moduloInfo: moduloInfo,
    fioDaMeada: fioDaMeada,
    slidesComNotas: slidesComNotas,
    oficinaPratica: oficinaPratica,
    perguntasAlunos: perguntasAlunos,
    divisaoPapeis: divisaoPapeis
  };

  // Exposição Global no Navegador (Window) e Node.js
  if (typeof window !== 'undefined') {
    window.ENCONTRO_6_DATA = ENCONTRO_6_DATA;
    window.CURSO_IA_CURRENT_DATA = ENCONTRO_6_DATA;
  }
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = ENCONTRO_6_DATA;
  }

  global.ENCONTRO_6_DATA = ENCONTRO_6_DATA;
  global.CURSO_IA_CURRENT_DATA = ENCONTRO_6_DATA;

})(typeof window !== 'undefined' ? window : globalThis);
