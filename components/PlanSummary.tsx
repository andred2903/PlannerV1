
import React, { useState } from 'react';
import { UnitPlan, Strand } from '../types';
import { Copy, FileText, Check } from 'lucide-react';

interface PlanSummaryProps {
  unitPlan: UnitPlan;
  curriculumData: Strand[];
}

export const PlanSummary: React.FC<PlanSummaryProps> = ({ unitPlan, curriculumData }) => {
  const [copied, setCopied] = useState(false);

  const getSubStrandTitle = (strandId: string, subStrandId: string) => {
    const strand = curriculumData.find((s) => s.id === strandId);
    return strand?.subStrands.find((s) => s.id === subStrandId)?.title || subStrandId;
  };

  const hasSelections = 
    unitPlan.textStudySelections.length > 0 || 
    unitPlan.languageStudySelections.length > 0 ||
    unitPlan.selectedTextStudy ||
    unitPlan.customTextKnowledge.length > 0 ||
    unitPlan.customTextPractices.length > 0 ||
    unitPlan.customLangKnowledge.length > 0 ||
    unitPlan.customLangPractices.length > 0 ||
    unitPlan.formativeAssessment ||
    unitPlan.summativeAssessment;

  if (!hasSelections) return null;

  // --- Export Logic ---

  const generateDocHTML = () => {
    // Inline styles are necessary for Google Docs/Word paste to work correctly
    const styles = {
      h1: "font-size: 24pt; font-family: Arial, sans-serif; color: #b91c1c; font-weight: bold; margin-bottom: 10px;",
      h2: "font-size: 18pt; font-family: Arial, sans-serif; color: #7f1d1d; font-weight: bold; border-bottom: 2px solid #b91c1c; padding-bottom: 5px; margin-top: 20px; margin-bottom: 10px;",
      h3: "font-size: 14pt; font-family: Arial, sans-serif; color: #333333; font-weight: bold; margin-top: 15px; margin-bottom: 5px;",
      h4: "font-size: 11pt; font-family: Arial, sans-serif; color: #b91c1c; font-weight: bold; text-transform: uppercase; margin-bottom: 5px;",
      p: "font-size: 11pt; font-family: Arial, sans-serif; color: #333333; line-height: 1.5;",
      meta: "font-size: 11pt; font-family: Arial, sans-serif; color: #666666; margin-bottom: 20px;",
      table: "width: 100%; border-collapse: collapse; margin-bottom: 15px; font-family: Arial, sans-serif;",
      td: "padding: 10px; vertical-align: top; border: 1px solid #e5e7eb;",
      th: "background-color: #fef2f2; color: #991b1b; padding: 10px; text-align: left; border: 1px solid #fecaca; font-weight: bold;",
      li: "margin-bottom: 5px;"
    };

    let html = `
      <html>
      <head><meta charset='utf-8'></head>
      <body>
        <h1 style="${styles.h1}">${unitPlan.title || "Untitled Unit"}</h1>
        <p style="${styles.meta}">
          <strong>Year Level:</strong> ${unitPlan.yearLevel} | 
          <strong>Duration:</strong> ${unitPlan.duration || "TBD"}
        </p>
        <p style="${styles.p}">
          <strong>Text Study Focus:</strong> ${unitPlan.selectedTextStudy || "Not Selected"}
        </p>

        <h2 style="${styles.h2}">Assessment Methods</h2>
        <table style="${styles.table}">
          <tr>
            <td style="${styles.td} width: 50%;">
              <h4 style="${styles.h4}">Formative</h4>
              <p style="${styles.p}">${(unitPlan.formativeAssessment || "None").replace(/\n/g, '<br>')}</p>
            </td>
            <td style="${styles.td} width: 50%;">
              <h4 style="${styles.h4}">Summative</h4>
              <p style="${styles.p}">${(unitPlan.summativeAssessment || "None").replace(/\n/g, '<br>')}</p>
            </td>
          </tr>
        </table>

        <h2 style="${styles.h2}">Text Studies</h2>
    `;

    // Text Studies Custom
    if (unitPlan.customTextKnowledge.length > 0 || unitPlan.customTextPractices.length > 0) {
      html += `
        <h3 style="${styles.h3}">Key Concepts & Skills</h3>
        <table style="${styles.table}">
          <tr>
            <td style="${styles.td} width: 50%;">
              <div style="${styles.h4}">Knowledge</div>
              <ul>${unitPlan.customTextKnowledge.map(k => `<li style="${styles.li}">${k}</li>`).join('')}</ul>
            </td>
            <td style="${styles.td} width: 50%;">
              <div style="${styles.h4}">Practices</div>
              <ul>${unitPlan.customTextPractices.map(p => `<li style="${styles.li}">${p}</li>`).join('')}</ul>
            </td>
          </tr>
        </table>
      `;
    }

    // Text Studies Curriculum
    if (unitPlan.textStudySelections.length > 0) {
        unitPlan.textStudySelections.forEach(sel => {
            html += `
            <h3 style="${styles.h3}">${getSubStrandTitle(sel.strandId, sel.subStrandId)}</h3>
            <table style="${styles.table}">
                <tr>
                <td style="${styles.td} width: 50%;">
                    <div style="${styles.h4}">Curriculum Knowledge</div>
                    <ul>${sel.selectedKnowledge.map(k => `<li style="${styles.li}">${k}</li>`).join('')}</ul>
                </td>
                <td style="${styles.td} width: 50%;">
                    <div style="${styles.h4}">Curriculum Practices</div>
                    <ul>${sel.selectedPractices.map(p => `<li style="${styles.li}">${p}</li>`).join('')}</ul>
                </td>
                </tr>
            </table>
            `;
        });
    }

    html += `<h2 style="${styles.h2}">Language Studies</h2>`;

    // Language Studies Custom
    if (unitPlan.customLangKnowledge.length > 0 || unitPlan.customLangPractices.length > 0) {
        html += `
          <h3 style="${styles.h3}">Key Concepts & Skills</h3>
          <table style="${styles.table}">
            <tr>
              <td style="${styles.td} width: 50%;">
                <div style="${styles.h4}">Knowledge</div>
                <ul>${unitPlan.customLangKnowledge.map(k => `<li style="${styles.li}">${k}</li>`).join('')}</ul>
              </td>
              <td style="${styles.td} width: 50%;">
                <div style="${styles.h4}">Practices</div>
                <ul>${unitPlan.customLangPractices.map(p => `<li style="${styles.li}">${p}</li>`).join('')}</ul>
              </td>
            </tr>
          </table>
        `;
      }

    // Language Studies Curriculum
    if (unitPlan.languageStudySelections.length > 0) {
        unitPlan.languageStudySelections.forEach(sel => {
            html += `
            <h3 style="${styles.h3}">${getSubStrandTitle(sel.strandId, sel.subStrandId)}</h3>
            <table style="${styles.table}">
                <tr>
                <td style="${styles.td} width: 50%;">
                    <div style="${styles.h4}">Curriculum Knowledge</div>
                    <ul>${sel.selectedKnowledge.map(k => `<li style="${styles.li}">${k}</li>`).join('')}</ul>
                </td>
                <td style="${styles.td} width: 50%;">
                    <div style="${styles.h4}">Curriculum Practices</div>
                    <ul>${sel.selectedPractices.map(p => `<li style="${styles.li}">${p}</li>`).join('')}</ul>
                </td>
                </tr>
            </table>
            `;
        });
    }

    html += `
      <br>
      <p style="font-size: 9pt; color: #999; text-align: center; margin-top: 30px;">
        Generated for Sacred Heart College, Auckland
      </p>
      </body>
      </html>
    `;

    return html;
  };

  const handleCopyToClipboard = async () => {
    const html = generateDocHTML();
    try {
        const blob = new Blob([html], { type: 'text/html' });
        // Also create a plain text version for better compatibility
        const textBlob = new Blob([html.replace(/<[^>]+>/g, '')], { type: 'text/plain' });
        
        await navigator.clipboard.write([
            new ClipboardItem({
                'text/html': blob,
                'text/plain': textBlob
            })
        ]);
        setCopied(true);
        setTimeout(() => setCopied(false), 3000);
        alert("Plan copied to clipboard! Open a new Google Doc and Paste (Ctrl+V).");
    } catch (err) {
        console.error('Failed to copy:', err);
        alert('Failed to copy to clipboard. Please try the Download button instead.');
    }
  };

  const handleDownload = () => {
      const html = generateDocHTML();
      const blob = new Blob([html], { type: 'application/msword' }); // 'application/msword' often triggers word/docs openers better
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `${unitPlan.title || 'Unit_Plan'}.doc`; // .doc extension helps google drive recognize it as a document
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
  };

  return (
    <div className="mt-12 bg-white rounded-lg shadow-lg border border-slate-200 p-8 print:shadow-none print:border-none print:p-0 print:mt-0">
      <div className="flex justify-between items-start mb-8 border-b-4 border-red-800 pb-6 print:pb-4">
        <div>
          <h1 className="text-4xl font-bold text-slate-900 mb-2 tracking-tight">{unitPlan.title || "Untitled Unit"}</h1>
          <div className="flex gap-4 text-slate-600 text-sm font-medium">
            <span className="bg-red-50 text-red-900 px-3 py-1 rounded border border-red-100">Year {unitPlan.yearLevel}</span>
            <span className="bg-slate-100 px-3 py-1 rounded border border-slate-200">{unitPlan.duration || "Duration TBD"}</span>
          </div>
        </div>
        
        <div className="no-print flex gap-3">
            <button 
                onClick={handleDownload}
                className="flex items-center gap-2 bg-slate-100 text-slate-700 px-4 py-2.5 rounded-md hover:bg-slate-200 transition-colors font-medium text-sm"
                title="Download as a file"
            >
                <FileText className="h-4 w-4" />
                Download File
            </button>
            <button 
                onClick={handleCopyToClipboard} 
                className={`flex items-center gap-2 px-5 py-2.5 rounded-md transition-all font-medium shadow-sm text-sm ${
                    copied 
                    ? 'bg-green-600 text-white' 
                    : 'bg-red-800 text-white hover:bg-red-900'
                }`}
                title="Copy content to paste into Google Docs"
            >
                {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                {copied ? "Copied!" : "Copy for Google Docs"}
            </button>
        </div>
      </div>

      <div className="mb-10">
        <h3 className="text-xs font-bold text-red-600 uppercase tracking-widest mb-2">Text Study Focus</h3>
        <p className="text-3xl font-serif text-slate-800 border-l-4 border-red-500 pl-4 py-1">{unitPlan.selectedTextStudy || "Not Selected"}</p>
      </div>

      {(unitPlan.formativeAssessment || unitPlan.summativeAssessment) && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12 print:block">
            <div className="bg-red-50/80 p-6 rounded-lg border border-red-100 print:bg-white print:border-slate-300 print:mb-6 print:break-inside-avoid">
                <h3 className="font-bold text-red-900 mb-3 uppercase text-sm tracking-wide">Formative Assessment</h3>
                <p className="text-sm text-slate-800 whitespace-pre-wrap leading-relaxed">{unitPlan.formativeAssessment || "No formative assessment details provided."}</p>
            </div>
            <div className="bg-slate-50/80 p-6 rounded-lg border border-slate-200 print:bg-white print:border-slate-300 print:mb-6 print:break-inside-avoid">
                <h3 className="font-bold text-slate-900 mb-3 uppercase text-sm tracking-wide">Summative Assessment</h3>
                <p className="text-sm text-slate-800 whitespace-pre-wrap leading-relaxed">{unitPlan.summativeAssessment || "No summative assessment details provided."}</p>
            </div>
        </div>
      )}

      <div className="grid grid-cols-1 gap-16 print:block">
        
        {/* Text Studies Section - RED THEME */}
        <div className="print:mb-10 print:break-inside-avoid">
            <h2 className="text-2xl font-bold text-red-700 border-b-2 border-red-100 pb-2 mb-6">
              Text Studies
            </h2>
            
            {/* Custom Selections */}
            {(unitPlan.customTextKnowledge.length > 0 || unitPlan.customTextPractices.length > 0) && (
                <div className="bg-white p-0 mb-8">
                    <h3 className="font-bold text-slate-800 mb-4 text-lg">Key Concepts & Skills</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {unitPlan.customTextKnowledge.length > 0 && (
                            <div>
                                <h4 className="text-xs font-bold text-red-600 uppercase mb-3 border-b border-red-200 pb-1">Knowledge</h4>
                                <ul className="list-disc list-inside space-y-2 text-sm text-slate-700 marker:text-red-400">
                                    {unitPlan.customTextKnowledge.map((k, i) => <li key={i}>{k}</li>)}
                                </ul>
                            </div>
                        )}
                        {unitPlan.customTextPractices.length > 0 && (
                            <div>
                                <h4 className="text-xs font-bold text-red-800 uppercase mb-3 border-b border-red-200 pb-1">Practices</h4>
                                <ul className="list-disc list-inside space-y-2 text-sm text-slate-700 marker:text-red-600">
                                    {unitPlan.customTextPractices.map((p, i) => <li key={i}>{p}</li>)}
                                </ul>
                            </div>
                        )}
                    </div>
                </div>
            )}

            {/* Curriculum Selections */}
            {unitPlan.textStudySelections.length > 0 ? (
                <div className="space-y-8">
                    {unitPlan.textStudySelections.map(sel => (
                        <div key={sel.id} className="print:break-inside-avoid">
                            <h3 className="font-bold text-slate-800 mb-4 text-lg bg-red-50 p-2 border-l-4 border-red-600 rounded-r">{getSubStrandTitle(sel.strandId, sel.subStrandId)}</h3>
                            
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 px-2">
                                {sel.selectedKnowledge.length > 0 && (
                                    <div>
                                        <h4 className="text-xs font-bold text-red-600 uppercase mb-2">Curriculum Knowledge</h4>
                                        <ul className="list-disc list-inside space-y-2 text-sm text-slate-700 marker:text-red-400">
                                            {sel.selectedKnowledge.map((k, i) => <li key={i}>{k}</li>)}
                                        </ul>
                                    </div>
                                )}
                                {sel.selectedPractices.length > 0 && (
                                    <div>
                                        <h4 className="text-xs font-bold text-red-800 uppercase mb-2">Curriculum Practices</h4>
                                        <ul className="list-disc list-inside space-y-2 text-sm text-slate-700 marker:text-red-600">
                                            {sel.selectedPractices.map((p, i) => <li key={i}>{p}</li>)}
                                        </ul>
                                    </div>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            ) : (
                <p className="text-sm text-slate-400 italic px-4 py-2 bg-slate-50 rounded">No curriculum strands selected for Text Studies.</p>
            )}
        </div>

        {/* Language Studies Section - DARK RED / BLACK THEME */}
        <div className="print:break-before-auto print:break-inside-avoid">
            <h2 className="text-2xl font-bold text-red-900 border-b-2 border-red-900 pb-2 mb-6">
              Language Studies
            </h2>

            {/* Custom Selections */}
            {(unitPlan.customLangKnowledge.length > 0 || unitPlan.customLangPractices.length > 0) && (
                <div className="bg-white p-0 mb-8">
                    <h3 className="font-bold text-slate-800 mb-4 text-lg">Key Concepts & Skills</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {unitPlan.customLangKnowledge.length > 0 && (
                            <div>
                                <h4 className="text-xs font-bold text-red-900 uppercase mb-3 border-b border-red-900 pb-1">Knowledge</h4>
                                <ul className="list-disc list-inside space-y-2 text-sm text-slate-700 marker:text-red-800">
                                    {unitPlan.customLangKnowledge.map((k, i) => <li key={i}>{k}</li>)}
                                </ul>
                            </div>
                        )}
                        {unitPlan.customLangPractices.length > 0 && (
                            <div>
                                <h4 className="text-xs font-bold text-slate-900 uppercase mb-3 border-b border-slate-900 pb-1">Practices</h4>
                                <ul className="list-disc list-inside space-y-2 text-sm text-slate-700 marker:text-black">
                                    {unitPlan.customLangPractices.map((p, i) => <li key={i}>{p}</li>)}
                                </ul>
                            </div>
                        )}
                    </div>
                </div>
            )}

            {/* Curriculum Selections */}
            {unitPlan.languageStudySelections.length > 0 ? (
                <div className="space-y-8">
                    {unitPlan.languageStudySelections.map(sel => (
                        <div key={sel.id} className="print:break-inside-avoid">
                            <h3 className="font-bold text-slate-800 mb-4 text-lg bg-slate-100 p-2 border-l-4 border-red-900 rounded-r">{getSubStrandTitle(sel.strandId, sel.subStrandId)}</h3>
                            
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 px-2">
                                {sel.selectedKnowledge.length > 0 && (
                                    <div>
                                        <h4 className="text-xs font-bold text-red-900 uppercase mb-2">Curriculum Knowledge</h4>
                                        <ul className="list-disc list-inside space-y-2 text-sm text-slate-700 marker:text-red-900">
                                            {sel.selectedKnowledge.map((k, i) => <li key={i}>{k}</li>)}
                                        </ul>
                                    </div>
                                )}
                                {sel.selectedPractices.length > 0 && (
                                    <div>
                                        <h4 className="text-xs font-bold text-slate-900 uppercase mb-2">Curriculum Practices</h4>
                                        <ul className="list-disc list-inside space-y-2 text-sm text-slate-700 marker:text-black">
                                            {sel.selectedPractices.map((p, i) => <li key={i}>{p}</li>)}
                                        </ul>
                                    </div>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            ) : (
                <p className="text-sm text-slate-400 italic px-4 py-2 bg-slate-50 rounded">No curriculum strands selected for Language Studies.</p>
            )}
        </div>
      </div>

      <div className="mt-12 pt-8 border-t border-slate-200 text-center text-xs text-slate-400 flex flex-col gap-1">
        <p>Generated based on the New Zealand English Curriculum (Years 9-10), October 2025.</p>
        <p>© {new Date().getFullYear()} Sacred Heart College, Auckland.</p>
      </div>
    </div>
  );
};
