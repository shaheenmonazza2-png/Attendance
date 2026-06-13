import React from 'react';

export default function DashboardOverview({ academy, navigateTo }) {
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-4 max-w-4xl mx-auto space-y-8 py-12">
      
      {/* Design Elements Badge */}
      <div className="inline-flex items-center gap-2 bg-indigo-50 border border-indigo-100 px-3 py-1.5 rounded-full text-indigo-600 font-mono font-bold text-xs uppercase tracking-wider shadow-sm animate-pulse">
        ⚡ Welcome to the Academic Core
      </div>

      {/* Main Focus Hierarchy Container */}
      <div className="space-y-4">
        <h1 className="text-4xl md:text-6xl font-serif font-black tracking-tight text-slate-900 leading-tight">
          {academy.name}
        </h1>
        <p className="text-xl md:text-2xl font-serif text-indigo-600 font-bold max-w-2xl mx-auto leading-relaxed">
          "{academy.tagline}"
        </p>
      </div>

      {/* Simple Text Statement Block */}
      <p className="text-sm md:text-base text-slate-500 font-light leading-relaxed max-w-3xl">
        {academy.description}
      </p>

      {/* Quick Access Matrix Control Hub */}
      <div className="pt-6 grid grid-cols-1 sm:grid-cols-3 gap-4 w-full max-w-2xl">
        <button 
          onClick={() => navigateTo('/roll-call')}
          className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs uppercase tracking-widest p-4 rounded-xl shadow-md transition-all border border-indigo-500"
        >
          Daily Roll Call &rarr;
        </button>
        <button 
          onClick={() => navigateTo('/records')}
          className="bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs uppercase tracking-widest p-4 rounded-xl shadow-md transition-all border border-slate-800"
        >
          Class Ledger &rarr;
        </button>
        <button 
          onClick={() => navigateTo('/directory')}
          className="bg-white hover:bg-slate-50 text-slate-700 font-bold text-xs uppercase tracking-widest p-4 rounded-xl shadow border border-slate-200"
        >
          Institutional Directory &rarr;
        </button>
      </div>

    </div>
  );
}