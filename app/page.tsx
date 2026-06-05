"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { tracks } from "@/lib/content";
import { loadProgress } from "@/lib/progress";
import ProgressRing from "@/components/ProgressRing";
import { BookOpen, BarChart3, ChevronRight, Zap, Star } from "lucide-react";

export default function Home() {
  const [progress, setProgress] = useState({ completed: [] as string[], quizScores: {} as Record<string, { score: number; total: number }> });

  useEffect(() => {
    setProgress(loadProgress());
  }, []);

  const totalLessons = tracks.reduce(
    (acc, t) => acc + t.modules.reduce((a, m) => a + m.lessons.length, 0),
    0
  );
  const totalDone = progress.completed.length;
  const quizCount = Object.keys(progress.quizScores).length;
  const avgScore =
    quizCount === 0
      ? 0
      : Math.round(
          Object.values(progress.quizScores).reduce(
            (a, s) => a + s.score / s.total,
            0
          ) *
            100 /
            quizCount
        );

  const totalQuizQuestions = tracks.reduce(
    (acc, t) => acc + t.modules.reduce((a, m) => a + m.lessons.reduce((c, l) => c + l.quiz.length, 0), 0),
    0
  );

  return (
    <div className="min-h-screen bg-[#08080f]">
      {/* Hero */}
      <div className="relative overflow-hidden border-b border-white/5">
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-900/20 via-transparent to-purple-900/10 pointer-events-none" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-indigo-600/10 blur-3xl rounded-full pointer-events-none" />
        <div className="relative max-w-5xl mx-auto px-6 py-20 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-medium mb-6">
            <Zap size={11} />
            Interactive Learning — No signup required
          </div>
          <h1 className="text-5xl md:text-6xl font-black text-white tracking-tight mb-4">
            Learn{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-orange-500">Java</span>
            {" "}+{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-500">DSA</span>
          </h1>
          <p className="text-zinc-400 text-lg max-w-xl mx-auto mb-10">
            Lessons with syntax-highlighted code, interactive quizzes, and a Big-O cheat sheet — all in your browser.
          </p>

          {/* Stats */}
          <div className="flex justify-center gap-10 mb-10">
            {[
              { label: "Lessons", value: totalLessons },
              { label: "Modules", value: tracks.reduce((a, t) => a + t.modules.length, 0) },
              { label: "Quiz Questions", value: totalQuizQuestions },
            ].map((s) => (
              <div key={s.label} className="text-center">
                <div className="text-3xl font-black text-white">{s.value}</div>
                <div className="text-xs text-zinc-500 mt-0.5">{s.label}</div>
              </div>
            ))}
          </div>

          <Link
            href={`/${tracks[0].id}`}
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-sm shadow-lg shadow-indigo-900/40 transition-all hover:scale-105 active:scale-95"
          >
            Start Learning <ChevronRight size={16} />
          </Link>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-6 py-12 space-y-10">

        {/* Progress summary */}
        {totalDone > 0 && (
          <div className="rounded-2xl bg-white/4 border border-white/8 p-6">
            <h2 className="text-white font-bold text-lg mb-5 flex items-center gap-2">
              <Star size={18} className="text-yellow-400" /> Your Progress
            </h2>
            <div className="grid grid-cols-3 gap-4 text-center">
              <div>
                <div className="text-3xl font-black text-indigo-400">{totalDone}</div>
                <div className="text-xs text-zinc-500 mt-0.5">of {totalLessons} lessons done</div>
              </div>
              <div>
                <div className="text-3xl font-black text-purple-400">{quizCount}</div>
                <div className="text-xs text-zinc-500 mt-0.5">quizzes taken</div>
              </div>
              <div>
                <div className="text-3xl font-black text-emerald-400">{avgScore}%</div>
                <div className="text-xs text-zinc-500 mt-0.5">avg quiz score</div>
              </div>
            </div>
          </div>
        )}

        {/* Track cards */}
        <div className="grid md:grid-cols-2 gap-6">
          {tracks.map((track) => {
            const trackDone = progress.completed.filter((k) => k.startsWith(track.id + "__")).length;
            const trackTotal = track.modules.reduce((a, m) => a + m.lessons.length, 0);

            return (
              <Link
                key={track.id}
                href={`/${track.id}`}
                className="group rounded-2xl bg-white/4 border border-white/8 hover:border-white/15 p-7 transition-all hover:bg-white/6"
              >
                <div className="flex items-start justify-between mb-5">
                  <div>
                    <div className="text-4xl mb-3">{track.icon}</div>
                    <h2 className="text-xl font-bold text-white group-hover:text-indigo-300 transition-colors">
                      {track.title}
                    </h2>
                    <p className="text-sm text-zinc-500 mt-1">
                      {track.modules.length} modules · {trackTotal} lessons
                    </p>
                  </div>
                  <ProgressRing
                    done={trackDone}
                    total={trackTotal}
                    size={56}
                    color={track.id === "java" ? "#f59e0b" : "#6366f1"}
                  />
                </div>

                <div className="space-y-2.5">
                  {track.modules.map((mod) => {
                    const modDone = progress.completed.filter(
                      (k) => k.startsWith(`${track.id}__${mod.id}__`)
                    ).length;
                    const modTotal = mod.lessons.length;
                    return (
                      <div key={mod.id} className="flex items-center gap-3">
                        <span className="text-base">{mod.icon}</span>
                        <div className="flex-1">
                          <div className="flex justify-between text-xs text-zinc-500 mb-1">
                            <span>{mod.title}</span>
                            <span>{modDone}/{modTotal}</span>
                          </div>
                          <div className="h-1 bg-white/8 rounded-full overflow-hidden">
                            <div
                              className={`h-full rounded-full bg-gradient-to-r ${track.color} transition-all duration-700`}
                              style={{ width: `${modTotal === 0 ? 0 : (modDone / modTotal) * 100}%` }}
                            />
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="mt-5 flex items-center gap-1.5 text-indigo-400 text-sm font-medium">
                  <BookOpen size={14} />
                  {trackDone === 0 ? "Start track" : "Continue"}
                  <ChevronRight size={14} className="group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>
            );
          })}
        </div>

        {/* Big-O Reference card */}
        <Link
          href="/reference"
          className="group block rounded-2xl bg-white/4 border border-white/8 hover:border-emerald-500/30 p-7 transition-all hover:bg-emerald-500/5"
        >
          <div className="flex items-center justify-between">
            <div>
              <div className="text-3xl mb-2">📊</div>
              <h2 className="text-xl font-bold text-white group-hover:text-emerald-300 transition-colors">
                Big-O Complexity Reference
              </h2>
              <p className="text-zinc-500 text-sm mt-1">
                Time & space complexity for all common data structures and sorting algorithms
              </p>
            </div>
            <div className="flex items-center gap-2 text-emerald-400 text-sm font-medium">
              <BarChart3 size={18} />
              <ChevronRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </div>
          </div>
        </Link>

      </div>
    </div>
  );
}
