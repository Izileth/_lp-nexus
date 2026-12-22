import { createContext, useContext } from "react";

export type SoonNoticePayload = {
  badge?: string;
  title: string;
  description: string;
};

export const SOON_ACTIONS = {
  entrar: {
    badge: "Em breve",
    title: "Acesso à conta",
    description: "A área de membros da Nucleo Academy estará disponível em breve para você acessar conteúdos, métodos e ferramentas.",
  },
  criarConta: {
    badge: "Em breve",
    title: "Criação de conta",
    description: "Em breve você poderá criar sua conta para acompanhar sua jornada de desenvolvimento pessoal na Nucleo Academy.",
  },
  comunidade: {
    badge: "Em breve",
    title: "Acesso ao ecossistema",
    description: "Os conteúdos, métodos e ferramentas da Nucleo Academy estarão disponíveis em breve em um só lugar.",
  },
  comecar: {
    badge: "Em breve",
    title: "Abertura em breve",
    description: "A oferta da Nucleo Academy (faixa de referência R$ 27,90 a R$ 47,90) terá formatos de entrega e condições confirmados em breve.",
  },
} as const satisfies Record<string, SoonNoticePayload>;

export const SoonNoticeContext = createContext<(payload: SoonNoticePayload) => void>(() => {});

/** Hook para exibir o aviso de funcionalidade disponível em breve */
export function useSoonNotice() {
  return useContext(SoonNoticeContext);
}
