/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { Send, MessageSquareAlert, User2, MessageCircle, RefreshCw } from "lucide-react";
import { Instructor, Question } from "../types";

interface MentorshipDiscussionProps {
  instructors: Instructor[];
  questions: Question[];
  selectedInstructorId: string;
  studentName: string;
  newQuestionText: string;
  submittingQuestion: boolean;
  errorText: string;
  onInstructorSelect: (id: string) => void;
  onStudentNameChange: (val: string) => void;
  onQuestionTextChange: (val: string) => void;
  onSubmit: (e: React.FormEvent) => void;
}

export default function MentorshipDiscussion({
  instructors,
  questions,
  selectedInstructorId,
  studentName,
  newQuestionText,
  submittingQuestion,
  errorText,
  onInstructorSelect,
  onStudentNameChange,
  onQuestionTextChange,
  onSubmit,
}: MentorshipDiscussionProps) {
  return (
    <div className="bg-white rounded-xl border border-blue-100 p-5 shadow-sm space-y-6" id="mentorship-discussion">
      {/* Title */}
      <div className="flex items-center space-x-2 border-b border-slate-100 pb-3">
        <MessageCircle className="h-5 w-5 text-blue-600" />
        <div>
          <h3 className="text-base font-extrabold text-slate-800 tracking-tight">
            AI Mentorship Board & Peer Forum
          </h3>
          <p className="text-xs text-slate-400">
            Submit coding questions below. The assigned specialist will address them instantly.
          </p>
        </div>
      </div>

      {/* Inputs Form */}
      <form onSubmit={onSubmit} className="bg-slate-50 p-4 rounded-xl border border-slate-150 space-y-4" id="ask-form">
        <div>
          <span className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-2.5">
            1. Select Mentorship Specialist
          </span>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
            {instructors.map((ins) => {
              const active = ins.id === selectedInstructorId;
              return (
                <button
                  type="button"
                  key={ins.id}
                  onClick={() => onInstructorSelect(ins.id)}
                  className={`flex flex-col items-center justify-center p-3 rounded-xl border text-center transition-all cursor-pointer ${
                    active
                      ? "bg-blue-600 border-blue-600 text-white shadow-sm"
                      : "bg-white border-slate-200 text-slate-600 hover:border-blue-300"
                  }`}
                >
                  <img
                    src={ins.avatarUrl}
                    alt={ins.name}
                    className="w-10 h-10 rounded-full object-cover mb-1.5 border border-slate-200"
                    referrerPolicy="no-referrer"
                  />
                  <span className="text-xs font-bold block leading-tight">{ins.name}</span>
                  <span className={`text-[9px] font-medium leading-none mt-1 opacity-85 block truncate w-full`}>
                    {ins.role.split(" ")[0]} Architect
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label htmlFor="student-name" className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-1.5">
              2. Student Name
            </label>
            <input
              id="student-name"
              type="text"
              value={studentName}
              onChange={(e) => onStudentNameChange(e.target.value)}
              placeholder="e.g. Riley Patel"
              className="block w-full px-3 py-2 text-xs font-semibold text-slate-700 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
            />
          </div>

          <div>
            <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-1.5">
              3. Processing Engine
            </label>
            <div className="bg-white border border-slate-300 rounded-lg p-2 flex items-center justify-center text-center text-xs font-bold text-slate-500 h-[34px]">
              <span className="text-[10px] text-blue-600 tracking-wider font-mono">
                GEMINI 2.5 FLASH PROMPT ACTOR
              </span>
            </div>
          </div>
        </div>

        <div>
          <label htmlFor="mentor-question" className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-1.5">
            4. Ask Your Mentorship Question
          </label>
          <textarea
            id="mentor-question"
            rows={3}
            value={newQuestionText}
            onChange={(e) => onQuestionTextChange(e.target.value)}
            placeholder="Type your question relative to prompt parameters, RAG pipelines, model context weights, or code issues..."
            className="block w-full px-3 py-2 text-xs font-medium text-slate-700 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all resize-none leading-relaxed"
          />
        </div>

        {errorText && (
          <p className="text-xs font-bold text-red-600" id="submit-error">
            {errorText}
          </p>
        )}

        <div className="flex justify-end pt-1">
          <button
            type="submit"
            disabled={submittingQuestion}
            className="inline-flex items-center px-4 py-2 text-xs font-bold rounded-lg bg-blue-600 text-white hover:bg-blue-700 disabled:opacity-50 cursor-pointer shadow-md shadow-blue-100 transition-all focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            {submittingQuestion ? (
              <>
                <RefreshCw className="h-3.5 w-3.5 mr-1.5 animate-spin" />
                <span>Contacting Advisor...</span>
              </>
            ) : (
              <>
                <Send className="h-3.5 w-3.5 mr-1.5" />
                <span>Post Question to Board</span>
              </>
            )}
          </button>
        </div>
      </form>

      {/* Discussion Boards Items */}
      <div className="space-y-4">
        <span className="block text-xs font-semibold text-slate-500 uppercase tracking-wider">
          Active Thread Discussions ({questions.length})
        </span>

        {questions.length === 0 ? (
          <p className="text-xs text-slate-400 text-center py-4 bg-slate-50 rounded-xl">
            No questions posted on the forum. Be the first to consult!
          </p>
        ) : (
          <div className="space-y-4 max-h-[460px] overflow-y-auto pr-1">
            {questions.map((msg) => {
              const assignedInstructor = instructors.find((i) => i.id === msg.instructorId);

              return (
                <div key={msg.id} className="border border-slate-100 rounded-xl overflow-hidden shadow-sm" id={`thread-${msg.id}`}>
                  {/* Student Question Head */}
                  <div className="p-3.5 bg-slate-50 border-b border-slate-100 flex items-start space-x-3">
                    <div className="p-2 rounded-full bg-slate-200 text-slate-600">
                      <User2 className="h-3.5 w-3.5" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-slate-800">{msg.userName}</span>
                        <span className="text-[9px] font-semibold text-slate-400 font-mono">
                          {new Date(msg.timestamp).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                        </span>
                      </div>
                      <p className="text-xs font-medium text-slate-600 mt-1 leading-relaxed">
                        {msg.questionText}
                      </p>
                    </div>
                  </div>

                  {/* Instructor Reply Block */}
                  {msg.answerText && (
                    <div className="p-3.5 bg-blue-50/40 flex items-start space-x-3 border-l-4 border-blue-500">
                      <img
                        src={assignedInstructor?.avatarUrl || "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=100&q=80"}
                        alt={assignedInstructor?.name}
                        className="w-8 h-8 rounded-full object-cover border border-blue-200"
                        referrerPolicy="no-referrer"
                      />
                      <div className="flex-1 min-w-0">
                        <span className="text-xs font-extrabold text-blue-900">
                          {assignedInstructor?.name || "Expert Mentor"}
                        </span>
                        <span className="inline-flex ml-2 px-1.5 py-0.2 rounded text-[8px] font-bold bg-blue-100 text-blue-700 uppercase tracking-widest leading-none">
                          Advisor Response
                        </span>
                        <div className="text-xs font-semibold text-slate-700 mt-1.5 leading-relaxed space-y-2 whitespace-pre-wrap">
                          {msg.answerText}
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
}
