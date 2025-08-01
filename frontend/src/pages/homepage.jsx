import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { FaMoon, FaSun } from "react-icons/fa";

const HomePage = () => {
  const [darkMode, setDarkMode] = useState(false);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    document.documentElement.classList.toggle("dark", darkMode);
  }, [darkMode]);

  const handleNavigate = (url) => {
    setLoading(true);
    setTimeout(() => {
      navigate(url);
      setLoading(false);
    }, 1200);
  };

  const waveColors = darkMode
    ? ["#0f172a", "#1e293b", "#334155"]
    : ["#e0f2fe", "#bae6fd", "#7dd3fc"];

  return (
    <>
      {loading && (
        <div className="fixed inset-0 bg-black bg-opacity-80 flex flex-col items-center justify-center z-50">
          <svg
            className="animate-flicker w-16 h-14 text-yellow-300"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path d="M13 2L3 14h7l-1 8 10-12h-7l1-8z" />
          </svg>
          <p className="mt-4 text-yellow-300 text-lg font-bold">Loading…</p>
        </div>
      )}

      <div
        className={`min-h-screen transition-colors duration-500 ${
          darkMode
            ? "bg-gray-900 text-white"
            : "bg-gradient-to-br from-blue-50 to-blue-100 text-gray-900"
        }`}
      >
        <div className="absolute inset-0 -z-10 overflow-hidden">
          {[0, 1, 2].map((i) => (
            <svg
              key={i}
              className={`absolute w-[200%] h-32 opacity-20 animate-wave-wave${i}`}
              style={{
                bottom: `${i * 20}px`,
                fill: waveColors[i],
                animationDuration: `${20 + i * 10}s`,
              }}
              viewBox="0 0 1440 320"
            >
              <path d="M0,64 C360,128 720,0 1080,64 C1260,96 1440,128 1440,128 L1440,320 L0,320 Z" />
            </svg>
          ))}
        </div>

        <nav className="flex flex-wrap justify-between items-center px-6 py-4 bg-white dark:bg-gray-800 shadow-md">
          <div className="text-2xl font-extrabold select-none">
            💸{" "}
            <span className="text-gradient bg-clip-text text-transparent from-green-400 to-blue-500">
              R‑TYM Pay
            </span>
          </div>
          <div className="flex items-center space-x-4 mt-2 md:mt-0">
            <button
              onClick={() => handleNavigate("/signin")}
              className="px-3 py-1 font-medium rounded transition 
             bg-gray-100 text-gray-900 hover:bg-gray-200 
             dark:bg-gray-700 dark:text-white dark:hover:bg-gray-600"
            >
              Login
            </button>

            <button
              onClick={() => handleNavigate("/signup")}
              className="px-4 py-1 font-medium rounded transition 
             bg-green-500 text-white hover:bg-green-600 
             dark:bg-green-400 dark:text-gray-900 dark:hover:bg-green-300"
            >
              Sign Up
            </button>

            <button
              onClick={() => setDarkMode(!darkMode)}
              className="p-2 rounded-full text-xl transition 
             bg-gray-200 text-gray-800 hover:bg-gray-300 
             dark:bg-gray-700 dark:text-white dark:hover:bg-gray-600"
            >
              {darkMode ? <FaSun /> : <FaMoon />}
            </button>
          </div>
        </nav>

        <section className="text-center px-2 py-20 max-w-2xl mx-50">
          <h1 className="text-4xl md:text-5xl font-extrabold mb-2 drop-shadow-lg">
            <span className="text-gradient bg-clip-text text-transparent from-purple-400 to-pink-500">
              Empower Your Payments
            </span>
          </h1>
          <p className="text-lg md:text-xl mb-2">
            Experience lightning-fast, rock-solid transactions—Anytime
          </p>
          <button
            onClick={() => handleNavigate("/signin")}
            className="px-4 py-2 bg-yellow-400 hover:bg-yellow-500 text-white font-bold rounded-lg shadow-lg transition"
          >
            Get Started... 🚀
          </button>
        </section>
        {/* CTA Banner */}
        <div className="relative overflow-hidden mb-2 h-8">
          <div className="absolute whitespace-nowrap animate-crazy text-yellow-800 dark:text-yellow-300 font-semibold bg-yellow-100 dark:bg-yellow-900 px-1 py-1 rounded-md shadow-md inline-block">
            ⚡ Enjoy 20% OFF on your first transfer! | 💳 Instant UPI, Cards &
            More | 🔒 100% Secure & 24/7 Available!
          </div>
        </div>

        <section className="py-5 bg-white dark:bg-gray-800">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl font-semibold mb-2 text-white animate-glow">
              Join Thousands Of Happy Users 😊
            </h2>

            <div className="flex flex-wrap justify-center gap-2">
              {[
                "https://t4.ftcdn.net/jpg/04/10/12/73/240_F_410127359_CgQfpdrL7cEHtfaT2SQ5VxGjQRE5op5q.jpg",
                "https://t4.ftcdn.net/jpg/02/12/19/27/240_F_212192737_Cj1xDJHEuOWD93dW2qRfPJE1VrAUfyNh.jpg",
                "https://t3.ftcdn.net/jpg/04/84/87/34/240_F_484873483_hg1ofIdXbMha5lKEDG3hJBrwKh1oikTq.jpg",
                "https://t4.ftcdn.net/jpg/04/49/11/91/240_F_449119193_pnMeYta3hFlm60tbUBnUSaNPm5KrcIti.jpg",
                "https://t3.ftcdn.net/jpg/05/04/57/66/240_F_504576601_hKnoimXrj8G4bEiuK1mU0dVHO5yhJiJA.jpg",
              ].map((url, i) => (
                <div key={i} className="w-24 h-24 relative overflow-visible">
                  <img
                    src={url}
                    alt="Happy user"
                    className="w-full h-full rounded-full border-4 border-blue-400 shadow-lg animate-orbit"
                  />
                </div>
              ))}
            </div>
          </div>
        </section>

        <footer className="py-10 bg-gray-100 dark:bg-gray-900 text-center text-sm text-gray-700 dark:text-gray-300">
          {/* Navigation Links */}
          <div className="mb-4 flex flex-wrap justify-center gap-6 font-medium">
            <a
              href="/privacy"
              className="hover:text-blue-600 dark:hover:text-blue-400 transition"
            >
              Privacy Policy
            </a>
            <a
              href="/terms"
              className="hover:text-blue-600 dark:hover:text-blue-400 transition"
            >
              Terms of Service
            </a>
            <a
              href="/support"
              className="hover:text-blue-600 dark:hover:text-blue-400 transition"
            >
              Support
            </a>
            <a
              href="/about"
              className="hover:text-blue-600 dark:hover:text-blue-400 transition"
            >
              About Us
            </a>
          </div>

          {/* External UPI-related Links */}
          <div className="mb-6 flex flex-wrap justify-center gap-4 text-blue-500 dark:text-blue-400 font-semibold">
            <a
              href="https://www.rbi.org.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:underline"
            >
              RBI
            </a>
            <a
              href="https://www.npci.org.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:underline"
            >
              NPCI
            </a>
            <a
              href="https://www.bhimupi.org.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:underline"
            >
              BHIM UPI
            </a>
            <a
              href="https://www.digitalpayments.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:underline"
            >
              Digital Payments Portal
            </a>
          </div>

          {/* Copyright */}
          <p className="text-xs text-gray-500 dark:text-gray-400">
            © {new Date().getFullYear()} <strong>R‑TYM Pay</strong>. All rights
            reserved.
          </p>
        </footer>

        <style>{`
        
          .text-gradient { background-image: linear-gradient(to right, var(--tw-gradient-stops)); }
          .bg-gradient-to-br {
            background-image: linear-gradient(to bottom right, var(--tw-gradient-stops));
          } 
            @keyframes orbit {
  0%   { transform: translateY(-4px) rotate(0deg); }
  25%  { transform: translateX(4px) rotate(5deg); }
  50%  { transform: translateY(4px) rotate(0deg); }
  75%  { transform: translateX(-4px) rotate(-5deg); }
  100% { transform: translateY(-4px) rotate(0deg); }
}

.animate-orbit {
  animation: orbit 3s ease-in-out infinite;
  display: inline-block;
}
html,
body,
#root {
  height: 100%;
  box-sizing: border-box;
  scroll-behavior: smooth;
}

      
     
     
     
        
 
      @keyframes crazy {
        0% {
          transform: translateX(100%);
        }
        100% {
          transform: translateX(-100%);
        }
      }

      .animate-crazy {
        animation: crazy 15s linear infinite;
      }

.animate-glow {
  animation: glow 2s ease-out forwards;
}
  

        `}</style>
      </div>
    </>
  );
};

export default HomePage;
