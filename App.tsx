
import React, { useState } from 'react';
import { UnitPlan } from './types';
import { CURRICULUM_DATA } from './constants';
import { UnitDetails } from './components/UnitDetails';
import { AssessmentSection } from './components/AssessmentSection';
import { CurriculumSection } from './components/CurriculumSection';
import { PlanSummary } from './components/PlanSummary';

const App: React.FC = () => {
  const [unitPlan, setUnitPlan] = useState<UnitPlan>({
    title: '',
    yearLevel: '9',
    duration: '',
    selectedTextStudy: '',
    textStudySelections: [],
    languageStudySelections: [],
    customTextKnowledge: [],
    customTextPractices: [],
    customLangKnowledge: [],
    customLangPractices: [],
    formativeAssessment: '',
    summativeAssessment: '',
  });

  return (
    <div className="min-h-screen bg-white pb-20 font-sans text-slate-900">
      {/* Header */}
      <header className="bg-red-700 text-white shadow-md no-print border-b-4 border-red-900">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center gap-6">
          <div className="bg-white p-2 rounded-full shadow-md border-2 border-red-100">
            {/* Updated Logo */}
            <img 
                src="https://upload.wikimedia.org/wikipedia/en/1/13/Sacred_Heart_College%2C_Auckland_logo.png" 
                alt="Sacred Heart College Logo" 
                className="h-16 w-auto"
            />
          </div>
          <div>
            <h1 className="text-3xl font-bold tracking-tight">English Curriculum Planner</h1>
            <p className="text-red-100 text-sm font-medium tracking-wide">Years 9 & 10 (2026 Syllabus)</p>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-8">
        
        {/* Config Section */}
        <div className="no-print space-y-8">
            <UnitDetails unitPlan={unitPlan} setUnitPlan={setUnitPlan} />
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Text Studies Column - Primary Red */}
              <CurriculumSection 
                  strand={CURRICULUM_DATA[0]} 
                  yearLevel={unitPlan.yearLevel}
                  selections={unitPlan.textStudySelections}
                  colorShade="red"
                  setSelections={(newSelections) => {
                      if (typeof newSelections === 'function') {
                          setUnitPlan(prev => ({ ...prev, textStudySelections: newSelections(prev.textStudySelections) }));
                      } else {
                          setUnitPlan(prev => ({ ...prev, textStudySelections: newSelections }));
                      }
                  }}
              />

              {/* Language Studies Column - Darker Red */}
              <CurriculumSection 
                  strand={CURRICULUM_DATA[1]} 
                  yearLevel={unitPlan.yearLevel}
                  selections={unitPlan.languageStudySelections}
                  colorShade="dark-red"
                  setSelections={(newSelections) => {
                      if (typeof newSelections === 'function') {
                          setUnitPlan(prev => ({ ...prev, languageStudySelections: newSelections(prev.languageStudySelections) }));
                      } else {
                          setUnitPlan(prev => ({ ...prev, languageStudySelections: newSelections }));
                      }
                  }}
              />
            </div>

            {/* Assessment Section */}
            <AssessmentSection unitPlan={unitPlan} setUnitPlan={setUnitPlan} />
        </div>

        {/* Live Preview / Print View */}
        <PlanSummary unitPlan={unitPlan} curriculumData={CURRICULUM_DATA} />

      </main>
    </div>
  );
};

export default App;
