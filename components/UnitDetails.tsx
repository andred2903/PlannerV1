
import React, { useState } from 'react';
import { UnitPlan, YearLevel } from '../types';
import { TEXT_STUDY_OPTIONS } from '../constants';

interface UnitDetailsProps {
  unitPlan: UnitPlan;
  setUnitPlan: React.Dispatch<React.SetStateAction<UnitPlan>>;
}

export const UnitDetails: React.FC<UnitDetailsProps> = ({ unitPlan, setUnitPlan }) => {
  // Determine initial custom mode based on whether the current selection is in the list
  const [isCustomMode, setIsCustomMode] = useState(() => {
    return !!unitPlan.selectedTextStudy && !TEXT_STUDY_OPTIONS.includes(unitPlan.selectedTextStudy);
  });

  const handleSelectChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const value = e.target.value;
    if (value === "Other") {
      setIsCustomMode(true);
      setUnitPlan({ ...unitPlan, selectedTextStudy: "" }); // Clear to allow typing
    } else {
      setIsCustomMode(false);
      setUnitPlan({ ...unitPlan, selectedTextStudy: value });
    }
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-sm border border-slate-200 border-t-4 border-t-red-700">
      <h2 className="text-lg font-semibold text-slate-800 mb-4 border-b border-slate-100 pb-2">
        Unit Overview
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="col-span-1 md:col-span-2">
          <label className="block text-sm font-medium text-slate-700 mb-1">Unit Title</label>
          <input
            type="text"
            className="w-full rounded-md border-slate-300 shadow-sm focus:border-red-700 focus:ring-red-700 p-2 border bg-white"
            value={unitPlan.title}
            onChange={(e) => setUnitPlan({ ...unitPlan, title: e.target.value })}
            placeholder="e.g. Dystopian Futures"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Year Level</label>
          <select
            className="w-full rounded-md border-slate-300 shadow-sm focus:border-red-700 focus:ring-red-700 p-2 border bg-white"
            value={unitPlan.yearLevel}
            onChange={(e) => setUnitPlan({ ...unitPlan, yearLevel: e.target.value as YearLevel })}
          >
            <option value="9">Year 9</option>
            <option value="10">Year 10</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Duration</label>
          <input
            type="text"
            className="w-full rounded-md border-slate-300 shadow-sm focus:border-red-700 focus:ring-red-700 p-2 border bg-white"
            value={unitPlan.duration}
            onChange={(e) => setUnitPlan({ ...unitPlan, duration: e.target.value })}
            placeholder="e.g. 5 Weeks"
          />
        </div>

        <div className="col-span-1 md:col-span-2 lg:col-span-4">
          <label className="block text-sm font-medium text-slate-700 mb-1">Text Study</label>
          <div className="space-y-3">
            <select
              className="w-full rounded-md border-slate-300 shadow-sm focus:border-red-700 focus:ring-red-700 p-2 border bg-white"
              value={isCustomMode ? "Other" : unitPlan.selectedTextStudy}
              onChange={handleSelectChange}
            >
              <option value="" disabled>Select a text study...</option>
              {TEXT_STUDY_OPTIONS.map((text, index) => (
                  <option key={index} value={text}>{text}</option>
              ))}
              <option value="Other">Other (Custom)</option>
            </select>
            
            {isCustomMode && (
              <input
                type="text"
                className="w-full rounded-md border-slate-300 shadow-sm focus:border-red-700 focus:ring-red-700 p-2 border bg-white animate-in fade-in slide-in-from-top-1"
                placeholder="Enter the title of your text study..."
                value={unitPlan.selectedTextStudy}
                onChange={(e) => setUnitPlan({ ...unitPlan, selectedTextStudy: e.target.value })}
                autoFocus
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
