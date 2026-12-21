import SectionTitle from "@/components/SectionTitle";

export default function TypeScriptPage() {
    return (
        <div>
            <SectionTitle title="TypeScript e JavaScript" subtitle="Entenda a transpilação entre as duas linguagens." />

            <div className="space-y-6 leading-8 text-slate-300">
                <section className="rounded-xl bg-slate-900 p-6">
                    <h2 className="mb-3 text-2xl font-bold text-cyan-400">O que é TypeScript?</h2>
                    <p>TypeScript é uma linguagem desenvolvida pela Microsoft que adiciona tipagem estática ao JavaScript. Ela permite identificar vários erros durante o desenvolvimento, antes mesmo da execução do programa.</p>
                </section>

                <section className="rounded-xl bg-slate-900 p-6">
                    <h2 className="mb-3 text-2xl font-bold text-cyan-400">O que é transpilação?</h2>
                    <p>Transpilação é o processo de converter um código escrito em uma linguagem ou versão para outra. No caso do TypeScript, o código é transformado em JavaScript, que pode ser executado pelos navegadores e ambientes compatíveis.</p>
                </section>

                <section className="rounded-xl bg-slate-900 p-6">
                    <h2 className="mb-3 text-2xl font-bold text-cyan-400">Exemplo prático</h2>
                    <p className="mb-3">Código TypeScript:</p>
                    <pre className="overflow-x-auto rounded-lg bg-slate-950 p-4 text-cyan-300">{`function saudacao(nome: string): string {
  return "Olá, " + nome;
}`}</pre>
                    <p className="mb-3 mt-5">JavaScript gerado:</p>
                    <pre className="overflow-x-auto rounded-lg bg-slate-950 p-4 text-green-300">{`function saudacao(nome) {
  return "Olá, " + nome;
}`}</pre>
                    <p className="mt-4">As anotações de tipos são removidas durante a compilação. O JavaScript gerado mantém a lógica da função.</p>
                </section>
            </div>
        </div>
    );
}
