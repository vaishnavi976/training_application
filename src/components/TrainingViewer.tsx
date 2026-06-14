/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { Columns2, Video, FileText, CheckCircle2, ChevronLeft, ChevronRight } from "lucide-react";
import { Training, Slide } from "../types";
import SlidesViewer from "./SlidesViewer";

interface TrainingViewerProps {
  currentTraining: Training | null;
  layoutMode: "side-by-side" | "video" | "slides";
  completedTrainingIds: string[];
  currentSlideIndex: number;
  onLayoutChange: (mode: "side-by-side" | "video" | "slides") => void;
  onToggleProgress: (id: string) => void;
  onNextSlide: () => void;
  onPrevSlide: () => void;
  onSlideSelect: (idx: number) => void;
}

export default function TrainingViewer({
  currentTraining,
  layoutMode,
  completedTrainingIds,
  currentSlideIndex,
  onLayoutChange,
  onToggleProgress,
  onNextSlide,
  onPrevSlide,
  onSlideSelect,
}: TrainingViewerProps) {
  if (!currentTraining) {
    return (
      <div className="bg-white rounded-xl border border-blue-50 p-8 text-center text-slate-400" id="empty-viewer">
        Select a lesson module in the curriculum lists below to begin training.
      </div>
    );
  }

  const isCompleted = completedTrainingIds.includes(currentTraining.id);
  const activeSlide: Slide = currentTraining.slides[currentSlideIndex] || currentTraining.slides[0];

  return (
    <div className="bg-white rounded-xl border border-blue-100 overflow-hidden shadow-sm flex flex-col" id="training-viewer">
      {/* Lesson Header Toolbar */}
      <div className="p-4 bg-slate-50 border-b border-slate-150 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <span className="text-[10px] font-bold text-blue-600 bg-blue-50 px-2 py-0.5 rounded-full uppercase tracking-widest">
            Currently Streaming
          </span>
          <h2 className="text-base font-extrabold text-slate-800 tracking-tight mt-0.5">
            {currentTraining.title}
          </h2>
        </div>

        {/* Playback View Mode Switches */}
        <div className="flex items-center space-x-1 self-start sm:self-center">
          <button
            onClick={() => onLayoutChange("side-by-side")}
            className={`inline-flex items-center space-x-1.5 px-3 py-1.5 text-xs font-semibold rounded-md border cursor-pointer transition-all ${
              layoutMode === "side-by-side"
                ? "bg-blue-600 border-blue-600 text-white shadow-sm"
                : "bg-white border-slate-200 text-slate-600 hover:bg-slate-50"
            }`}
            title="Side-by-Side Split View"
          >
            <Columns2 className="h-3.5 w-3.5" />
            <span className="hidden lg:inline">Split View</span>
          </button>

          <button
            onClick={() => onLayoutChange("video")}
            className={`inline-flex items-center space-x-1.5 px-3 py-1.5 text-xs font-semibold rounded-md border cursor-pointer transition-all ${
              layoutMode === "video"
                ? "bg-blue-600 border-blue-600 text-white shadow-sm"
                : "bg-white border-slate-200 text-slate-600 hover:bg-slate-50"
            }`}
            title="Video Full View"
          >
            <Video className="h-3.5 w-3.5" />
            <span className="hidden lg:inline">Video Only</span>
          </button>

          <button
            onClick={() => onLayoutChange("slides")}
            className={`inline-flex items-center space-x-1.5 px-3 py-1.5 text-xs font-semibold rounded-md border cursor-pointer transition-all ${
              layoutMode === "slides"
                ? "bg-blue-600 border-blue-600 text-white shadow-sm"
                : "bg-white border-slate-200 text-slate-600 hover:bg-slate-50"
            }`}
            title="Slides Full View"
          >
            <FileText className="h-3.5 w-3.5" />
            <span className="hidden lg:inline">Slides Only</span>
          </button>
        </div>
      </div>

      {/* Main Stream Area - Dynamic Grid Layout */}
      <div className="p-4 sm:p-5">
        <div
          className={`grid gap-5 ${
            layoutMode === "side-by-side" ? "grid-cols-1 xl:grid-cols-12" : "grid-cols-1"
          }`}
        >
          {/* A: Video Component Section */}
          {(layoutMode === "side-by-side" || layoutMode === "video") && (
            <div className={layoutMode === "side-by-side" ? "xl:col-span-7 flex flex-col" : "w-full flex flex-col"}>
              <div className="aspect-video w-full rounded-xl overflow-hidden bg-slate-900 shadow-inner relative border border-slate-200">
                <iframe
                  title="Training Stream"
                  src={currentTraining.videoUrl}
                  className="absolute inset-0 w-full h-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
              <p className="text-xs text-slate-400 mt-2 font-medium italic text-center">
                Review video lectures simultaneously with interactive slide content.
              </p>
            </div>
          )}

          {/* B: Slides Component Section */}
          {(layoutMode === "side-by-side" || layoutMode === "slides") && (
            <div className={layoutMode === "side-by-side" ? "xl:col-span-5 flex flex-col" : "w-full flex flex-col"}>
              <SlidesViewer
                activeSlide={activeSlide}
                slides={currentTraining.slides}
                currentIndex={currentSlideIndex}
                onNext={onNextSlide}
                onPrev={onPrevSlide}
                onSlideSelect={onSlideSelect}
              />
            </div>
          )}
        </div>
      </div>

      {/* Lesson Progress Status Footer */}
      <div className="p-4 border-t border-slate-100 bg-blue-50/20 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <p className="text-xs text-slate-500 font-medium">
          Done study? Update your curriculum checklist before proceeding to the next segment.
        </p>
        <button
          onClick={() => onToggleProgress(currentTraining.id)}
          className={`inline-flex items-center px-4 py-2 text-xs font-bold rounded-lg transition-all cursor-pointer shadow-sm ${
            isCompleted
              ? "bg-emerald-600 hover:bg-emerald-700 text-white"
              : "bg-white border border-blue-200 hover:bg-blue-50 text-blue-700"
          }`}
        >
          <CheckCircle2 className="h-4 w-4 mr-1.5" />
          {isCompleted ? "Completed (Uncheck)" : "Mark Lesson Completed"}
        </button>
      </div>
    </div>
  );
}
