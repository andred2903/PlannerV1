
import React, { useMemo } from 'react';
import { UnitPlan } from '../types';
import { Lightbulb, Plus } from 'lucide-react';

interface AssessmentSectionProps {
  unitPlan: UnitPlan;
  setUnitPlan: React.Dispatch<React.SetStateAction<UnitPlan>>;
}

export const AssessmentSection: React.FC<AssessmentSectionProps> = ({ unitPlan, setUnitPlan }) => {
  
  // Logic to generate suggestions based on selections
  const suggestions = useMemo(() => {
    const formative: string[] = [];
    const summative: string[] = [];

    const add = (type: 'formative' | 'summative', item: string) => {
      const list = type === 'formative' ? formative : summative;
      if (!list.includes(item)) list.push(item);
    };

    // 1. Text Study Title Based Suggestions
    const textTitle = (unitPlan.selectedTextStudy || "").toLowerCase();
    
    if (textTitle.includes('shakespeare') || textTitle.includes('play') || textTitle.includes('drama')) {
      add('formative', 'Performance of a key scene in groups');
      add('formative', 'Director\'s notes for a specific act');
      add('summative', 'Oral presentation analysing dramatic techniques');
    }
    if (textTitle.includes('novel') || textTitle.includes('fiction')) {
      add('formative', 'Character profile or diary entry');
      add('formative', 'Chapter summary and prediction');
      add('summative', 'Literary essay on theme or characterisation');
    }
    if (textTitle.includes('film')) {
      add('formative', 'Storyboard of a sequence');
      add('formative', 'Analysis of a single frame (camera, lighting)');
      add('summative', 'Visual essay or film review');
    }
    if (textTitle.includes('poetry')) {
      add('formative', 'Annotation of a selected poem');
      add('formative', 'Recital of a poem');
      add('summative', 'Comparative essay of two poems');
    }

    // 2. Curriculum Selections Based Suggestions
    
    // --- Text Studies ---
    unitPlan.textStudySelections.forEach(sel => {
        if (sel.subStrandId === 'features-of-text') {
            add('formative', 'Annotated text identifying features');
            add('summative', 'Essay analysing how features create meaning');
        }
        if (sel.subStrandId === 'context-and-purpose') {
            add('formative', 'Research poster on historical context');
            add('summative', 'Presentation on how context shapes the text');
        }
        if (sel.subStrandId === 'interpretations-connections') {
            add('formative', 'Group discussion on different interpretations');
            add('summative', 'Personal response essay connecting text to self/world');
        }
        if (sel.subStrandId === 'response-to-texts') {
            add('formative', 'Reading log / Journal entries');
            add('summative', 'Creative transformation of a text scene');
        }
    });

    // --- Language Studies ---
    unitPlan.languageStudySelections.forEach(sel => {
        if (sel.subStrandId === 'audience-purpose') {
            add('formative', 'Planning outline and audience profile');
            add('summative', 'Published writing piece for a specific audience');
        }
        if (sel.subStrandId === 'discursive-texts') {
            add('formative', 'Drafting a balanced argument');
            add('summative', 'Discursive essay exploring an issue');
        }
        if (sel.subStrandId === 'persuasive-texts') {
            add('formative', 'Analysis of rhetorical devices in a speech');
            add('summative', 'Formal speech or Opinion Editorial');
        }
        if (sel.subStrandId === 'literary-essays') {
            add('formative', 'Thesis statement workshop');
            add('formative', 'Paragraph drafting (PEEL structure)');
            add('summative', 'Formal Literary Essay');
        }
        if (sel.subStrandId === 'oral-communication') {
            add('formative', 'Impromptu speech activity');
            add('summative', 'Seminar or Debate');
        }
    });

    // Defaults if empty
    if (formative.length === 0) add('formative', 'Quizzes on key concepts');
    if (summative.length === 0) add('summative', 'Final Project or Test');

    return { formative, summative };
  }, [unitPlan.selectedTextStudy, unitPlan.textStudySelections, unitPlan.languageStudySelections]);

  const handleAddSuggestion = (type: 'formative' | 'summative', text: string) => {
      if (type === 'formative') {
          const current = unitPlan.formativeAssessment;
          const newValue = current ? `${current}\n- ${text}` : `- ${text}`;
          setUnitPlan({ ...unitPlan, formativeAssessment: newValue });
      } else {
          const current = unitPlan.summativeAssessment;
          const newValue = current ? `${current}\n- ${text}` : `- ${text}`;
          setUnitPlan({ ...unitPlan, summativeAssessment: newValue });
      }
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-sm border border-slate-200 mb-8 border-t-4 border-t-red-700">
      <div className="flex items-center justify-between border-b border-slate-100 pb-2 mb-6">
        <h2 className="text-xl font-bold text-slate-800">
            Assessment Methods
        </h2>
        <div className="flex items-center gap-2 text-sm text-slate-600 bg-slate-50 px-3 py-1 rounded-full border border-slate-100">
            <Lightbulb className="h-4 w-4 text-red-600" />
            <span>Suggestions based on your selections</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        
        {/* Formative Column */}
        <div className="flex flex-col h-full">
          <label className="block text-sm font-bold text-slate-700 mb-2">Formative Assessment</label>
          <div className="flex-grow flex flex-col">
            <textarea
                className="w-full rounded-md border-slate-300 shadow-sm focus:border-red-600 focus:ring-red-600 p-3 border bg-white min-h-[120px]"
                placeholder="Describe ongoing assessment activities..."
                value={unitPlan.formativeAssessment}
                onChange={(e) => setUnitPlan({ ...unitPlan, formativeAssessment: e.target.value })}
            />
            
            {/* Suggestions Area */}
            <div className="mt-4">
                <p className="text-xs font-semibold text-slate-400 uppercase tracking-wide mb-2">Click to add suggestion:</p>
                <div className="flex flex-wrap gap-2">
                    {suggestions.formative.map((sug, idx) => (
                        <button
                            key={idx}
                            onClick={() => handleAddSuggestion('formative', sug)}
                            className="inline-flex items-center gap-1 text-xs bg-slate-50 hover:bg-red-50 text-slate-700 hover:text-red-700 px-2 py-1 rounded border border-slate-200 transition-colors text-left"
                        >
                            <Plus className="h-3 w-3" />
                            {sug}
                        </button>
                    ))}
                </div>
            </div>
          </div>
        </div>

        {/* Summative Column */}
        <div className="flex flex-col h-full">
          <label className="block text-sm font-bold text-slate-700 mb-2">Summative Assessment</label>
          <div className="flex-grow flex flex-col">
            <textarea
                className="w-full rounded-md border-slate-300 shadow-sm focus:border-red-600 focus:ring-red-600 p-3 border bg-white min-h-[120px]"
                placeholder="Describe final assessment tasks..."
                value={unitPlan.summativeAssessment}
                onChange={(e) => setUnitPlan({ ...unitPlan, summativeAssessment: e.target.value })}
            />
            
            {/* Suggestions Area */}
            <div className="mt-4">
                <p className="text-xs font-semibold text-slate-400 uppercase tracking-wide mb-2">Click to add suggestion:</p>
                <div className="flex flex-wrap gap-2">
                    {suggestions.summative.map((sug, idx) => (
                        <button
                            key={idx}
                            onClick={() => handleAddSuggestion('summative', sug)}
                            className="inline-flex items-center gap-1 text-xs bg-slate-50 hover:bg-slate-100 text-slate-700 hover:text-slate-900 px-2 py-1 rounded border border-slate-200 transition-colors text-left"
                        >
                            <Plus className="h-3 w-3" />
                            {sug}
                        </button>
                    ))}
                </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};
