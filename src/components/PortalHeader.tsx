/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { Award, RotateCcw, BookOpen, Layers } from "lucide-react";

interface PortalHeaderProps {
  progressPercent: number;
  onReset: () => void;
}

export default function PortalHeader({ progressPercent, onReset }: PortalHeaderProps) {
  return (
    <header className="bg-white border-b border-blue-100 shadow-sm sticky top-0 z-30" id="portal-header">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo Brand */}
          <div className="flex items-center space-x-3">
            <div className="bg-blue-600 text-white p-2.5 rounded-lg flex items-center justify-center shadow-md shadow-blue-200">
              <Award className="h-5 w-5" />
            </div>
            <div>
              <span className="text-xs font-semibold tracking-wider text-blue-600 uppercase">Enterprise LMS</span>
              <h1 className="text-lg sm:text-xl font-bold text-slate-800 tracking-tight leading-tight">
                AI Mentorship Program and Training Portal
              </h1>
            </div>
          </div>

          {/* Right Header Controls */}
          <div className="flex items-center space-x-4">
            <div className="hidden md:flex items-center space-x-2 text-xs text-slate-500 font-medium">
              <Layers className="h-4 w-4 text-blue-500" />
              <span>Progress: <strong>{progressPercent}%</strong> Complete</span>
            </div>

            <button
              id="reset-db-btn"
              onClick={onReset}
              className="inline-flex items-center px-3 py-1.5 border border-slate-200 text-xs font-semibold rounded-lg text-slate-600 bg-white hover:bg-slate-50 hover:text-blue-600 transition-all cursor-pointer focus:outline-none focus:ring-2 focus:ring-blue-500"
              title="Reset state to initial seed data"
            >
              <RotateCcw className="h-3.5 w-3.5 mr-1.5" />
              Reset Workspace
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
