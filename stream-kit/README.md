# Stream Kit — Livekit

Protótipo navegável de uma plataforma para escolher, personalizar e baixar kits visuais de streaming.

- **Issue:** https://github.com/cervantesperin/briefing/issues/1
- **Site público:** https://livekit-stream-prototipo-gabriel.h2o-innovati-3366.chatgpt.site/

## Trabalhar localmente

Na raiz do repositório:

```sh
python3 -m http.server 4173 --bind 127.0.0.1 --directory stream-kit/dist
```

Abra http://127.0.0.1:4173 no navegador. Recarregue após editar os arquivos. Não há dependências de aplicação nem compilação. É necessário Python 3 para esse comando; qualquer outro servidor estático também pode servir `stream-kit/dist`.

Não use apenas a abertura do HTML por arquivo para validar os downloads: as ilustrações precisam ser carregadas pelo servidor local.

## Fluxo de trabalho combinado

1. Fazer e testar as mudanças localmente nesta pasta.
2. Salvar e enviar código para o GitHub quando solicitado.
3. Publicar no site somente quando o usuário pedir a publicação final.

Este projeto não adiciona publicação automática nem altera o formulário existente na raiz do repositório. Enviar código ao GitHub não atualiza o site hospedado no serviço Sites.

## Telas

| Rota | Tela |
| --- | --- |
| `#inicio` | Página de venda |
| `#como-funciona` | GIF do passo a passo na página de venda |
| `#estilos` | Escolha entre cinco estilos |
| `#personalizar` | Nome, cores, logo e prévias |
| `#downloads` | Download do kit demonstrativo e checklist |

## Arquivos principais

- `dist/index.html`: estrutura base.
- `dist/app.js`: telas, interação, personalização e geração do ZIP.
- `dist/style.css`: estrutura e estilos base.
- `dist/coastal.css`: direção visual tropical e demonstração.
- `dist/contrast.css`: ajustes atuais de contraste, alaranjado e pesos tipográficos.
- `dist/assets/`: ilustrações originais, GIF e imagem estática da demonstração.
- `MVP.md`: escopo e divisão de trabalho.
- `DIRECAO-VISUAL.md`: direção visual, ilustrações e evolução.

A interface usa Inter Tight, com fontes carregadas do Google Fonts e alternativas locais.

## O que funciona

Navegação, seleção de estilo, personalização em tempo real, upload de logo, salvamento no navegador, checklist, downloads individuais e ZIP de sete artes SVG com ilustração incorporada. O GIF tem controles de reprodução e alternativa estática para preferência por movimento reduzido.

## Limites da demonstração

Não há cobrança, conta, processamento em servidor ou conexão com plataformas de streaming. O pacote de demonstração contém artes SVG e guia; não é uma coleção pronta para importar no OBS. Os dados ficam no navegador de cada pessoa.

## Último ajuste visual

Seção repetida de três passos removida. Mais contraste com azul neutro, textos claros e detalhes alaranjados. Títulos de seção em peso 600 e título de abertura em 700. Fluxo, GIF e Inter Tight preservados.

## Verificação

```sh
node --check stream-kit/dist/app.js
```

Depois, testar no navegador a seleção, edição, geração e download. Conferir desktop e celular; a verificação de largura feita no protótipo usou 390 px. Toque e teclado ainda devem ser conferidos em aparelho físico.

## Publicação futura

Quando autorizada, publicar o conteúdo de `dist` no site já existente, preservando seu endereço e acesso público. Usar as ferramentas de hospedagem para sincronizar a versão correta e conferir a publicação. Não incluir credenciais no repositório.
