/**
 * Módulo 6 – Fio da Meada e Narrativa Pedagógica
 * Portal de Apoio Docente: Inteligência Artificial: Fundamentos e Boas Práticas (32h)
 */

export const fioDaMeada = {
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
