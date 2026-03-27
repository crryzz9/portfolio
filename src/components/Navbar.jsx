import { useEffect, useRef } from "react";
import gsap from "gsap";
import { FaGlobeAmericas } from "react-icons/fa";

export const Navbar = ({ lang, setLang }) => {
    const navRef = useRef(null);
    const linksRef = useRef([]);

    useEffect(() => {
        const timeout = setTimeout(() => {
            gsap.fromTo(
                navRef.current,
                { y: -80, opacity: 0 },
                { y: 0, opacity: 1, duration: 1, ease: "power3.out" }
            );
            const linkEls = linksRef.current.filter(Boolean);
            gsap.fromTo(
                linkEls,
                { y: 30, opacity: 0 },
                {
                    y: 0,
                    opacity: 1,
                    duration: 0.7,
                    ease: "power3.out",
                    stagger: 0.15,
                    delay: 1,
                }
            );
        }, 2500);

        return () => clearTimeout(timeout);
    }, []);

    return (
        <nav
            ref={navRef}
            className="fixed top-0 w-full z-40 bg-[rgba(10, 10, 10, 0.8)] backdrop-blur-lg border-b border-white/10"
        >
            <div className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center  h-16">
                    <a
                        href="#home"
                        className="font-mono pl-10 text-2xl font-bold bg-gradient-to-r from-blue-500 to-purple-600 bg-clip-text text-transparent leading-right "
                    >
                        {" "}
                        Victor <span>Reig</span>
                    </a>

                    <div className="md:hidden ml-auto flex items-center space-x-2">
                        <FaGlobeAmericas className="text-lg text-blue-400" />
                        <button
                            onClick={() => setLang("en")}
                            className={`px-2 py-1 rounded text-xs font-semibold transition-colors ${
                                lang === "en"
                                    ? "bg-blue-600 text-white"
                                    : "bg-gray-700 text-gray-300 hover:bg-blue-800"
                            }`}
                        >
                            EN
                        </button>
                        <button
                            onClick={() => setLang("es")}
                            className={`px-2 py-1 rounded text-xs font-semibold transition-colors ${
                                lang === "es"
                                    ? "bg-blue-600 text-white"
                                    : "bg-gray-700 text-gray-300 hover:bg-blue-800"
                            }`}
                        >
                            ES
                        </button>
                    </div>

                    <div className="hidden md:flex space-x-8 items-center pl-60">
                        {["home", "about", "projects", "contact"].map((section, i) => (
                            <a
                                key={section}
                                href={`#${section}`}
                                className="text-gray-300 hover:text-white transition-colors"
                                ref={(el) => (linksRef.current[i] = el)}
                            >
                                {section.charAt(0).toUpperCase() + section.slice(1)}
                            </a>
                        ))}
                        {/* Language Switcher */}
                        <div className="flex items-center ml-6 space-x-2 pl-60">
                            <FaGlobeAmericas className="text-xl text-blue-400" />
                            <button
                                onClick={() => setLang("en")}
                                className={`px-2 py-1 rounded text-sm font-semibold transition-colors ${
                                    lang === "en"
                                        ? "bg-blue-600 text-white"
                                        : "bg-gray-700 text-gray-300 hover:bg-blue-800"
                                }`}
                            >
                                EN
                            </button>
                            <button
                                onClick={() => setLang("es")}
                                className={`px-2 py-1 rounded text-sm font-semibold transition-colors ${
                                    lang === "es"
                                        ? "bg-blue-600 text-white"
                                        : "bg-gray-700 text-gray-300 hover:bg-blue-800"
                                }`}
                            >
                                ES
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </nav>
    );
};
