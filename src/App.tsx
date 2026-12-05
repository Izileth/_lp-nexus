import Header from "./Header";
import Hero from "./Hero";
import { Chamada, Jornada, Perguntas, Pilares, Planos, Programas, Rodape, Sobre } from "./Sections";

export default function App() {
  return (
    <div className="relative">
      <Header />
      <main>
        <Hero />
        <Pilares />
        <Programas />
        <Sobre />
        <Jornada />
        <Planos />
        <Perguntas />
        <Chamada />
      </main>
      <Rodape />
    </div>
  );
}