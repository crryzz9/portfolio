import { FaGlobeAmericas } from "react-icons/fa";

export const MobileMenu = ({ menuOpen, setMenuOpen, lang, setLang }) => {


    return (
        <div className={`fixed top-0 left-0 w-full h-full bg-[rgba(10,10,10,0.8)] backdrop-blur-lg z-40 flex flex-col items-center justify-center transition-all duration-300 ease-in-out
                       ${menuOpen ? "h-screen opacity-90  pointer-events-auto" : "h-0 opacity-0  pointer-events-none"}`}>

        <button onClick={() => setMenuOpen(false)} className="absolute top-6 right-6 text-white text-3xl focus:outline-none cursor-pointer" aria-label="Close menu">
            &times;
        </button>

        <h2 className={`text-3xl font-bold bg-gradient-to-r from-blue-500 to-purple-600 bg-clip-text text-transparent my-4 transform transition-transform duration-300 ${menuOpen ? "opacity-100 translate-y-0" : "opacity-0 translate-y-5"}`}>
            Victor Reig
        </h2>

        <div className={`flex items-center space-x-3 mt-4 transform transition-transform duration-300 ${menuOpen ? "opacity-100 translate-y-0" : "opacity-0 translate-y-5"}`}>
            <FaGlobeAmericas className="text-xl text-blue-400" />
            <button
                onClick={() => setLang("en")}
                className={`px-3 py-2 rounded text-sm font-semibold transition-colors ${
                    lang === "en"
                        ? "bg-blue-600 text-white"
                        : "bg-gray-700 text-gray-300 hover:bg-blue-800"
                }`}
            >
                EN
            </button>
            <button
                onClick={() => setLang("es")}
                className={`px-3 py-2 rounded text-sm font-semibold transition-colors ${
                    lang === "es"
                        ? "bg-blue-600 text-white"
                        : "bg-gray-700 text-gray-300 hover:bg-blue-800"
                }`}
            >
                ES
            </button>
        </div>

        </div>
    );
}
