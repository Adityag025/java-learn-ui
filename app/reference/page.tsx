import Link from "next/link";
import { complexityData } from "@/lib/content";
import { Home, ChevronRight } from "lucide-react";

function badge(text: string, type: "good" | "bad" | "neutral") {
  const colors = {
    good: "bg-emerald-500/15 text-emerald-300 border-emerald-500/20",
    bad: "bg-red-500/15 text-red-300 border-red-500/20",
    neutral: "bg-zinc-700/50 text-zinc-300 border-zinc-600/30",
  };
  return (
    <span className={`inline-block px-2 py-0.5 rounded-md text-xs font-mono border ${colors[type]}`}>
      {text}
    </span>
  );
}

function rateComplexity(c: string): "good" | "bad" | "neutral" {
  if (c.includes("O(1)")) return "good";
  if (c.includes("O(log")) return "good";
  if (c.includes("O(n²)")) return "bad";
  return "neutral";
}

export default function ReferencePage() {
  return (
    <div className="min-h-screen bg-[#08080f]">
      {/* Header */}
      <div className="border-b border-white/5 bg-white/2">
        <div className="max-w-5xl mx-auto px-6 py-5">
          <div className="flex items-center gap-2 text-xs text-zinc-500 mb-4">
            <Link href="/" className="hover:text-white transition-colors flex items-center gap-1">
              <Home size={12} /> Home
            </Link>
            <ChevronRight size={10} />
            <span className="text-zinc-300">Big-O Reference</span>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-3xl">📊</span>
            <div>
              <h1 className="text-2xl font-bold text-white">Big-O Complexity Reference</h1>
              <p className="text-zinc-500 text-sm mt-0.5">Time & space complexity cheat sheet</p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-6 py-8 space-y-10">

        {/* Legend */}
        <div className="flex items-center gap-4 text-xs text-zinc-400">
          <span>Legend:</span>
          {badge("O(1)", "good")} <span>Constant (best)</span>
          {badge("O(n²)", "bad")} <span>Quadratic (avoid)</span>
          {badge("O(n)", "neutral")} <span>Linear</span>
        </div>

        {/* Data Structures */}
        <div>
          <h2 className="text-xl font-bold text-white mb-4">Data Structures</h2>
          <div className="rounded-2xl overflow-hidden border border-white/8">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-white/5 border-b border-white/8">
                  <th className="text-left px-5 py-3 text-zinc-400 font-medium">Operation</th>
                  <th className="text-center px-5 py-3 text-zinc-400 font-medium">Average Case</th>
                  <th className="text-center px-5 py-3 text-zinc-400 font-medium">Worst Case</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {complexityData.dataStructures.map((row, i) => (
                  <tr key={i} className="hover:bg-white/3 transition-colors">
                    <td className="px-5 py-3 text-zinc-300 font-medium">{row.name}</td>
                    <td className="px-5 py-3 text-center">{badge(row.avg, rateComplexity(row.avg))}</td>
                    <td className="px-5 py-3 text-center">{badge(row.worst, rateComplexity(row.worst))}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Sorting */}
        <div>
          <h2 className="text-xl font-bold text-white mb-4">Sorting Algorithms</h2>
          <div className="rounded-2xl overflow-hidden border border-white/8">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-white/5 border-b border-white/8">
                  <th className="text-left px-5 py-3 text-zinc-400 font-medium">Algorithm</th>
                  <th className="text-center px-5 py-3 text-zinc-400 font-medium">Best</th>
                  <th className="text-center px-5 py-3 text-zinc-400 font-medium">Average</th>
                  <th className="text-center px-5 py-3 text-zinc-400 font-medium">Worst</th>
                  <th className="text-center px-5 py-3 text-zinc-400 font-medium">Space</th>
                  <th className="text-center px-5 py-3 text-zinc-400 font-medium">Stable</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {complexityData.sorting.map((row, i) => (
                  <tr key={i} className="hover:bg-white/3 transition-colors">
                    <td className="px-5 py-3 text-white font-medium">{row.name}</td>
                    <td className="px-5 py-3 text-center">{badge(row.best, rateComplexity(row.best))}</td>
                    <td className="px-5 py-3 text-center">{badge(row.avg, rateComplexity(row.avg))}</td>
                    <td className="px-5 py-3 text-center">{badge(row.worst, rateComplexity(row.worst))}</td>
                    <td className="px-5 py-3 text-center">{badge(row.space, rateComplexity(row.space))}</td>
                    <td className="px-5 py-3 text-center text-lg">{row.stable ? "✅" : "❌"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Tips */}
        <div className="rounded-2xl bg-indigo-500/8 border border-indigo-500/20 p-6">
          <h3 className="text-white font-bold mb-3">Quick Rules to Remember</h3>
          <ul className="space-y-2 text-sm text-zinc-300">
            {[
              "Use HashMap/HashSet when you need O(1) lookups by key",
              "Binary search gives O(log n) — but only works on sorted data",
              "Merge Sort is always O(n log n) and stable — use when stability matters",
              "Quick Sort is faster in practice despite O(n²) worst case",
              "Stack for DFS, Queue for BFS",
              "Two pointers / sliding window convert O(n²) brute force → O(n)",
              "DP converts exponential recursion → polynomial with memoization",
            ].map((tip, i) => (
              <li key={i} className="flex gap-2">
                <span className="text-indigo-400 shrink-0">▸</span>
                {tip}
              </li>
            ))}
          </ul>
        </div>

      </div>
    </div>
  );
}
