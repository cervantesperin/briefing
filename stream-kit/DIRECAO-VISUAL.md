# Livekit — direção visual tropical

Atualização de 14/11/2026. O link público permanece o mesmo.

## Direção

Ilustrações pintadas de uma cidade costeira fictícia, luz de fim de tarde, arquitetura art déco, coqueiros e criadores de conteúdo originais. Não foram usados nomes, logos, personagens, imagens ou fontes oficiais de franquias. A implementação usa Inter Tight, disponíveis pelo Google Fonts, e alternativas locais.

## Paleta

| Uso | Cor |
| --- | --- |
| Fundo azul noturno | `#101022` |
| Superfícies | `#1A182D` |
| Rosa principal | `#FFB5CA` |
| Pêssego | `#FFC09B` |
| Lavanda | `#B7ACD8` |
| Turquesa de apoio | `#99DBD5` |
| Texto claro | `#FFF0E9` |

A abertura usa uma ilustração de criadores em um terraço. As prévias e os arquivos exportados usam uma segunda ilustração de um boulevard litorâneo, com tratamentos por estilo. O fluxo original de escolha, personalização, download e checklist foi preservado.

## Arquivos

- `dist/coastal.css`: nova direção visual e adaptações de tela.
- `dist/style.css`: estrutura base.
- `dist/app.js`: interação e composição das artes.
- `dist/assets/coastal-hero.jpg`: ilustração da abertura.
- `dist/assets/coastal-city.jpg`: ilustração incorporada às artes SVG baixadas.

As duas imagens foram geradas com a ferramenta integrada de imagens e preparadas como JPEG para o site. Não há geração de imagens por IA durante o uso do protótipo.

## Prompts finais das ilustrações

### Abertura

Use case: stylized-concept. Asset type: original wide cinematic website hero illustration, landscape 16:9. Create highly polished hand-painted commercial key art of a fictional tropical coastal city at sunset: lavender and violet sky fading into peach pink, aqua ocean, art-deco pastel hotels, tall leaning palm trees, distant high-rise skyline, waterfront promenade and a vintage unbranded cream sports coupe. On the RIGHT THIRD two original young adult content creators on a rooftop: a Black woman with short curly dark hair, a peach bomber jacket and a compact video camera, and an East Asian man with wavy black hair, lavender overshirt, holding headphones. Confident relaxed expressions, fully clothed, strong realistic anatomy, neither resembles any existing game character. LEFT HALF is mostly atmospheric violet pink sky, palms framing the edge, quiet low-detail negative space for big website text, horizon low. Style: richly detailed modern editorial painted illustration, crisp dark contours, sculpted cel-shaded volumes, painted light, atmospheric depth, sunlit skin and fabric, retro tropical postcard mixed with premium cinematic videogame concept art. Colors: deep midnight navy #101022, lavender #9b85cf, blush #ffb5ca, peach #ffc09b and turquoise #79d8d1. No typography, no letters, no text, no logos, no brands, no watermark, no weapons, no identifiable licensed characters. This must be entirely original, not recreate any specific composition or characters.

### Boulevard

Use case: stylized-concept. Asset type: original wide landscape background illustration for a streamer template and website. A breathtaking fictional tropical coastal boulevard at blue hour, palm trees, turquoise canals, a small bridge, elegant pastel art deco buildings with pink neon light, distant modern skyline, lavender clouds and coral sunset reflections. A small unbranded coral vintage coupe seen from behind on the boulevard at lower right. No people. Richly detailed hand-painted cinematic illustration, crisp dark contours, beautiful cel shaded light, sophisticated editorial commercial videogame concept art, soft grain and painted texture. Strong atmospheric depth. Center is relatively open with subtle low contrast so stream title typography can be placed over it later. Palette midnight navy #101022, dusty violet #836eae, blush pink #ffb5ca, pale peach #ffc09b, cyan teal #79d8d1. Wide panoramic 16:9 composition. No text, no letters, no logos, no brands, no watermarks, no licensed game locations or assets. Entirely original environment and composition.

## Verificação

Fluxo completo testado: requisitos declarados, seleção, edição, geração simulada e download. O ZIP foi validado e os sete SVGs incluem a ilustração incorporada, sem depender da imagem hospedada. As quatro telas foram verificadas em 390 px sem transbordamento horizontal. Ainda é necessário testar a interação em celular físico.

## Demonstração da plataforma

A página inicial agora inclui um GIF de sete cenas capturadas do próprio protótipo, mostrando escolha de estilo, personalização, geração demonstrativa, download e consulta ao guia para OBS. Há controles para interromper e reiniciar a reprodução, e uma imagem estática para preferência por movimento reduzido. Arquivos: `dist/assets/platform-tour.gif` e `dist/assets/platform-tour-poster.jpg`. A tipografia global foi substituída por Inter Tight, incluindo os textos dos templates.

## Ajuste de contraste e hierarquia

Removida a seção repetida de três passos. Interface ajustada para fundo azul neutro #0C1120, superfícies #1B2435, texto #F5F3EE, texto secundário #C4C9D4 e destaque alaranjado #FFB177. Títulos principais em peso 700, títulos de seção em 600. O GIF foi recapturado com a nova interface. As cores dos kits permanecem personalizáveis. As regras atuais estão em dist/contrast.css.
