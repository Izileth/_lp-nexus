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
];

export const SLIDES = [
  {
    image: IMAGES.hero[0],
    tag: "Mentor em destaque",
    name: "Mentor Alfa",
    place: "Fortaleza, CE",
    position: "object-center",
  },
  {
    image: IMAGES.hero[1],
    tag: "Trilha em destaque",
    name: "Presença",
    place: "Online e ao vivo",
    position: "object-center",
  },
  {
    image: IMAGES.hero[2],
    tag: "Desafio em destaque",
    name: "O Cume",
    place: "Jornada de 90 dias",
    position: "object-center",
  },
];

export const PILARES = [
  "Disciplina",
  "Coragem",
  "Propósito",
  "Legado",
  "Foco",
  "Honra",
];

export const PROGRAMAS = [
  {
    title: "Corpo",
    text: "Treino, sono e energia para sustentar uma rotina de alta exigência.",
    image: IMAGES.programas.corpo,
  },
  {
    title: "Mente",
    text: "Foco, leitura e inteligência emocional para decidir com clareza.",
    image: IMAGES.programas.mente,
  },
  {
    title: "Carreira",
    text: "Liderança, finanças e negócios para construir com autonomia.",
    image: IMAGES.programas.carreira,
  },
  {
    title: "Propósito",
    text: "Valores, relações e direção para saber por que você levanta.",
    image: IMAGES.programas.proposito,
  },
];

export const JORNADA = [
  {
    phase: "Dias 1–15",
    title: "Diagnóstico",
    text: "Mapeie onde você está em corpo, mente, carreira e relações.",
  },
  {
    phase: "Dias 16–45",
    title: "Fundação",
    text: "Instale poucos hábitos inegociáveis e acompanhe cada um.",
  },
  {
    phase: "Dias 46–75",
    title: "Aceleração",
    text: "Aumente a carga com desafios semanais e mentoria em grupo.",
  },
  {
    phase: "Dias 76–90",
    title: "Legado",
    text: "Consolide resultados e desenhe o próximo ciclo.",
  },
];

// Valores ilustrativos: ajuste para a sua oferta real.
export const PLANOS = [
  {
    name: "Essencial",
    price: "49",
    featured: false,
    perks: [
      "Trilhas fundamentais",
      "Rastreador de hábitos",
      "Comunidade aberta",
    ],
  },
  {
    name: "Premium",
    price: "97",
    featured: true,
    perks: [
      "Todas as trilhas",
      "Mentorias em grupo ao vivo",
      "Desafio de 90 dias",
      "Comunidade fechada",
    ],
  },
  {
    name: "Elite",
    price: "297",
    featured: false,
    perks: [
      "Tudo do Premium",
      "Mentoria individual mensal",
      "Encontros presenciais",
    ],
  },
];

export const FAQ = [
  {
    q: "Para quem é a Nexus?",
    a: "Para homens que querem evoluir com método, estejam começando agora ou buscando o próximo nível.",
  },
  {
    q: "Quanto tempo preciso por dia?",
    a: "A jornada foi pensada para blocos de 30 a 45 minutos, que você encaixa na sua rotina.",
  },
  {
    q: "Posso cancelar quando quiser?",
    a: "Sim. O plano mensal pode ser cancelado antes da próxima renovação.",
  },
  {
    q: "A Nexus substitui acompanhamento profissional?",
    a: "Não. Para saúde física ou mental, mantenha o acompanhamento de profissionais habilitados.",
  },
];
