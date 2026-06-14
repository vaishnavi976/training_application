/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Slide {
  slideNumber: number;
  title: string;
  bullets: string[];
  diagramText?: string;
}

export interface Training {
  id: string;
  title: string;
  description: string;
  duration: string;
  videoUrl: string;
  instructorId: string;
  slides: Slide[];
}

export interface Module {
  id: number;
  title: string;
  description: string;
  trainings: Training[];
}

export interface Instructor {
  id: string;
  name: string;
  role: string;
  bio: string;
  avatarUrl: string;
  rating: number;
  specialties: string[];
}

export interface Question {
  id: string;
  userName: string;
  instructorId: string;
  questionText: string;
  timestamp: string;
  answerText?: string;
}

export interface UserProgress {
  completedTrainingIds: string[];
}

export interface FilterState {
  selectedModuleId: number;
  selectedTrainingId: string;
  selectedInstructorId: string;
}
