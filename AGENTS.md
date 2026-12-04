# AGENTS.md — Diretrizes e Orientações do Projeto

Este arquivo contém as diretrizes permanentes, arquitetura e fluxo ágil para agentes de IA e desenvolvedores do **portal-ia-docentes / Curso IA (32h)**.

> Histórico detalhado dos Encontros 1 a 5 arquivado em [docs/historico-encontros.md](docs/historico-encontros.md).

---

## 🏗️ Arquitetura Central (Fonte Única da Verdade)

- **Cronograma & Temas (`app.py`):** `MEETINGS_DATA` é a SSOT dos 7 módulos (`09/10` a `11/12`), definindo título, status e `"theme"` (`warm-walnut`, `deep-navy`, `clean-light`), injetados em `window.MEETINGS_DATA` via `templates/base.html`.
- **Temas do Projetor (`data-theme`):** `templates/slides.html` aplica `data-theme="{{ meeting.theme or 'clean-light' }}"` no `<body>`, e `static/css/projector.css` estiliza via `body[data-theme="..."]` (novos encontros herdam `clean-light` com **0 linhas de CSS**).
- **Motor do Projetor (`static/js/projector-engine.js`):** Renderização 16:9 (`1920×1080`) via Strategy Map `SLIDE_RENDERERS`, HUD minimalista, ocultamento imersivo em Fullscreen (`F`) e painel de notas (`N`) em Ficha Técnica Conceitual de 4 eixos (`conceito`, `mecanica`, `armadilhaComum`, `faqAlunos`).
- **Cockpit Enxuto de 3 Abas:** `1. Fio da Meada` (`fio-meada`), `2. Atividade em Aula` (`atividades`) e `3. Perguntas dos Alunos` (`perguntas`). Módulo 3 (`06/11`) permanece bloqueado (`isAccessible: false`).
- **Dados Modulares:** Cada encontro vive em `static/js/data/encontro-X/` (`meta.js`, `narrativa.js`, `deck-slides.js`, `atividades.js`, `faq-duvidas.js`, `papeis.js`) e é compilado para `static/js/data/encontroX-data.js` por `scripts/build_data.py`.

---

## ⚡ Fluxo Econômico para Slides

1. **Contrato Compacto:** Consulte [docs/slide-schema.md](docs/slide-schema.md) e siga a skill [.agents/skills/criar-encontro-slides/SKILL.md](.agents/skills/criar-encontro-slides/SKILL.md). **Não** leia `projector-engine.js` ou `projector.css` inteiros apenas para escrever slides.
2. **Compilar Bundle:** `python scripts/build_data.py <X>`
3. **Validar 1920×1080 & Schema:** `python scripts/validate_slides.py <X>` (audita schema, imagens, `undefined` e overflow real em headless Chromium, listando apenas slides com problemas).
4. **Exportar PDF 16:9:** `python scripts/export_pdf.py <X>` (apenas sob demanda explícita).

---

## 🤖 Regras Permanentes para Agentes de IA

1. **Leitura Obrigatória:** Leia este arquivo no início de novas conversas/tarefas para alinhar-se ao projeto.
2. **Separação Rígida entre Infraestrutura e Conteúdo:** Ao receber comandos como *"vamos preparar o encontro X"*, limite-se à organização arquitetural (pastas, rotas, compilador). **NUNCA** redija conteúdo pedagógico ou slides especulativamente sem instrução explícita do usuário.
3. **Edição de Slides & Dados:** Ao criar, alterar ou reordenar slides, edite **apenas** `static/js/data/encontro-X/deck-slides.js` e execute `python scripts/build_data.py X` + `python scripts/validate_slides.py X`. Nunca edite manualmente os bundles `encontroX-data.js`, nem altere `projector.css` / `projector-engine.js` salvo pedido explícito de novo layout.
4. **Respeito ao Alinhamento:** Mantenha coerência com as diretrizes da coordenação e documentos em `docs/`.
5. **Atualização Contínua:** Registre decisões arquiteturais permanentes neste arquivo e histórico detalhado de encontros concluídos em `docs/historico-encontros.md`.
6. **Exportação de PDF sob Demanda:** **NÃO** execute `python scripts/export_pdf.py [X]` automaticamente a cada edição ou commit; execute apenas quando o usuário solicitar explicitamente.
