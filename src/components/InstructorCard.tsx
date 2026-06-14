/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { Star, Award, ShieldAlert, HeartHandshake } from "lucide-react";
import { Instructor } from "../types";

interface InstructorCardProps {
  instructor: Instructor | null;
}

export default function InstructorCard({ instructor }: InstructorCardProps) {
  if (!instructor) return null;

  return (
    <div className="bg-white rounded-xl border border-blue-100 p-5 shadow-sm" id="instructor-card">
      <div className="flex items-start space-x-4">
        {/* Profile Picture */}
        <img
          src={instructor.avatarUrl}
          alt={instructor.name}
          className="w-16 h-16 rounded-xl object-cover border-2 border-blue-50 bg-slate-100 shadow-sm"
          referrerPolicy="no-referrer"
        />

        {/* Bio Metadata */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
              Assigned Mentor
            </span>
            <div className="flex items-center text-xs font-bold text-amber-500">
              <Star className="h-3 w-3 fill-amber-500 stroke-amber-500 mr-1" />
              <span>{instructor.rating}</span>
            </div>
          </div>

          <h3 className="text-base font-extrabold text-slate-800 tracking-tight leading-tight mt-0.5">
            {instructor.name}
          </h3>

          <p className="text-xs font-semibold text-blue-600 uppercase tracking-wide mt-0.5">
            {instructor.role}
          </p>

          <p className="text-xs text-slate-500 mt-2 leading-relaxed">
            {instructor.bio}
          </p>

          {/* Specialty badging */}
          <div className="mt-3.5 flex flex-wrap gap-1.5">
            {instructor.specialties.map((s, idx) => (
              <span
                key={idx}
                className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-bold bg-slate-100 text-slate-600 uppercase border border-slate-200/60"
              >
                {s}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
