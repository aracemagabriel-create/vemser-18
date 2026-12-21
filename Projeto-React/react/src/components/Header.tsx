import Link from "@/components/Link";

export default function Header() {
    return (
        <header className="bg-slate-950 text-white">
            <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
                <Link href="/" className="text-2xl font-bold text-cyan-400">
                    Dev<span className="text-white">Study</span>
                </Link>

                <div className="flex flex-wrap gap-5 text-sm">
                    <Link href="/">Início</Link>
                    <Link href="/typescript">TypeScript</Link>
                    <Link href="/react-vite">React + Vite</Link>
                    <Link href="/nextjs">Next.js</Link>
                </div>
            </nav>
        </header>
    );
}
