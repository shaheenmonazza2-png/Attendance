import React from 'react';

export default function StudentRecords({ students, selectedGrade, academyDetails }) {
  const cohort = students.filter(s => s.grade === selectedGrade);

  return (
    <div className="space-y-6">
      <div className="bg-white border border-slate-200 p-6 rounded-xl shadow-sm relative overflow-hidden">
        <div className="absolute top-0 left-0 w-1.5 h-full bg-indigo-600" />
        <span className="text-[10px] font-mono font-bold tracking-widest text-indigo-600 uppercase">Institutional Central Archive</span>
        <h2 className="text-2xl font-serif font-bold text-slate-900 mt-1">{selectedGrade} Date-Wise Attendance Ledger</h2>
        <p className="text-xs text-slate-400">Reviewing student profiles and their daily attendance trails from enrollment up to today.</p>
      </div>

      <div className="w-full bg-white border border-slate-200 overflow-x-auto rounded-xl shadow-sm">
        <table className="w-full text-left text-sm min-w-[850px]">
          <thead className="bg-slate-50 text-[10px] font-bold text-slate-400 uppercase tracking-wider border-b border-slate-200">
            <tr>
              <th className="p-4">Student Profile Name</th>
              <th className="p-4">Roll token</th>
              <th className="p-4">Contact Link</th>
              <th className="p-4">Date-wise Timeline History (Last 12 Days)</th>
              <th className="p-4 text-right">Term Attendance</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-slate-700 text-xs">
            {cohort.map((s) => (
              <tr key={s.id} className="hover:bg-slate-50/60 transition-colors">
                <td className="p-4">
                  <div>
                    <p className="font-bold text-slate-900">{s.name}</p>
                    <p className="text-[10px] text-slate-400 font-mono mt-0.5">Enrolled: {s.joiningDate}</p>
                  </div>
                </td>
                <td className="p-4 font-mono text-slate-500 text-xs">{s.roll}</td>
                <td className="p-4 font-mono text-slate-400">{s.phone}</td>
                <td className="p-4">
                  
                  {/* Dynamic Date-Wise Timeline Bar Indicator */}
                  <div className="flex gap-1.5 items-center">
                    {s.attendanceTimeline.map((day, dIdx) => (
                      <div 
                        key={dIdx}
                        title={`Date: ${day.date} | Status: ${day.status}`}
                        className="flex flex-col items-center group relative cursor-help"
                      >
                        <span className={`w-3.5 h-6 rounded-md block transition-all ${
                          day.status === "Present" ? "bg-emerald-500 hover:bg-emerald-600" :
                          day.status === "Absent" ? "bg-rose-500 hover:bg-rose-600" : "bg-amber-400 hover:bg-amber-500"
                        }`} />
                        {/* Interactive text tooltips on cursor hover */}
                        <span className="absolute bottom-7 bg-slate-950 text-white text-[8px] font-mono p-1 rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-50">
                          {day.date.substring(5)}: {day.status[0]}
                        </span>
                      </div>
                    ))}
                  </div>

                </td>
                <td className={`p-4 text-right font-mono font-bold text-sm ${s.rate < 75 ? "text-rose-500" : "text-emerald-600"}`}>
                  {s.rate}%
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}