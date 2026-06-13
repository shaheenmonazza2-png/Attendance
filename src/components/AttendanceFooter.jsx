import React from 'react';

export default function AttendanceFooter({ navigateTo }) {
  return (
    <footer className="bg-slate-900 border-t border-slate-800 py-8 px-6 mt-16">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4 text-center md:text-left">
        <div>
          <p className="font-serif text-sm font-bold text-white">Manzil Academy Management System</p>
          <p className="text-xs text-slate-500 mt-1">&copy; 2026 Manzil Academy Portal. All Faculty Rights Reserved.</p>
        </div>
        
        <div className="flex gap-6 text-xs text-slate-400 font-medium">
          <button onClick={() => navigateTo('/')} className="hover:text-amber-400 transition-colors">Overview</button>
          <button onClick={() => navigateTo('/roll-call')} className="hover:text-amber-400 transition-colors">Roll Call</button>
          <button onClick={() => navigateTo('/records')} className="hover:text-amber-400 transition-colors">Ledger</button>
        </div>
      </div>
    </footer>
  );
}
