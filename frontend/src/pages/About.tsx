import { Database, Award, Target, Info } from "lucide-react";

export default function About() {
  return (
    <div className="mx-auto max-w-5xl py-4 px-2 sm:px-4 space-y-8 animate-fadeIn">
      {/* 1. CORPORATE HEADER BANNER */}
      <div className="w-full bg-[#0f2954] dark:bg-slate-900 text-white p-8 rounded-2xl shadow-md border border-[#1e3a8a]/20 dark:border-white/5 relative overflow-hidden">
        <div className="absolute top-0 right-0 opacity-10 transform translate-x-12 -translate-y-12">
          <svg width="250" height="250" viewBox="0 0 100 100" fill="currentColor">
            <circle cx="50" cy="50" r="40" stroke="currentColor" strokeWidth="2" fill="none" />
            <line x1="50" y1="10" x2="50" y2="90" stroke="currentColor" strokeWidth="1" />
            <line x1="10" y1="50" x2="90" y2="50" stroke="currentColor" strokeWidth="1" />
          </svg>
        </div>
        <div className="relative z-10 space-y-2">
          <span className="text-[10px] bg-orange-500 text-white px-2 py-0.5 rounded font-black tracking-widest uppercase">
            Corporate Profile
          </span>
          <h1 className="text-3xl font-black tracking-tight sm:text-4xl uppercase">
            About Marg-Manthan
          </h1>
          <p className="text-xs sm:text-sm text-slate-300 font-bold max-w-2xl leading-relaxed">
            Intelligent Railway Alternate Route Optimisation & Connection Pathfinder Engine.
          </p>
        </div>
      </div>

      {/* 2. SPLIT LAYOUT: PROFILE & VISION/MISSION */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Column: Platform Overview (lg:col-span-7) */}
        <div className="lg:col-span-7 space-y-6">
          <div className="bg-white dark:bg-[#131926]/90 border border-slate-200 dark:border-white/5 p-6 rounded-2xl shadow-sm space-y-4">
            <h2 className="text-lg font-black text-slate-800 dark:text-white uppercase flex items-center gap-2 border-b border-slate-100 dark:border-white/5 pb-2">
              <Info className="h-5 w-5 text-blue-600 dark:text-blue-400" />
              Platform Overview
            </h2>
            <div className="text-xs md:text-sm text-slate-600 dark:text-gray-400 leading-relaxed space-y-4 font-medium">
              <p>
                <strong>Marg-Manthan</strong> is a next-generation alternate routing engine developed to solve reservation shortages and capacity bottlenecks across the massive Indian Railways network. When direct trains are fully booked, passengers often face waitlists with low confirmation probabilities.
              </p>
              <p>
                By modeling train routes as sequential segments on a high-speed memory graph database, Marg-Manthan dynamically combines multiple trains at optimal transit stations. This enables passengers to book combinations of tickets (e.g., Train A from source to junction, and Train B from junction to destination) to secure confirmed seating for their entire journey.
              </p>
            </div>
          </div>

          {/* Core Competencies list */}
          <div className="bg-white dark:bg-[#131926]/90 border border-slate-200 dark:border-white/5 p-6 rounded-2xl shadow-sm space-y-4">
            <h2 className="text-lg font-black text-slate-800 dark:text-white uppercase border-b border-slate-100 dark:border-white/5 pb-2">
              Core Competencies & Services
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex gap-3">
                <span className="text-blue-600 dark:text-blue-400 text-sm">🔵</span>
                <div>
                  <h4 className="text-xs font-black text-slate-800 dark:text-white uppercase">Multi-Train Pathfinding</h4>
                  <p className="text-[11px] text-slate-500 dark:text-gray-400 font-medium">Connects independent schedules seamlessly at transit stations.</p>
                </div>
              </div>
              <div className="flex gap-3">
                <span className="text-orange-500 text-sm">🟠</span>
                <div>
                  <h4 className="text-xs font-black text-slate-800 dark:text-white uppercase">Sub-50ms Graph Search</h4>
                  <p className="text-[11px] text-slate-500 dark:text-gray-400 font-medium">Processes 8,600+ stations in milliseconds using memory indexes.</p>
                </div>
              </div>
              <div className="flex gap-3">
                <span className="text-emerald-500 text-sm">🟢</span>
                <div>
                  <h4 className="text-xs font-black text-slate-800 dark:text-white uppercase">Optimized Layovers</h4>
                  <p className="text-[11px] text-slate-500 dark:text-gray-400 font-medium">Minimizes waiting times with safe 15min to 18hr transit windows.</p>
                </div>
              </div>
              <div className="flex gap-3">
                <span className="text-purple-500 text-sm">🟣</span>
                <div>
                  <h4 className="text-xs font-black text-slate-800 dark:text-white uppercase">Calendar Schedules</h4>
                  <p className="text-[11px] text-slate-500 dark:text-gray-400 font-medium">Back-calculates weekday operability from source stations.</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Vision & Mission (lg:col-span-5) */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-[#fcfdfe] dark:bg-slate-900/40 border border-slate-200 dark:border-white/5 p-6 rounded-2xl shadow-sm space-y-6">
            <div className="space-y-3">
              <h3 className="text-sm font-black text-slate-800 dark:text-white uppercase flex items-center gap-2 border-l-4 border-orange-500 pl-2">
                <Target className="h-4 w-4 text-orange-500" />
                Our Vision
              </h3>
              <p className="text-xs text-slate-600 dark:text-gray-400 leading-relaxed font-medium">
                To eliminate stranded passenger journeys due to waitlist failures. We envision a smart, fully connected rail navigation map where transfers are automatic, seats are optimized, and no seat runs empty while passengers remain waitlisted.
              </p>
            </div>

            <hr className="border-slate-100 dark:border-white/5" />

            <div className="space-y-3">
              <h3 className="text-sm font-black text-slate-800 dark:text-white uppercase flex items-center gap-2 border-l-4 border-blue-600 pl-2">
                <Award className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                Our Mission
              </h3>
              <p className="text-xs text-slate-600 dark:text-gray-400 leading-relaxed font-medium">
                Leveraging memory-cached graph models and modern web interfaces to transform railway timetable search. We provide travelers with alternative choices by designing systems that require zero technical expertise to find complex routes.
              </p>
            </div>
          </div>

          {/* Quick Stats Sidebar Card */}
          <div className="bg-[#0f2954]/5 dark:bg-slate-900/20 border border-blue-500/10 p-6 rounded-2xl space-y-4">
            <h3 className="text-xs font-black text-[#0f2954] dark:text-blue-400 uppercase tracking-wider">
              Technical Infrastructure
            </h3>
            <div className="space-y-2.5">
              <div className="flex justify-between text-xs font-bold text-slate-700 dark:text-slate-300">
                <span>Routing Engine</span>
                <span className="text-blue-600 dark:text-blue-400">FastAPI & NetworkX</span>
              </div>
              <div className="flex justify-between text-xs font-bold text-slate-700 dark:text-slate-300">
                <span>Timetable Store</span>
                <span className="text-blue-600 dark:text-blue-400">PostgreSQL Database</span>
              </div>
              <div className="flex justify-between text-xs font-bold text-slate-700 dark:text-slate-300">
                <span>Gateway Service</span>
                <span className="text-blue-600 dark:text-blue-400">Node.js & Express</span>
              </div>
              <div className="flex justify-between text-xs font-bold text-slate-700 dark:text-slate-300">
                <span>User Interface</span>
                <span className="text-blue-600 dark:text-blue-400">React & Tailwind CSS</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 3. INFRASTRUCTURE STATISTICS TABLE (IRCTC CORPORATE STYLE) */}
      <div className="bg-white dark:bg-[#131926]/90 border border-slate-200 dark:border-white/5 p-6 rounded-2xl shadow-sm space-y-4">
        <h2 className="text-lg font-black text-slate-800 dark:text-white uppercase flex items-center gap-2 border-b border-slate-100 dark:border-white/5 pb-2">
          <Database className="h-5 w-5 text-emerald-500" />
          Network Registry & Scale Metrics
        </h2>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-slate-100 dark:bg-slate-950 border-b border-slate-200 dark:border-white/5 text-slate-700 dark:text-slate-300 font-extrabold uppercase">
                <th className="p-3">Network Parameter</th>
                <th className="p-3">Index Value</th>
                <th className="p-3">Infrastructure Details</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-white/5 text-slate-600 dark:text-slate-400 font-medium">
              <tr className="hover:bg-slate-50/50 dark:hover:bg-slate-800/10">
                <td className="p-3 font-bold text-slate-800 dark:text-white">Active Stations</td>
                <td className="p-3 font-black text-blue-600 dark:text-blue-400">8,607 Stations</td>
                <td className="p-3">Complete Indian Railways station nodes preprocessed and indexed.</td>
              </tr>
              <tr className="hover:bg-slate-50/50 dark:hover:bg-slate-800/10">
                <td className="p-3 font-bold text-slate-800 dark:text-white">Operating Trains</td>
                <td className="p-3 font-black text-orange-500">8,490 Trains</td>
                <td className="p-3">Express, Passenger, and Superfast networks parsed from JSON sources.</td>
              </tr>
              <tr className="hover:bg-slate-50/50 dark:hover:bg-slate-800/10">
                <td className="p-3 font-bold text-slate-800 dark:text-white">Preprocessed Edges</td>
                <td className="p-3 font-black text-emerald-600 dark:text-emerald-400">31,128 Links</td>
                <td className="p-3">Direct station-to-station rail paths mapped inside the pathfinder graph.</td>
              </tr>
              <tr className="hover:bg-slate-50/50 dark:hover:bg-slate-800/10">
                <td className="p-3 font-bold text-slate-800 dark:text-white">Total Timetable Stops</td>
                <td className="p-3 font-black text-purple-600 dark:text-purple-400">170,340 Records</td>
                <td className="p-3">PostgreSQL schedule database records for live timing lookups.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
