import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

export const LoadingScreen = ({ onComplete }) => {
  const [text, setText] = useState("");
  const [done, setDone] = useState(false);
  const fullText = "<Hello, World!/>";
  const barRef = useRef(null);
  const screenRef = useRef(null);

  useEffect(() => {
    // Typing effect
    let index = 0;
    const typingInterval = setInterval(() => {
      setText(fullText.substring(0, index));
      index++;
      if (index > fullText.length) {
        clearInterval(typingInterval);
        setDone(true);
        setTimeout(() => {
          // Fade out the loading screen
          gsap.to(screenRef.current, {
            opacity: 0,
            duration: 0.7,
            ease: "power2.inOut",
            onComplete,
          });
        }, 600);
      }
    }, 70);

    // GSAP loading bar animation
    gsap.fromTo(
      barRef.current,
      { width: "0%" },
      { width: "100%", duration: (fullText.length + 1) * 0.07, ease: "power2.inOut" }
    );

    // Fade in the screen
    gsap.fromTo(
      screenRef.current,
      { opacity: 0 },
      { opacity: 1, duration: 0.5, ease: "power2.out" }
    );

    return () => clearInterval(typingInterval);
  }, [onComplete, fullText.length]);

  return (
    <div
      ref={screenRef}
      className="fixed inset-0 z-50 bg-gradient-to-br from-black via-gray-900 to-blue-950 text-gray-100 flex flex-col items-center justify-center transition-opacity duration-700"
      style={{ opacity: 1 }}
    >
      <div className="mb-8 text-4xl md:text-5xl font-mono font-bold tracking-wider select-none drop-shadow-lg">
        {text}
        <span
          className={`ml-1 transition-opacity duration-300 ${
            done ? "opacity-0" : "animate-blink"
          }`}
        >
          |
        </span>
      </div>
      <div className="w-[260px] h-[8px] bg-gray-800/80 rounded-full overflow-hidden shadow-lg border border-blue-900/40">
        <div
          ref={barRef}
          className="h-full bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 shadow-[0_0_20px_#6366f1]"
          style={{ width: "0%" }}
        ></div>
      </div>
      <div className="mt-8 text-xs text-gray-400 tracking-widest font-mono opacity-70">
        Loading your experience...
      </div>
    </div>
  );
};