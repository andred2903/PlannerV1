import React from 'react';
import { UnitPlan } from '../types';
import { 
    TEXT_KNOWLEDGE_OPTIONS, 
    TEXT_PRACTICES_OPTIONS, 
    LANG_KNOWLEDGE_OPTIONS, 
    LANG_PRACTICES_OPTIONS 
} from '../constants';
import { ChevronDown, X } from 'lucide-react';

interface PlanningDropdownsProps {
  unitPlan: UnitPlan;
  setUnitPlan: React.Dispatch<React.SetStateAction<UnitPlan>>;
}

const MultiSelectDropdown: React.FC<{
  label: string;
  options: string[];
  selected: string[];
  onChange: (selected: string[]) => void;
  color: 'blue' | 'indigo' | 'emerald' | 'purple';
}> = ({ label, options, selected, onChange, color }) => {
  const [isOpen, setIsOpen] = React.useState(false);
  const containerRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const toggleOption = (option: string) => {
    if (selected.includes(option)) {
      onChange(selected.filter(item => item !== option));
    } else {
      onChange([...selected, option]);
    }
  };

  const bgColors = {
      blue: 'bg-blue-600 hover:bg-blue-700',
      indigo: 'bg-indigo-600 hover:bg-indigo-700',
      emerald: 'bg-emerald-600 hover:bg-emerald-700',
      purple: 'bg-purple-600 hover:bg-purple-700',
  };

  return (
    <div className="relative mb-6" ref={containerRef}>
      <label className="block text-sm font-semibold text-slate-700 mb-2">{label}</label>
      
      {/* Dropdown Button */}
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className={`w-full text-left px-4 py-2.5 rounded-lg shadow-sm flex justify-between items-center transition-colors text-white ${bgColors[color]}`}
      >
        <span className="font-medium">
          {selected.length === 0 ? `Select ${label}...` : `${selected.length} items selected`}
        </span>
        <ChevronDown className={`h-4 w-4 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      {/* Dropdown Menu */}
      {isOpen && (
        <div className="absolute z-10 w-full mt-1 bg-white border border-slate-200 rounded-lg shadow-xl max-h-60 overflow-y-auto">
          {options.map((option, idx) => (
            <div
              key={idx}
              onClick={() => toggleOption(option)}
              className={`px-4 py-2 cursor-pointer text-sm flex items-center justify-between hover:bg-slate-50 ${
                selected.includes(option) ? 'bg-blue-50 text-blue-900 font-medium' : 'text-slate-700'
              }`}
            >
              <span>{option}</span>
              {selected.includes(option) && <span className="text-blue-600">✓</span>}
            </div>
          ))}
        </div>
      )}

      {/* Selected Items Tags */}
      {selected.length > 0 && (
        <div className="flex flex-wrap gap-2 mt-3">
          {selected.map((item, idx) => (
            <span 
                key={idx} 
                className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium bg-slate-800 text-white"
            >
              {item}
              <button onClick={() => toggleOption(item)} className="hover:text-slate-300">
                <X className="h-3 w-3" />
              </button>
            </span>
          ))}
        </div>
      )}
    </div>
  );
};

export const PlanningDropdowns: React.FC<PlanningDropdownsProps> = ({ unitPlan, setUnitPlan }) => {
  return (
    <div className="bg-white p-6 rounded-lg shadow-sm border border-slate-200 mb-8">
      <h2 className="text-xl font-bold text-slate-800 mb-6 pb-4 border-b border-slate-100">
        Unit Content Selection
      </h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-6">
        <div>
            <h3 className="font-bold text-slate-500 uppercase tracking-wider text-sm mb-4">Text Studies Focus</h3>
            <MultiSelectDropdown 
                label="Knowledge" 
                options={TEXT_KNOWLEDGE_OPTIONS}
                selected={unitPlan.customTextKnowledge}
                onChange={(val) => setUnitPlan({...unitPlan, customTextKnowledge: val})}
                color="blue"
            />
            <MultiSelectDropdown 
                label="Practices" 
                options={TEXT_PRACTICES_OPTIONS}
                selected={unitPlan.customTextPractices}
                onChange={(val) => setUnitPlan({...unitPlan, customTextPractices: val})}
                color="indigo"
            />
        </div>
        
        <div className="md:border-l md:border-slate-100 md:pl-12">
            <h3 className="font-bold text-slate-500 uppercase tracking-wider text-sm mb-4">Language Studies Focus</h3>
            <MultiSelectDropdown 
                label="Knowledge" 
                options={LANG_KNOWLEDGE_OPTIONS}
                selected={unitPlan.customLangKnowledge}
                onChange={(val) => setUnitPlan({...unitPlan, customLangKnowledge: val})}
                color="emerald"
            />
            <MultiSelectDropdown 
                label="Practices" 
                options={LANG_PRACTICES_OPTIONS}
                selected={unitPlan.customLangPractices}
                onChange={(val) => setUnitPlan({...unitPlan, customLangPractices: val})}
                color="purple"
            />
        </div>
      </div>
    </div>
  );
};
