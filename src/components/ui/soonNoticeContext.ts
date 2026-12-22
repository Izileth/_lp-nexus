import { createContext, useContext } from "react";

export type SoonNoticePayload = {
  badge?: string;
  title: string;
  description: string;
};

export const SOON_ACTIONS = {
  entrar: {
    badge: "Em breve",
    title: "Acesso ao Método EIXO",
    description: "O acesso ao guia do Método EIXO (Nucleo Academy) estará disponível em breve para você consultar direto pelo celular.",
  },
  criarConta: {
    badge: "Em breve",
    title: "Cadastro em breve",
    description: "As orientações oficiais de acesso ao Método EIXO, da Nucleo Academy, serão liberadas na abertura.",
  },
  comunidade: {
    badge: "Em breve",
    title: "Acesso ao Método EIXO",
    description: "O guia simples do Método EIXO estará disponível em breve por R$ 27,90, diretamente pelo celular.",
  },
  comecar: {
    badge: "Em breve",
    title: "Abertura em breve",
    description: "O checkout oficial do Método EIXO (R$ 27,90) terá formato de entrega e condições de garantia confirmados na abertura.",
  },
} as const satisfies Record<string, SoonNoticePayload>;

export const SoonNoticeContext = createContext<(payload: SoonNoticePayload) => void>(() => {});

/** Hook para exibir o aviso de funcionalidade disponível em breve */
export function useSoonNotice() {
  return useContext(SoonNoticeContext);
}
