/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { BookOpen, CheckCircle, Play, ChevronRight, Clock, FileText } from "lucide-react";
import { Module, Training } from "../types";

interface PortalFiltersProps {
  modules: Module[];
  selectedModuleId: number;
  selectedTrainingId: string;
  completedTrainingIds: string[];
  onModuleSelect: (id: number) => void;
  onTrainingSelect: (id: string) => void;
}

export default function PortalFilters({
  modules,
  selectedModuleId,
  selectedTrainingId,
  completedTrainingIds,
  onModuleSelect,
  onTrainingSelect,
}: PortalFiltersProps) {
  const currentModule = modules.find((m) => m.id === selectedModuleId);

  return (
    <div className="bg-white rounded-xl border border-blue-100 p-5 shadow-sm space-y-4" id="portal-filters">
      {/* Module Selector Top bar */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <label htmlFor="module-dropdown" className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">
            Choose Course Curriculum Module
          </label>
          <div className="relative inline-block w-full sm:w-80">
            <select
              id="module-dropdown"
              value={selectedModuleId}
              onChange={(e) => onModuleSelect(Number(e.target.value))}
              className="block w-full pl-3 pr-10 py-2 text-sm font-semibold text-slate-700 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all cursor-pointer"
            >
              {modules.map((m) => (
                <option key={m.id} value={m.id}>
                  Module {m.id}: {m.title}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Short info */}
        <div className="text-right sm:text-left self-start sm:self-center">
          <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-blue-50 text-blue-700">
            <BookOpen className="w-3.5 h-3.5 mr-1" />
            {currentModule ? `${currentModule.trainings.length} Lessons Available` : ""}
          </span>
        </div>
      </div>

      {/* Module Description */}
      {currentModule && (
        <div className="bg-slate-50 p-3 rounded-lg border border-slate-100">
          <p className="text-xs text-slate-600 font-medium">
            <span className="text-blue-600 font-bold uppercase tracking-wider mr-1">Focus:</span>
            {currentModule.description}
          </p>
        </div>
      )}

      {/* Grid of Trainings in Module */}
      <div className="space-y-2">
        <span className="block text-xs font-semibold text-slate-500 uppercase tracking-wider">
          Syllabus Training Lessons
        </span>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {currentModule?.trainings.map((t) => {
            const isActive = t.id === selectedTrainingId;
            const isCompleted = completedTrainingIds.includes(t.id);

            return (
              <button
                key={t.id}
                id={`training-card-${t.id}`}
                onClick={() => onTrainingSelect(t.id)}
                className={`flex items-start text-left p-3.5 rounded-xl border text-sm transition-all duration-200 cursor-pointer w-full group ${
                  isActive
                    ? "bg-blue-50/70 border-blue-400 shadow-sm ring-1 ring-blue-400"
                    : "bg-white border-slate-200 hover:border-blue-300 hover:bg-slate-50/50"
                }`}
              >
                {/* Visual state indicator */}
                <div className="mr-3 mt-0.5">
                  {isCompleted ? (
                    <div className="bg-emerald-100 text-emerald-600 p-1.5 rounded-full" title="Completed">
                      <CheckCircle className="h-4 w-4" />
                    </div>
                  ) : (
                    <div className={`p-1.5 rounded-full ${isActive ? "bg-blue-600 text-white" : "bg-slate-100 text-slate-400 group-hover:bg-blue-100 group-hover:text-blue-600"}`}>
                      {isActive ? <Play className="h-4 w-4 fill-white" /> : <ChevronRight className="h-4 w-4" />}
                    </div>
                  )}
                </div>

                {/* Training metadata */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <span className={`font-bold block truncate leading-tight ${isActive ? "text-blue-900" : "text-slate-800"}`}>
                      {t.title}
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 line-clamp-1 mt-1 font-medium">{t.description}</p>
                  <div className="flex items-center space-x-3 mt-2 text-slate-400">
                    <span className="inline-flex items-center text-[11px] font-semibold">
                      <Clock className="w-3 h-3 mr-1 text-slate-400" />
                      {t.duration}
                    </span>
                    <span className="inline-flex items-center text-[11px] font-semibold">
                      <FileText className="w-3 h-3 mr-1 text-slate-400" />
                      {t.slides.length} Slides
                    </span>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
