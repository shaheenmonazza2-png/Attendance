import React, { useState } from 'react';

export default function Directory({ faculty = [], students = [] }) {
  const [activeTab, setActiveTab] = useState('faculty'); // 'faculty' or 'students'
  const [selectedProfile, setSelectedProfile] = useState(null); // Stores the currently clicked person's object

  // Helper to safely close the card modal
  const closeProfileCard = () => setSelectedProfile(null);

  return (
    <div className="space-y-8 relative">
      
      {/* SECTION 1: Top Control Header & Portal Switcher */}
      <div className="bg-white border border-slate-200 p-6 rounded-2xl shadow-sm flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div>
          <span className="text-[10px] font-mono font-black text-indigo-600 uppercase tracking-widest">Interactive Database</span>
          <h2 className="text-2xl font-serif font-bold text-slate-900 mt-0.5">Academy Roster Registry</h2>
          <p className="text-xs text-slate-400">Click on any name below to request and view their granular credentials ledger.</p>
        </div>

        <div className="flex bg-slate-100 p-1 rounded-xl border border-slate-200 w-full md:w-auto shrink-0">
          <button
            onClick={() => { setActiveTab('faculty'); closeProfileCard(); }}
            className={`text-xs font-bold px-5 py-3 rounded-lg transition-all ${
              activeTab === 'faculty' ? "bg-slate-900 text-white shadow-sm" : "text-slate-400 hover:text-slate-700"
            }`}
          >
            Faculty Board ({faculty.length})
          </button>
          <button
            onClick={() => { setActiveTab('students'); closeProfileCard(); }}
            className={`text-xs font-bold px-5 py-3 rounded-lg transition-all ${
              activeTab === 'students' ? "bg-slate-900 text-white shadow-sm" : "text-slate-400 hover:text-slate-700"
            }`}
          >
            Student Roster ({students.length})
          </button>
        </div>
      </div>

      {/* Main Split Layout Grid (Left: Name List | Right: Isolated Detail Card Node) */}
      <div className="grid lg:grid-cols-3 gap-8 items-start">
        
        {/* SECTION 2: The Name Inventory Column */}
        <div className="lg:col-span-2 space-y-3">
          <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-400 px-1">
            Select Name to View Records:
          </h3>
          
          <div className="bg-white border border-slate-200 rounded-xl shadow-sm divide-y divide-slate-100 overflow-hidden">
            
            {/* RENDER VIEW: Faculty Name Rows */}
            {activeTab === 'faculty' && (
              faculty.length === 0 ? (
                <p className="text-xs text-slate-400 font-mono p-4">No staff registers loaded.</p>
              ) : (
                faculty.map((prof) => (
                  <div 
                    key={prof.id}
                    onClick={() => setSelectedProfile({ ...prof, type: 'faculty' })}
                    className={`p-4 flex justify-between items-center cursor-pointer transition-all ${
                      selectedProfile?.id === prof.id 
                        ? "bg-indigo-50/70 border-l-4 border-l-indigo-600 pl-3" 
                        : "hover:bg-slate-50 border-l-4 border-l-transparent"
                    }`}
                  >
                    <span className="font-serif font-bold text-slate-800 text-base">{prof.name}</span>
                    <span className="text-[10px] font-mono text-slate-400 bg-slate-100 border border-slate-200 px-2 py-1 rounded-md">
                      View Profile &rarr;
                    </span>
                  </div>
                ))
              )
            )}

            {/* RENDER VIEW: Student Name Rows */}
            {activeTab === 'students' && (
              students.length === 0 ? (
                <p className="text-xs text-slate-400 font-mono p-4">No student manifests loaded.</p>
              ) : (
                students.map((st) => (
                  <div 
                    key={st.id}
                    onClick={() => setSelectedProfile({ ...st, type: 'student' })}
                    className={`p-4 flex justify-between items-center cursor-pointer transition-all ${
                      selectedProfile?.id === st.id 
                        ? "bg-indigo-50/70 border-l-4 border-l-indigo-600 pl-3" 
                        : "hover:bg-slate-50 border-l-4 border-l-transparent"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span className="font-serif font-bold text-slate-800 text-base">{st.name}</span>
                      <span className="text-[10px] font-mono text-indigo-600 font-bold">({st.grade})</span>
                    </div>
                    <span className="text-[10px] font-mono text-slate-400 bg-slate-100 border border-slate-200 px-2 py-1 rounded-md">
                      View Profile &rarr;
                    </span>
                  </div>
                ))
              )
            )}

          </div>
        </div>

        {/* SECTION 3: The Separate Dedicated Context Card Display */}
        <div className="lg:col-span-1 lg:sticky lg:top-24">
          {selectedProfile ? (
            <div className="bg-slate-900 text-white rounded-2xl p-6 shadow-xl border border-slate-800 space-y-6 relative overflow-hidden animate-fadeIn">
              <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-600/10 rounded-full blur-2xl" />
              
              {/* Card Header Info */}
              <div className="flex justify-between items-start border-b border-slate-800 pb-4 relative z-10">
                <div>
                  <span className="text-[9px] font-mono font-black tracking-widest text-amber-400 uppercase bg-amber-400/10 px-2 py-0.5 rounded border border-amber-400/20">
                    {selectedProfile.type === 'faculty' ? 'Staff Core File' : 'Student Core File'}
                  </span>
                  <h4 className="text-2xl font-serif font-bold text-white mt-2">{selectedProfile.name}</h4>
                  <p className="text-xs text-slate-400 font-mono mt-0.5">{selectedProfile.id ? selectedProfile.id : selectedProfile.roll}</p>
                </div>
                <button 
                  onClick={closeProfileCard}
                  className="text-slate-500 hover:text-white bg-slate-950 p-1.5 rounded-lg border border-slate-800 text-xs font-mono transition-colors"
                  title="Clear Selection"
                >
                  ✕
                </button>
              </div>

              {/* Dynamic Internal Specifications Field Mapping */}
              <div className="space-y-4 text-xs font-mono relative z-10">
                {selectedProfile.type === 'faculty' ? (
                  /* Faculty Fields View */
                  <>
                    <div><span className="text-slate-500 block text-[10px] uppercase font-bold tracking-wider">Academic Assignment:</span> <span className="text-slate-200 text-sm font-sans font-semibold">{selectedProfile.designation}</span></div>
                    <div><span className="text-slate-500 block text-[10px] uppercase font-bold tracking-wider">Department Node:</span> <span className="text-indigo-400">{selectedProfile.department}</span></div>
                    <div><span className="text-slate-500 block text-[10px] uppercase font-bold tracking-wider">Official Email:</span> <span className="text-slate-200 truncate block">{selectedProfile.email}</span></div>
                    <div><span className="text-slate-500 block text-[10px] uppercase font-bold tracking-wider">Sign-In Broadcast:</span> <span className="text-slate-200">{selectedProfile.checkInTime}</span></div>
                    <div><span className="text-slate-500 block text-[10px] uppercase font-bold tracking-wider">Enrollment Timestamp:</span> <span className="text-slate-400">{selectedProfile.joiningDate}</span></div>
                  </>
                ) : (
                  /* Student Fields View */
                  <>
                    <div><span className="text-slate-500 block text-[10px] uppercase font-bold tracking-wider">Current Classroom:</span> <span className="text-indigo-400 text-sm font-sans font-black">{selectedProfile.grade}</span></div>
                    <div><span className="text-slate-500 block text-[10px] uppercase font-bold tracking-wider">Contact Communication:</span> <span className="text-slate-200">{selectedProfile.phone}</span></div>
                    <div><span className="text-slate-500 block text-[10px] uppercase font-bold tracking-wider">Institutional Mail:</span> <span className="text-slate-200 truncate block">{selectedProfile.email}</span></div>
                    <div><span className="text-slate-500 block text-[10px] uppercase font-bold tracking-wider">Geographical Node:</span> <span className="text-slate-200">{selectedProfile.city}</span></div>
                    <div><span className="text-slate-500 block text-[10px] uppercase font-bold tracking-wider">Session Admission:</span> <span className="text-slate-400">{selectedProfile.joiningDate}</span></div>
                    <div className="pt-2 border-t border-slate-800">
                      <span className="text-slate-500 block text-[10px] uppercase font-bold tracking-wider mb-1">Calculated Term Presence:</span> 
                      <span className={`text-2xl font-bold font-sans ${selectedProfile.rate < 75 ? "text-rose-400" : "text-emerald-400"}`}>{selectedProfile.rate}%</span>
                    </div>
                  </>
                )}
              </div>
            </div>
          ) : (
            /* Standby State when nothing is active */
            <div className="bg-white border-2 border-dashed border-slate-200 rounded-2xl p-8 text-center text-slate-400">
              <div className="w-10 h-10 bg-slate-50 text-slate-400 border border-slate-200 rounded-xl flex items-center justify-center font-bold mx-auto mb-3">
                ?
              </div>
              <p className="text-xs font-medium">No profile loaded into display buffer.</p>
              <p className="text-[11px] text-slate-400 font-light mt-0.5">Click any record on the left to securely extract their full details card.</p>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}