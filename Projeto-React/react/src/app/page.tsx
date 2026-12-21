import Link from "@/components/Link";
import InfoCard from "@/components/InfoCard";
import SectionTitle from "@/components/SectionTitle";

export default function Home() {
  return (
      <div>
        <section className="py-16 text-center">
          <span className="font-semibold text-cyan-400">GUIA DE DESENVOLVIMENTO WEB</span>
          <h1 className="mt-5 text-5xl font-bold">
            Explore o universo do <span className="text-cyan-400">React</span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl leading-8 text-slate-300">
            Conheça TypeScript, React com Vite e Next.js. Aprenda como essas
            tecnologias funcionam e como são utilizadas no desenvolvimento web.
          </p>
          <Link href="/react-vite" className="mt-8 inline-block rounded-lg bg-cyan-500 px-6 py-3 font-bold text-slate-950">
            Começar a explorar
          </Link>
        </section>

        <section className="py-10">
          <SectionTitle title="O que você vai aprender" subtitle="Conheça os principais assuntos deste guia." />
          <div className="grid gap-5 md:grid-cols-3">
            <InfoCard tag="01" title="TypeScript" description="Entenda como o TypeScript é convertido em JavaScript e por que a tipagem ajuda no desenvolvimento." />
            <InfoCard tag="02" title="React + Vite" description="Conheça React DOM, React Router e a estrutura de uma aplicação React criada com Vite." />
            <InfoCard tag="03" title="Next.js" description="Explore os sistemas de rotas, Server Components e Client Components." />
          </div>
        </section>
      </div>
  );
}
