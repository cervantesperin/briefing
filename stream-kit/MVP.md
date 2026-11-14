# Livekit — MVP e guia de teste do protótipo

Documento para Vinicios e Gabriel · 14/11/2026

## Link público

**Protótipo:** https://livekit-stream-prototipo-gabriel.h2o-innovati-3366.chatgpt.site/

O acesso foi alterado para público: qualquer pessoa com o link pode abrir o protótipo e explorar o fluxo. Não é preciso receber um convite individual.

**Código do protótipo:** [dist/](./dist/)

Livekit é um nome provisório. A identidade apresentada é uma proposta para discussão.

## Objetivo do produto

Vender um kit visual personalizável para criadores iniciantes de conteúdo e transmissões de games, com uma direção visual urbana e tropical.

A entrega combina identidade de canal, peças para conteúdo, cenas de transmissão e instalação guiada. O preço proposto de R$ 197, em pagamento único, ainda precisa ser validado com compradores reais.

Público inicial: pessoas com computador disponível para usar OBS. Para transmitir gameplay de console, é necessário levar a imagem do console ao computador por uma configuração compatível. O kit não deve ser vendido como importável diretamente na transmissão nativa do console.

## Fluxo representado

Página de venda → verificação de equipamento → escolha do estilo → personalização → geração demonstrativa → downloads → checklist.

No MVP comercial, acrescentar checkout e confirmação de pagamento antes de liberar a personalização e a entrega. Esses passos não estão implementados no protótipo.

## Telas para explorar

| Tela | Link | O que avaliar |
| --- | --- | --- |
| Página de venda | [Início](https://livekit-stream-prototipo-gabriel.h2o-innovati-3366.chatgpt.site/#inicio) | Clareza da oferta, exemplos, conteúdo do pacote, preço proposto e requisitos |
| Escolha de estilo | [Estilos](https://livekit-stream-prototipo-gabriel.h2o-innovati-3366.chatgpt.site/#estilos) | Comparação dos cinco estilos, seleção e resumo do kit |
| Personalização | [Personalizar](https://livekit-stream-prototipo-gabriel.h2o-innovati-3366.chatgpt.site/#personalizar) | Nome, @, título, cores, logo e visualização das cenas |
| Downloads | [Meu kit](https://livekit-stream-prototipo-gabriel.h2o-innovati-3366.chatgpt.site/#downloads) | Pacote completo, arquivos individuais, orientação e checklist |

### Estilos demonstrados

- **After Hours:** urbano e noturno.
- **Coastline:** tropical e solar.
- **Signal:** tecnológico.
- **Off Record:** editorial.
- **Pure Form:** minimalista.

As prévias compõem textos e molduras em SVG sobre uma ilustração original pintada de uma cidade litorânea. As famílias e suas peças ainda podem evoluir visualmente antes da produção.

## Roteiro de teste para Gabriel

1. Abrir a página de venda e clicar em **Montar meu kit**.
2. Tentar continuar sem marcar os requisitos e observar a orientação de compatibilidade.
3. Marcar as duas condições para continuar pela simulação; isso não verifica o equipamento automaticamente.
4. Escolher um estilo e entrar em **Personalizar meu kit**.
5. Alterar nome, @, título da thumbnail e as duas cores.
6. Alternar entre início, gameplay, conversa, pausa e fim.
7. Adicionar um logo PNG, JPG ou WebP de até 2 MB e conferir sua aplicação.
8. Na cena de gameplay, desmarcar a moldura de webcam e observar a mudança.
9. Recarregar a página e verificar se as escolhas continuam salvas.
10. Clicar em **Gerar meu kit demo** e aguardar a transição.
11. Baixar o ZIP e os arquivos individuais.
12. Abrir os SVGs no navegador ou em um editor vetorial e conferir nome e cores.
13. Marcar etapas do checklist, recarregar e verificar a persistência.
14. Voltar à personalização, alterar o kit e baixar uma nova versão.
15. Repetir o fluxo em um celular e registrar dificuldades de leitura, toque, formulário e download.

## O que funciona de verdade

- Navegação entre as quatro telas.
- Modal com verificação declarada de equipamento.
- Seleção dos cinco estilos.
- Personalização dos campos e atualização das prévias.
- Upload e remoção de logo, processados no navegador.
- Alternância entre cinco cenas.
- Opção de exibir ou ocultar a moldura de webcam na gameplay.
- Salvamento da personalização e do checklist no armazenamento local do navegador.
- Geração e download de ZIP no navegador.
- Downloads individuais de tela de início, thumbnail e guia.

### Conteúdo do ZIP de demonstração

- `artes/inicio.svg`
- `artes/gameplay.svg`
- `artes/conversa.svg`
- `artes/pausa.svg`
- `artes/fim.svg`
- `artes/thumb.svg`
- `artes/banner.svg`
- `projeto-demo.json`
- `LEIA-ME-DEMONSTRACAO.txt`

As artes têm dimensão de 1280 × 720. O banner é uma prévia ilustrativa; os formatos específicos de cada plataforma serão definidos no produto final.

## O que está simulado ou ainda não existe

- Pagamento e confirmação de compra.
- Conta de cliente, autenticação e envio de e-mail.
- Geração de arquivos no servidor.
- Coleção de cenas pronta para importar no OBS.
- Configuração automática de dispositivos e transmissão.
- Conexão de alertas com eventos da Twitch.
- Catálogo completo de painéis, capas verticais e variações comerciais.
- Curso em vídeo, suporte integrado e administração.
- Logos com IA, copiloto de conteúdo e cortes automáticos.

**O ZIP demonstrativo não é um pacote pronto para OBS.** Ele permite avaliar a identidade e a experiência de entrega. O indicador de preparação representa uma transição simulada, não o progresso de uma tarefa em servidor.

O protótipo não cobra, não cria contas e não envia a personalização para um servidor. Cada navegador mantém sua própria versão local; Gabriel não verá automaticamente os dados preenchidos em outro dispositivo. As fontes da interface são carregadas do Google Fonts, com alternativas locais.

## Divisão de trabalho no MVP comercial

| Frente | Vinicios — visual e conteúdo | Gabriel — desenvolvimento |
| --- | --- | --- |
| Marca e interface | Identidade da plataforma, telas, componentes e estados | Implementação responsiva, navegação e acessibilidade |
| Catálogo | Cinco famílias completas, exemplos e prévias comerciais | Cadastro dos estilos e associação ao projeto do cliente |
| Personalização | Campos permitidos, limites, áreas seguras e variações | Formulário, upload, validação, salvamento e renderização |
| Entrega visual | Arquivos-base, formatos, fontes e organização das peças | Geração dos arquivos finais, ZIP e downloads protegidos |
| OBS | Organização visual das cenas e orientação ilustrada | Coleção importável, caminhos de arquivos e testes de compatibilidade |
| Venda | Layout, demonstrações e comunicação da oferta | Checkout, confirmação segura de pagamento e controle de acesso |
| Orientação | Roteiros, capas e apresentação dos tutoriais | Validação dos procedimentos, publicação dos vídeos e progresso |
| Operação | Revisão visual e dúvidas sobre as peças | Administração, erros, reprocessamento e infraestrutura |

Oferta, limites do produto e testes com compradores são decisões conjuntas.

## Escopo proposto para o produto pago

- Acesso a cinco estilos completos para uma identidade de canal.
- Nome, @, cores e upload de logo; alternativa com iniciais.
- Cinco cenas por estilo: início, gameplay, conversa, pausa e encerramento.
- Moldura de webcam, banner e painéis.
- Três modelos de thumbnail e três capas verticais por estilo, com campos limitados.
- Pacote de arquivos e coleção de cenas para OBS.
- Vídeos curtos, checklist e perguntas frequentes.
- Possibilidade de editar e gerar novamente, com limite de geração a definir.

Começar validando uma combinação de OBS no Windows. Só anunciar outras compatibilidades após testes.

## Base técnica sugerida

- **Next.js:** site, área do cliente e aplicação.
- **Supabase Auth:** entrada por e-mail.
- **PostgreSQL:** clientes, produtos, pedidos, acessos, estilos e projetos.
- **Supabase Storage:** templates, uploads e pacotes gerados.
- **Checkout hospedado:** cobrança e notificações de pagamento.
- **Fila e processo em segundo plano:** renderização e montagem dos arquivos.

Redis não é um requisito inicial. Avaliar quando surgir uma necessidade concreta que a estrutura escolhida não resolva adequadamente.

O protótipo atual é HTML, CSS e JavaScript, sem backend. Serve como referência de experiência e comportamento; não representa a arquitetura final de produção.

## Ordem de implementação

1. Validar um estilo completo, personalizado e importado no OBS de outro computador.
2. Implementar pagamento, acesso e entrega de um pacote funcional.
3. Automatizar prévias, exportação e geração dos arquivos.
4. Expandir para cinco estilos, tutoriais e ajuda.
5. Testar com dez compradores reais antes de ampliar o escopo.

## Critérios para liberar o MVP

- Pagamento aprovado libera acesso uma única vez, mesmo se a notificação se repetir.
- Cancelamentos e estornos atualizam as permissões.
- Cada cliente acessa apenas seus projetos e arquivos.
- Personalização permanece salva após sair da plataforma.
- Nomes longos, ausência de logo e uploads válidos não quebram as peças.
- Exportações correspondem às prévias e aos formatos anunciados.
- Falhas de geração permitem nova tentativa sem perder o projeto.
- Pacote importa corretamente em outro computador com OBS no Windows.
- Tutorial explica arquivos, captura, dispositivos e teste de imagem/áudio.
- Um iniciante consegue concluir o processo sem acompanhamento a cada clique.

## Validação já realizada no protótipo

Fluxo completo em navegador: compatibilidade declarada, seleção, edição, persistência após recarregar, upload/remoção de logo, caracteres especiais, geração, download e checklist.

A integridade do ZIP foi verificada. As quatro telas foram verificadas em largura de 390 px sem transbordamento horizontal. Comportamentos de toque, teclado, downloads e áreas seguras ainda devem ser avaliados em celular físico.

## Feedback que vale registrar

- O comprador entende o que recebe antes de clicar para montar o kit?
- Os requisitos de equipamento estão claros?
- Os estilos parecem suficientemente diferentes?
- A personalização oferece liberdade suficiente sem complicar?
- O próximo passo está claro em cada tela?
- A área de download explica o que fazer com os arquivos?
- O pacote proposto sustenta o preço de R$ 197 para esse público?

## Atualização visual — 14/11/2026

A versão pública recebeu uma nova identidade tropical: azul noturno, rosa, pêssego e lavanda; tipografia Inter Tight; duas ilustrações originais de criadores e cidade costeira. A nova arte também aparece nos kits baixados. Não há nomes, logos ou personagens de franquias no site. Consulte [direção visual](./DIRECAO-VISUAL.md) para os detalhes.
