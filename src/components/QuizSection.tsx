/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { HelpCircle, Check, AlertCircle, RefreshCw } from "lucide-react";

interface QuizSectionProps {
  trainingId: string;
  selectedAnswer: number | null;
  scoreResult: boolean | null;
  onAnswerSelected: (index: number) => void;
  onCheckAnswer: (correct: boolean) => void;
  onResetQuiz: () => void;
}

interface QuizItem {
  question: string;
  options: string[];
  correctIdx: number;
  explanation: string;
}

const QUIZZES: Record<string, QuizItem> = {
  "t1-1": {
    question: "What is the key mechanism in transformers that dynamically calculates token importance weights relative to adjacent context?",
    options: [
      "Stochastic Gradient Descent Scaling",
      "Self-Attention Mechanism",
      "Recurrent Memory Gating Loop",
      "Reverse Token Inversion Vector"
    ],
    correctIdx: 1,
    explanation: "The Self-Attention Mechanism assigns mathematical weights between all tokens within a context window synchronously."
  },
  "t1-2": {
    question: "Which prompting methodology directs the model to 'think step-by-step', enhancing mathematical and logic accuracy?",
    options: [
      "Zero-Shot Formatting",
      "Temperature Parameter Overrides",
      "Chain of Thought (CoT)",
      "System Prompt Injection"
    ],
    correctIdx: 2,
    explanation: "Chain of Thought forces the model to generate sequential reasoning tokens prior to returning the final answer."
  },
  "t2-1": {
    question: "How should sensitive workspace developer keys (like GEMINI_API_KEY) be structured to prevent browser exposures?",
    options: [
      "Saved client-side inside window.localStorage",
      "Embedded inside raw HTML div attribute headers",
      "Retained server-side via Node process.env",
      "Sent inside active client request queries"
    ],
    correctIdx: 2,
    explanation: "Secrets must sit strictly in securely guarded server environments, accessed only via back-end proxy routes."
  },
  "t3-1": {
    question: "Which model execution architecture coordinates planning and activity phases continuously to accomplish user tasks?",
    options: [
      "The ReAct Agent Framework",
      "Divergent Quantization loops",
      "Attention Feedforward structures",
      "Hierarchical Vector Compression"
    ],
    correctIdx: 0,
    explanation: "ReAct coordinates Reasoning + Action cycles, digesting observations continuously until task completion."
  },
  "t4-1": {
    question: "In RAG pipelines, which module generates the coordinate dimensions mapping semantic text into numeric vector values?",
    options: [
      "System Instructions Array",
      "The Embedding Model",
      "Softmax Activation Layers",
      "Vector Indexing Chronology"
    ],
    correctIdx: 1,
    explanation: "An embedding model converts text into dense, high-dimensional arrays where proximity represents semantic context."
  },
  "t5-1": {
    question: "Which aspect represents a core, adjustable safety safety criteria filter category in standard Google models?",
    options: [
      "Hate Speech & Harassment",
      "Max Chat Token Latency limit",
      "CPU Floating Point Margins",
      "Database Compression Factor"
    ],
    correctIdx: 0,
    explanation: "Harassment, Hate Speech, Sexually Explicit, and Dangerous Content represent core Google API safety filters."
  }
};

export default function QuizSection({
  trainingId,
  selectedAnswer,
  scoreResult,
  onAnswerSelected,
  onCheckAnswer,
  onResetQuiz,
}: QuizSectionProps) {
  const activeQuiz = QUIZZES[trainingId] || QUIZZES["t1-1"];

  const handleAnswerSubmit = () => {
    if (selectedAnswer === null) return;
    const isCorrect = selectedAnswer === activeQuiz.correctIdx;
    onCheckAnswer(isCorrect);
  };

  return (
    <div className="bg-white rounded-xl border border-blue-100 p-5 shadow-sm space-y-4" id="quiz-block">
      {/* Title */}
      <div className="flex items-center space-x-2 border-b border-slate-100 pb-3">
        <HelpCircle className="h-4.5 w-4.5 text-blue-600" />
        <div>
          <h4 className="text-sm font-extrabold text-slate-800 uppercase tracking-wide">
            Module Checkpoint Practice Quiz
          </h4>
          <p className="text-[11px] text-slate-400 font-medium">
            Test your comprehension of the active lecture before certifying.
          </p>
        </div>
      </div>

      {/* Question */}
      <p className="text-xs font-bold text-slate-700 leading-relaxed bg-blue-50/40 p-3 rounded-lg border border-blue-100/40">
        {activeQuiz.question}
      </p>

      {/* Options Stack */}
      <div className="space-y-2">
        {activeQuiz.options.map((option, idx) => {
          const isSelected = selectedAnswer === idx;
          const isCorrectAnswer = idx === activeQuiz.correctIdx;
          const showAsSuccess = scoreResult !== null && isCorrectAnswer;
          const showAsFailure = scoreResult === false && isSelected && !isCorrectAnswer;

          return (
            <button
              key={idx}
              disabled={scoreResult !== null}
              onClick={() => onAnswerSelected(idx)}
              className={`w-full text-left px-3.5 py-3 text-xs font-semibold rounded-lg border transition-all cursor-pointer flex items-center justify-between ${
                showAsSuccess
                  ? "bg-emerald-50 border-emerald-400 text-emerald-800"
                  : showAsFailure
                  ? "bg-rose-50 border-rose-400 text-rose-800"
                  : isSelected
                  ? "bg-blue-50 border-blue-400 text-blue-800 ring-1 ring-blue-400"
                  : "bg-white border-slate-200 text-slate-600 hover:bg-slate-50 hover:border-slate-300"
              }`}
            >
              <span>{option}</span>
              {showAsSuccess && <Check className="h-4 w-4 text-emerald-600 shrink-0 ml-2" />}
              {showAsFailure && <AlertCircle className="h-4 w-4 text-rose-600 shrink-0 ml-2" />}
            </button>
          );
        })}
      </div>

      {/* Bottom Trigger Action Buttons */}
      <div className="flex items-center justify-between pt-1">
        {scoreResult === null ? (
          <button
            onClick={handleAnswerSubmit}
            disabled={selectedAnswer === null}
            className="px-4 py-2 text-xs font-bold bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 shadow-sm cursor-pointer"
          >
            Submit Answer
          </button>
        ) : (
          <div className="flex-1 space-y-3">
            <div className={`p-3 rounded-lg text-xs font-medium leading-relaxed ${scoreResult ? "bg-emerald-50 border border-emerald-200 text-emerald-900" : "bg-rose-50 border border-rose-200 text-rose-900"}`}>
              <div className="font-bold flex items-center space-x-1.5 mb-1">
                {scoreResult ? (
                  <span className="text-emerald-700">✓ Correct Answer!</span>
                ) : (
                  <span className="text-rose-700">✗ Incorrect. Let's try again!</span>
                )}
              </div>
              <p className="text-[11px] text-slate-600 font-medium">
                <strong>Explanation:</strong> {activeQuiz.explanation}
              </p>
            </div>

            <div className="flex justify-start">
              <button
                onClick={onResetQuiz}
                className="inline-flex items-center text-xs font-bold text-blue-600 hover:text-blue-700 cursor-pointer"
              >
                <RefreshCw className="h-3 w-3 mr-1.5" />
                Retake Quiz
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
