/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { usePortalState } from "./hooks/usePortalState";
import PortalHeader from "./components/PortalHeader";
import PortalStats from "./components/PortalStats";
import PortalFilters from "./components/PortalFilters";
import TrainingViewer from "./components/TrainingViewer";
import InstructorCard from "./components/InstructorCard";
import QuizSection from "./components/QuizSection";
import MentorshipDiscussion from "./components/MentorshipDiscussion";
import { ShieldAlert, BookOpen } from "lucide-react";

export default function App() {
  const {
    loading,
    modules,
    instructors,
    questions,
    completedIds,
    selectedModuleId,
    selectedTrainingId,
    selectedInstructorId,
    layoutMode,
    currentSlideIndex,
    studentName,
    newQuestionText,
    submittingQuestion,
    errorText,
    quizAnswerSelected,
    quizScore,
    currentModule,
    currentTraining,
    currentInstructor,
    courseProgressPercentage,
    setStudentName,
    setNewQuestionText,
    setSelectedInstructorId,
    setLayoutMode,
    setCurrentSlideIndex,
    setQuizAnswerSelected,
    setQuizScore,
    handleModuleChange,
    handleTrainingChange,
    toggleTrainingProgress,
    submitQuestion,
    resetDatabase,
    nextSlide,
    prevSlide,
  } = usePortalState();

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 flex flex-col justify-center items-center p-6" id="loading-fallback">
        <div className="bg-white p-6 rounded-2xl border border-blue-100 shadow-md flex flex-col items-center max-w-sm text-center">
          <div className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
          <p className="mt-4 text-sm font-bold text-slate-700 leading-snug">
            Initializing AI Mentorship Portal...
          </p>
          <p className="mt-1 text-xs text-slate-400">
            Establishing server handshakes and retrieving training directories.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50/60 flex flex-col font-sans" id="app-root">
      {/* Global Brand Header */}
      <PortalHeader progressPercent={courseProgressPercentage} onReset={resetDatabase} />

      {/* Main Corporate Workspace */}
      <main className="flex-grow max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
        
        {/* Overall Completion Stats Bar */}
        <PortalStats
          completedCount={completedIds.length}
          totalTrainings={modules.reduce((acc, m) => acc + m.trainings.length, 0)}
          percentage={courseProgressPercentage}
        />

        {/* Dual Core Grid Workspace */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          
          {/* Left Column (Main Focus area): Lesson Player, Curriculums, Quiz */}
          <div className="col-span-1 lg:col-span-8 space-y-6">
            
            {/* 1. Split Video/Slides Media Screen */}
            <TrainingViewer
              currentTraining={currentTraining}
              layoutMode={layoutMode}
              completedTrainingIds={completedIds}
              currentSlideIndex={currentSlideIndex}
              onLayoutChange={setLayoutMode}
              onToggleProgress={toggleTrainingProgress}
              onNextSlide={nextSlide}
              onPrevSlide={prevSlide}
              onSlideSelect={setCurrentSlideIndex}
            />

            {/* 2. Dropdowns & Syllabus Curriculums selection block */}
            <PortalFilters
              modules={modules}
              selectedModuleId={selectedModuleId}
              selectedTrainingId={selectedTrainingId}
              completedTrainingIds={completedIds}
              onModuleSelect={handleModuleChange}
              onTrainingSelect={handleTrainingChange}
            />

            {/* 3. Comprehension Interactive checkpoint Practice Quiz */}
            <QuizSection
              trainingId={selectedTrainingId}
              selectedAnswer={quizAnswerSelected}
              scoreResult={quizScore}
              onAnswerSelected={setQuizAnswerSelected}
              onCheckAnswer={setQuizScore}
              onResetQuiz={() => {
                setQuizAnswerSelected(null);
                setQuizScore(null);
              }}
            />
          </div>

          {/* Right Column (Side Panels): Instructor Profiles & Peer Mentor Discussion forum */}
          <div className="col-span-1 lg:col-span-4 space-y-6">
            
            {/* 1. Active Specialist profile card */}
            <div className="space-y-2">
              <span className="block text-xs font-bold text-slate-500 uppercase tracking-widest pl-1">
                Active Instructor
              </span>
              <InstructorCard instructor={currentInstructor} />
            </div>

            {/* 2. Collaborative Student-Mentor forum */}
            <MentorshipDiscussion
              instructors={instructors}
              questions={questions}
              selectedInstructorId={selectedInstructorId}
              studentName={studentName}
              newQuestionText={newQuestionText}
              submittingQuestion={submittingQuestion}
              errorText={errorText}
              onInstructorSelect={setSelectedInstructorId}
              onStudentNameChange={setStudentName}
              onQuestionTextChange={setNewQuestionText}
              onSubmit={submitQuestion}
            />
          </div>

        </div>
      </main>

      {/* Trust & Policy Badge footer */}
      <footer className="bg-white border-t border-blue-50 py-6 text-center text-xs text-slate-400 font-medium">
        <p>© 2026 AI Mentorship Program and Training Portal. Designed for Enterprise Scale.</p>
        <p className="text-[10px] text-slate-300 mt-1 font-mono">
          Model: gemini-2.5-flash • Node Services Active
        </p>
      </footer>
    </div>
  );
}
