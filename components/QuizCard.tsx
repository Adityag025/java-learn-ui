"use client";

import { useState } from "react";
import { CheckCircle2, XCircle, ChevronRight, Trophy } from "lucide-react";
import type { QuizItem } from "@/lib/content";

interface Props {
  quiz: QuizItem[];
  onComplete?: (score: number, total: number) => void;
}

export default function QuizCard({ quiz, onComplete }: Props) {
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [answered, setAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);
  const [showExplanation, setShowExplanation] = useState(false);

  const q = quiz[current];

  const choose = (idx: number) => {
    if (answered) return;
    setSelected(idx);
    setAnswered(true);
    const isCorrect = idx === q.answer;
    if (isCorrect) setScore((s) => s + 1);
    setTimeout(() => setShowExplanation(true), 300);
  };

  const next = () => {
    if (current + 1 >= quiz.length) {
      const finalScore = score + (selected === q.answer ? 0 : 0); // already counted
      setDone(true);
      onComplete?.(score, quiz.length);
    } else {
      setCurrent((c) => c + 1);
      setSelected(null);
      setAnswered(false);
      setShowExplanation(false);
    }
  };

  const restart = () => {
    setCurrent(0);
    setSelected(null);
    setAnswered(false);
    setScore(0);
    setDone(false);
    setShowExplanation(false);
  };

  if (done) {
    const pct = Math.round((score / quiz.length) * 100);
    const color = pct === 100 ? "text-emerald-400" : pct >= 70 ? "text-yellow-400" : "text-red-400";
    return (
      <div className="rounded-2xl bg-white/5 border border-white/10 p-8 text-center space-y-4">
        <Trophy className="mx-auto text-yellow-400" size={40} />
        <h3 className="text-2xl font-bold text-white">Quiz Complete!</h3>
        <p className={`text-4xl font-black ${color}`}>{score}/{quiz.length}</p>
        <p className="text-zinc-400">{pct}% — {pct === 100 ? "Perfect! 🎉" : pct >= 70 ? "Good job!" : "Keep practicing!"}</p>
        <button
          onClick={restart}
          className="mt-4 px-6 py-2 rounded-lg bg-white/10 hover:bg-white/20 text-white text-sm transition-all"
        >
          Try Again
        </button>
      </div>
    );
  }

  return (
    <div className="rounded-2xl bg-white/5 border border-white/10 p-6 space-y-5">
      {/* Header */}
      <div className="flex items-center justify-between">
        <span className="text-xs text-zinc-500 font-medium">
          Question {current + 1} of {quiz.length}
        </span>
        <div className="flex gap-1">
          {quiz.map((_, i) => (
            <div
              key={i}
              className={`h-1.5 w-6 rounded-full transition-all ${
                i < current ? "bg-emerald-500" : i === current ? "bg-indigo-400" : "bg-white/10"
              }`}
            />
          ))}
        </div>
      </div>

      {/* Question */}
      <p className="text-white font-semibold text-lg leading-snug">{q.q}</p>

      {/* Options */}
      <div className="space-y-2">
        {q.options.map((opt, i) => {
          let style =
            "border border-white/10 bg-white/5 hover:bg-white/10 text-zinc-300 cursor-pointer";
          if (answered) {
            if (i === q.answer)
              style = "border border-emerald-500 bg-emerald-500/15 text-emerald-300 cursor-default";
            else if (i === selected)
              style = "border border-red-500 bg-red-500/15 text-red-300 cursor-default";
            else
              style = "border border-white/5 bg-white/3 text-zinc-500 cursor-default opacity-50";
          }

          return (
            <button
              key={i}
              onClick={() => choose(i)}
              className={`w-full text-left px-4 py-3 rounded-xl flex items-center gap-3 text-sm transition-all ${style}`}
            >
              <span className="w-6 h-6 rounded-full border border-current flex items-center justify-center text-xs font-bold shrink-0">
                {String.fromCharCode(65 + i)}
              </span>
              {opt}
              {answered && i === q.answer && <CheckCircle2 size={16} className="ml-auto text-emerald-400" />}
              {answered && i === selected && i !== q.answer && <XCircle size={16} className="ml-auto text-red-400" />}
            </button>
          );
        })}
      </div>

      {/* Explanation */}
      {showExplanation && (
        <div className="rounded-xl bg-indigo-500/10 border border-indigo-500/20 px-4 py-3 text-sm text-indigo-200">
          <span className="font-semibold text-indigo-400">Explanation: </span>
          {q.explanation}
        </div>
      )}

      {/* Next */}
      {answered && (
        <div className="flex justify-end">
          <button
            onClick={next}
            className="flex items-center gap-2 px-5 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-medium transition-all"
          >
            {current + 1 >= quiz.length ? "See Results" : "Next"}
            <ChevronRight size={16} />
          </button>
        </div>
      )}
    </div>
  );
}
