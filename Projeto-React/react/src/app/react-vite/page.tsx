import SectionTitle from "@/components/SectionTitle";

export default function ReactVitePage() {
    return (
        <div>
            <SectionTitle title="React puro com Vite" subtitle="Conheça a estrutura e as ferramentas utilizadas." />

            <div className="space-y-6 leading-8 text-slate-300">
                <section className="rounded-xl bg-slate-900 p-6">
                    <h2 className="text-2xl font-bold text-cyan-400">O que é React?</h2>
                    <p className="mt-3">React é uma biblioteca JavaScript de código aberto, mantida pelo time do React e colaboradores, utilizada para construir interfaces de usuário por meio de componentes reutilizáveis.</p>
                </section>

                <section className="rounded-xl bg-slate-900 p-6">
                    <h2 className="text-2xl font-bold text-cyan-400">React DOM</h2>
                    <p className="mt-3">É a biblioteca que conecta os componentes React ao DOM do navegador. Ela permite renderizar e atualizar a interface na página HTML.</p>
                </section>

                <section className="rounded-xl bg-slate-900 p-6">
                    <h2 className="text-2xl font-bold text-cyan-400">React Router</h2>
                    <p className="mt-3">É uma biblioteca de roteamento que permite navegar entre diferentes páginas e componentes sem recarregar toda a aplicação.</p>
                    <ul className="mt-3 list-disc pl-6">
                        <li>Versão estável mais recente consultada: 8.5.5.</li>
                        <li>Fabricante e mantenedor: projeto React Router, originado pela equipe Remix e atualmente sob governança aberta.</li>
                        <li>Aplicação: criação e gerenciamento de rotas em aplicações React.</li>
                    </ul>
                </section>

                <section className="rounded-xl bg-slate-900 p-6">
                    <h2 className="text-2xl font-bold text-cyan-400">Vite</h2>
                    <p className="mt-3">Vite é uma ferramenta de desenvolvimento que oferece servidor local rápido e processo de build para aplicações web. Com o plugin oficial @vitejs/plugin-react, oferece suporte ao React e atualização rápida durante o desenvolvimento.</p>
                </section>

                <section className="rounded-xl bg-slate-900 p-6">
                    <h2 className="text-2xl font-bold text-cyan-400">Estrutura de um projeto</h2>
                    <pre className="mt-4 overflow-x-auto rounded-lg bg-slate-950 p-4 text-cyan-300">{`meu-projeto/
├── public/
├── src/
│   ├── components/
│   ├── App.tsx
│   └── main.tsx
├── index.html
├── package.json
└── vite.config.ts`}</pre>
                    <p className="mt-4">A pasta src contém o código da aplicação. O arquivo main.tsx inicia a renderização do React, e App.tsx organiza a interface principal.</p>
                </section>
            </div>
        </div>
    );
}
