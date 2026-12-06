# Nucleo — site (React + TypeScript + Tailwind CSS v4)

Requer Node 20.19+ ou 22.12+.

    npm install
    npm run dev      # abre em http://localhost:5173
    npm run build    # gera a pasta dist/ para publicar

## Trocar as imagens
1. Copie seus arquivos para `public/images/`.
2. Em `src/data.ts`, no objeto `IMAGES`, substitua o valor, por exemplo:
   `hero: ["/images/hero.jpg", ...]`

Hero: use foto horizontal (ideal 2400 x 1600), com a pessoa à direita e espaço livre à esquerda.
No celular, ajuste o enquadramento em `SLIDES[n].position` (ex.: `"object-[70%_center] lg:object-center"`).

## Antes de publicar
Preços, planos, FAQ, nome do mentor e e-mail são exemplos. Os botões ainda não têm login nem checkout.