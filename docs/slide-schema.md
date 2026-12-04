# Contrato Compacto de Slides (`docs/slide-schema.md`)

> **Leia este arquivo em vez de ler `projector-engine.js` (1.4k linhas) ou `projector.css` (4.7k linhas).**
> Palco fixo **1920×1080 (16:9)**. Todo slide deve caber sem scroll ou corte.

---

## 1. Campos Universais de Todo Slide

```js
{
  numero: 1,                  // 1..N (normalizado automaticamente por build_data.py)
  id: 1,                      // 1..N (normalizado automaticamente por build_data.py)
  bloco: 1,                   // Número do bloco temático (1..4+)
  tipo: "apresentacao",       // Um dos tipos listados na Seção 2
  categoria: "Etapa 1 • ...", // Tag no topo do slide (≤ 45 chars)
  titulo: "Título do Slide",  // Obrigatório (≤ 75 chars recomendado; máx 85)
  subtitulo: "Subtítulo...",  // Opcional em alguns layouts (≤ 155 chars recomendado)
  conducao: "Laura",          // "Laura" | "Maria" | "Co-docência (Laura & Maria)"
  ocultarPresenterPill: false,// true em oficinas/demonstrativos cheios
  notasProfessora: { ... }    // Obrigatório (ver Seção 4)
}
```

> **Atenção:** `buildSlideHTML()` omite `.slide-header` automaticamente nos tipos `capa`, `secao`, `titulo-secao`, `somente-imagem` ou quando `somenteImagem: true`. Também oculta a pílula de apresentador em `teste-prompt` e capas/seções.

---

## 2. Catálogo de Layouts (`SLIDE_RENDERERS`)

### A. Abertura, Seção e Fechamento
| `tipo` | Campos obrigatórios / específicos | Orçamento 1920×1080 |
| :--- | :--- | :--- |
| `capa` | `titulo`, `subtitulo`, `detalhes: string[]` | 3–4 chips curtos (≤ 40 chars cada) |
| `secao` *(ou `titulo-secao`)* | `badge`, `titulo`, `subtitulo?`, `citacao?`, `autor?`, `autorDesc?`, `pills?: [{ tipo: "real", texto }]` | 1 citação ≤ 180 chars; até 3 pills |
| `fechamento` | `badge?`, `conclusao`, `proximoEncontro`, `lembretesFinais?: string[]`, `referencias?: string[]` | Até 3 lembretes (≤ 90 chars); até 4 refs |

### B. Conteúdo Estruturado e Comparações
| `tipo` | Campos obrigatórios / específicos | Orçamento 1920×1080 |
| :--- | :--- | :--- |
| `apresentacao` | `layout?: "2x2"` (ou auto para 2/3/4), `itensDestaque: [{ icone, titulo, desc }]` | 2–4 cards; `titulo` ≤ 45 chars; `desc` ≤ 180 chars |
| `comparativo` | **Opção A (colunas):** `colunas: [{ tag, icone?, tipo?: "positivo"\|"alerta"\|"marrom"\|"azul", bullet?, itens: string[] }]`<br>**Opção B (2 caixas):** `caixa1`, `caixa2` (`{ titulo, formula, analogia, exemplo }`) | 2 ou 3 colunas; até 4–5 itens por coluna (≤ 130 chars/item) |
| `quadro-comparativo` | `estiloColunas?: "ferramentas"\|"armadilhas"`, `iconesColunas?: [3]`, `colunasTabela: [4]`, `linhasTabela: [{ criterio, col1, col2, col3 }]` | 4 colunas; 5–8 linhas; célula ≤ 95 chars |

### C. Oficinas Práticas e Demonstrações
| `tipo` | Campos obrigatórios / específicos | Orçamento 1920×1080 |
| :--- | :--- | :--- |
| `missao-diagnostica` | `tempoEstimado: string\|null`, `passos: string[]`, `destaqueDiagnostica: { icone, titulo, desc, tagAviso }` | 4–6 passos (≤ 130 chars cada); `desc` ≤ 220 chars |
| `teste-prompt` | `tipoPrompt: "negativo"\|"marrom"\|"positivo"\|"meta"`, `promptUtilizado`, `diagnosticoPrompt`, `parametrosAusentes?: string[]`, `respostaObtida: { resumo, metricas?, secoesPersonalizadas?: [{ titulo, texto?, itens? }], destaqueConclusao? \| perguntaAssistente? }` | 2–4 pills; até 3 seções curtas na resposta |

### D. Layouts Visuais e Multimídia (Imagens Locais)
> Salvar imagens em `static/img/encontro-X/` e referenciar como `"/static/img/encontro-X/arquivo.png"`.

| `tipo` | Campos obrigatórios / específicos | Orçamento 1920×1080 |
| :--- | :--- | :--- |
| `somente-imagem` | `imagem`, `titulo` (usado como `alt`) | Imagem única em tela cheia; sem texto extra |
| `screenshot-showcase` | `imagem`, `legendasZonas?: [{ tag, titulo, desc, classe? }]` | 1 imagem + até 3 legendas curtas |
| `conceito-analogia` | `imagem` (ou `imagemPrincipal`), `imagemLegenda?`, `comparacaoVisual?: [{ imagem, rotulo }]`, `comparacaoTitulo?`, `fraseCentral?`, `perguntaProvocadora?` | `fraseCentral` ≤ 180 chars; `perguntaProvocadora` ≤ 150 chars |
| `sequencia-visual` | `etapas: [{ numero?, titulo, imagem, desc }]`, `legendaFinal?` | 3 etapas lado a lado; `desc` ≤ 110 chars |
| `comparacao-prompt-visual` | `ladoA` (`{ rotulo, prompt, imagem, observacao? }`), `ladoB` (`{...}`), `fraseDestaque?`, `perguntaTurma?` | Prompts ≤ 140 chars; obs ≤ 120 chars |

---

## 3. Layouts Legados (Não Usar em Novos Encontros)
Evite criar slides novos com os tipos específicos dos Encontros 1–2 (`pilares`, `fora-escopo`, `requisito-email`, `quebra-gelo`, `grid-exemplos`, `missao-email`, `ia-ficcao`, `ia-estreita`, `cronograma`). Prefira `apresentacao`, `comparativo`, `quadro-comparativo` e `missao-diagnostica`.

---

## 4. Ficha Técnica Conceitual Docente (`notasProfessora`)

Todo slide **deve** usar o formato estruturado de 4 eixos (evitar roteiro teatral em primeira pessoa):

```js
notasProfessora: {
  tempoSugerido: "8 min (00:15 - 00:23)",
  objetivoSlide: "Objetivo pedagógico direto do slide.",
  conceito: {
    titulo: "Nome Técnico do Conceito",
    definicao: "Explicação conceitual rigorosa e acessível."
  },
  mecanica: "Como ler os elementos na tela e o que demonstrar no palco.",
  armadilhaComum: "Erro típico ou vício mental dos alunos neste ponto.",
  faqAlunos: [
    {
      pergunta: "Dúvida provável da turma?",
      resposta: "Resposta-chave fundamentada."
    }
  ]
}
```
