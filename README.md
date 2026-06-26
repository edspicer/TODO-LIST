# TODO-LIST App

> Aplicação criada com metodologia **Spec-Driven Development** usando
> [GitHub Spec Kit](https://github.com/github/spec-kit) e
> [Claude Code](https://claude.ai/code), com tutela do canal
> **[Roger Mattos](https://www.youtube.com/watch?v=OQudseUWBps)**.

---

## Sobre o Projeto

Este projeto é um aplicativo web de lista de tarefas (**TODO-LIST**) construído
do zero seguindo a metodologia de desenvolvimento orientado por especificação
(_Spec-Driven Development_). Em vez de iniciar direto pelo código, toda a
implementação foi guiada por um fluxo estruturado:

**Constituição → Spec → Clarificações → Plano → Tarefas → Implementação**

O app foi desenvolvido com **zero dependências externas** — apenas HTML, CSS e
JavaScript puro rodando no browser.

### Funcionalidades

- ✅ Criar tarefas com título, data de término estimada e label de projeto
- ✅ Edição inline de tarefas (sem modal)
- ✅ Excluir tarefas com confirmação explícita
- ✅ Destacar visualmente tarefas atrasadas (badge "Atrasada")
- ✅ Marcar tarefas como concluídas e visualizar histórico read-only
- ✅ Filtrar tarefas por label de projeto
- ✅ Persistência local via `localStorage`
- ✅ Design responsivo (desktop e mobile)
- ✅ Acessibilidade WCAG 2.1 AA

---

## Como Rodar

**Não requer instalação de dependências.** Basta ter Python (ou qualquer
servidor HTTP simples) disponível:

```bash
# Com Python (recomendado):
python -m http.server 8080
```

Abra no browser: **http://localhost:8080**

Para rodar os testes:

```bash
python -m http.server 8080
# Abra: http://localhost:8080/tests/
```

---

## Pré-requisitos

Ferramentas necessárias para reproduzir o workflow de desenvolvimento:

| Ferramenta | Versão | Link |
|-----------|--------|------|
| **GitHub Spec Kit** | 0.11.9+ | [github.com/github/spec-kit](https://github.com/github/spec-kit) |
| **Claude Code** | Latest | [claude.ai/code](https://claude.ai/code) |
| **Python** | 3.11+ | [python.org/downloads](https://www.python.org/downloads/) |
| **uv** (pkg manager) | Latest | [docs.astral.sh/uv](https://docs.astral.sh/uv/) |
| **Git** | 2.40+ | [git-scm.com](https://git-scm.com/) |
| **Browser moderno** | Chrome 105+ / Firefox 103+ / Safari 15.4+ | — |

### Instalando o Spec Kit

```bash
# 1. Instale o uv (se ainda não tiver):
curl -LsSf https://astral.sh/uv/install.sh | sh

# 2. Instale o Spec Kit via uv:
uv tool install specify-cli --from git+https://github.com/github/spec-kit.git

# 3. Configure com seu agente de IA (ex: Claude Code):
specify integration install claude
```

### Instalando o Claude Code

```bash
npm install -g @anthropic-ai/claude-code
```

---

## Estrutura do Projeto

```
TODO-LIST/
├── index.html               # App shell
├── css/
│   ├── tokens.css           # Design system (CSS custom properties)
│   └── styles.css           # Estilos globais e de componentes
├── js/
│   ├── app.js               # Ponto de entrada e orquestração
│   ├── models/task.js       # Modelo de dados e regras de negócio
│   ├── services/storage.js  # Adapter localStorage
│   └── components/
│       ├── task-form.js     # Formulário criar/editar
│       ├── task-item.js     # Item com edição inline
│       ├── task-list.js     # Lista de tarefas ativas
│       ├── task-history.js  # Histórico read-only
│       └── filter-bar.js    # Filtro por label
├── tests/
│   ├── runner.js            # Test runner (~30 linhas, zero deps)
│   ├── test-task.js         # 14 testes unitários (task model)
│   ├── test-storage.js      # 7 testes unitários (storage)
│   └── index.html           # Página de testes no browser
└── specs/001-todo-list-app/ # Artefatos Spec Kit
    ├── spec.md
    ├── plan.md
    ├── research.md
    ├── data-model.md
    ├── quickstart.md
    ├── tasks.md
    └── contracts/
```

---

## Sobre o Spec Kit

O **[GitHub Spec Kit](https://github.com/github/spec-kit)** é um toolkit
open-source para _Spec-Driven Development_ — uma metodologia que coloca a
especificação no centro do desenvolvimento assistido por IA. Em vez de partir
direto para o código, você descreve **o quê** construir (não o como) e o
agente de IA implementa com base em contratos claros.

### Fluxo de trabalho utilizado

```
/speckit-constitution  →  Princípios e governança do projeto
/speckit-specify       →  Especificação de funcionalidades e cenários
/speckit-clarify       →  Resolução de ambiguidades
/speckit-plan          →  Plano técnico e decisões de arquitetura
/speckit-tasks         →  Breakdown em tarefas implementáveis
/speckit-implement     →  Implementação guiada pelo plano
```

Compatível com **30+ agentes de IA**: GitHub Copilot, Claude Code, Gemini
CLI, Cursor, Codex CLI e outros.

---

## Sobre o Tutorial

### 🎥 Guia para Dominar o Spec Kit e o Claude Code do Básico ao Avançado em 40 minutos!

**Canal**: Roger Mattos
**Link**: [youtube.com/watch?v=OQudseUWBps](https://www.youtube.com/watch?v=OQudseUWBps)
**Newsletter**: [rogermattos.substack.com](https://rogermattos.substack.com)

#### Resumo do vídeo

Roger Mattos apresenta um guia completo e prático para usar o **GitHub Spec
Kit** em conjunto com o **Claude Code** para construir aplicações do zero —
acessível tanto para desenvolvedores quanto para quem não tem experiência em
programação.

**Principais tópicos abordados:**

1. **O problema do "vibe coding"** — por que prompts aleatórios e sem
   estrutura geram resultados inconsistentes e difíceis de manter.

2. **Introdução ao Spec-Driven Development** — a filosofia de escrever a
   especificação antes do código, usando linguagem de negócio (não técnica)
   como ponto de partida.

3. **Instalação e configuração** — passo a passo para instalar o Spec Kit
   via `uv`, configurar o Claude Code e conectar as ferramentas.

4. **O fluxo completo na prática** — demonstração ao vivo construindo um
   app de TODO-LIST, passando por todos os comandos `/speckit-*` em sequência:
   constituição, spec, clarificações, plano, tarefas e implementação.

5. **Resultados e qualidade** — como o código gerado segue princípios de
   qualidade definidos na constituição do projeto, com testes, acessibilidade
   e design limpo.

6. **Dicas avançadas** — como iterar sobre a spec, usar o `/speckit-clarify`
   para resolver ambiguidades antes de codar, e como manter o agente alinhado
   com as decisões do projeto ao longo do tempo.

> *"Pare de programar por vibe e comece a programar por especificação."*
> — Roger Mattos

---

## Tech Stack

| Tecnologia | Uso |
|-----------|-----|
| HTML5 | Estrutura semântica da aplicação |
| CSS3 + Custom Properties | Design system e estilos responsivos |
| JavaScript ES2022 (ES Modules) | Lógica da aplicação, sem framework |
| `localStorage` (browser) | Persistência de dados local |
| `crypto.randomUUID()` (browser) | Geração de IDs únicos |
| Python `http.server` | Servidor HTTP local para desenvolvimento |

**Dependências npm**: nenhuma.

---

## Licença

Projeto criado para fins educacionais.
