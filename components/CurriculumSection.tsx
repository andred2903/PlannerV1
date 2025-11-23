
import React, { useState } from 'react';
import { Strand, Selection, YearLevel } from '../types';
import { Trash2, Check, ChevronDown, ChevronRight } from 'lucide-react';

interface CurriculumSectionProps {
  strand: Strand;
  yearLevel: YearLevel;
  selections: Selection[];
  setSelections: React.Dispatch<React.SetStateAction<Selection[]>>;
  colorShade: 'red' | 'dark-red';
}

export const CurriculumSection: React.FC<CurriculumSectionProps> = ({
  strand,
  yearLevel,
  selections,
  setSelections,
  colorShade
}) => {
  const [activeSubStrandId, setActiveSubStrandId] = useState<string>('');

  // Define color classes based on shade
  const theme = {
    red: {
      headerText: 'text-red-700',
      buttonBg: 'bg-red-600 hover:bg-red-700',
      subStrandIcon: 'text-red-400',
      subStrandHover: 'hover:bg-red-50',
      knowledgeTitle: 'text-red-700',
      knowledgeBadge: 'bg-red-600 border-red-600',
      knowledgeSelectedBg: 'bg-red-50 border-red-200 text-red-900',
      practicesTitle: 'text-red-800',
      practicesBadge: 'bg-red-800 border-red-800',
      practicesSelectedBg: 'bg-red-50 border-red-200 text-red-900',
    },
    'dark-red': {
      headerText: 'text-red-900',
      buttonBg: 'bg-red-900 hover:bg-black',
      subStrandIcon: 'text-red-800',
      subStrandHover: 'hover:bg-red-50',
      knowledgeTitle: 'text-red-900',
      knowledgeBadge: 'bg-red-900 border-red-900',
      knowledgeSelectedBg: 'bg-red-100 border-red-300 text-red-950',
      practicesTitle: 'text-red-950',
      practicesBadge: 'bg-black border-black',
      practicesSelectedBg: 'bg-red-100 border-red-300 text-red-950',
    }
  }[colorShade];

  const handleAddSubStrand = (subStrandId: string) => {
    if (selections.some((s) => s.subStrandId === subStrandId)) {
      alert("This focus area has already been added.");
      return;
    }

    const newSelection: Selection = {
      id: crypto.randomUUID(),
      strandId: strand.id,
      subStrandId,
      selectedKnowledge: [],
      selectedPractices: [],
    };
    setSelections([...selections, newSelection]);
    setActiveSubStrandId(subStrandId);
  };

  const removeSelection = (id: string) => {
    setSelections(selections.filter((s) => s.id !== id));
    if (activeSubStrandId && !selections.find(s => s.id !== id && s.subStrandId === activeSubStrandId)) {
        setActiveSubStrandId('');
    }
  };

  const toggleItem = (selectionId: string, type: 'knowledge' | 'practices', itemText: string) => {
    setSelections((prev) =>
      prev.map((sel) => {
        if (sel.id !== selectionId) return sel;
        const list = type === 'knowledge' ? sel.selectedKnowledge : sel.selectedPractices;
        const exists = list.includes(itemText);
        const newList = exists
          ? list.filter((i) => i !== itemText)
          : [...list, itemText];
        
        return type === 'knowledge' 
            ? { ...sel, selectedKnowledge: newList } 
            : { ...sel, selectedPractices: newList };
      })
    );
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border border-slate-200 overflow-hidden h-full">
      <div className="bg-white px-6 py-5 border-b border-slate-100 flex justify-between items-center">
        <div>
          <h2 className={`text-xl font-bold ${theme.headerText}`}>{strand.title}</h2>
          <p className="text-sm text-slate-500">Select focus areas to build your unit.</p>
        </div>
        
        <div className="relative group">
            <select 
                className={`appearance-none ${theme.buttonBg} text-white py-2 pl-4 pr-10 rounded-md font-medium text-sm focus:outline-none cursor-pointer transition-colors`}
                value=""
                onChange={(e) => {
                    if(e.target.value) {
                        handleAddSubStrand(e.target.value);
                        e.target.value = "";
                    }
                }}
            >
                <option value="" disabled>+ Add Focus Area</option>
                {strand.subStrands.map(sub => (
                    <option key={sub.id} value={sub.id}>{sub.title}</option>
                ))}
            </select>
            <ChevronDown className="absolute right-3 top-2.5 h-4 w-4 text-white pointer-events-none" />
        </div>
      </div>

      <div className="p-6 bg-slate-50/50 min-h-[300px]">
        {selections.length === 0 ? (
          <div className="text-center py-12 text-slate-400 border-2 border-dashed border-slate-200 rounded-lg">
            No focus areas selected for {strand.title}. <br/>Use the dropdown above to add one.
          </div>
        ) : (
          <div className="space-y-4">
            {selections.map((selection) => {
              const subStrand = strand.subStrands.find((s) => s.id === selection.subStrandId);
              if (!subStrand) return null;

              const content = subStrand.content[yearLevel];
              const isExpanded = activeSubStrandId === subStrand.id;

              return (
                <div key={selection.id} className="border border-slate-200 rounded-lg overflow-hidden bg-white shadow-sm">
                  <div 
                    className={`px-4 py-3 flex justify-between items-center cursor-pointer transition-colors ${theme.subStrandHover}`}
                    onClick={() => setActiveSubStrandId(isExpanded ? '' : subStrand.id)}
                  >
                    <div className="flex items-center gap-3">
                         {isExpanded ? <ChevronDown className={`h-5 w-5 ${theme.subStrandIcon}`} /> : <ChevronRight className={`h-5 w-5 ${theme.subStrandIcon}`} />}
                        <h3 className="font-semibold text-slate-800">{subStrand.title}</h3>
                        <span className="text-xs bg-slate-100 text-slate-500 px-2 py-0.5 rounded-full font-medium border border-slate-200">Year {yearLevel}</span>
                    </div>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        removeSelection(selection.id);
                      }}
                      className="text-slate-300 hover:text-red-600 p-1 rounded hover:bg-red-50 transition-colors"
                      title="Remove this focus area"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>

                  {isExpanded && (
                    <div className="p-5 grid grid-cols-1 md:grid-cols-2 gap-6 border-t border-slate-100 animate-in fade-in slide-in-from-top-2 duration-200">
                      {/* Knowledge Column */}
                      <div>
                        <h4 className={`font-bold ${theme.knowledgeTitle} text-xs uppercase tracking-wider mb-3 flex items-center gap-2`}>
                           <span className={`w-2 h-2 rounded-full ${theme.knowledgeBadge.split(' ')[0]}`}></span>
                           Knowledge
                        </h4>
                        <div className="space-y-2">
                          {content.knowledge.map((item, idx) => {
                             const isSelected = selection.selectedKnowledge.includes(item);
                             return (
                                <div 
                                    key={idx} 
                                    className={`p-3 rounded-md text-sm border cursor-pointer transition-all ${
                                        isSelected 
                                        ? theme.knowledgeSelectedBg 
                                        : 'bg-white border-slate-200 text-slate-600 hover:border-red-200 hover:bg-red-50/30'
                                    }`}
                                    onClick={() => toggleItem(selection.id, 'knowledge', item)}
                                >
                                    <div className="flex items-start gap-3">
                                        <div className={`mt-0.5 w-4 h-4 rounded border flex items-center justify-center shrink-0 transition-colors ${isSelected ? theme.knowledgeBadge : 'border-slate-300'}`}>
                                            {isSelected && <Check className="h-3 w-3 text-white" />}
                                        </div>
                                        <span className="leading-relaxed">{item}</span>
                                    </div>
                                </div>
                             )
                          })}
                        </div>
                      </div>

                      {/* Practices Column */}
                      <div>
                        <h4 className={`font-bold ${theme.practicesTitle} text-xs uppercase tracking-wider mb-3 flex items-center gap-2`}>
                            <span className={`w-2 h-2 rounded-full ${theme.practicesBadge.split(' ')[0]}`}></span>
                            Practices
                        </h4>
                        <div className="space-y-2">
                          {content.practices.map((item, idx) => {
                             const isSelected = selection.selectedPractices.includes(item);
                             return (
                                <div 
                                    key={idx} 
                                    className={`p-3 rounded-md text-sm border cursor-pointer transition-all ${
                                        isSelected 
                                        ? theme.practicesSelectedBg
                                        : 'bg-white border-slate-200 text-slate-600 hover:border-red-200 hover:bg-red-50/30'
                                    }`}
                                    onClick={() => toggleItem(selection.id, 'practices', item)}
                                >
                                    <div className="flex items-start gap-3">
                                        <div className={`mt-0.5 w-4 h-4 rounded border flex items-center justify-center shrink-0 transition-colors ${isSelected ? theme.practicesBadge : 'border-slate-300'}`}>
                                            {isSelected && <Check className="h-3 w-3 text-white" />}
                                        </div>
                                        <span className="leading-relaxed">{item}</span>
                                    </div>
                                </div>
                             )
                          })}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};
