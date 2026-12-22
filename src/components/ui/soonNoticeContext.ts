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
    description: "A área de membros do Nucleo estará disponível em breve para você acessar conteúdos, métodos e ferramentas.",
  },
  criarConta: {
    badge: "Em breve",
    title: "Criação de conta",
    description: "Em breve você poderá criar sua conta para acompanhar sua jornada de desenvolvimento pessoal no Nucleo.",
  },
  comunidade: {
    badge: "Em breve",
    title: "Acesso ao ecossistema",
    description: "Os conteúdos, métodos e ferramentas do Nucleo estarão disponíveis em breve em um só lugar.",
  },
  comecar: {
    badge: "Em breve",
    title: "Abertura em breve",
    description: "Os detalhes da oferta, formatos de entrega e condições de acesso serão anunciados em breve.",
  },
} as const satisfies Record<string, SoonNoticePayload>;

export const SoonNoticeContext = createContext<(payload: SoonNoticePayload) => void>(() => {});

/** Hook para exibir o aviso de funcionalidade disponível em breve */
export function useSoonNotice() {
  return useContext(SoonNoticeContext);
}
