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
    padroes: unsplash("1567564586042-9173335de5f4"),
    observacao: unsplash("1454942901704-3c44c11b2ad1"),
    pratica: unsplash("1605296867724-fa87a8ef53fd"),
    constancia: unsplash("1579389083395-4507e98b5e67"),
  },
  eixo: {
    identificacao: "/images/eixo-identificacao.jpg",
    beneficios: "/images/eixo-beneficios.jpg",
    celular: "/images/eixo-celular.jpg",
    provas: "/images/eixo-provas.jpg",
  },
  comunidade: unsplash("1540634759006-203f597e1a34", 1200),
  cta: unsplash("1762374008449-078f5155a225", 2000),
};

export const NAV = [
  { label: "Início", href: "#inicio" },
  { label: "O método", href: "#programas" },
  { label: "Como funciona", href: "#jornada" },
  { label: "Nucleo", href: "#sobre" },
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
  { image: IMAGES.hero[0], tag: "Nucleo Academy apresenta", name: "Método EIXO", place: "Horizonte de 30 dias", position: "object-center" },
  { image: IMAGES.hero[1], tag: "Foco e autocontrole", name: "Consistência", place: "Observação e prática", position: "object-center" },
  { image: IMAGES.hero[2], tag: "Acesso simples", name: "No seu celular", place: "Aplicação no dia a dia", position: "object-center" },
];

export const PILARES = ["Foco", "Autocontrole", "Disciplina", "Consistência", "Clareza", "Direção"];

export const PROGRAMAS = [
  { title: "Padrões", text: "Identifique os comportamentos e gatilhos que sabotam o seu progresso e alimentam a procrastinação.", image: IMAGES.programas.padroes },
  { title: "Observação", text: "Acompanhe o que acontece além da percepção imediata para enxergar o ciclo antes da reação impulsiva.", image: IMAGES.programas.observacao },
  { title: "Prática", text: "Aplique orientações objetivas no cotidiano para fortalecer o autocontrole sem depender de motivação passageira.", image: IMAGES.programas.pratica },
  { title: "Constância", text: "Transforme intenções em ações consistentes, um dia de cada vez, dentro do horizonte de 30 dias.", image: IMAGES.programas.constancia },
];

export const SITUACOES = [
  {
    number: "01",
    title: "Falta de foco",
    text: "A atenção se dispersa com facilidade e o que realmente importa acaba ficando para depois.",
  },
  {
    number: "02",
    title: "Procrastinação na rotina",
    text: "Adiar tarefas importantes consome energia e faz a rotina parecer sempre atrasada.",
  },
  {
    number: "03",
    title: "Dificuldade com disciplina",
    text: "Depender só de motivação torna difícil sustentar ritmo nos dias mais cheios ou cansativos.",
  },
  {
    number: "04",
    title: "Falta de consistência",
    text: "Você começa mudanças com boa intenção, mas o hábito se perde antes de ganhar firmeza.",
  },
  {
    number: "05",
    title: "Sem saber por onde começar",
    text: "Entre tantas cobranças e conselhos soltos, o primeiro passo simples parece distante.",
  },
  {
    number: "06",
    title: "Ciclos repetitivos",
    text: "Mesmo querendo mudar, comportamentos impulsivos voltam a se repetir da mesma forma.",
  },
];

export const PARA_QUEM_SIM = [
  "Quer conquistar mais domínio sobre a própria rotina com foco e autocontrole.",
  "Reconhece a procrastinação, os impulsos ou a falta de consistência como desafios reais.",
  "Prefere um método prático e estruturado em vez de frases motivacionais vazias.",
  "Está disposto a observar padrões e aplicar pequenas ações todos os dias.",
];

export const PARA_QUEM_NAO = [
  "Busca transformação instantânea, garantida ou sem prática real no dia a dia.",
  "Precisa de diagnóstico, tratamento médico, psicológico ou psiquiátrico.",
  "Espera um aplicativo complexo ou acompanhamento terapêutico individual.",
  "Não tem interesse em revisar hábitos, impulsos ou escolhas da rotina.",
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
    title: "Mais presença e bem-estar",
    text: "Nos primeiros dias, você já pode começar a perceber mudanças na forma como observa sua rotina, reagindo com mais calma a impulsos e pressão.",
    impact: "Percepção inicial — varia de pessoa para pessoa",
  },
  {
    number: "02",
    dimension: "Dimensional",
    status: "Termo a validar",
    title: "Alinhamento e centro",
    text: "Integrar foco, autocontrole e escolhas diárias sob o mesmo eixo para sair da sensação de dispersão e falta de direção.",
    impact: "Categoria do guia — definição final pendente",
  },
  {
    number: "03",
    dimension: "Funcional",
    title: "Intenção virando ação",
    text: "Menos dependência da procrastinação e mais clareza para executar passos práticos e consistentes diretamente na sua rotina.",
    impact: "Aplicação objetiva no cotidiano",
  },
];

// Visão temporal de referência do README do Método EIXO (30 dias, marco inicial de 7 dias).
// Não define nomes oficiais de módulos/aulas sem confirmação.
export const JORNADA = [
  { phase: "Início", title: "Clareza", text: "Acesse o guia simples pelo celular e comece a observar os padrões que hoje travam seu progresso." },
  { phase: "Primeiros 7 dias", title: "Marco inicial", text: "Período em que foco, autocontrole e bem-estar podem começar a se manifestar — sem promessa universal." },
  { phase: "Ao longo de 30 dias", title: "Prática diária", text: "Aplique orientações para reduzir a procrastinação, conter impulsos e interromper ciclos repetitivos." },
  { phase: "Continuidade", title: "Consistência", text: "Transforme o que funcionou na sua rotina em ações sustentáveis, um dia de cada vez." },
];

export const FLUXO_OPERACIONAL = [
  { step: "01", title: "Acesso pelo celular", text: "Guia simples e direto para consultar no celular, sem depender de recursos complexos." },
  { step: "02", title: "Observação", text: "Acompanhe o que acontece além da percepção imediata para reconhecer seus padrões." },
  { step: "03", title: "Aplicação prática", text: "Coloque o método em uso na rotina real, interrompendo o ciclo repetitivo de comportamentos." },
  { step: "04", title: "Ritmo realista", text: "Cada pessoa avança no próprio ritmo; o EIXO não substitui acompanhamento profissional." },
];

export const OFERTA_EIXO = {
  brand: "Nucleo Academy",
  name: "Método EIXO",
  price: "27,90",
  subtitle: "Acesso único ao guia prático do Método EIXO para desenvolver foco, autocontrole e consistência no horizonte de 30 dias.",
  includes: [
    "Guia simples do Método EIXO para acessar direto pelo celular",
    "Estrutura de observação para identificar padrões de procrastinação e impulsos",
    "Práticas de aplicação pensadas para o dia a dia",
    "Direcionamento focado no horizonte de 30 dias, com marco inicial de 7 dias",
  ],
};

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
    label: "Uso interno",
    status: "Em uso",
    title: "Praticado pela equipe e pela rede",
    text: "O Método EIXO é utilizado pela própria equipe da Nucleo Academy e já está sendo compartilhado pela sua rede — sem números ou taxas inventadas.",
  },
  {
    number: "02",
    label: "Testemunhos",
    status: "Em coleta",
    title: "Somente relatos reais e autorizados",
    text: "Não publicamos depoimentos fictícios, notas artificiais ou histórias inventadas. Este espaço será preenchido exclusivamente com relatos reais autorizados.",
  },
  {
    number: "03",
    label: "Base e limites",
    status: "Transparência",
    title: "Alegações proporcionais ao método",
    text: "Os primeiros 7 dias são um marco inicial esperado, não uma garantia universal. Referências científicas só entram quando validadas e vinculadas a cada afirmação.",
  },
];

export type Depoimento = {
  quote: string;
  author: string;
  context: string;
};

// Adicione aqui apenas relatos reais, com autorização explícita e contexto verificado.
export const DEPOIMENTOS: Depoimento[] = [];

export const FAQ = [
  { q: "Qual é a diferença entre Nucleo Academy e Método EIXO?", a: "A Nucleo Academy é a marca-mãe e o ecossistema de desenvolvimento pessoal. O Método EIXO é o produto prático voltado a foco, autocontrole e consistência em 30 dias." },
  { q: "Para quem é o Método EIXO?", a: "Para pessoas que lidam com procrastinação, impulsos, falta de foco ou dificuldade para manter constância e querem um método direto para aplicar na rotina." },
  { q: "Em quanto tempo posso perceber mudanças?", a: "O horizonte proposto é de 30 dias. Nos primeiros 7 dias, foco, autocontrole e bem-estar podem começar a se manifestar, mas o resultado varia de pessoa para pessoa — não é garantia universal." },
  { q: "Como acesso o Método EIXO?", a: "Por meio de um guia simples, diretamente pelo celular, para aplicar no seu dia a dia. O formato técnico final (ex.: PDF ou página web) será confirmado na abertura oficial." },
  { q: "Quanto custa e quais são as condições?", a: "O Método EIXO é oferecido em produto único por R$ 27,90. Detalhes de pagamento, garantia e eventual política de reembolso serão confirmados antes da cobrança." },
  { q: "O Método EIXO substitui acompanhamento profissional?", a: "Não. Ele apoia organização comportamental e autocontrole no dia a dia. Para questões de saúde física ou mental, mantenha o acompanhamento de profissionais habilitados." },
];
