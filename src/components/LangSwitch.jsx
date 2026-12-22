import { FaGlobeAmericas } from "react-icons/fa";

export const LangSwitch = ({ lang, setLang }) => (
    <div className="flex items-center gap-2">
        <FaGlobeAmericas aria-hidden="true" className="text-xl text-blue-400" />
        {[["en", "English"], ["es", "Español"]].map(([code, name]) => (
            <button
                key={code}
                type="button"
                onClick={() => setLang(code)}
                aria-label={name}
                aria-pressed={lang === code}
                className={`px-3 py-2 rounded-lg text-sm font-semibold transition-colors ${
                    lang === code ? "bg-blue-600 text-white" : "bg-gray-700 text-gray-300 hover:bg-blue-800"
                }`}
            >
                {code.toUpperCase()}
            </button>
        ))}
    </div>
);
