/* =====================================================================
   IMAGENS — troque aqui pelos seus arquivos.
   1. Coloque o arquivo em  public/images/  (ex.: public/images/hero.jpg)
   2. Substitua o valor por  "/images/hero.jpg"
   ===================================================================== */
// const unsplash = (id: string, w = 900) =>
//   `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&q=80&w=${w}`;

export const IMAGES = {
  // Seção Hero
  hero: [
    // unsplash("1712153483492-cab99d90ca71", 2000),
    "/images/hero-1.jpg",
    // unsplash("1753106478388-2b115d1eddca", 2000),
    "/images/hero-2.jpg",
    // unsplash("1519904981063-b0cf448d479e", 2000),
    "/images/hero-3.jpg",
  ],
  // manifesto: unsplash("1464746133101-a2c3f88e0dd9", 1200),
  // manifesto: "/images/manifesto.jpg",
  manifesto: "/images/product/close-2.jpg",
  // Seção Removida
  programas: {
    // padroes: unsplash("1567564586042-9173335de5f4"),
    // padroes: "/images/programas-padroes.jpg",
    padroes: "/images/product/close-3.jpg",
    // observacao: unsplash("1454942901704-3c44c11b2ad1"),
    // observacao: "/images/programas-observacao.jpg",
    observacao: "/images/product/close-3.jpg",
    // pratica: unsplash("1605296867724-fa87a8ef53fd"),
    // pratica: "/images/programas-pratica.jpg",
    pratica: "/images/product/close-3.jpg",
    // constancia: unsplash("1579389083395-4507e98b5e67"),
    // constancia: "/images/programas-constancia.jpg",
    constancia: "/images/product/close-3.jpg",
  },
  // Seção do Método EIXO, com imagens de referência para cada módulo do Método EIXO.
  eixo: {
    identificacao: "/images/hero-1.jpg",
    beneficios: "/images/hero-1.jpg",
    celular: "/images/eixo-celular.jpg",
    provas: "/images/eixo-provas.jpg",
  },
  // Seção do Carousel de imagens do site, com fotos de referência para cada módulo do Método EIXO.
  galeria: {
    // escadaConcreto: unsplash("1452519264540-ad568c012856", 1200),
    // escadaConcreto: "/images/galeria-escada-concreto.jpg",
    escadaConcreto: "/images/product/close-3.jpg",
    // arquiteturaConcreto: unsplash("1741524916198-c1ddeaf89bc9", 1200),
    // arquiteturaConcreto: "/images/galeria-arquitetura-concreto.jpg",
    arquiteturaConcreto: "/images/product/close-3.jpg",
    // mesaFoco: unsplash("1497032628192-86f99bcd76bc", 1200),
    // mesaFoco: "/images/galeria-mesa-foco.jpg",
    mesaFoco: "/images/product/close-3.jpg",
    // mesaLuz: unsplash("1764755932155-dabbee87df7e", 1200),
    // mesaLuz: "/images/galeria-mesa-luz.jpg",
    mesaLuz: "/images/product/close-4.jpg",
    // cadernoEscrita: unsplash("1434030216411-0b793f4b4173", 1200),
    // cadernoEscrita: "/images/galeria-caderno-escrita.jpg",
    cadernoEscrita: "/images/product/close-3.jpg",
    // horizonteCalmo: unsplash("1494806465803-34e97e0ec1c0", 1200),
    // horizonteCalmo: "/images/galeria-horizonte-calmo.jpg",
    horizonteCalmo: "/images/product/close-3.jpg",
    // pedrasEquilibrio: unsplash("1758799819958-6bfece84708a", 1200),
    // pedrasEquilibrio: "/images/galeria-pedras-equilibrio.jpg",
    pedrasEquilibrio: "/images/product/close-3.jpg",
    // pedrasMadeira: unsplash("1765490526233-8aa03da0cb5d", 1200),
    // pedrasMadeira: "/images/galeria-pedras-madeira.jpg",
    pedrasMadeira: "/images/product/close-3.jpg",
    // celularEscuro: unsplash("1627659571191-a375af57df0f", 1200),
    // celularEscuro: "/images/galeria-celular-escuro.jpg",
    celularEscuro: "/images/product/close-1.jpg",
    // celularMesa: unsplash("1622799622659-25906a2cf2d2", 1200),
    // celularMesa: "/images/galeria-celular-mesa.jpg",
    celularMesa: "/images/product/close-1.jpg",
    // celularMao: unsplash("1632661674596-df8be070a5c5", 1200),
    // celularMao: "/images/galeria-celular-mao.jpg",
    celularMao: "/images/product/close-1.jpg",
    // celularClose: unsplash("1726900303449-29d016b186ca", 1200),
    // celularClose: "/images/galeria-celular-close.jpg",
    celularClose: "/images/product/close-1.jpg",
    // equipeLaptop: unsplash("1522071820081-009f0129c71c", 1200),
    // equipeLaptop: "/images/galeria-equipe-laptop.jpg",
    equipeLaptop: "/images/product/close-1.jpg",
    // equipeMesa: unsplash("1531482615713-2afd69097998", 1200),
    // equipeMesa: "/images/galeria-equipe-mesa.jpg",
    equipeMesa: "/images/product/close-1.jpg",
    // equipeReuniao: unsplash("1517245386807-bb43f82c33c4", 1200),
    // equipeReuniao: "/images/galeria-equipe-reuniao.jpg",
    equipeReuniao: "/images/product/close-1.jpg",
  },
  // comunidade: unsplash("1540634759006-203f597e1a34", 1200),
  comunidade: "/images/man.jpg",
  // acesso: unsplash("1758874383881-cd90c326058e", 1200),
  // acesso: "/images/acesso.jpg",
  acesso: "/images/product/close-1.jpg",

  // Seção Benefícios, com imagens de referência para cada módulo do Método EIXO.
  // beneficiosDestaque: unsplash("1758874383881-cd90c326058e", 800),
  // beneficiosDestaque: "/images/beneficios-destaque.jpg",
  beneficios: [
    "/images/product/close-4.jpg",
    "/images/product/close-3.jpg",
    "/images/product/close-5.jpg",
    "/images/product/close-1.jpg",
  ],
  // Seção Unica Oferta, com imagens de referência para cada módulo do Método EIXO.
  beneficiosDestaque: "/images/hero-1.jpg",
  // Seção Jornada, com imagens de referência para cada módulo do Método EIXO.
  jornada: {
    // acessar: unsplash("1584091377126-3817650725fc", 800),
    // acessar: "/images/jornada-acessar.jpg",
    acessar: "/images/hero-2.jpg",
    // observar: unsplash("1763729625610-f356196f587a", 800),
    // observar: "/images/jornada-observar.jpg",
    observar: "/images/hero-1.jpg",
    // aplicar: unsplash("1758874383881-cd90c326058e", 800),
    // aplicar: "/images/jornada-aplicar.jpg",
    aplicar: "/images/hero-3.jpg",
  },
  // Seção do CTA final, com imagem de referência para a oferta do Método EIXO.
  // cta: unsplash("1762374008449-078f5155a225", 2000),
  cta: "/images/cta.jpg",
};

export const CARROSSEL_IDENTIFICACAO = [
  {
    image: IMAGES.eixo.identificacao,
    tag: "Centro e direção",
    title: "Alinhamento em meio ao ruído",
    caption: "Reconhecer o que tira o foco é o primeiro movimento prático.",
    alt: "Composição arquitetônica minimalista representando alinhamento, centro e direção",
  },
  {
    image: IMAGES.galeria.escadaConcreto,
    tag: "Padrões",
    title: "Sair do ciclo repetitivo",
    caption: "Quando o hábito se repete sem observação, a rotina parece girar no mesmo lugar.",
    alt: "Escada espiral de concreto minimalista com geometria e sombras",
  },
  {
    image: IMAGES.galeria.arquiteturaConcreto,
    tag: "Estrutura",
    title: "Clareza para começar",
    caption: "Troque excesso de cobrança por passos simples e observáveis.",
    alt: "Arquitetura em concreto com rampas e linhas geométricas",
  },
  {
    image: IMAGES.galeria.mesaFoco,
    tag: "Foco diário",
    title: "Espaço para executar",
    caption: "Menos distração ao redor, mais presença no que realmente importa.",
    alt: "Mesa de trabalho organizada e minimalista voltada ao foco",
  },
];

export const GALERIA_ROTINA = [
  { image: IMAGES.galeria.mesaLuz, label: "Ambiente de foco", text: "Menos ruído visual e mental" },
  { image: IMAGES.galeria.mesaFoco, label: "Registro consciente", text: "Observar antes de reagir" },
  { image: IMAGES.galeria.horizonteCalmo, label: "Perspectiva", text: "Constância sem pressa irreal" },
];

export const CARROSSEL_BENEFICIOS = [
  {
    image: IMAGES.eixo.beneficios,
    tag: "Eixo e equilíbrio",
    title: "Menos reatividade sob pressão",
    caption: "Criar espaço entre o impulso e a decisão fortalece o autocontrole.",
    alt: "Composição escultórica minimalista com dois blocos alinhados por uma linha vertical",
  },
  {
    image: IMAGES.galeria.pedrasEquilibrio,
    tag: "Primeiros 7 dias",
    title: "Marco inicial de presença",
    caption: "Período em que foco e bem-estar podem começar a se manifestar — sem promessa universal.",
    alt: "Pedras em equilíbrio sob luz suave representando serenidade e foco",
  },
  {
    image: IMAGES.galeria.pedrasMadeira,
    tag: "Autocontrole",
    title: "Ritmo gradual e realista",
    caption: "Pequenas práticas repetidas constroem base sem depender de euforia.",
    alt: "Pilha de pedras equilibradas sobre superfície de madeira",
  },
  {
    image: IMAGES.galeria.horizonteCalmo,
    tag: "Direção",
    title: "Clareza para conduzir escolhas",
    caption: "Sair da dispersão para acompanhar o próprio progresso dia após dia.",
    alt: "Horizonte de montanhas em atmosfera calma e equilibrada",
  },
];

export const CARROSSEL_CELULAR = [
  {
    image: IMAGES.eixo.celular,
    tag: "Guia simples",
    title: "Acesso direto pelo celular",
    caption: "Sem depender de recursos complexos para começar.",
    alt: "Smartphone preto sobre mesa escura ao lado de caderno e caneta",
  },
  {
    image: IMAGES.galeria.celularEscuro,
    tag: "Na sua rotina",
    title: "Consulta rápida no dia a dia",
    caption: "Leve as orientações do Método EIXO com você em qualquer momento.",
    alt: "Smartphone preto sobre superfície escura minimalista",
  },
  {
    image: IMAGES.galeria.celularMesa,
    tag: "Prática objetiva",
    title: "Foco sem fricção",
    caption: "Menos tempo procurando o que fazer, mais tempo aplicando.",
    alt: "Mesa minimalista com smartphone sob iluminação suave",
  },
  {
    image: IMAGES.galeria.celularMao,
    tag: "Simplicidade",
    title: "Direto ao ponto",
    caption: "Feito para acompanhar sua rotina real em passos curtos.",
    alt: "Pessoa segurando smartphone em cenário neutro e minimalista",
  },
];

export const CARROSSEL_PROVAS = [
  {
    image: IMAGES.eixo.provas,
    tag: "Estrutura real",
    title: "Ordem e consistência na prática",
    caption: "Método organizado para observação e aplicação cotidiana.",
    alt: "Folhas e caneta alinhadas sobre mesa escura com marcador carmim",
  },
  {
    image: IMAGES.galeria.equipeLaptop,
    tag: "Equipe Nucleo Academy",
    title: "Utilizado internamente pela equipe",
    caption: "O método acompanha o dia a dia de quem apresenta a proposta.",
    alt: "Equipe colaborando em torno de uma mesa com notebooks",
  },
  {
    image: IMAGES.galeria.equipeMesa,
    tag: "Rede",
    title: "Compartilhado pela rede",
    caption: "Distribuição real comunicada sem números ou taxas inventadas.",
    alt: "Pessoas reunidas ao redor de mesa com cadernos e notebooks",
  },
  {
    image: IMAGES.galeria.equipeReuniao,
    tag: "Melhoria contínua",
    title: "Observação e revisão constantes",
    caption: "Espaço reservado para relatos verificáveis conforme validação.",
    alt: "Reunião de equipe em ambiente moderno e minimalista",
  },
];

export const CARROSSEL_ACESSO = [
  {
    image: IMAGES.galeria.celularClose,
    tag: "Acesso prático",
    title: "Leve o EIXO com você",
    caption: "Guia simples direto no celular — oferta única por R$ 27,90.",
    alt: "Close minimalista de smartphone sendo segurado na mão",
  },
  {
    image: IMAGES.galeria.cadernoEscrita,
    tag: "Aplicação real",
    title: "Do guia para o cotidiano",
    caption: "Práticas curtas para reduzir procrastinação e conter impulsos.",
    alt: "Caderno e caneta para registro e organização pessoal",
  },
  {
    image: IMAGES.eixo.identificacao,
    tag: "Horizonte de 30 dias",
    title: "Mais domínio e direção",
    caption: "Um ciclo objetivo para transformar intenções em consistência.",
    alt: "Arquitetura minimalista com pilar central iluminado",
  },
];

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

export const PILARES = [
  "Feito para a rotina real",
  "Com base em estudos científicos",
  "Para Homens Comuns, como você",
];

export const PROGRAMAS = [
  { title: "Enxergar", text: "Perceber o que tá acontecendo. “Tô pegando o celular sem pensar.”", image: IMAGES.programas.padroes },
  { title: "Interromper", text: "Criar uma pausa entre a vontade e a ação.' Esperar 10 minutos antes de decidir.'", image: IMAGES.programas.observacao },
  { title: "Excluir", text: " Deixar o caminho certo mais fácil e o errado mais difícil. Celular longe, roupa do treino separada..", image: IMAGES.programas.pratica },
  { title: "Operar", text: "Fazer a ação concreta, mesmo pequena. Levantar, treinar 20 minutos, começar a tarefa.", image: IMAGES.programas.constancia },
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
  image: string;
  alt: string;
};

export const BENEFICIOS: Beneficio[] = [
  {
    number: "01",
    dimension: "Emocional",
    title: "Mais presença e bem-estar",
    text: "Nos primeiros dias, você já pode começar a perceber mudanças na forma como observa sua rotina, reagindo com mais calma a impulsos e pressão.",
    impact: "Percepção inicial — varia de pessoa para pessoa",
    image: IMAGES.galeria.pedrasEquilibrio,
    alt: "Pedras equilibradas em atmosfera calma e serena",
  },
  {
    number: "02",
    dimension: "Dimensional",
    status: "Termo a validar",
    title: "Alinhamento e centro",
    text: "Integrar foco, autocontrole e escolhas diárias sob o mesmo eixo para sair da sensação de dispersão e falta de direção.",
    impact: "Categoria do guia — definição final pendente",
    image: IMAGES.galeria.escadaConcreto,
    alt: "Geometria arquitetônica em concreto com eixo central",
  },
  {
    number: "03",
    dimension: "Funcional",
    title: "Intenção virando ação",
    text: "Menos dependência da procrastinação e mais clareza para executar passos práticos e consistentes diretamente na sua rotina.",
    impact: "Aplicação objetiva no cotidiano",
    image: IMAGES.galeria.cadernoEscrita,
    alt: "Caderno aberto e caneta simbolizando execução prática diária",
  },
];

export const BENEFICIOS_IMAGENS = [
  {
    src: IMAGES.beneficios[0],
    alt: "Livro e versão no celular de EIXO na Prática sobre rochas em fundo claro",
  },
  {
    src: IMAGES.beneficios[1],
    alt: "Cartões de Bolso do EIXO e smartphone em cena escura com água",
  },
  {
    src: IMAGES.beneficios[2],
    alt: "Protocolo de 7 Dias em livro e smartphone sobre pedras escuras",
  },
  {
    src: IMAGES.beneficios[3],
    alt: "Kit Método EIXO — O início do domínio pessoal em livro e celular",
  },
];

export const JORNADA_PASSOS = [
  {
    title: "Acessar",
    text: "Abra o guia do Método EIXO no seu celular.",
    image: IMAGES.jornada.acessar,
    alt: "Pessoa sentada em mesa cheia de papéis e relógios tentando organizar tarefas",
  },
  {
    title: "Estudar",
    text: "Analise em intervalos regulares os momentos em que você adia tarefas ou age por impulso.",
    image: IMAGES.jornada.observar,
    alt: "Pessoa anotando em um caderno diante de um quadro branco com metas e planejamento",
  },
  {
    title: "Aplicar",
    text: "Escolha uma prática e leve para a sua rotina, um dia de cada vez.",
    image: IMAGES.jornada.aplicar,
    alt: "Pessoa focada escrevendo em uma mesa limpa e organizada",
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
  oldPrice: "49,90",
  price: "27,90",
  discountLabel: "44% OFF",
  checkoutUrl: "https://pay.cakto.com.br/3adbrbf_1504731?sck=pagina-de-vendas",
  countdownMinutes: 120,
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
  title?: string;
  image?: string;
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
