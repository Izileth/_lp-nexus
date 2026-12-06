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
    description: "A área de membros do Nucleo estará disponível em breve para você acompanhar sua rotina e trilhas.",
  },
  criarConta: {
    badge: "Em breve",
    title: "Criação de conta",
    description: "Em breve você poderá criar sua conta e começar sua jornada de 90 dias no Nucleo.",
  },
  comunidade: {
    badge: "Em breve",
    title: "Comunidade Nucleo",
    description: "O acesso à irmandade e aos encontros da comunidade estará disponível em breve.",
  },
  comecar: {
    badge: "Em breve",
    title: "Inscrições em breve",
    description: "As inscrições e planos do Nucleo estarão disponíveis em breve.",
  },
} as const satisfies Record<string, SoonNoticePayload>;

export const SoonNoticeContext = createContext<(payload: SoonNoticePayload) => void>(() => {});

/** Hook para exibir o aviso de funcionalidade disponível em breve */
export function useSoonNotice() {
  return useContext(SoonNoticeContext);
}
