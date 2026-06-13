import React from 'react';

export default function RollCall({ students, setStudents, selectedGrade, setSelectedGrade }) {
  const grades = ["Class 6", "Class 7", "Class 8", "Class 9", "Class 10"];
  const cohort = students.filter(s => s.grade === selectedGrade);

  const updateStudentStatus = (id, newStatus) => {
    setStudents(prev => prev.map(s => s.id === id ? { ...s, status: newStatus } : s));
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4 border-b border-slate-200 pb-6">
        <div>
          <h3 className="text-2xl font-serif text-slate-900 font-bold">Classroom Registry Ledger</h3>
          <p className="text-xs text-slate-500 mt-0.5">Showing {cohort.length} students enrolled in {selectedGrade}.</p>
        </div>
        <div className="flex flex-wrap gap-1 bg-white border border-slate-200 p-1 rounded-lg shadow-sm">
          {grades.map((g) => (
            <button
              key={g}
              onClick={() => setSelectedGrade(g)}
              className={`text-xs font-bold px-4 py-2 rounded-md transition-all ${
                selectedGrade === g ? "bg-indigo-600 text-white shadow-sm" : "text-slate-500 hover:text-slate-800"
              }`}
            >
              {g}
            </button>
          ))}
        </div>
      </div>

      <div className="bg-slate-900/5 border border-slate-200 p-8 rounded-2xl bg-[radial-gradient(#e2e8f0_1px,transparent_1px)] [background-size:16px_16px]">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {cohort.map((student, index) => (
            <div key={student.id} className="bg-white border p-5 rounded-xl shadow-sm flex flex-col justify-between border-l-4 border-l-indigo-500">
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-[9px] font-mono font-bold text-slate-400 block tracking-wider uppercase">Desk Unit #{index + 1}</span>
                  <span className="text-[9px] font-mono font-bold text-indigo-600">Avg: {student.rate}%</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-slate-100 border border-slate-200 text-slate-700 flex items-center justify-center font-bold font-mono text-xs shrink-0">
                    {student.avatar}
                  </div>
                  <div className="truncate">
                    <h4 className="font-bold text-slate-800 text-xs tracking-tight truncate">{student.name}</h4>
                    <p className="text-[10px] font-mono text-slate-400 mt-0.5">{student.roll}</p>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-1 bg-slate-50 p-1 rounded-lg border border-slate-200 mt-4">
                {["Present", "Absent", "Late"].map((type) => (
                  <button
                    key={type}
                    onClick={() => updateStudentStatus(student.id, type)}
                    className={`text-[9px] uppercase font-bold py-2 rounded transition-all ${
                      student.status === type 
                        ? type === "Present" ? "bg-emerald-600 text-white shadow-sm" 
                          : type === "Absent" ? "bg-rose-600 text-white shadow-sm" 
                          : "bg-amber-500 text-slate-950 shadow-sm"
                        : "text-slate-400 hover:text-slate-600"
                    }`}
                  >
                    {type[0]}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}