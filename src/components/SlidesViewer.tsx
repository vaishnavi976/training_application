/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { ChevronLeft, ChevronRight, HelpCircle } from "lucide-react";
import { Slide } from "../types";

interface SlidesViewerProps {
  activeSlide: Slide;
  slides: Slide[];
  currentIndex: number;
  onNext: () => void;
  onPrev: () => void;
  onSlideSelect: (idx: number) => void;
}

export default function SlidesViewer({
  activeSlide,
  slides,
  currentIndex,
  onNext,
  onPrev,
  onSlideSelect,
}: SlidesViewerProps) {
  if (!activeSlide) return null;

  return (
    <div className="flex flex-col h-full justify-between bg-slate-900 text-white rounded-xl shadow-md border border-slate-800 p-5 min-h-[360px]" id="slides-viewer">
      {/* Slide Upper Indicator */}
      <div className="flex items-center justify-between border-b border-slate-800 pb-3 mb-4">
        <span className="text-[11px] font-bold text-blue-400 bg-blue-950/60 border border-blue-900/60 px-2.5 py-1 rounded-md uppercase tracking-wider">
          Presentation Deck
        </span>
        <span className="text-xs font-semibold text-slate-400 font-mono">
          Slide {activeSlide.slideNumber} of {slides.length}
        </span>
      </div>

      {/* Slide Body */}
      <div className="flex-1 space-y-4">
        {/* Title */}
        <h3 className="text-base sm:text-lg font-extrabold tracking-tight text-white leading-snug">
          {activeSlide.title}
        </h3>

        {/* Bullet Description list */}
        <ul className="space-y-2 text-slate-300 text-xs sm:text-sm list-inside list-none">
          {activeSlide.bullets.map((b, idx) => (
            <li key={idx} className="flex items-start">
              <span className="text-blue-500 mr-2 font-mono">▸</span>
              <span className="leading-relaxed">{b}</span>
            </li>
          ))}
        </ul>

        {/* Optional Code Snippet or System Architecture Diagram */}
        {activeSlide.diagramText && (
          <div className="mt-4">
            <span className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1.5 font-mono">
              Terminal Code / Structural Diagram
            </span>
            <pre className="bg-slate-950/80 p-3 rounded-lg text-[11px] leading-relaxed text-slate-300 overflow-x-auto font-mono border border-slate-800 shadow-inner">
              {activeSlide.diagramText}
            </pre>
          </div>
        )}
      </div>

      {/* Slide Bottom Controls */}
      <div className="mt-6 pt-4 border-t border-slate-800 flex items-center justify-between gap-4">
        {/* Circle Page Indicators */}
        <div className="flex items-center space-x-1.5">
          {slides.map((s, idx) => (
            <button
              key={idx}
              onClick={() => onSlideSelect(idx)}
              className={`h-2.5 rounded-full transition-all duration-350 cursor-pointer ${
                idx === currentIndex ? "w-6 bg-blue-500" : "w-2.5 bg-slate-700 hover:bg-slate-600"
              }`}
              title={`Jump to Page ${idx + 1}`}
            />
          ))}
        </div>

        {/* Prev/Next arrows */}
        <div className="flex items-center space-x-1">
          <button
            onClick={onPrev}
            disabled={currentIndex === 0}
            className={`p-1.5 rounded-lg border border-slate-750 text-slate-400 hover:text-white hover:bg-slate-800 transition-all cursor-pointer ${
              currentIndex === 0 ? "opacity-30 cursor-not-allowed" : ""
            }`}
            title="Previous Slide"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>

          <button
            onClick={onNext}
            disabled={currentIndex === slides.length - 1}
            className={`p-1.5 rounded-lg border border-slate-750 text-slate-400 hover:text-white hover:bg-slate-800 transition-all cursor-pointer ${
              currentIndex === slides.length - 1 ? "opacity-30 cursor-not-allowed" : ""
            }`}
            title="Next Slide"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
