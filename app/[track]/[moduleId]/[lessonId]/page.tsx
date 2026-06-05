"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { tracks } from "@/lib/content";
import { loadProgress, saveQuizScore, markComplete } from "@/lib/progress";
import CodeBlock from "@/components/CodeBlock";
import QuizCard from "@/components/QuizCard";
import MarkdownContent from "@/components/MarkdownContent";
import {
  ChevronRight, ChevronLeft, Home,
  Code2, HelpCircle, BookOpen, CheckCircle2
} from "lucide-react";

type Tab = "lesson" | "code" | "quiz";

export default function LessonPage() {
  const params = useParams();
  const trackId = params.track as string;
  const moduleId = params.moduleId as string;
  const lessonId = params.lessonId as string;

  const track = tracks.find((t) => t.id === trackId);
  const mod = track?.modules.find((m) => m.id === moduleId);
  const lesson = mod?.lessons.find((l) => l.id === lessonId);

  const [tab, setTab] = useState<Tab>("lesson");
  const [progress, setProgress] = useState({ completed: [] as string[], quizScores: {} as Record<string, {score:number;total:number}> });
  const [quizDone, setQuizDone] = useState(false);

  const key = `${trackId}__${moduleId}__${lessonId}`;

  useEffect(() => {
    const p = loadProgress();
    setProgress(p);
    setQuizDone(!!p.quizScores[key]);
    // Mark as visited
    markComplete(key);
  }, [key]);

  if (!track || !mod || !lesson) {
    return <div className="min-h-screen bg-[#08080f] flex items-center justify-center text-zinc-500">Lesson not found</div>;
  }

  // Prev / next lesson
  const allLessons = track.modules.flatMap((m) =>
    m.lessons.map((l) => ({ ...l, moduleId: m.id }))
  );
  const curIdx = allLessons.findIndex((l) => l.id === lessonId && l.moduleId === moduleId);
  const prevLesson = curIdx > 0 ? allLessons[curIdx - 1] : null;
  const nextLesson = curIdx < allLessons.length - 1 ? allLessons[curIdx + 1] : null;

  const isDone = progress.completed.includes(key);
  const quizScore = progress.quizScores[key];

  const handleQuizComplete = (score: number, total: number) => {
    saveQuizScore(key, score, total);
    setProgress(loadProgress());
    setQuizDone(true);
  };

  const tabs: { id: Tab; label: string; icon: React.ReactNode }[] = [
    { id: "lesson", label: "Lesson", icon: <BookOpen size={14} /> },
    { id: "code", label: "Code", icon: <Code2 size={14} /> },
    { id: "quiz", label: `Quiz (${lesson.quiz.length})`, icon: <HelpCircle size={14} /> },
  ];

  return (
    <div className="min-h-screen bg-[#08080f] flex flex-col">
      {/* Top bar */}
      <div className="border-b border-white/5 bg-white/2 shrink-0">
        <div className="max-w-4xl mx-auto px-6 py-4">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-xs text-zinc-500 mb-3 flex-wrap">
            <Link href="/" className="hover:text-white transition-colors flex items-center gap-1"><Home size={11} /> Home</Link>
            <ChevronRight size={9} />
            <Link href={`/${trackId}`} className="hover:text-white transition-colors">{track.title}</Link>
            <ChevronRight size={9} />
            <span>{mod.title}</span>
            <ChevronRight size={9} />
            <span className="text-zinc-300">{lesson.title}</span>
          </div>

          {/* Title row */}
          <div className="flex items-start justify-between gap-4">
            <div>
              <h1 className="text-xl font-bold text-white flex items-center gap-2">
                {lesson.title}
                {isDone && <CheckCircle2 size={16} className="text-emerald-400 shrink-0" />}
              </h1>
              {quizScore && (
                <p className={`text-xs mt-1 ${quizScore.score === quizScore.total ? "text-emerald-400" : "text-yellow-400"}`}>
                  Quiz: {quizScore.score}/{quizScore.total} · {Math.round(quizScore.score / quizScore.total * 100)}%
                </p>
              )}
            </div>

            {/* Prev / Next */}
            <div className="flex gap-2 shrink-0">
              {prevLesson && (
                <Link
                  href={`/${trackId}/${prevLesson.moduleId}/${prevLesson.id}`}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/6 hover:bg-white/10 text-zinc-400 hover:text-white text-xs font-medium transition-all"
                >
                  <ChevronLeft size={13} /> Prev
                </Link>
              )}
              {nextLesson && (
                <Link
                  href={`/${trackId}/${nextLesson.moduleId}/${nextLesson.id}`}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-medium transition-all"
                >
                  Next <ChevronRight size={13} />
                </Link>
              )}
            </div>
          </div>

          {/* Tabs */}
          <div className="flex gap-1 mt-4">
            {tabs.map((t) => (
              <button
                key={t.id}
                onClick={() => setTab(t.id)}
                className={`flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  tab === t.id
                    ? "bg-white/10 text-white"
                    : "text-zinc-500 hover:text-zinc-300 hover:bg-white/5"
                }`}
              >
                {t.icon}
                {t.label}
                {t.id === "quiz" && quizDone && (
                  <CheckCircle2 size={11} className="text-emerald-400 ml-0.5" />
                )}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 max-w-4xl w-full mx-auto px-6 py-8">
        {tab === "lesson" && (
          <div className="prose-custom">
            <MarkdownContent content={lesson.content} />
            <div className="mt-8 flex gap-3">
              <button
                onClick={() => setTab("code")}
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/8 hover:bg-white/12 text-white text-sm font-medium transition-all"
              >
                <Code2 size={15} /> View Code Example
              </button>
              <button
                onClick={() => setTab("quiz")}
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-medium transition-all"
              >
                <HelpCircle size={15} /> Take Quiz
              </button>
            </div>
          </div>
        )}

        {tab === "code" && (
          <div className="space-y-4">
            <p className="text-zinc-400 text-sm">
              Complete, runnable Java code for this lesson. Copy it and run with{" "}
              <code className="text-amber-300 bg-white/8 px-1.5 py-0.5 rounded text-xs font-mono">javac + java</code>
            </p>
            <CodeBlock code={lesson.code} language="java" />
            <div className="mt-6">
              <button
                onClick={() => setTab("quiz")}
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-medium transition-all"
              >
                <HelpCircle size={15} /> Take Quiz to complete lesson
              </button>
            </div>
          </div>
        )}

        {tab === "quiz" && (
          <div className="max-w-2xl">
            <QuizCard quiz={lesson.quiz} onComplete={handleQuizComplete} />
            {quizDone && nextLesson && (
              <div className="mt-4 flex justify-end">
                <Link
                  href={`/${trackId}/${nextLesson.moduleId}/${nextLesson.id}`}
                  className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-medium transition-all"
                >
                  Next Lesson <ChevronRight size={15} />
                </Link>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
