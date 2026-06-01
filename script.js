"use strict";

/* ============================================================
   Briefing da Marca — formulário passo a passo (modo validação)
   As respostas já vêm pré-preenchidas com base no briefing.
   O usuário apenas confirma ou edita. Gera um .md no final.
   ============================================================ */

const STORAGE_KEY = "briefing-da-marca-v1";

// Lista de atributos de personalidade (questões 24 e 26) — sem repetições.
const PERSONALIDADE = [...new Set([
  "Séria","Extrovertida","Alegre","Brincalhona","Conservadora","Moderna","Nerd",
  "Elegante","Discreta","Delicada","Sensível","Madura","Aventureira","Rebelde",
  "Tradicional","Calma","Líder","Energética","Sábia","Acessível","Exclusiva",
  "Criativa","Científica","Romântica","Técnica","Ousada","Grande","Arrogante",
  "Complexa","Sóbria","Rústica","Formal","Futurista","Antiga","Racional",
  "Determinada","Mente Aberta","Relaxada","Divertida","Irreverente","Emocional",
  "Tranquila","Intuitiva","Confiável","Diferente","Curiosa","Persistente",
  "Disciplinada","Profissional","Respeitadora","Analítica","Arrojada","Artística",
  "Reservada","Modesta","Esperta","Deslumbrante","Atual","Padronizada","Inocente",
  "Livre","Acadêmica","Estável","Sutil","Básica","Casual","Rigorosa","Sonhadora",
  "Idealista","Agressiva","Pequena","Convencional","Radical","Simples","Grosseira",
  "Atrevida","Previsível","Cotidiana","Pessimista","Multifacetada","Refinada",
  "Promissora","Da Massa","Enigmática","Industrial","Nostálgica","Comum"
])];

// Atributos visuais (questão 31).
const VISUAL = [...new Set([
  "Séria","Extrovertida","Conservadora","Alegre","Aconchegante","Delicada","Moderna",
  "Orgânica","Sofisticada","Elegante","Vibrante","Tradicional","Retrô","Digital",
  "Pesada","Leve","Rústica","Discreta","Extravagante","Nobre","Popular","Romântica",
  "Formal","Ousada","Humana","Rebelde","Irreverente"
])];

// Entregas de identidade de marca.
// Itens essenciais (não podem ser removidos pelo cliente).
const ENTREGAS_FIXAS = [
  "Logotipo e suas variações",
  "Manual da marca (brandbook)",
  "Paleta de cores",
  "Tipografia da marca",
  "Papelaria (cartão de visita, papel timbrado e envelope)",
  "Assinatura de e-mail"
];
// Itens opcionais (o cliente pode remover se não achar necessário).
const ENTREGAS_OPCIONAIS = [
  "Versões para redes sociais (avatar e capas)",
  "Modelos de posts e Stories",
  "Apresentação / portfólio institucional",
  "Adesivos e etiquetas",
  "Sacolas e embalagens"
];
const ENTREGAS_MARCA = [...ENTREGAS_FIXAS, ...ENTREGAS_OPCIONAIS];
// Materiais comuns no universo da arquitetura (todos removíveis).
const ENTREGAS_ARQ = [
  "Selo / carimbo de pranchas",
  "Placa de obra",
  "Capa de projeto / caderno técnico",
  "Selo para projetos e plantas",
  "Etiqueta para amostras de materiais",
  "Placas de identificação de ambientes",
  "Assinatura para pranchas técnicas",
  "Brinde / presente de boas-vindas ao cliente",
  "Sinalização do escritório"
];

// Definição das perguntas. type: short | textarea | radio | checkbox | checkbox-from
const QUESTIONS = [
  // Identificação (apenas o nome / empresa, sem telefone e e-mail)
  { id: "empresa", phase: "Início", type: "short", q: "Qual o nome da sua empresa?", placeholder: "Nome da empresa" },
  { id: "nome", phase: "Início", type: "short", q: "E o seu nome?", placeholder: "Seu nome" },

  // FASE 1 — Sobre o contratante
  { id: "q01", phase: "Fase 1 · Sobre você", type: "textarea", q: "Atualmente, qual a sua função dentro da empresa?" },
  { id: "q02", phase: "Fase 1 · Sobre você", type: "textarea", q: "Quais os motivos que te levaram a abrir essa empresa?" },
  { id: "q03", phase: "Fase 1 · Sobre você", type: "textarea", q: "Você gostaria que o nome permaneça o mesmo? Caso seja não, coloque possíveis nomes que você gostaria de ver na nova marca." },
  { id: "q04", phase: "Fase 1 · Sobre você", type: "textarea", q: "Como você vê a empresa em 5 anos? E em 10 anos?" },
  { id: "q05", phase: "Fase 1 · Sobre você", type: "textarea", q: "A empresa pode atuar em outro segmento no futuro? Se sim, o que seria?" },
  { id: "q06", phase: "Fase 1 · Sobre você", type: "textarea", q: "O que te fez buscar um projeto de Identidade Visual? Por que isso é importante para você e para a empresa?" },
  { id: "q07", phase: "Fase 1 · Sobre você", type: "textarea", q: "Por que você acredita que as pessoas precisam da sua empresa?" },

  // FASE 2 — Sobre a empresa
  { id: "q08", phase: "Fase 2 · Sobre a empresa", type: "textarea", q: "Defina resumidamente do que se trata sua empresa." },
  { id: "q09", phase: "Fase 2 · Sobre a empresa", type: "textarea", q: "Qual o momento atual da empresa?" },
  { id: "q10", phase: "Fase 2 · Sobre a empresa", type: "short", q: "Há quanto tempo sua empresa existe?", placeholder: "Ex.: 2 anos" },
  { id: "q11", phase: "Fase 2 · Sobre a empresa", type: "textarea", q: "Quais produtos ou serviços sua empresa oferece?" },
  { id: "q12", phase: "Fase 2 · Sobre a empresa", type: "textarea", q: "O que faz sua empresa ser especial?" },
  { id: "q13", phase: "Fase 2 · Sobre a empresa", type: "short", q: "Sua empresa tem algum slogan?", placeholder: "Escreva o slogan ou “não temos”", optional: true },
  { id: "q14", phase: "Fase 2 · Sobre a empresa", type: "textarea", q: "Sua empresa tem concorrentes? Quem são?", hint: "Fale um pouco sobre eles. Coloque nomes e links, se puder." },
  { id: "q15", phase: "Fase 2 · Sobre a empresa", type: "textarea", q: "Seus concorrentes oferecem algo que sua empresa não oferece?" },
  { id: "q16", phase: "Fase 2 · Sobre a empresa", type: "textarea", q: "Quais a missão, visão e valores da sua empresa?" },

  // FASE 3 — Público alvo
  { id: "q17", phase: "Fase 3 · Público-alvo", type: "checkbox", q: "Qual a classe social do seu público?", hint: "Selecione uma ou mais.", options: ["Classe A","Classe B","Classe C","Classe D","Classe E"] },
  { id: "q18", phase: "Fase 3 · Público-alvo", type: "short", q: "Qual a faixa etária do seu público?", placeholder: "Ex.: 25 a 40 anos" },
  { id: "q19", phase: "Fase 3 · Público-alvo", type: "radio", q: "Qual o gênero do seu público?", options: [
    "Totalmente masculino","Totalmente feminino","Masculino predominante, pouco feminino",
    "Feminino predominante, pouco masculino","Ambos os gêneros"
  ] },
  { id: "q20", phase: "Fase 3 · Público-alvo", type: "textarea", q: "Quem são essas pessoas? Descreva com suas palavras." },
  { id: "q21", phase: "Fase 3 · Público-alvo", type: "textarea", q: "Como você gostaria que os clientes descrevessem sua empresa?" },
  { id: "q22", phase: "Fase 3 · Público-alvo", type: "textarea", q: "De que forma você espera que o cliente encontre sua empresa?" },
  { id: "q23", phase: "Fase 3 · Público-alvo", type: "textarea", q: "Em quais locais você acredita que o cliente mais verá o seu logotipo?", hint: "Coloque por ordem de importância." },

  // FASE 4 — Personalidade da marca
  { id: "q24", phase: "Fase 4 · Personalidade", type: "checkbox", q: "Se a sua empresa fosse uma pessoa, como ela seria?", hint: "Escolha quantas opções julgar necessário.", options: PERSONALIDADE, grid: true },
  { id: "q25", phase: "Fase 4 · Personalidade", type: "checkbox-from", from: "q24", max: 3, q: "Dessas, quais 3 são as mais fortes?", hint: "Selecione até 3." },
  { id: "q26", phase: "Fase 4 · Personalidade", type: "checkbox", q: "Quais atributos não têm nada a ver com a sua marca?", hint: "Escolha quantos quiser.", options: PERSONALIDADE, grid: true },
  { id: "q27", phase: "Fase 4 · Personalidade", type: "textarea", q: "Quer adicionar mais alguma característica?", optional: true, placeholder: "Opcional" },
  { id: "q28", phase: "Fase 4 · Personalidade", type: "short", q: "Há alguma cor que você queira na sua marca?", placeholder: "Ex.: verde, dourado…", optional: true },
  { id: "q29", phase: "Fase 4 · Personalidade", type: "short", q: "Há alguma cor que você NÃO queira na sua marca?", placeholder: "Opcional", optional: true },
  { id: "q30", phase: "Fase 4 · Personalidade", type: "short", q: "Há algum elemento que você NÃO queira na sua marca?", placeholder: "Opcional", optional: true },
  { id: "q31", phase: "Fase 4 · Personalidade", type: "checkbox", q: "Pensando só no visual, quais atributos têm relação com a sua marca?", hint: "Selecione um ou mais.", options: VISUAL, grid: true },
  { id: "q32", phase: "Fase 4 · Personalidade", type: "textarea", q: "Fique à vontade para dizer mais sobre a empresa ou dar considerações finais.", optional: true },
  { id: "q33", phase: "Fase 4 · Personalidade", type: "radio", q: "Você já pintou o estabelecimento e/ou já comprou a mobília?", options: ["Sim","Não","Em parte"] },
  { id: "q34", phase: "Fase 4 · Personalidade", type: "textarea", q: "Sua empresa ou algum produto que você vende possui uma história?", optional: true },
  { id: "q35", phase: "Fase 4 · Personalidade", type: "textarea", q: "Tem alguma referência? (imagens, fotos, links de sites ou vídeos)", hint: "Cole os links aqui.", optional: true },

  // FASE 5 — Materiais e entregas
  { id: "q36", phase: "Fase 5 · Materiais e entregas", type: "checkbox", q: "Quais materiais de identidade de marca você gostaria na entrega?", hint: "Já deixamos os principais marcados. Os itens marcados como “essencial” fazem parte da entrega e não podem ser removidos. Os demais você pode desmarcar se não achar necessário.", options: ENTREGAS_MARCA, fixed: ENTREGAS_FIXAS, grid: true },
  { id: "q37", phase: "Fase 5 · Materiais e entregas", type: "checkbox", q: "E materiais comuns do universo da arquitetura?", hint: "Marcamos sugestões. Desmarque o que não fizer sentido para o seu projeto.", options: ENTREGAS_ARQ, grid: true },
  { id: "q38", phase: "Fase 5 · Materiais e entregas", type: "textarea", q: "Quer algum material específico que não esteja nas listas? Cite aqui e, se possível, coloque links de referência.", hint: "Descreva qualquer peça extra que gostaria de receber. Se tiver exemplos ou inspirações, cole os links aqui.", optional: true }
];

/* Respostas sugeridas, extraídas do briefing "Kalliny Flacon Arquitetura e Interiores".
   Onde o briefing não cobre, a chave fica ausente (campo em branco). */
const SUGESTOES = {
  empresa: "Kalliny Flacon Arquitetura e Interiores",
  nome: "Kalliny Flacon",

  q01: "Arquiteta e fundadora. Conduzo os projetos do início ao fim, desde a escuta e o entendimento profundo do cliente até o desenvolvimento do projeto.",
  q02: "A crença de que arquitetura não é apenas estética ou construção, mas uma forma de criar espaços que acolhem a vida e traduzem o estilo de vida de cada cliente.",
  // q03 — não consta no briefing (deixado em branco).
  q04: "Expandir o alcance para outras cidades (São Paulo, Balneário Camboriú e Paraguai) e atuar também com projetos online, fortalecendo a autoridade da marca e atraindo clientes de alto padrão.",
  q05: "Interesse em atender projetos online, mantendo o foco em arquitetura residencial autoral e de alto padrão.",
  q06: "Hoje o Instagram funciona como portfólio e prova de credibilidade. Quero transformar a presença digital em uma ferramenta de atração dos clientes ideais e fortalecer a autoridade da marca.",
  q07: "Porque entrego projetos que traduzem o estilo de vida do cliente em ambientes elegantes, acolhedores e atemporais, conectados à natureza e pensados para o bem-estar de quem vive neles.",

  q08: "Arquitetura e interiores. Desenvolvo projetos residenciais personalizados para clientes que valorizam estética, bem-estar e conexão com a natureza.",
  q09: "Marca consolidada por indicação (cerca de 95% dos projetos chegam assim), agora buscando expandir o alcance e atrair clientes ideais pela presença digital.",
  // q10 — não consta no briefing (deixado em branco).
  q11: "Projetos arquitetônicos residenciais personalizados (construção e reforma) e projetos de interiores. Não há acompanhamento contínuo de obra, mas são oferecidas visitas técnicas agendadas.",
  q12: "A escuta ativa e a sensibilidade no processo criativo, com relação próxima e experiência acolhedora desde o primeiro contato. Na prática: materiais naturais, integração entre interior e natureza, ambientes amplos e iluminados, obras de arte na composição, mobiliário de design nacional e internacional, texturas e cores.",
  // q13 — não consta no briefing (opcional, em branco).
  // q14 — não consta no briefing (em branco para preencher).
  // q15 — não consta no briefing (em branco para preencher).
  q16: "Criar projetos que traduzem o estilo de vida do cliente em ambientes elegantes, acolhedores e atemporais, conectados à natureza e ao bem-estar. Valores: escuta ativa, sensibilidade, experiência do cliente, arquitetura autoral e sofisticação atemporal.",

  q17: ["Classe A"],
  q18: "30 a 50 anos",
  q19: "Ambos os gêneros",
  q20: "Casais ou famílias, de 30 a 50 anos, renda acima de 30 mil, em momento de construção da casa definitiva, reforma para longo prazo ou consolidação patrimonial. Valorizam experiências de qualidade e estética: viagens sofisticadas, natureza, hotéis bem projetados, restaurantes autorais, vinícolas, design e paisagismo. Enxergam a casa como espaço de vida e experiência, não apenas um imóvel.",
  q21: "Elegante, sofisticada, acolhedora, sensível, autoral e atemporal.",
  q22: "Por indicação (cerca de 95% dos casos) e pela presença digital — Instagram e WhatsApp —, com alcance crescente para outras cidades.",
  q23: "1. Instagram; 2. Apresentações e materiais de projeto; 3. Atendimento presencial no escritório.",

  q24: ["Elegante","Exclusiva","Profissional","Refinada","Sensível","Moderna","Confiável","Delicada","Acessível"],
  q25: ["Elegante","Refinada","Sensível"],
  q26: ["Agressiva","Atrevida","Ousada","Irreverente","Simples","Básica","Grosseira","Comum"],
  q27: "Contemporânea, conectada à natureza, atemporal e autoral, com sensibilidade ao bem-estar.",
  q28: "Tons terrosos e naturais: marrom, terracota/âmbar, pêssego e off-white (creme).",
  // q29 — não consta no briefing (opcional, em branco).
  q30: "Nada com visual excessivamente comercial ou artificial; evitar elementos apelativos, sensuais ou agressivos.",
  q31: ["Aconchegante","Moderna","Orgânica","Sofisticada","Elegante","Leve","Nobre","Delicada","Humana","Discreta"],
  q32: "Tom de comunicação elegante, próximo, acolhedor, profissional e sofisticado, sem exageros ou linguagem agressiva. A experiência do cliente é acolhedora desde o primeiro contato (recepção com café, bolo e um pequeno presente), reforçando o posicionamento atencioso e acolhedor.",
  // q33 — não consta no briefing (em branco para preencher).
  q34: "A marca nasce da ideia de que arquitetura é uma forma de criar espaços que acolhem a vida. Cerca de 95% dos projetos chegam por indicação, refletindo as relações de confiança criadas com os clientes.",
  q35: "Fontes de referência: Playfair Display e Montserrat. Estética de referência: naturalidade, luz natural, materiais nobres e ambientes vivos (hotéis e restaurantes bem projetados, paisagismo).",

  q36: [...ENTREGAS_MARCA],
  q37: [...ENTREGAS_ARQ]
  // q38 — campo livre (deixado em branco).
};

// ---------- Estado ----------
let state = { answers: {}, locked: {}, index: 0, started: false };

function load() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) state = Object.assign({ answers: {}, locked: {}, index: 0, started: false }, JSON.parse(raw));
  } catch (e) { /* ignora */ }
  if (!state.locked) state.locked = {};
}
function save() {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (e) {}
}

// Pré-preenche as respostas sugeridas (apenas as que ainda não foram tocadas).
function applySuggestions() {
  Object.keys(SUGESTOES).forEach(id => {
    if (state.answers[id] === undefined) {
      const v = SUGESTOES[id];
      state.answers[id] = Array.isArray(v) ? [...v] : v;
      if (state.locked[id] === undefined) state.locked[id] = true;
    }
  });
  save();
}

function hasSuggestion(id) { return Object.prototype.hasOwnProperty.call(SUGESTOES, id); }
function isLocked(q) { return hasSuggestion(q.id) && state.locked[q.id] === true; }

// ---------- Elementos ----------
const el = (id) => document.getElementById(id);
const welcomeScreen = el("welcomeScreen");
const stepScreen = el("stepScreen");
const doneScreen = el("doneScreen");

// ---------- Navegação ----------
function showWelcome() {
  welcomeScreen.classList.remove("hidden");
  stepScreen.classList.add("hidden");
  doneScreen.classList.add("hidden");
  if (state.started) el("resumeBtn").classList.remove("hidden");
  else el("resumeBtn").classList.add("hidden");
  updateProgress();
}

function startForm(resume) {
  state.started = true;
  if (!resume) state.index = 0;
  save();
  welcomeScreen.classList.add("hidden");
  doneScreen.classList.add("hidden");
  stepScreen.classList.remove("hidden");
  renderStep();
}

function updateProgress() {
  const total = QUESTIONS.length;
  const answered = QUESTIONS.filter(qq => isAnswered(qq)).length;
  const pct = Math.round((answered / total) * 100);
  el("progressFill").style.width = pct + "%";
  el("progressText").textContent = pct + "%";
}

function isAnswered(qq) {
  const v = state.answers[qq.id];
  if (qq.type === "checkbox" || qq.type === "checkbox-from") return Array.isArray(v) && v.length > 0;
  return typeof v === "string" && v.trim() !== "";
}

// ---------- Render de cada pergunta ----------
function renderStep() {
  const q = QUESTIONS[state.index];
  const locked = isLocked(q);

  el("phaseTag").textContent = q.phase;
  el("stepCount").textContent = `${state.index + 1} de ${QUESTIONS.length}`;
  el("questionText").textContent = q.q;
  el("questionHint").textContent = q.hint || (q.optional ? "Esta pergunta é opcional." : "");
  el("errorMsg").classList.add("hidden");

  // Banner de contexto (sugestão / lacuna)
  const banner = el("suggestionBanner");
  banner.className = "banner";
  if (locked) {
    banner.classList.add("banner-suggest");
    banner.innerHTML = `💡 <span>Preenchido com base no seu briefing. <strong>Concorda?</strong> É só continuar — ou toque em <em>Editar</em> para mudar.</span>`;
  } else if (hasSuggestion(q.id)) {
    banner.classList.add("banner-editing");
    banner.innerHTML = `✏️ <span>Você está editando esta resposta.</span>`;
  } else {
    banner.classList.add("banner-gap");
    banner.innerHTML = `📝 <span>Esta parte não estava no briefing. ${q.optional ? "Preencha se quiser." : "Preencha com suas palavras."}</span>`;
  }
  banner.classList.remove("hidden");

  const c = el("fieldContainer");
  c.innerHTML = "";
  const val = state.answers[q.id];

  if (q.type === "textarea") {
    const t = document.createElement("textarea");
    t.placeholder = q.placeholder || "Escreva aqui…";
    t.value = val || "";
    t.disabled = locked;
    t.addEventListener("input", () => { state.answers[q.id] = t.value; save(); });
    c.appendChild(t);
    if (!locked) setTimeout(() => t.focus(), 50);
  } else if (q.type === "short") {
    const i = document.createElement("input");
    i.type = "text";
    i.placeholder = q.placeholder || "Escreva aqui…";
    i.value = val || "";
    i.disabled = locked;
    i.addEventListener("input", () => { state.answers[q.id] = i.value; save(); });
    c.appendChild(i);
    if (!locked) setTimeout(() => i.focus(), 50);
  } else if (q.type === "radio") {
    c.appendChild(buildChoices(q, q.options, false, locked));
  } else if (q.type === "checkbox") {
    c.appendChild(buildSelectMeta(q));
    c.appendChild(buildChoices(q, q.options, true, locked));
  } else if (q.type === "checkbox-from") {
    const src = state.answers[q.from] || [];
    if (src.length === 0) {
      const p = document.createElement("p");
      p.className = "hint";
      p.textContent = "Volte à pergunta anterior e selecione algumas características primeiro.";
      c.appendChild(p);
    } else {
      c.appendChild(buildSelectMeta(q));
      c.appendChild(buildChoices(q, src, true, locked, q.max));
    }
  }

  // Botão de editar (quando travado)
  if (locked) {
    const edit = document.createElement("button");
    edit.className = "btn btn-edit";
    edit.type = "button";
    edit.textContent = "✏️ Editar resposta";
    edit.addEventListener("click", () => {
      state.locked[q.id] = false;
      save();
      renderStep();
    });
    c.appendChild(edit);
  }

  el("backBtn").style.visibility = state.index === 0 ? "hidden" : "visible";
  if (state.index === QUESTIONS.length - 1) el("nextBtn").textContent = "Finalizar ✓";
  else el("nextBtn").textContent = locked ? "Confirmar e continuar →" : "Continuar →";

  updateProgress();
}

function buildSelectMeta(q) {
  const m = document.createElement("p");
  m.className = "select-meta";
  m.id = "selMeta-" + q.id;
  m.innerHTML = selMetaText(q);
  return m;
}
function selMetaText(q) {
  const count = (state.answers[q.id] || []).length;
  if (q.max) return `Selecionadas: <strong>${count}</strong> de ${q.max}`;
  return `Selecionadas: <strong>${count}</strong>`;
}

function buildChoices(q, options, multi, disabled, max) {
  const wrap = document.createElement("div");
  wrap.className = "choices" + (q.grid ? " grid" : "") + (disabled ? " locked" : "");
  const current = multi ? (state.answers[q.id] || []) : (state.answers[q.id] || "");
  const fixed = q.fixed || [];

  options.forEach(opt => {
    const isFixed = multi && fixed.includes(opt);
    const label = document.createElement("label");
    label.className = "choice" + (isFixed ? " fixed" : "");
    const input = document.createElement("input");
    input.type = multi ? "checkbox" : "radio";
    input.name = q.id;
    input.value = opt;
    input.disabled = disabled || isFixed;
    const checked = isFixed || (multi ? current.includes(opt) : current === opt);
    if (checked) {
      input.checked = true;
      label.classList.add("selected");
    }
    const span = document.createElement("span");
    span.textContent = opt;
    label.appendChild(input);
    label.appendChild(span);
    if (isFixed) {
      const badge = document.createElement("span");
      badge.className = "badge-fixed";
      badge.textContent = "essencial";
      label.appendChild(badge);
    }

    input.addEventListener("change", () => {
      if (multi) {
        let arr = state.answers[q.id] || [];
        if (input.checked) {
          if (max && arr.length >= max) { input.checked = false; return; }
          arr = [...arr, opt];
        } else {
          arr = arr.filter(x => x !== opt);
        }
        state.answers[q.id] = arr;
        label.classList.toggle("selected", input.checked);
        const meta = el("selMeta-" + q.id);
        if (meta) meta.innerHTML = selMetaText(q);
      } else {
        state.answers[q.id] = opt;
        wrap.querySelectorAll(".choice").forEach(l => l.classList.remove("selected"));
        label.classList.add("selected");
      }
      save();
    });

    wrap.appendChild(label);
  });
  return wrap;
}

function next() {
  const q = QUESTIONS[state.index];
  if (!q.optional && !isAnswered(q)) {
    el("errorMsg").classList.remove("hidden");
    return;
  }
  if (q.id === "q24") {
    const strong = state.answers["q25"] || [];
    const valid = state.answers["q24"] || [];
    state.answers["q25"] = strong.filter(s => valid.includes(s));
  }
  if (state.index < QUESTIONS.length - 1) {
    state.index++;
    save();
    renderStep();
    window.scrollTo({ top: 0, behavior: "smooth" });
  } else {
    finish();
  }
}

function back() {
  if (state.index > 0) {
    state.index--;
    save();
    renderStep();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
}

// ---------- Finalização ----------
function finish() {
  stepScreen.classList.add("hidden");
  doneScreen.classList.remove("hidden");
  el("previewArea").textContent = buildMarkdown();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function answerText(q) {
  const v = state.answers[q.id];
  if (Array.isArray(v)) return v.length ? v.join(", ") : "_(não respondido)_";
  return v && v.trim() ? v.trim() : "_(não respondido)_";
}

function buildMarkdown() {
  const a = state.answers;
  const today = new Date().toLocaleDateString("pt-BR");
  const empresa = (a.empresa || "Empresa").trim();

  let md = `# Briefing da Marca — ${empresa}\n\n`;
  md += `> Documento gerado em ${today} para pesquisa de marca / identidade visual.\n\n`;

  md += `## Identificação\n\n`;
  md += `- **Empresa:** ${a.empresa || "—"}\n`;
  md += `- **Responsável:** ${a.nome || "—"}\n\n`;

  let currentPhase = "";
  QUESTIONS.forEach(q => {
    if (["empresa","nome"].includes(q.id)) return;
    if (q.phase !== currentPhase) {
      currentPhase = q.phase;
      md += `\n## ${currentPhase}\n\n`;
    }
    md += `### ${q.q}\n${answerText(q)}\n\n`;
  });

  md += `\n---\n\n`;
  md += `## Prompt sugerido para a LLM\n\n`;
  md += `Você é um(a) estrategista de marca. Com base no briefing acima da empresa **${empresa}**, `;
  md += `faça uma pesquisa e análise aprofundada de marca: defina posicionamento, arquétipo, `;
  md += `tom de voz, valores centrais, público-alvo, território visual (paleta, tipografia e estilo), `;
  md += `proposta de valor e diferenciais frente aos concorrentes. Aponte oportunidades e riscos, `;
  md += `e sugira direções de identidade visual coerentes com as respostas.\n`;

  return md;
}

function downloadMd() {
  const md = buildMarkdown();
  const empresa = (state.answers.empresa || "marca").trim()
    .toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "marca";
  const blob = new Blob([md], { type: "text/markdown;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `briefing-${empresa}.md`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
  toast("Arquivo baixado! 💾");
}

async function copyMd() {
  try {
    await navigator.clipboard.writeText(buildMarkdown());
    toast("Texto copiado! 📋");
  } catch (e) {
    toast("Não foi possível copiar.");
  }
}

function toast(msg) {
  let t = document.querySelector(".toast");
  if (!t) { t = document.createElement("div"); t.className = "toast"; document.body.appendChild(t); }
  t.textContent = msg;
  t.classList.add("show");
  clearTimeout(t._timer);
  t._timer = setTimeout(() => t.classList.remove("show"), 2200);
}

function resetAll() {
  if (!confirm("Tem certeza que deseja apagar tudo e recomeçar com as sugestões do briefing?")) return;
  localStorage.removeItem(STORAGE_KEY);
  state = { answers: {}, locked: {}, index: 0, started: false };
  applySuggestions();
  showWelcome();
  el("resumeBtn").classList.add("hidden");
}

// ---------- Eventos ----------
el("startBtn").addEventListener("click", () => startForm(false));
el("resumeBtn").addEventListener("click", () => startForm(true));
el("nextBtn").addEventListener("click", next);
el("backBtn").addEventListener("click", back);
el("downloadMdBtn").addEventListener("click", downloadMd);
el("copyBtn").addEventListener("click", copyMd);
el("reviewBtn").addEventListener("click", () => { state.index = 0; startForm(true); });
el("resetBtn").addEventListener("click", resetAll);

document.addEventListener("keydown", (e) => {
  if (e.key === "Enter" && !stepScreen.classList.contains("hidden")) {
    const tag = (e.target.tagName || "").toLowerCase();
    if (tag === "input") { e.preventDefault(); next(); }
  }
});

// ---------- Início ----------
load();
applySuggestions();
showWelcome();
