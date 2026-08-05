import { Link } from "react-router-dom";
import { Sun, Moon } from "lucide-react";
import { useEffect, useState } from "react";

interface NavbarProps {
  theme: string;
  toggleTheme: () => void;
}

export default function Navbar({ theme, toggleTheme }: NavbarProps) {
  const [time, setTime] = useState("");

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const options: Intl.DateTimeFormatOptions = {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false
      };
      // Format to "04-Jul-2026 [09:54:40]"
      const formatted = now.toLocaleString('en-IN', options)
        .replace(/,/g, '')
        .replace(/(\d+)\s([a-zA-Z]+)\s(\d+)\s(\d+:\d+:\d+)/, '$1-$2-$3 [$4]');
      setTime(formatted);
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);



  return (
    <header className="w-full flex flex-col bg-white dark:bg-[#090d16] border-b border-gray-200 dark:border-white/5 transition-colors duration-300 shadow-sm">
      {/* Top Utility Bar */}
      <div className="w-full bg-gray-100 dark:bg-slate-950 px-4 py-1.5 text-[11px] text-gray-600 dark:text-gray-400 border-b border-gray-200 dark:border-white/5 flex items-center justify-between font-bold">
        <div className="flex items-center gap-4">
          <span>{time}</span>

        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={toggleTheme}
            className="flex items-center gap-1.5 px-2.5 py-0.5 rounded border border-gray-300 dark:border-white/10 hover:bg-gray-200 dark:hover:bg-white/5 text-gray-700 dark:text-gray-300 transition-all font-black uppercase text-[10px] cursor-pointer"
            title={theme === "light" ? "Switch to GenZ Dark Mode" : "Switch to IRCTC Light Mode"}
          >
            {theme === "light" ? (
              <>
                <Moon className="h-3 w-3 text-slate-800" />
                <span>Dark Mode</span>
              </>
            ) : (
              <>
                <Sun className="h-3 w-3 text-yellow-400" />
                <span>Light Mode</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Main Logo Header */}
      <div className="mx-auto w-full max-w-7xl px-4 py-3 flex items-center justify-between">
        {/* Left Side: Marg-Manthan Brand & Graph Network Logo */}
        <Link to="/" className="flex items-center gap-3 group">
          <svg className="h-10 w-auto shrink-0 transform group-hover:scale-105 transition-transform duration-300" viewBox="0 0 180 70" fill="none" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            {/* Engine Shell */}
            <path d="M 12 50 C 12 42, 22 30, 38 30 H 54 C 56 30, 58 32, 58 34 V 52" stroke="#0084ff" strokeWidth="2.5" />
            
            {/* Engine bottom wheel frames */}
            <path d="M 12 50 C 15 52, 20 54, 25 54 M 35 54 H 46" stroke="#0f2954" strokeWidth="2" />
            
            {/* Left Wheel */}
            <circle cx="28" cy="54" r="4.5" stroke="#0f2954" strokeWidth="2.5" fill="none" />
            
            {/* Right Wheel (Large) */}
            <circle cx="48" cy="52" r="6.5" stroke="#0f2954" strokeWidth="2.5" fill="none" />
            <circle cx="48" cy="52" r="2.5" fill="#00d2c4" />
            
            {/* Engine interior nodes & connections */}
            <line x1="12" y1="50" x2="32" y2="46" stroke="#0f2954" strokeWidth="2" />
            <line x1="32" y1="46" x2="48" y2="52" stroke="#0f2954" strokeWidth="2" />
            <line x1="32" y1="46" x2="54" y2="32" stroke="#0f2954" strokeWidth="2" />
            <line x1="42" y1="38" x2="54" y2="32" stroke="#00d2c4" strokeWidth="2" />
            <line x1="42" y1="38" x2="32" y2="46" stroke="#00d2c4" strokeWidth="2" />
            
            <circle cx="12" cy="50" r="3.5" fill="#0084ff" />
            <circle cx="32" cy="46" r="3.5" fill="#0084ff" />
            <circle cx="54" cy="32" r="4.5" fill="#0084ff" />
            <circle cx="42" cy="38" r="3" fill="#00d2c4" />
            
            {/* Coupling Engine to Car 1 */}
            <path d="M 58 46 H 64 V 49 H 70" stroke="#0f2954" strokeWidth="2" fill="none" />
            
            {/* Car 1 */}
            <rect x="70" y="38" width="24" height="18" rx="2" stroke="#0f2954" strokeWidth="2.5" />
            {/* Car 1 wheels */}
            <circle cx="73" cy="56" r="2" fill="#0084ff" />
            <circle cx="91" cy="56" r="2" fill="#0084ff" />
            {/* Car 1 inside path */}
            <line x1="73" y1="56" x2="82" y2="46" stroke="#0084ff" strokeWidth="2" />
            <line x1="82" y1="46" x2="94" y2="46" stroke="#0f2954" strokeWidth="2" />
            <circle cx="82" cy="46" r="3" fill="#0084ff" />
            
            {/* Coupling Car 1 to Car 2 */}
            <line x1="94" y1="46" x2="104" y2="46" stroke="#0f2954" strokeWidth="2" />
            
            {/* Car 2 */}
            <rect x="104" y="38" width="24" height="18" rx="2" stroke="#0f2954" strokeWidth="2.5" />
            {/* Car 2 wheels */}
            <circle cx="107" cy="56" r="2" fill="#0084ff" />
            <circle cx="125" cy="56" r="2" fill="#0084ff" />
            {/* Car 2 inside path */}
            <line x1="104" y1="46" x2="116" y2="46" stroke="#00d2c4" strokeWidth="2" />
            <line x1="116" y1="46" x2="128" y2="46" stroke="#00d2c4" strokeWidth="2" />
            <circle cx="116" cy="46" r="3" fill="#0084ff" />
            
            {/* Coupling Car 2 to Car 3 */}
            <line x1="128" y1="46" x2="138" y2="46" stroke="#0f2954" strokeWidth="2" />
            
            {/* Car 3 */}
            <rect x="138" y="38" width="24" height="18" rx="2" stroke="#0084ff" strokeWidth="2.5" />
            {/* Car 3 wheels */}
            <circle cx="141" cy="56" r="2" fill="#0084ff" />
            <circle cx="159" cy="56" r="2" fill="#0084ff" />
            {/* Car 3 inside path */}
            <line x1="138" y1="46" x2="150" y2="46" stroke="#0f2954" strokeWidth="2" />
            <circle cx="150" cy="46" r="3" fill="#0084ff" />
          </svg>
          <div className="flex flex-col">
            <span className="text-lg md:text-xl font-black tracking-tight text-[#0f2954] dark:text-white uppercase leading-none">
              Marg-Manthan
            </span>
            <span className="text-[9px] text-orange-500 font-extrabold tracking-wider uppercase mt-1">
              Alternate Route Pathfinder
            </span>
          </div>
        </Link>

        {/* Center: Distinctive Graph Network Status Bar */}
        <div className="hidden lg:flex items-center gap-4 bg-slate-100/80 dark:bg-slate-900/60 px-4 py-2 rounded-full border border-slate-200/50 dark:border-white/5 text-[10px] font-bold">
          <div className="flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-pulse"></span>
            <span className="text-slate-500 dark:text-slate-400">Stations:</span>
            <span className="font-extrabold text-blue-600 dark:text-blue-400 tracking-wider">8,607</span>
          </div>
          <span className="text-slate-300 dark:text-slate-800">|</span>
          <div className="flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 bg-orange-500 rounded-full animate-pulse"></span>
            <span className="text-slate-500 dark:text-slate-400">Trains:</span>
            <span className="font-extrabold text-orange-500 dark:text-orange-400 tracking-wider">8,490</span>
          </div>
          <span className="text-slate-300 dark:text-slate-800">|</span>
          <div className="flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse"></span>
            <span className="text-slate-500 dark:text-slate-400">Routes:</span>
            <span className="font-extrabold text-emerald-600 dark:text-emerald-400 tracking-wider">31,128</span>
          </div>
        </div>

        {/* Right Side: Engine Badge & Crest */}
        <div className="flex items-center gap-2.5">
          <div className="flex flex-col text-right hidden sm:flex">
            <span className="text-[9px] font-black text-slate-800 dark:text-slate-200 uppercase tracking-wide">Independent Engine</span>
            <span className="text-[8px] text-gray-400 font-extrabold uppercase">Alt-Route Graph Core</span>
          </div>
          <div className="h-9 w-9 bg-orange-500/10 dark:bg-orange-500/20 border border-orange-500/20 rounded-full flex items-center justify-center text-orange-500 text-base">
            🗺️
          </div>
        </div>
      </div>

      {/* Blue Navigation Bar */}
      <nav className="w-full bg-[#0f2954] dark:bg-slate-900 text-white font-bold text-xs uppercase px-4 py-2.5">
        <div className="mx-auto w-full max-w-7xl flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5">
            <Link to="/" className="text-orange-400 hover:text-white transition-colors flex items-center gap-1">
               Home
            </Link>
            <span className="text-slate-500">|</span>
            <Link to="/about" className="text-orange-400 hover:text-white transition-colors flex items-center gap-1">
              About Marg-Manthan
            </Link>
          </div>

          <div className="flex items-center gap-3">
            <span className="bg-orange-500 text-white px-2 py-0.5 rounded text-[9px] font-black tracking-wider uppercase animate-pulse">
              Alternate Route Enabled
            </span>
          </div>
        </div>
      </nav>
    </header>
  );
}
