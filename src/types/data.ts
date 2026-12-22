/* =====================================================================
   IMAGENS — troque aqui pelos seus arquivos.
   1. Coloque o arquivo em  public/images/  (ex.: public/images/hero.jpg)
   2. Substitua o valor por  "/images/hero.jpg"
   ===================================================================== */
const unsplash = (id: string, w = 900) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&q=80&w=${w}`;

export const IMAGES = {
  hero: [
    unsplash("1712153483492-cab99d90ca71", 2000),
    unsplash("1753106478388-2b115d1eddca", 2000),
    unsplash("1519904981063-b0cf448d479e", 2000),
  ],
  manifesto: unsplash("1464746133101-a2c3f88e0dd9", 1200),
  programas: {
    corpo: unsplash("1605296867724-fa87a8ef53fd"),
    mente: unsplash("1567564586042-9173335de5f4"),
    carreira: unsplash("1579389083395-4507e98b5e67"),
    proposito: unsplash("1454942901704-3c44c11b2ad1"),
  },
  comunidade: unsplash("1540634759006-203f597e1a34", 1200),
  cta: unsplash("1762374008449-078f5155a225", 2000),
};

export const NAV = [
  { label: "Início", href: "#inicio" },
  { label: "Programas", href: "#programas" },
  { label: "Jornada", href: "#jornada" },
  { label: "Sobre", href: "#sobre" },
  { label: "Acesso", href: "#planos" },
];

export type Slide = {
  image: string;
  tag: string;
  name: string;
  place: string;
  position: string;
  /** Opcional: recorte PNG transparente da pessoa, mesmo enquadramento da foto, para separar figura e fundo no parallax */
  foreground?: string;
};

export const SLIDES: Slide[] = [
  { image: IMAGES.hero[0], tag: "Fundamento", name: "Domínio Próprio", place: "Base da transformação", position: "object-center" },
  { image: IMAGES.hero[1], tag: "Foco principal", name: "Clareza Mental", place: "Pensamentos e emoções", position: "object-center" },
  { image: IMAGES.hero[2], tag: "Prática contínua", name: "Autogoverno", place: "Impulsos e hábitos", position: "object-center" },
];

export const PILARES = ["Clareza", "Presença", "Domínio", "Constância", "Direção", "Autonomia"];

export const PROGRAMAS = [
  { title: "Mente", text: "Compreenda padrões de pensamento para decidir com mais clareza e menos ruído mental.", image: IMAGES.programas.mente },
  { title: "Emoções", text: "Reconheça o que você sente e desenvolva equilíbrio diante da pressão do dia a dia.", image: IMAGES.programas.proposito },
  { title: "Impulsos", text: "Crie espaço entre o estímulo e a reação para retomar o controle das suas escolhas.", image: IMAGES.programas.corpo },
  { title: "Hábitos", text: "Transforme intenções em comportamentos consistentes, sustentados por método e rotina.", image: IMAGES.programas.carreira },
];

export const JORNADA = [
  { phase: "Etapa 01", title: "Consciência", text: "Observe como pensamentos, emoções e gatilhos influenciam suas decisões e sua rotina." },
  { phase: "Etapa 02", title: "Estrutura", text: "Defina prioridades reais e organize poucos hábitos viáveis com métodos e ferramentas práticas." },
  { phase: "Etapa 03", title: "Prática", text: "Aplique o processo no dia a dia, ajustando escolhas diante de impulsos e desafios reais." },
  { phase: "Etapa 04", title: "Consistência", text: "Revise o que funcionou, consolide avanços e mantenha um ciclo contínuo de autogoverno." },
];

export const FLUXO_OPERACIONAL = [
  { step: "01", title: "Acesso à plataforma", text: "Após a confirmação da inscrição, você recebe as orientações de acesso aos materiais contratados." },
  { step: "02", title: "Ponto de partida", text: "Identifica a frente prioritária e entende como combinar conhecimento, método e ferramentas." },
  { step: "03", title: "Aplicação na rotina", text: "Usa práticas objetivas dentro da própria rotina real, respeitando tempo disponível e ritmo pessoal." },
  { step: "04", title: "Limites claros", text: "Acompanha o próprio avanço de forma realista, sem promessas automáticas nem substituição de profissionais." },
];

export type Beneficio = {
  number: string;
  dimension: string;
  status?: string;
  title: string;
  text: string;
  impact: string;
};

export const BENEFICIOS: Beneficio[] = [
  {
    number: "01",
    dimension: "Emocional",
    title: "Menos reatividade, mais equilíbrio",
    text: "Reconhecer emoções e gatilhos antes de agir por impulso favorece respostas mais serenas e conscientes diante da pressão.",
    impact: "Como você tende a se sentir no processo",
  },
  {
    number: "02",
    dimension: "Dimensional",
    status: "Termo a validar",
    title: "Visão integrada das áreas da vida",
    text: "Compreender pensamentos, emoções, impulsos e comportamentos como partes conectadas de um mesmo processo de autogoverno.",
    impact: "Categoria do guia — definição final pendente",
  },
  {
    number: "03",
    dimension: "Funcional",
    title: "Execução prática na rotina real",
    text: "Organizar prioridades, estruturar hábitos possíveis e aplicar ferramentas simples para tomar decisões com mais clareza.",
    impact: "O que você passa a organizar e executar",
  },
];

export const SITUACOES = [
  {
    number: "01",
    title: "Piloto automático",
    text: "Você sente que age por impulso ou repetição e quer recuperar presença nas próprias escolhas.",
  },
  {
    number: "02",
    title: "Ruído mental",
    text: "O excesso de estímulos e pensamentos dificulta focar no que realmente importa e decidir com segurança.",
  },
  {
    number: "03",
    title: "Oscilação de hábitos",
    text: "Começa mudanças com boa intenção, mas encontra dificuldade para sustentar constância ao longo das semanas.",
  },
  {
    number: "04",
    title: "Busca por método",
    text: "Prefere clareza, estrutura e ferramentas aplicáveis em vez de fórmulas rápidas ou motivação passageira.",
  },
];

export const PARA_QUEM_SIM = [
  "Quer desenvolver maior capacidade de governar pensamentos, emoções e impulsos.",
  "Valoriza clareza, método e aplicação gradual na vida real.",
  "Está disposto a observar padrões e ajustar hábitos com constância.",
  "Procura ferramentas práticas para apoiar o próprio desenvolvimento pessoal.",
];

export const PARA_QUEM_NAO = [
  "Busca resultados instantâneos, garantidos ou sem mudança de comportamento.",
  "Precisa de diagnóstico, tratamento médico, psicológico ou psiquiátrico.",
  "Espera fórmulas mágicas ou soluções padronizadas para qualquer situação.",
  "Não tem interesse em revisar escolhas, prioridades ou rotinas atuais.",
];

export type BonusSlot = {
  objection: string;
  title: string;
  description: string;
};

// Substitua apenas por bônus reais e incluídos na oferta (nunca inflar valor artificialmente).
export const BONUS_SLOTS: BonusSlot[] = [
  {
    objection: "Objeção: “Não sei por onde começar”",
    title: "Guia de início prático",
    description: "Espaço reservado para material complementar de orientação inicial, se confirmado na oferta.",
  },
  {
    objection: "Objeção: “Tenho pouco tempo no dia”",
    title: "Recurso de aplicação rápida",
    description: "Espaço reservado para checklist ou roteiro curto de aplicação, se incluído no pacote.",
  },
];

// Faixa de preço de referência de guide_brand.md (27,90–47,90).
// Confirme periodicidade (único vs. mensal), entregáveis, bônus e garantia antes de publicar.
export const PLANOS = [
  { name: "Essencial", price: "27,90", featured: false, perks: ["Conteúdos fundamentais", "Ferramentas práticas de rotina", "Acesso à plataforma"] },
  { name: "Completo", price: "37,90", featured: true, perks: ["Todas as quatro frentes de conteúdo", "Métodos guiados de aplicação", "Ferramentas completas", "Atualizações do ecossistema"] },
  { name: "Avançado", price: "47,90", featured: false, perks: ["Tudo do Completo", "Materiais complementares de aprofundamento", "Roteiros práticos de revisão contínua"] },
];

export type PilarConfianca = {
  number: string;
  label: string;
  status: string;
  title: string;
  text: string;
};

export const PILARES_CONFIANCA: PilarConfianca[] = [
  {
    number: "01",
    label: "Demonstração",
    status: "Estruturado",
    title: "Estrutura visível antes da decisão",
    text: "Você visualiza as quatro frentes (Mente, Emoções, Impulsos e Hábitos), a jornada em quatro etapas e o fluxo operacional de uso. Prévias de tela serão adicionadas na abertura.",
  },
  {
    number: "02",
    label: "Testemunhos",
    status: "Em coleta",
    title: "Somente relatos reais e autorizados",
    text: "Não publicamos depoimentos fictícios, notas artificiais ou histórias inventadas. Este espaço será preenchido exclusivamente com relatos reais de participantes autorizados.",
  },
  {
    number: "03",
    label: "Base e ciência",
    status: "Em curadoria",
    title: "Alegações proporcionais às evidências",
    text: "Referências teóricas ou científicas serão citadas apenas quando verificadas e diretamente ligadas a cada afirmação — sem selos genéricos ou promessas exageradas.",
  },
];

export type Depoimento = {
  quote: string;
  author: string;
  context: string;
};

// Adicione aqui apenas relatos reais, com autorização explícita e contexto verificado.
// Enquanto estiver vazio, a seção exibe espaços reservados com transparência.
export const DEPOIMENTOS: Depoimento[] = [];

export const FAQ = [
  { q: "Para quem é a Nucleo Academy?", a: "Para pessoas que buscam desenvolver domínio próprio com clareza e método — para sair do piloto automático e governar melhor pensamentos, emoções e hábitos." },
  { q: "O que significa domínio próprio na prática?", a: "É a capacidade de perceber o que você pensa e sente antes de agir por impulso, sustentando escolhas conscientes e comportamentos alinhados ao que importa." },
  { q: "Quanto tempo preciso dedicar por dia?", a: "A proposta foi pensada para caber na rotina real, com práticas objetivas que podem ser aplicadas em blocos curtos ao longo do dia." },
  { q: "Como funcionam o acesso, a garantia e o cancelamento?", a: "Os valores exibidos seguem a faixa de referência de R$ 27,90 a R$ 47,90. Periodicidade, entregáveis, garantia e política de cancelamento serão detalhados na abertura oficial." },
  { q: "A Nucleo Academy substitui acompanhamento profissional?", a: "Não. A Nucleo Academy é um ecossistema de desenvolvimento pessoal focado em conhecimento, métodos e ferramentas práticas. Para saúde física ou mental, mantenha o acompanhamento de profissionais habilitados." },
];