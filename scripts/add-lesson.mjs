#!/usr/bin/env node
/**
 * Daily lesson writer — called by GitHub Actions each morning.
 * Reads lib/content.ts, finds the next uncovered topic, calls Claude API
 * to generate a full explanatory lesson, inserts it into content.ts.
 */

import { readFileSync, writeFileSync } from "fs";
import { execSync } from "child_process";

const ANTHROPIC_API_KEY = process.env.ANTHROPIC_API_KEY;
if (!ANTHROPIC_API_KEY) {
  console.error("Missing ANTHROPIC_API_KEY environment variable");
  process.exit(1);
}

// ── Topic queue ──────────────────────────────────────────────────────────────
const TOPICS = [
  { lessonId: "trie-basics",         moduleId: "trie",             moduleTitle: "Trie (Prefix Tree)",         icon: "🌳", desc: "Prefix-based string search in O(L) time",             lessonTitle: "Insert, Search & startsWith" },
  { lessonId: "segment-tree",        moduleId: "segment-tree",     moduleTitle: "Segment Tree",               icon: "📐", desc: "Range sum and range min/max queries in O(log n)",     lessonTitle: "Range Sum & Range Min Queries" },
  { lessonId: "dijkstra",            moduleId: "shortest-paths",   moduleTitle: "Shortest Paths",             icon: "🗺️", desc: "Single-source shortest paths in weighted graphs",      lessonTitle: "Dijkstra's Algorithm" },
  { lessonId: "bellman-ford",        moduleId: "shortest-paths",   moduleTitle: "Shortest Paths",             icon: "🗺️", desc: "Single-source shortest paths in weighted graphs",      lessonTitle: "Bellman-Ford & Negative Cycles" },
  { lessonId: "edit-distance",       moduleId: "string-dp",        moduleTitle: "String DP",                  icon: "✏️", desc: "Dynamic programming on string transformations",        lessonTitle: "Edit Distance (Levenshtein)" },
  { lessonId: "lcs",                 moduleId: "string-dp",        moduleTitle: "String DP",                  icon: "✏️", desc: "Dynamic programming on string transformations",        lessonTitle: "Longest Common Subsequence" },
  { lessonId: "word-break",          moduleId: "string-dp",        moduleTitle: "String DP",                  icon: "✏️", desc: "Dynamic programming on string transformations",        lessonTitle: "Word Break & Palindrome Partitioning" },
  { lessonId: "house-robber",        moduleId: "linear-dp",        moduleTitle: "Linear DP",                  icon: "🏠", desc: "DP on arrays and sequences",                          lessonTitle: "House Robber & Max Non-Adjacent Sum" },
  { lessonId: "stock-trading",       moduleId: "linear-dp",        moduleTitle: "Linear DP",                  icon: "🏠", desc: "DP on arrays and sequences",                          lessonTitle: "Best Time to Buy & Sell Stock" },
  { lessonId: "coin-change-ways",    moduleId: "counting-dp",      moduleTitle: "Counting DP",                icon: "🔢", desc: "Count the number of ways to reach a target",          lessonTitle: "Coin Change II — Count Ways" },
  { lessonId: "kmp-algorithm",       moduleId: "advanced-strings", moduleTitle: "Advanced Strings",           icon: "🔍", desc: "Linear-time pattern matching and string search",       lessonTitle: "KMP Pattern Matching" },
  { lessonId: "rabin-karp",          moduleId: "advanced-strings", moduleTitle: "Advanced Strings",           icon: "🔍", desc: "Linear-time pattern matching and string search",       lessonTitle: "Rabin-Karp Rolling Hash" },
  { lessonId: "quick-select",        moduleId: "divide-conquer",   moduleTitle: "Divide & Conquer",           icon: "⚡", desc: "Partition-based selection and sorting techniques",     lessonTitle: "QuickSelect — Kth Smallest in O(n)" },
  { lessonId: "dutch-flag",          moduleId: "divide-conquer",   moduleTitle: "Divide & Conquer",           icon: "⚡", desc: "Partition-based selection and sorting techniques",     lessonTitle: "Dutch National Flag 3-way Partition" },
  { lessonId: "fenwick-tree",        moduleId: "range-queries",    moduleTitle: "Range Queries",              icon: "📊", desc: "Efficient prefix sum and point update structures",      lessonTitle: "Fenwick Tree (Binary Indexed Tree)" },
  { lessonId: "matrix-dp",           moduleId: "2d-dp",            moduleTitle: "2D Dynamic Programming",    icon: "🔲", desc: "Grid and matrix DP patterns",                         lessonTitle: "Unique Paths, Min Path Sum & Grid DP" },
  { lessonId: "interval-dp",         moduleId: "interval-dp",      moduleTitle: "Interval DP",               icon: "📏", desc: "DP over intervals and substrings",                    lessonTitle: "Burst Balloons & Matrix Chain Multiplication" },
  { lessonId: "bipartite-check",     moduleId: "advanced-graphs",  moduleTitle: "Advanced Graphs",            icon: "🕸️", desc: "Graph coloring, SCC, and MST algorithms",              lessonTitle: "Bipartite Check & Graph Coloring" },
  { lessonId: "scc-tarjan",          moduleId: "advanced-graphs",  moduleTitle: "Advanced Graphs",            icon: "🕸️", desc: "Graph coloring, SCC, and MST algorithms",              lessonTitle: "Strongly Connected Components (Tarjan)" },
  { lessonId: "prims-mst",           moduleId: "advanced-graphs",  moduleTitle: "Advanced Graphs",            icon: "🕸️", desc: "Graph coloring, SCC, and MST algorithms",              lessonTitle: "Prim's Minimum Spanning Tree" },
  { lessonId: "floyd-warshall",      moduleId: "shortest-paths",   moduleTitle: "Shortest Paths",             icon: "🗺️", desc: "Single-source shortest paths in weighted graphs",      lessonTitle: "Floyd-Warshall All-Pairs Shortest Path" },
  { lessonId: "spiral-matrix",       moduleId: "matrix-problems",  moduleTitle: "Matrix Problems",            icon: "🌀", desc: "2D array traversal and manipulation patterns",         lessonTitle: "Spiral Matrix, Rotation & Search" },
  { lessonId: "number-theory",       moduleId: "math-algorithms",  moduleTitle: "Math & Probability",         icon: "🔢", desc: "Mathematical algorithms and number theory",            lessonTitle: "GCD, LCM, Prime Sieve & Modular Arithmetic" },
  { lessonId: "reservoir-sampling",  moduleId: "math-algorithms",  moduleTitle: "Math & Probability",         icon: "🔢", desc: "Mathematical algorithms and number theory",            lessonTitle: "Reservoir Sampling & Randomized Algorithms" },
  { lessonId: "regex-dp",            moduleId: "advanced-dp",      moduleTitle: "Advanced DP",               icon: "🧮", desc: "Hard DP problems: regex, wildcard, game theory",       lessonTitle: "Regular Expression & Wildcard Matching" },
];

// ── Read content.ts and find existing lesson IDs ─────────────────────────────
const contentPath = "lib/content.ts";
const contentTs = readFileSync(contentPath, "utf-8");

// Extract all id: "..." values from lesson objects
const existingIds = new Set(
  [...contentTs.matchAll(/id:\s*["']([a-z0-9-]+)["']/g)].map((m) => m[1])
);

console.log(`Found ${existingIds.size} existing IDs`);

// ── Pick next uncovered topic ─────────────────────────────────────────────────
const topic = TOPICS.find((t) => !existingIds.has(t.lessonId));

if (!topic) {
  console.log("All 25 topics are already covered — nothing to add today.");
  process.exit(0);
}

console.log(`Adding lesson: ${topic.lessonTitle} (${topic.lessonId})`);

// Check if this topic's module already exists in the file
const moduleAlreadyExists = contentTs.includes(`id: "${topic.moduleId}"`);

// ── Build Claude prompt ───────────────────────────────────────────────────────
const prompt = `You are writing a lesson for a Java + DSA learning app. Return ONLY valid TypeScript — no markdown fences, no explanation, no extra text.

${moduleAlreadyExists
  ? `The module "${topic.moduleId}" already exists. Return ONLY the lesson object to append inside its lessons array (starting with { id: ...}).`
  : `Return a complete new module object (starting with { id: "${topic.moduleId}"...}).`
}

Topic: ${topic.lessonTitle}
LessonId: ${topic.lessonId}
ModuleId: ${topic.moduleId}
Module title: ${topic.moduleTitle}
Module icon: ${topic.icon}
Module description: ${topic.desc}

The lesson content field MUST include ALL of these sections in markdown:

## Real-World Analogy
A 2-3 sentence everyday analogy that explains the concept intuitively before any code.

## The Problem It Solves
What was hard before? What is the naive approach and why is it slow? Show naive complexity vs optimized complexity.

## How It Works — Step by Step
Walk through the algorithm on a small concrete example with numbered steps. Show state at each step.
Include an ASCII diagram if the structure is visual (tree, stack, array, graph).

## Complexity
| Operation | Time | Space | Notes |
|-----------|------|-------|-------|
(fill in all relevant operations)

## When To Use
- 3-4 bullet points of good use cases

## When NOT To Use
- 2-3 bullet points of bad fit cases

## Common Mistakes
- 2-3 beginner pitfalls with this topic

The content should be at least 300 words and feel like a patient teacher explaining from scratch.

The code field MUST:
- Start with a /* block comment */ explaining what the class demonstrates and the key insight
- Have inline comments on EVERY non-trivial line explaining WHY (not just what)
- Include a main() with 3-4 test cases, expected output shown in comments
- Be 60-100 lines, complete and runnable with all imports
- No pseudo-code — only valid Java

The quiz MUST have exactly 3 questions:
1. Conceptual — tests understanding of WHY it works
2. Complexity — tests knowledge of time/space complexity
3. Application — tests knowing WHEN to use it
Each question: 4 options, answer is 0-indexed integer, explanation is 2+ sentences.

ESCAPING inside TypeScript template literals (content and code fields use backtick strings):
- Literal backtick → \\${"\\`"}
- Literal backslash → \\\\
- Dollar-brace → \\${"{"}

${moduleAlreadyExists ? `Return ONLY this structure (no surrounding module wrapper):
{
  id: "${topic.lessonId}",
  title: "${topic.lessonTitle}",
  content: \`...\`,
  code: \`...\`,
  quiz: [...],
},` : `Return ONLY this structure:
      {
        id: "${topic.moduleId}",
        title: "${topic.moduleTitle}",
        icon: "${topic.icon}",
        description: "${topic.desc}",
        lessons: [
          {
            id: "${topic.lessonId}",
            title: "${topic.lessonTitle}",
            content: \`...\`,
            code: \`...\`,
            quiz: [...],
          },
        ],
      },`}`;

// ── Call Claude API ───────────────────────────────────────────────────────────
console.log("Calling Claude API...");

const response = await fetch("https://api.anthropic.com/v1/messages", {
  method: "POST",
  headers: {
    "x-api-key": ANTHROPIC_API_KEY,
    "anthropic-version": "2023-06-01",
    "content-type": "application/json",
  },
  body: JSON.stringify({
    model: "claude-sonnet-4-6",
    max_tokens: 8000,
    messages: [{ role: "user", content: prompt }],
  }),
});

if (!response.ok) {
  const err = await response.text();
  console.error("Claude API error:", err);
  process.exit(1);
}

const data = await response.json();
const generated = data.content[0].text.trim();

console.log("Claude response length:", generated.length, "chars");

// ── Insert into content.ts ────────────────────────────────────────────────────
const INSERTION_MARKER = `        ],
      },
    ],
  },
];

export const complexityData = {`;

if (!contentTs.includes(INSERTION_MARKER)) {
  console.error("Could not find insertion marker in content.ts");
  process.exit(1);
}

let updated;

if (moduleAlreadyExists) {
  // Append lesson into the existing module's lessons array.
  // Find the pattern:  id: "MODULE_ID" ... lessons: [ ... ]
  // and insert before the closing ],  of that lessons array.
  // Strategy: find last occurrence of the module, then find its lessons closing bracket.
  const moduleMarker = `id: "${topic.moduleId}"`;
  const moduleStart = contentTs.lastIndexOf(moduleMarker);
  if (moduleStart === -1) {
    console.error(`Could not find module ${topic.moduleId} in content.ts`);
    process.exit(1);
  }
  // From moduleStart, find the next "        ],\n      }," which closes lessons array
  const afterModule = contentTs.slice(moduleStart);
  const lessonArrayClose = "        ],\n      },";
  const closeIdx = afterModule.indexOf(lessonArrayClose);
  if (closeIdx === -1) {
    console.error("Could not find lessons array closing bracket");
    process.exit(1);
  }
  const absoluteClose = moduleStart + closeIdx;
  updated =
    contentTs.slice(0, absoluteClose) +
    "          " + generated.trimEnd() + "\n" +
    contentTs.slice(absoluteClose);
} else {
  // Insert new module before the DSA track closing
  updated = contentTs.replace(
    INSERTION_MARKER,
    generated.trimEnd() + "\n" + INSERTION_MARKER
  );
}

writeFileSync(contentPath, updated, "utf-8");
console.log("Written to content.ts");

// Save lesson title for commit message
writeFileSync("/tmp/lesson-title.txt", topic.lessonTitle);
console.log("Done:", topic.lessonTitle);
