/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { CheckCircle2, Award, Clock, BookOpen } from "lucide-react";
import { Module } from "../types";

interface PortalStatsProps {
  completedCount: number;
  totalTrainings: number;
  percentage: number;
}

export default function PortalStats({ completedCount, totalTrainings, percentage }: PortalStatsProps) {
  return (
    <div className="bg-white rounded-xl border border-blue-100 p-5 shadow-sm" id="portal-stats">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 items-center">
        {/* Progress Bar Column */}
        <div className="md:col-span-2">
          <div className="flex justify-between items-center mb-2">
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Overall Training Completion</span>
            <span className="text-sm font-bold text-blue-600">{percentage}%</span>
          </div>
          <div className="w-full bg-slate-100 rounded-full h-3.5 relative overflow-hidden">
            <div
              className="bg-blue-600 h-3.5 rounded-full transition-all duration-700 ease-out"
              style={{ width: `${percentage}%` }}
            ></div>
          </div>
          <p className="text-xs text-slate-400 mt-2">
            Complete all modules to graduate with the senior AI Architect cohort.
          </p>
        </div>

        {/* Detailed Count Stat */}
        <div className="flex items-center space-x-3.5 pl-0 md:pl-6 border-l-0 md:border-l border-slate-100">
          <div className="bg-emerald-50 text-emerald-600 p-3 rounded-xl">
            <CheckCircle2 className="h-5 w-5" />
          </div>
          <div>
            <span className="block text-xs font-medium text-slate-400 uppercase">Lessons Completed</span>
            <span className="text-lg font-bold text-slate-800">
              {completedCount} <span className="text-xs font-medium text-slate-400">of {totalTrainings}</span>
            </span>
          </div>
        </div>

        {/* Badge Achieved */}
        <div className="flex items-center space-x-3.5 pl-0 md:pl-6 border-l-0 md:border-l border-slate-100">
          <div className="bg-blue-50 text-blue-600 p-3 rounded-xl">
            <Award className="h-5 w-5" />
          </div>
          <div>
            <span className="block text-xs font-medium text-slate-400 uppercase">Current Status</span>
            <span className="text-sm font-semibold text-slate-700 block">
              {percentage === 100 ? "AI Architect Graduate" : percentage >= 50 ? "Junior Associate" : "AI Novice Student"}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
