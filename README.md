# Briefing da Marca — Formulário Interativo

Formulário web simples, passo a passo, para coletar o briefing de identidade
visual de uma marca. Sem login e sem senha. As respostas são salvas
automaticamente no próprio navegador e, ao final, o usuário baixa um arquivo
`.md` pronto para usar como pesquisa de marca em uma LLM.

## Como usar

1. Abra o `index.html` no navegador (ou hospede no GitHub Pages).
2. Responda uma pergunta por vez — o progresso é salvo automaticamente.
3. No final, clique em **Baixar arquivo .md** (ou **Copiar texto**).

## Recursos

- Uma pergunta por tela, com barra de progresso.
- Salvamento automático no `localStorage` (continua de onde parou).
- Campos de texto, seleção única e seleção múltipla, conforme cada pergunta.
- Geração de um arquivo Markdown com todas as respostas + um prompt sugerido
  para análise de marca em uma LLM.

## Publicar no GitHub Pages

1. Suba estes arquivos para um repositório no GitHub.
2. Em **Settings → Pages**, selecione a branch `main` e a pasta `/root`.
3. O site ficará disponível no link gerado pelo GitHub.

## Estrutura

```
index.html   → estrutura da página
styles.css   → estilos
script.js    → perguntas, navegação e geração do .md
```

Sem dependências externas (apenas a fonte Inter via Google Fonts).

## Stream Kit — Livekit

O protótipo da plataforma de kits para streamers está em [`stream-kit/`](./stream-kit/README.md), associado à [issue #1](https://github.com/cervantesperin/briefing/issues/1).

Esse projeto tem execução local e documentação próprias. O formulário de briefing da raiz continua independente. As próximas mudanças no Stream Kit serão desenvolvidas localmente e publicadas no site somente quando solicitado.
