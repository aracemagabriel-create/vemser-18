import SectionTitle from "@/components/SectionTitle";

export default function NextPage() {
    return (
        <div>
            <SectionTitle title="Conhecendo o Next.js" subtitle="Rotas, renderização e componentes." />

            <div className="space-y-6 leading-8 text-slate-300">
                <section className="rounded-xl bg-slate-900 p-6">
                    <h2 className="text-2xl font-bold text-cyan-400">O que é Next.js?</h2>
                    <p className="mt-3">Next.js é um framework baseado em React, desenvolvido pela Vercel. Ele oferece recursos para criação de aplicações web, como roteamento, renderização no servidor e otimização de desempenho.</p>
                </section>

                <section className="rounded-xl bg-slate-900 p-6">
                    <h2 className="text-2xl font-bold text-cyan-400">App Router</h2>
                    <p className="mt-3">É o sistema moderno de rotas do Next.js, baseado na pasta app. Cada pasta pode representar uma rota, e o arquivo page.tsx define o conteúdo daquela página.</p>
                    <pre className="mt-4 overflow-x-auto rounded-lg bg-slate-950 p-4 text-cyan-300">{`app/
├── page.tsx
├── sobre/
│   └── page.tsx
└── contato/
    └── page.tsx`}</pre>
                </section>

                <section className="rounded-xl bg-slate-900 p-6">
                    <h2 className="text-2xl font-bold text-cyan-400">Pages Router</h2>
                    <p className="mt-3">É o sistema tradicional de rotas do Next.js, baseado na pasta pages. Cada arquivo dentro dela pode representar uma rota. Continua disponível para projetos que utilizam essa arquitetura.</p>
                </section>

                <section className="rounded-xl bg-slate-900 p-6">
                    <h2 className="text-2xl font-bold text-cyan-400">Server Components</h2>
                    <p className="mt-3">São componentes executados no servidor. No App Router, os componentes são Server Components por padrão. Eles podem buscar dados no servidor e reduzir o JavaScript enviado ao navegador.</p>
                </section>

                <section className="rounded-xl bg-slate-900 p-6">
                    <h2 className="text-2xl font-bold text-cyan-400">Client Components</h2>
                    <p className="mt-3">São componentes que precisam executar recursos interativos no navegador, como eventos, estados e efeitos. Para utilizá-los, adicionamos a diretiva use client no início do arquivo.</p>
                    <pre className="mt-4 overflow-x-auto rounded-lg bg-slate-950 p-4 text-green-300">{`"use client";

import { useState } from "react";

export default function Contador() {
  const [numero, setNumero] = useState(0);

  return (
    <button onClick={() => setNumero(numero + 1)}>
      Cliques: {numero}
    </button>
  );
}`}</pre>
                </section>
            </div>
        </div>
    );
}
