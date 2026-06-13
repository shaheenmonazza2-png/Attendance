import React from 'react';

export default function AttendanceNavbar({ navigateTo, currentPath }) {
  // These are the exact paths handled by the switch statement in App.jsx
  const navigationTabs = [
    { label: "🏫 Home Base", path: "/" },
    { label: "📝 Roll Call", path: "/roll-call" },
    { label: "📊 Class Ledger", path: "/records" },
    { label: "📇 Directory", path: "/directory" }
  ];

  return (
    <nav className="bg-slate-950 text-white border-b border-slate-800 shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 md:px-10 flex flex-col sm:flex-row justify-between items-center py-4 gap-4">
        
        {/* Brand Logo Node */}
        <div 
          onClick={() => navigateTo('/')} 
          className="cursor-pointer flex items-center gap-2 group"
        >
          <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center font-serif font-black text-sm tracking-tighter shadow-md group-hover:bg-indigo-500 transition-colors">
            M
          </div>
          <span className="font-serif font-bold text-base tracking-tight group-hover:text-slate-200 transition-colors">
            Manzil Portal
          </span>
        </div>

        {/* Dynamic Route Map Buttons */}
        <div className="flex flex-wrap justify-center gap-1 bg-slate-900 p-1 rounded-xl border border-slate-800/60">
          {navigationTabs.map((tab) => {
            const isActive = currentPath === tab.path;
            return (
              <button
                key={tab.path}
                onClick={() => navigateTo(tab.path)}
                className={`text-[11px] font-bold uppercase tracking-wider px-4 py-2.5 rounded-lg transition-all ${
                  isActive 
                    ? "bg-indigo-600 text-white shadow-md" 
                    : "text-slate-400 hover:text-slate-200 hover:bg-slate-800/40"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

      </div>
    </nav>
  );
}