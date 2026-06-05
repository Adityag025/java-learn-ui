"use client";

const KEY = "jlearn_progress_v1";

export interface Progress {
  completed: string[];
  quizScores: Record<string, { score: number; total: number }>;
}

export function loadProgress(): Progress {
  if (typeof window === "undefined") return { completed: [], quizScores: {} };
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? JSON.parse(raw) : { completed: [], quizScores: {} };
  } catch {
    return { completed: [], quizScores: {} };
  }
}

export function saveProgress(progress: Progress) {
  if (typeof window === "undefined") return;
  localStorage.setItem(KEY, JSON.stringify(progress));
}

export function markComplete(lessonKey: string) {
  const p = loadProgress();
  if (!p.completed.includes(lessonKey)) {
    p.completed.push(lessonKey);
    saveProgress(p);
  }
}

export function saveQuizScore(lessonKey: string, score: number, total: number) {
  const p = loadProgress();
  p.quizScores[lessonKey] = { score, total };
  if (score === total && !p.completed.includes(lessonKey)) {
    p.completed.push(lessonKey);
  }
  saveProgress(p);
}

export function lessonKey(trackId: string, moduleId: string, lessonId: string) {
  return `${trackId}__${moduleId}__${lessonId}`;
}
