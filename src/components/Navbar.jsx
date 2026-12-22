import { LangSwitch } from "./LangSwitch";

export const Navbar = ({ items, active, lang, setLang }) => (
    <header className="fixed top-0 w-full z-40 px-5 bg-gray-900/80 backdrop-blur-lg border-b border-white/10">
        <div className="max-w-6xl mx-auto h-16 flex items-center justify-between gap-6">
            <a
                href="#home"
                translate="no"
                className="font-mono text-xl md:text-2xl font-bold whitespace-nowrap bg-gradient-to-r from-blue-500 to-purple-600 bg-clip-text text-transparent"
            >
                Victor Reig
            </a>

            <nav aria-label={lang === "es" ? "Principal" : "Primary"} className="hidden md:flex gap-4 lg:gap-8 text-sm lg:text-base whitespace-nowrap">
                {items.map(({ id, label }) => (
                    <a
                        key={id}
                        href={`#${id}`}
                        aria-current={active === id ? "true" : undefined}
                        className={`py-2 border-b-2 transition-colors hover:text-white ${
                            active === id ? "text-white border-blue-500" : "text-gray-300 border-transparent"
                        }`}
                    >
                        {label}
                    </a>
                ))}
            </nav>

            <LangSwitch lang={lang} setLang={setLang} />
        </div>
    </header>
);
