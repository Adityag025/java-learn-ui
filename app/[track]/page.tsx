"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { tracks } from "@/lib/content";
import { loadProgress } from "@/lib/progress";
import ProgressRing from "@/components/ProgressRing";
import { ChevronRight, Home, CheckCircle2, Clock } from "lucide-react";

export default function TrackPage() {
  const params = useParams();
  const trackId = params.track as string;
  const track = tracks.find((t) => t.id === trackId);
  const [progress, setProgress] = useState({ completed: [] as string[], quizScores: {} as Record<string, {score:number;total:number}> });

  useEffect(() => { setProgress(loadProgress()); }, []);

  if (!track) return <div className="min-h-screen bg-[#08080f] flex items-center justify-center text-zinc-500">Track not found</div>;

  const trackDone = progress.completed.filter((k) => k.startsWith(track.id + "__")).length;
  const trackTotal = track.modules.reduce((a, m) => a + m.lessons.length, 0);

  return (
    <div className="min-h-screen bg-[#08080f]">
      {/* Header */}
      <div className="border-b border-white/5 bg-white/2">
        <div className="max-w-5xl mx-auto px-6 py-5">
          <div className="flex items-center gap-2 text-xs text-zinc-500 mb-4">
            <Link href="/" className="hover:text-white transition-colors flex items-center gap-1"><Home size={12} /> Home</Link>
            <ChevronRight size={10} />
            <span className="text-zinc-300">{track.title}</span>
          </div>
          <div className="flex items-center justify-between">
            <div>
              <div className="text-3xl mb-1">{track.icon}</div>
              <h1 className="text-2xl font-bold text-white">{track.title}</h1>
              <p className="text-zinc-500 text-sm mt-0.5">{track.modules.length} modules · {trackTotal} lessons</p>
            </div>
            <ProgressRing done={trackDone} total={trackTotal} size={64} color={track.id === "java" ? "#f59e0b" : "#6366f1"} />
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-6 py-8 space-y-4">
        {track.modules.map((mod, modIdx) => {
          const modDone = progress.completed.filter((k) => k.startsWith(`${track.id}__${mod.id}__`)).length;
          const modTotal = mod.lessons.length;

          return (
            <div key={mod.id} className="rounded-2xl bg-white/4 border border-white/8 overflow-hidden">
              {/* Module header */}
              <div className="px-6 py-4 border-b border-white/6 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="text-2xl">{mod.icon}</span>
                  <div>
                    <div className="text-xs text-zinc-500 font-medium">Module {modIdx + 1}</div>
                    <h2 className="font-bold text-white">{mod.title}</h2>
                    <p className="text-xs text-zinc-500 mt-0.5">{mod.description}</p>
                  </div>
                </div>
                <div className="text-right shrink-0">
                  <div className="text-sm font-bold text-white">{modDone}/{modTotal}</div>
                  <div className="text-xs text-zinc-500">done</div>
                </div>
              </div>

              {/* Progress bar */}
              <div className="h-0.5 bg-white/5">
                <div
                  className={`h-full bg-gradient-to-r ${track.color} transition-all duration-700`}
                  style={{ width: `${modTotal === 0 ? 0 : (modDone / modTotal) * 100}%` }}
                />
              </div>

              {/* Lessons */}
              <div className="divide-y divide-white/5">
                {mod.lessons.map((lesson, lessonIdx) => {
                  const key = `${track.id}__${mod.id}__${lesson.id}`;
                  const done = progress.completed.includes(key);
                  const quizScore = progress.quizScores[key];

                  return (
                    <Link
                      key={lesson.id}
                      href={`/${track.id}/${mod.id}/${lesson.id}`}
                      className="group flex items-center gap-4 px-6 py-4 hover:bg-white/4 transition-colors"
                    >
                      {/* Lesson number / check */}
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold shrink-0 ${
                        done
                          ? "bg-emerald-500/20 text-emerald-400 border border-emerald-500/30"
                          : "bg-white/8 text-zinc-400 border border-white/10"
                      }`}>
                        {done ? <CheckCircle2 size={15} /> : lessonIdx + 1}
                      </div>

                      <div className="flex-1 min-w-0">
                        <div className="font-medium text-white group-hover:text-indigo-300 transition-colors truncate">
                          {lesson.title}
                        </div>
                        <div className="text-xs text-zinc-500 mt-0.5 flex items-center gap-3">
                          <span className="flex items-center gap-1"><Clock size={10} /> {lesson.quiz.length} quiz Q{lesson.quiz.length !== 1 ? "s" : ""}</span>
                          {quizScore && (
                            <span className={`font-medium ${quizScore.score === quizScore.total ? "text-emerald-400" : "text-yellow-400"}`}>
                              {quizScore.score}/{quizScore.total} score
                            </span>
                          )}
                        </div>
                      </div>

                      <ChevronRight size={15} className="text-zinc-600 group-hover:text-indigo-400 group-hover:translate-x-0.5 transition-all shrink-0" />
                    </Link>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
