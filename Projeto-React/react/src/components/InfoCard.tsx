type InfoCardProps = {
    title: string;
    description: string;
    tag: string;
};

export default function InfoCard({ title, description, tag }: InfoCardProps) {
    return (
        <article className="rounded-xl border border-slate-700 bg-slate-900 p-6">
            <span className="text-sm font-semibold text-cyan-400">{tag}</span>
            <h3 className="mt-3 text-xl font-bold text-white">{title}</h3>
            <p className="mt-3 leading-7 text-slate-300">{description}</p>
        </article>
    );
}
