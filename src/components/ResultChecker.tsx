import React, { useState } from "react";
import { useSchool } from "../context/SchoolContext";
import { 
  Search, ShieldCheck, Printer, AlertTriangle, GraduationCap, Award, ChartBar, CheckCircle2, XCircle
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export const ResultChecker: React.FC = () => {
  const { results } = useSchool();
  
  // Search parameters
  const [rollNumber, setRollNumber] = useState("");
  const [gradeClass, setGradeClass] = useState("");
  const [examTerm, setExamTerm] = useState("");

  const [matchedResult, setMatchedResult] = useState<any>(null);
  const [hasSearched, setHasSearched] = useState(false);

  // Quick lists derived from available entries
  const availableClasses = Array.from(new Set(results.map(r => r.gradeClass)));
  const availableTerms = Array.from(new Set(results.map(r => r.examTerm)));

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setHasSearched(true);
    
    const found = results.find((r) => {
      const matchRoll = r.rollNumber.trim() === rollNumber.trim();
      const matchClass = !gradeClass || r.gradeClass === gradeClass;
      const matchTerm = !examTerm || r.examTerm === examTerm;
      return matchRoll && matchClass && matchTerm;
    });

    setMatchedResult(found || null);
  };

  const handlePrint = () => {
    window.print();
  };

  const getPercentage = (scored: number, total: number) => {
    if (!total) return 0;
    return Math.round((scored / total) * 100);
  };

  // Compute aggregate totals for the matched transcript indicators
  const totalScored = matchedResult?.marks.reduce((acc: number, cur: any) => acc + Number(cur.scored), 0) || 0;
  const totalPossible = matchedResult?.marks.reduce((acc: number, cur: any) => acc + Number(cur.total), 0) || 0;
  const aggregatePercentage = totalPossible ? Math.round((totalScored / totalPossible) * 100) : 0;

  return (
    <div id="results-view" className="py-12 bg-slate-100 min-h-screen print:bg-white print:py-0">
      <div className="max-w-4xl mx-auto px-6 print:px-0">
        
        {/* Header Block (Hidden during print) */}
        <div className="text-center max-w-2xl mx-auto mb-10 print:hidden">
          <div className="inline-flex items-center space-x-1 border border-emerald-800/10 bg-emerald-50 text-[#0e3b2b] px-3 py-1 rounded-full text-xs font-mono font-semibold">
            <ShieldCheck className="w-4 h-4 text-[#d4af37]" />
            <span>Secure Student Assessment Registry</span>
          </div>
          <h2 className="font-serif text-3xl md:text-5xl font-black text-slate-900 tracking-tight leading-tight mt-1">
            Student Transcript & Result Portal
          </h2>
          <p className="text-slate-500 text-xs md:text-sm mt-3">
            Parents can insert their ward's unique roll number and corresponding class coordinates to pull up verified digital records from Deolai.
          </p>
        </div>

        {/* Input Parameters Box (Hidden during print) */}
        <div className="bg-white rounded-3xl p-6 md:p-8 shadow-md border border-slate-200 mb-8 print:hidden text-left">
          <form onSubmit={handleSearch} className="grid grid-cols-1 md:grid-cols-12 gap-5 items-end">
            
            {/* Roll Number */}
            <div className="md:col-span-4">
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                1. Roll Number *
              </label>
              <div className="relative">
                <input
                  type="text"
                  required
                  placeholder="e.g. 1011"
                  value={rollNumber}
                  onChange={(e) => setRollNumber(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 text-sm border-2 border-slate-200 rounded-xl focus:outline-none focus:border-[#0e3b2b]"
                />
                <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
              </div>
            </div>

            {/* Select Grade/Class */}
            <div className="md:col-span-4">
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                2. Select Class (Optional)
              </label>
              <select
                value={gradeClass}
                onChange={(e) => setGradeClass(e.target.value)}
                className="w-full px-4 py-3 text-sm border-2 border-slate-200 rounded-xl focus:outline-none focus:border-[#0e3b2b] bg-white text-slate-700"
              >
                <option value="">-- All Classes --</option>
                {availableClasses.map((cls, idx) => (
                  <option key={idx} value={cls}>{cls}</option>
                ))}
                {/* Fallback items */}
                {!availableClasses.includes("Grade 8") && <option value="Grade 8">Grade 8</option>}
                {!availableClasses.includes("Grade 9") && <option value="Grade 9">Grade 9</option>}
              </select>
            </div>

            {/* Select Exam Term */}
            <div className="md:col-span-4">
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                3. Exam Term (Optional)
              </label>
              <select
                value={examTerm}
                onChange={(e) => setExamTerm(e.target.value)}
                className="w-full px-4 py-3 text-sm border-2 border-slate-200 rounded-xl focus:outline-none focus:border-[#0e3b2b] bg-white text-slate-700"
              >
                <option value="">-- All Assessments --</option>
                {availableTerms.map((term, idx) => (
                  <option key={idx} value={term}>{term}</option>
                ))}
                {/* Fallback items */}
                {!availableTerms.includes("First Term Assessment 2026") && (
                  <option value="First Term Assessment 2026">First Term Assessment 2026</option>
                )}
                {!availableTerms.includes("Annual Examination 2026") && (
                  <option value="Annual Examination 2026">Annual Examination 2026</option>
                )}
              </select>
            </div>

            {/* Submit Actions */}
            <div className="md:col-span-12 pt-2 text-right">
              <button
                type="submit"
                className="w-full md:w-auto bg-[#0e3b2b] text-[#f4eedb] px-8 py-3.5 rounded-xl text-xs font-bold uppercase tracking-wider hover:bg-[#0a281d] transition-all shadow-md cursor-pointer"
              >
                DISCOVERY VERIFIED RECORD
              </button>
            </div>
          </form>
        </div>

        {/* TRANSCRIPT RESULTS VIEWER */}
        <AnimatePresence mode="wait">
          {hasSearched && (
            matchedResult ? (
              <motion.div
                key="transcript-card"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                className="bg-white rounded-3xl overflow-hidden shadow-2xl border-2 border-[#d4af37]/30 p-6 md:p-10 relative print:shadow-none print:border-0 print:p-0 text-left"
              >
                
                {/* Print Control Float Trigger (Hidden during print) */}
                <div className="absolute top-6 right-6 print:hidden">
                  <button
                    onClick={handlePrint}
                    className="flex items-center space-x-1 bg-slate-50 border border-slate-200 text-slate-700 hover:text-[#0e3b2b] hover:border-[#0e3b2b] px-4 py-2 rounded-xl text-xs font-semibold shadow-inner transition-all shrink-0"
                  >
                    <Printer className="w-4 h-4 text-[#d4af37]" />
                    <span>Print Transcript</span>
                  </button>
                </div>

                {/* Stately Stamp Watermark */}
                <div className="absolute bottom-20 right-10 opacity-[0.03] select-none pointer-events-none z-0">
                  <GraduationCap className="w-96 h-96 text-[#0e3b2b]" />
                </div>

                {/* TRANSCRIPT CONTENT WRAPPER */}
                <div id="print-area" className="relative z-10 space-y-8">
                  
                  {/* Stately Letterhead Header */}
                  <div className="border-b-4 border-[#0e3b2b] pb-6 flex flex-col md:flex-row justify-between items-center gap-4 text-center md:text-left">
                    <div className="flex items-center space-x-4">
                      {/* Logo Icon */}
                      <div className="bg-[#0e3b2b] text-white p-3 rounded-full border-2 border-[#d4af37] shadow">
                        <GraduationCap className="w-10 h-10" />
                      </div>
                      <div>
                        <h2 className="font-serif text-2xl font-black text-[#0e3b2b] uppercase tracking-tight">
                          YOSU INTERNATIONAL SCHOOL
                        </h2>
                        <p className="text-[10px] text-slate-400 font-mono font-bold uppercase tracking-wider">
                          Elite British Academic Curriculum | Deolai, Swat Pakistan
                        </p>
                        <p className="text-[9px] text-[#d4af37] font-mono leading-none font-semibold mt-0.5">
                          Web Portal Transcript System Verification (d.yosu.edu.pk)
                        </p>
                      </div>
                    </div>
                    {/* Transcript stamp */}
                    <div className="bg-[#d4af37]/10 border border-[#d4af37]/45 text-[#0e3b2b] p-3 rounded-xl max-w-[12rem] text-center shadow-sm">
                      <p className="text-[9px] font-mono font-bold uppercase tracking-widest text-[#d4af37]/90 leading-tight">Verification Stamp</p>
                      <h4 className="font-sans text-xs font-extrabold uppercase mt-0.5 text-teal-950 tracking-wider">CERTIFIED MARKS</h4>
                      <p className="text-[8px] text-slate-400 font-mono mt-0.5">{new Date().toLocaleDateString()}</p>
                    </div>
                  </div>

                  {/* Student Metadata Profile */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-slate-50 p-5 rounded-2xl border border-slate-200">
                    <div className="space-y-2">
                      <p className="text-xs text-slate-400 font-mono">STUDENT NAME:</p>
                      <h3 className="font-serif text-lg font-extrabold text-slate-900 flex items-center">
                        <Award className="w-5 h-5 text-[#d4af37] mr-1.5 shrink-0" />
                        {matchedResult.studentName}
                      </h3>
                      <p className="text-xs text-slate-600 font-mono">
                        ROLL NUMBER: <span className="font-bold text-[#0e3b2b]">{matchedResult.rollNumber}</span>
                      </p>
                    </div>
                    <div className="space-y-2 md:text-right">
                      <p className="text-xs text-slate-400 font-mono">CLASS GRADE:</p>
                      <h3 className="font-serif text-base font-bold text-slate-900">{matchedResult.gradeClass}</h3>
                      <p className="text-xs text-slate-600 font-mono">
                        EXAMINATION TERM: <span className="font-semibold text-slate-900">{matchedResult.examTerm}</span>
                      </p>
                    </div>
                  </div>

                  {/* Subject and Marks Transcript Table */}
                  <div className="space-y-3">
                    <h4 className="font-serif text-sm font-extrabold text-slate-900 flex items-center mb-1">
                      <ChartBar className="w-4 h-4 text-[#d4af37] mr-2" />
                      Subject Performance Indices
                    </h4>
                    <div className="overflow-x-auto rounded-xl border border-slate-200">
                      <table className="w-full text-left border-collapse text-xs md:text-sm">
                        <thead>
                          <tr className="bg-[#0e3b2b] text-white">
                            <th className="py-2.5 px-4 font-serif">Subject / Curriculum Area</th>
                            <th className="py-2.5 px-4 font-mono text-center">Score</th>
                            <th className="py-2.5 px-4 font-mono text-center">Possible Max</th>
                            <th className="py-2.5 px-4 font-mono text-right" style={{ width: "35%" }}>Percentage & Gauge</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                          {matchedResult.marks.map((sub: any, idx: number) => {
                            const pct = getPercentage(sub.scored, sub.total);
                            return (
                              <tr key={idx} className="hover:bg-slate-50 transition-colors">
                                <td className="py-3 px-4 font-semibold text-slate-800">{sub.subjectName}</td>
                                <td className="py-3 px-4 font-mono text-center text-[#0e3b2b] font-bold">{sub.scored}</td>
                                <td className="py-3 px-4 font-mono text-center text-slate-400">{sub.total}</td>
                                <td className="py-3 px-4 text-right">
                                  <div className="flex items-center justify-end space-x-2">
                                    <span className="font-mono text-[11px] font-bold text-slate-700">{pct}%</span>
                                    <div className="w-20 bg-slate-100 rounded-full h-2 overflow-hidden border border-slate-200">
                                      <div 
                                        className={`h-full rounded-full ${
                                          pct >= 85 ? "bg-emerald-500" : pct >= 65 ? "bg-teal-500" : pct >= 45 ? "bg-amber-500" : "bg-red-500"
                                        }`}
                                        style={{ width: `${pct}%` }}
                                      ></div>
                                    </div>
                                  </div>
                                </td>
                              </tr>
                            );
                          })}
                        </tbody>
                      </table>
                    </div>
                  </div>

                  {/* Aggregates Summary */}
                  <div className="border-t-2 border-slate-200 pt-5 grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                    
                    {/* Progress Gauge radial metric */}
                    <div className="md:col-span-4 flex items-center space-x-4">
                      <div className="relative w-16 h-16 bg-[#0e3b2b] text-white rounded-full flex flex-col justify-center items-center shadow border-2 border-[#d4af37]">
                        <span className="text-xs font-bold leading-none font-mono">{aggregatePercentage}%</span>
                        <span className="text-[7px] uppercase font-semibold text-[#d4af37] leading-none mt-1">Average</span>
                      </div>
                      <div className="space-y-1">
                        <p className="text-[10px] text-slate-400 font-mono">AGGREGATE RESULTS:</p>
                        <h4 className="font-mono text-[#0e3b2b] font-black text-sm">
                          {totalScored} / {totalPossible} MARKS
                        </h4>
                      </div>
                    </div>

                    {/* Status Stamp */}
                    <div className="md:col-span-4 text-center md:text-right">
                      <div className="inline-block p-4 rounded-2xl border-4 text-center">
                        {matchedResult.status === "Pass" ? (
                          <div className="border-emerald-600 text-emerald-700 flex items-center space-x-2 px-4 py-1.5 rounded-xl bg-emerald-50 text-base font-serif font-black uppercase tracking-wider shadow-sm">
                            <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                            <span>COMPLETED / PASS</span>
                          </div>
                        ) : (
                          <div className="border-red-600 text-red-700 flex items-center space-x-2 px-4 py-1.5 rounded-xl bg-red-50 text-base font-serif font-black uppercase tracking-wider shadow-sm">
                            <XCircle className="w-5 h-5 text-red-600" />
                            <span>RE-ASSESSMENT / FAIL</span>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Registrar Sign and Stamp */}
                    <div className="md:col-span-4 flex flex-col justify-end items-center md:items-end pt-4 md:pt-0">
                      <div className="border-b border-slate-400 w-36 text-center pb-1">
                        {/* Mock Signature */}
                        <span className="font-serif italic text-[#0e3b2b] font-bold text-xs">M. Ali Siddiqui</span>
                      </div>
                      <p className="text-[9px] text-slate-400 font-mono mt-1 text-center md:text-right uppercase tracking-wider">
                        Office Principal & Registrar<br />Yosu School, Swat
                      </p>
                    </div>

                  </div>

                  {/* Remarks */}
                  <div className="bg-slate-50 rounded-xl p-4 border border-slate-200 mt-4">
                    <h5 className="text-[10px] text-slate-400 font-mono uppercase font-bold mb-1">Administrative Remarks & Pastoral Logs:</h5>
                    <p className="text-slate-700 text-xs leading-relaxed italic">
                      "{matchedResult.remarks}"
                    </p>
                  </div>

                </div>
              </motion.div>
            ) : (
              <motion.div
                key="not-found"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white rounded-3xl p-10 border border-slate-200 text-center shadow-lg"
              >
                <AlertTriangle className="w-12 h-12 text-[#d4af37] mx-auto mb-3" />
                <h3 className="font-serif text-lg font-bold text-slate-800">Transcript Not Located</h3>
                <p className="text-slate-400 text-xs max-w-sm mx-auto mt-1">
                  We could not find any verifies record for **Roll No. {rollNumber}** matching your parameters. Check your roll number, or reach the administrate offices directly.
                </p>
              </motion.div>
            )
          )}
        </AnimatePresence>
      </div>

      {/* Styled inline keyframes for elegant print layout styling */}
      <style>{`
        @media print {
          body * {
            visibility: hidden;
          }
          #print-area, #print-area * {
            visibility: visible;
          }
          #print-area {
            position: absolute;
            left: 0;
            top: 0;
            width: 100%;
          }
          .print\\:hidden {
            display: none !important;
          }
          .print\\:py-0 {
            padding-top: 0 !important;
            padding-bottom: 0 !important;
          }
          .print\\:px-0 {
            padding-left: 0 !important;
            padding-right: 0 !important;
          }
        }
      `}</style>
    </div>
  );
};
