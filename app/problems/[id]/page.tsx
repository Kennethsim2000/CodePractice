"use client";

import { useState, useRef, useCallback, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import dynamic from "next/dynamic";
import Link from "next/link";
import { getProblem } from "../../../lib/problems";

const Editor = dynamic(() => import("@monaco-editor/react"), { ssr: false });

const difficultyConfig: Record<
  string,
  { text: string; bar: string; badge: string }
> = {
  Easy: {
    text: "text-emerald-300",
    bar: "bg-emerald-400",
    badge:
      "bg-emerald-400/10 text-emerald-300 ring-1 ring-inset ring-emerald-400/30",
  },
  Medium: {
    text: "text-amber-300",
    bar: "bg-amber-400",
    badge: "bg-amber-400/10 text-amber-300 ring-1 ring-inset ring-amber-400/30",
  },
  Hard: {
    text: "text-rose-300",
    bar: "bg-rose-400",
    badge: "bg-rose-400/10 text-rose-300 ring-1 ring-inset ring-rose-400/30",
  },
};

interface RunResult {
  stdout: string;
  stderr: string;
  compileOutput: string;
  status: string;
  error?: string;
}

interface TestResult {
  input: string;
  expected: string;
  got: string;
  passed: boolean;
  status: string;
}

async function judge(code: string, stdin: string): Promise<RunResult> {
  const res = await fetch("/api/run", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ code, stdin }),
  });

  return res.json();
}

const MIN_PANEL_HEIGHT = 80;
const MAX_PANEL_HEIGHT = 600;
const DEFAULT_PANEL_HEIGHT = 224;

export default function ProblemPage() {
  const params = useParams<{ id: string }>();
  const router = useRouter();

  const id = Number(params.id);
  const problem = getProblem(id);

  const [code, setCode] = useState(problem?.starterCode ?? "");
  const [running, setRunning] = useState(false);
  const [testing, setTesting] = useState(false);

  const [showAnswer, setShowAnswer] = useState(false);

  const [runOutput, setRunOutput] = useState<string | null>(null);
  const [testResults, setTestResults] = useState<TestResult[] | null>(null);
  const [outputTab, setOutputTab] = useState<"run" | "test">("run");

  const [panelHeight, setPanelHeight] = useState(DEFAULT_PANEL_HEIGHT);
  const [mobileTab, setMobileTab] = useState<"description" | "editor">("description");
  const [editorFontSize, setEditorFontSize] = useState(14);
  const [answerFontSize, setAnswerFontSize] = useState(14);
  const [editorCopied, setEditorCopied] = useState(false);
  const [showSelectableEditor, setShowSelectableEditor] = useState(false);
  const [answerCopied, setAnswerCopied] = useState(false);

  const editorContainerRef = useRef<HTMLDivElement | null>(null);
  const answerContainerRef = useRef<HTMLDivElement | null>(null);
  const pinchStartDistance = useRef<number | null>(null);
  const pinchStartFontSize = useRef(14);
  const answerPinchStartDistance = useRef<number | null>(null);
  const answerPinchStartFontSize = useRef(14);

  useEffect(() => {
    const container = editorContainerRef.current;
    if (!container) return;

    const distanceBetweenTouches = (touches: TouchList) => {
      const dx = touches[0].clientX - touches[1].clientX;
      const dy = touches[0].clientY - touches[1].clientY;
      return Math.hypot(dx, dy);
    };

    const handleTouchStart = (event: TouchEvent) => {
      if (event.touches.length !== 2) return;

      pinchStartDistance.current = distanceBetweenTouches(event.touches);
      pinchStartFontSize.current = editorFontSize;
    };

    const handleTouchMove = (event: TouchEvent) => {
      if (event.touches.length !== 2 || pinchStartDistance.current === null) {
        return;
      }

      // Prevent the browser from page-zooming; scale the editor text instead.
      event.preventDefault();

      const scale =
        distanceBetweenTouches(event.touches) / pinchStartDistance.current;
      const nextFontSize = Math.min(
        28,
        Math.max(8, Math.round(pinchStartFontSize.current * scale)),
      );

      setEditorFontSize(nextFontSize);
    };

    const resetPinch = (event: TouchEvent) => {
      if (event.touches.length < 2) {
        pinchStartDistance.current = null;
      }
    };

    container.addEventListener("touchstart", handleTouchStart, {
      capture: true,
      passive: true,
    });
    container.addEventListener("touchmove", handleTouchMove, {
      capture: true,
      passive: false,
    });
    container.addEventListener("touchend", resetPinch, {
      capture: true,
      passive: true,
    });
    container.addEventListener("touchcancel", resetPinch, {
      capture: true,
      passive: true,
    });

    return () => {
      container.removeEventListener("touchstart", handleTouchStart, true);
      container.removeEventListener("touchmove", handleTouchMove, true);
      container.removeEventListener("touchend", resetPinch, true);
      container.removeEventListener("touchcancel", resetPinch, true);
    };
  }, [editorFontSize]);

  useEffect(() => {
    const container = answerContainerRef.current;
    if (!container || !showAnswer) return;

    const distanceBetweenTouches = (touches: TouchList) => {
      const dx = touches[0].clientX - touches[1].clientX;
      const dy = touches[0].clientY - touches[1].clientY;
      return Math.hypot(dx, dy);
    };

    const handleTouchStart = (event: TouchEvent) => {
      if (event.touches.length !== 2) return;

      answerPinchStartDistance.current = distanceBetweenTouches(event.touches);
      answerPinchStartFontSize.current = answerFontSize;
    };

    const handleTouchMove = (event: TouchEvent) => {
      if (
        event.touches.length !== 2 ||
        answerPinchStartDistance.current === null
      ) {
        return;
      }

      // Scale the answer text ourselves so this works in Chrome Desktop site mode too.
      event.preventDefault();

      const scale =
        distanceBetweenTouches(event.touches) /
        answerPinchStartDistance.current;
      const nextFontSize = Math.min(
        28,
        Math.max(8, Math.round(answerPinchStartFontSize.current * scale)),
      );

      setAnswerFontSize(nextFontSize);
    };

    const resetPinch = (event: TouchEvent) => {
      if (event.touches.length < 2) {
        answerPinchStartDistance.current = null;
      }
    };

    container.addEventListener("touchstart", handleTouchStart, {
      capture: true,
      passive: true,
    });
    container.addEventListener("touchmove", handleTouchMove, {
      capture: true,
      passive: false,
    });
    container.addEventListener("touchend", resetPinch, {
      capture: true,
      passive: true,
    });
    container.addEventListener("touchcancel", resetPinch, {
      capture: true,
      passive: true,
    });

    return () => {
      container.removeEventListener("touchstart", handleTouchStart, true);
      container.removeEventListener("touchmove", handleTouchMove, true);
      container.removeEventListener("touchend", resetPinch, true);
      container.removeEventListener("touchcancel", resetPinch, true);
    };
  }, [answerFontSize, showAnswer]);

  const dragStartY = useRef<number | null>(null);
  const dragStartHeight = useRef<number>(DEFAULT_PANEL_HEIGHT);

  const onDragStart = useCallback(
    (e: React.MouseEvent) => {
      e.preventDefault();

      dragStartY.current = e.clientY;
      dragStartHeight.current = panelHeight;

      const onMove = (ev: MouseEvent) => {
        if (dragStartY.current === null) return;

        const delta = dragStartY.current - ev.clientY;

        const next = Math.min(
          MAX_PANEL_HEIGHT,
          Math.max(MIN_PANEL_HEIGHT, dragStartHeight.current + delta),
        );

        setPanelHeight(next);
      };

      const onUp = () => {
        dragStartY.current = null;

        window.removeEventListener("mousemove", onMove);
        window.removeEventListener("mouseup", onUp);
      };

      window.addEventListener("mousemove", onMove);
      window.addEventListener("mouseup", onUp);
    },
    [panelHeight],
  );

  async function copyEditorCode() {
    try {
      await navigator.clipboard.writeText(code);
      setEditorCopied(true);
      window.setTimeout(() => setEditorCopied(false), 1500);
    } catch {
      setEditorCopied(false);
    }
  }

  async function copyAnswerCode() {
    try {
      await navigator.clipboard.writeText(problem?.answer ?? "");
      setAnswerCopied(true);
      window.setTimeout(() => setAnswerCopied(false), 1500);
    } catch {
      setAnswerCopied(false);
    }
  }

  async function runCode() {
    if (!problem) return;

    setRunning(true);
    setRunOutput(null);
    setOutputTab("run");

    try {
      const stdin = problem.testCases[0]?.input ?? "";
      const data = await judge(code, stdin);

      const text =
        data.stdout || data.stderr || data.compileOutput || data.error || "";

      setRunOutput(`[${data.status}]\n${text}`);
    } catch (err) {
      setRunOutput(`[Network Error]\n${String(err)}`);
    } finally {
      setRunning(false);
    }
  }

  async function runTests() {
    if (!problem) return;

    setTesting(true);
    setTestResults(null);
    setOutputTab("test");

    const results: TestResult[] = [];

    for (const tc of problem.testCases) {
      try {
        const data = await judge(code, tc.input);

        if (data.compileOutput?.trim()) {
          results.push({
            input: tc.input,
            expected: tc.expectedOutput,
            got: "",
            passed: false,
            status: "Compile Error",
          });

          continue;
        }

        if (data.stderr?.trim() && !data.stdout?.trim()) {
          results.push({
            input: tc.input,
            expected: tc.expectedOutput,
            got: "",
            passed: false,
            status: data.status ?? "Runtime Error",
          });

          continue;
        }

        const got = (data.stdout ?? "").trim();
        const expected = tc.expectedOutput.trim();

        results.push({
          input: tc.input,
          expected,
          got,
          passed: got === expected,
          status: data.status ?? "Unknown",
        });
      } catch {
        results.push({
          input: tc.input,
          expected: tc.expectedOutput,
          got: "",
          passed: false,
          status: "Network Error",
        });
      }
    }

    setTestResults(results);
    setTesting(false);
  }

  if (!problem) {
    return (
      <div className="min-h-screen bg-[#0B0B1A] text-white flex items-center justify-center">
        <div className="text-center">
          <p className="font-mono text-slate-500 mb-4">
            404 — problem not found
          </p>

          <Link
            href="/"
            className="text-violet-300 hover:text-violet-200 font-mono text-sm"
          >
            ← back to problems
          </Link>
        </div>
      </div>
    );
  }

  const cfg = difficultyConfig[problem.difficulty];

  const busy = running || testing;

  const passed = testResults?.filter((r) => r.passed).length ?? 0;
  const total = testResults?.length ?? 0;

  const allPassed = testResults !== null && passed === total;

  const panelOpen = runOutput !== null || testResults !== null;

  return (
    <div className="h-dvh bg-[#0B0B1A] text-white relative overflow-hidden flex flex-col">
      {/* Ambient glow */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -left-40 h-[26rem] w-[26rem] rounded-full bg-violet-600/20 blur-[120px]" />

        <div className="absolute bottom-0 right-0 h-[20rem] w-[20rem] rounded-full bg-cyan-500/15 blur-[120px]" />
      </div>

      {/* Top bar */}
      <header className="relative z-10 grid grid-cols-[auto_auto_minmax(0,1fr)_auto] sm:flex items-center gap-3 sm:gap-4 px-4 sm:px-6 py-3 sm:py-4 border-b border-white/10 bg-white/[0.02] backdrop-blur-sm shrink-0">
        <button
          onClick={() => router.push("/")}
          className="font-mono text-sm text-slate-400 hover:text-white transition-colors flex items-center gap-1.5"
        >
          <svg
            className="w-4 h-4"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2.5}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M15 19l-7-7 7-7"
            />
          </svg>
          problems
        </button>

        <div className={`h-1.5 w-1.5 rounded-full ${cfg.bar}`} />

        <h1 className="min-w-0 truncate font-mono font-semibold text-sm text-slate-100">
          {problem.title}
        </h1>

        <span
          className={`px-2.5 py-0.5 rounded-full text-xs font-semibold font-mono ${cfg.badge}`}
        >
          {problem.difficulty}
        </span>

        <div className="col-span-2 sm:ml-auto flex items-center justify-end gap-2 min-w-0">
          {/* Show Answer */}
          <button
            onClick={() => setShowAnswer((prev) => !prev)}
            className="flex items-center gap-1.5 px-2.5 sm:px-4 py-2 sm:py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-slate-300 text-xs sm:text-sm font-semibold font-mono transition-colors whitespace-nowrap"
          >
            <svg
              className="w-3.5 h-3.5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
              />

              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
              />
            </svg>

            {showAnswer ? "Hide Answer" : "Show Answer"}
          </button>

          {/* Run */}
          <button
            onClick={runCode}
            disabled={busy}
            className="flex items-center gap-1.5 px-3 sm:px-4 py-2 sm:py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 disabled:opacity-40 disabled:cursor-not-allowed text-slate-200 text-xs sm:text-sm font-semibold font-mono transition-colors whitespace-nowrap"
          >
            {running ? (
              <>
                <SpinIcon />
                Running…
              </>
            ) : (
              <>
                <svg
                  className="w-3.5 h-3.5"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M8 5v14l11-7z" />
                </svg>
                Run
              </>
            )}
          </button>

          {/* Test */}
          <button
            onClick={runTests}
            disabled={busy}
            className="flex items-center gap-1.5 px-3 sm:px-4 py-2 sm:py-1.5 rounded-lg bg-violet-500 hover:bg-violet-400 disabled:opacity-40 disabled:cursor-not-allowed text-white text-xs sm:text-sm font-semibold font-mono transition-colors shadow-[0_0_20px_-4px_rgba(124,58,237,0.6)] whitespace-nowrap"
          >
            {testing ? (
              <>
                <SpinIcon />
                Testing…
              </>
            ) : (
              <>
                <svg
                  className="w-3.5 h-3.5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2.5}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
                Test
              </>
            )}
          </button>
        </div>
      </header>

      {/* Mobile section switcher */}
      <div className="relative z-10 grid grid-cols-2 gap-1 p-1.5 border-b border-white/10 bg-[#0B0B1A] md:hidden shrink-0">
        <button
          onClick={() => setMobileTab("description")}
          aria-pressed={mobileTab === "description"}
          className={`rounded-lg px-3 py-2.5 text-xs font-mono font-semibold transition-colors ${mobileTab === "description" ? "bg-violet-500/20 text-violet-200 ring-1 ring-violet-400/30" : "text-slate-500 hover:bg-white/5"}`}
        >
          Problem
        </button>
        <button
          onClick={() => setMobileTab("editor")}
          aria-pressed={mobileTab === "editor"}
          className={`rounded-lg px-3 py-2.5 text-xs font-mono font-semibold transition-colors ${mobileTab === "editor" ? "bg-violet-500/20 text-violet-200 ring-1 ring-violet-400/30" : "text-slate-500 hover:bg-white/5"}`}
        >
          Editor & output
        </button>
      </div>

      {/* Split pane */}
      <div className="relative z-10 flex-1 flex flex-col md:flex-row min-h-0">
        {/* Left: description */}
        <div className={`${mobileTab === "description" ? "flex" : "hidden"} md:flex w-full md:w-[40%] md:min-w-[320px] min-w-0 min-h-0 flex-1 md:flex-none overflow-y-auto md:border-r border-white/10 bg-white/[0.015]`}>
          <div className="w-full">
          <div className="p-4 sm:p-6">
            <div className="flex flex-wrap gap-1.5 mb-5">
              {problem.tags.map((tag) => (
                <span
                  key={tag}
                  className="text-xs text-slate-500 bg-white/5 px-2 py-0.5 rounded-md font-mono"
                >
                  {tag}
                </span>
              ))}
            </div>

            <div className="prose-invert font-sans text-[15px] leading-relaxed text-slate-300 whitespace-pre-wrap">
              {problem.description}
            </div>
          </div>
          </div>
        </div>

        {/* Right: editor + output */}
        <div className={`${mobileTab === "editor" ? "flex" : "hidden"} md:flex flex-1 flex-col min-w-0 min-h-0`}>
          {/* Editor header */}
          <div className="flex items-center gap-2 px-4 py-2 border-b border-white/10 bg-white/[0.02] shrink-0">
            <span className="font-mono text-xs text-slate-500">
              solution.cpp
            </span>

            <span className={`h-1.5 w-1.5 rounded-full ${cfg.bar} ml-1`} />
            <div className="ml-auto flex items-center gap-1">
              <button
                type="button"
                onClick={() => setShowSelectableEditor((visible) => !visible)}
                aria-label={showSelectableEditor ? "Return to code editor" : "Select editor code"}
                className="rounded border border-white/10 px-2 py-1 font-mono text-xs text-slate-300 hover:bg-white/10"
              >
                {showSelectableEditor ? "Editor" : "Select"}
              </button>
              <button
                type="button"
                onClick={copyEditorCode}
                aria-label="Copy editor code"
                className="rounded border border-white/10 px-2 py-1 font-mono text-xs text-slate-300 hover:bg-white/10"
              >
                {editorCopied ? "Copied!" : "Copy"}
              </button>
              <button
                type="button"
                onClick={() => setEditorFontSize((size) => Math.max(8, size - 1))}
                disabled={editorFontSize <= 8}
                aria-label="Zoom out editor text"
                className="rounded border border-white/10 px-2 py-1 font-mono text-xs text-slate-300 hover:bg-white/10 disabled:opacity-40"
              >
                A−
              </button>
              <span className="min-w-8 text-center font-mono text-[10px] text-slate-500">
                {editorFontSize}px
              </span>
              <button
                type="button"
                onClick={() => setEditorFontSize((size) => Math.min(28, size + 1))}
                disabled={editorFontSize >= 28}
                aria-label="Zoom in editor text"
                className="rounded border border-white/10 px-2 py-1 font-mono text-xs text-slate-300 hover:bg-white/10 disabled:opacity-40"
              >
                A+
              </button>
            </div>
          </div>

          {/* Editor */}
          <div
            ref={editorContainerRef}
            className="flex-1 min-h-0"
            style={{ touchAction: "pan-x pan-y" }}
          >
            {showSelectableEditor ? (
              <div
                aria-label="Selectable C++ code"
                role="region"
                tabIndex={0}
                className="h-full w-full overflow-auto bg-[#1e1e1e] p-4"
                style={{
                  touchAction: "pan-x pan-y",
                  userSelect: "text",
                  WebkitUserSelect: "text",
                  WebkitTouchCallout: "default",
                }}
              >
                <pre
                  className="min-w-max select-text whitespace-pre font-mono leading-relaxed text-slate-200"
                  style={{
                    fontSize: editorFontSize,
                    userSelect: "text",
                    WebkitUserSelect: "text",
                    WebkitTouchCallout: "default",
                  }}
                ><code>{code}</code></pre>
              </div>
            ) : (
              <Editor
                height="100%"
                defaultLanguage="cpp"
                theme="vs-dark"
                value={code}
                onChange={(value) => setCode(value ?? "")}
                options={{
                  fontSize: editorFontSize,
                  fontFamily: "var(--font-geist-mono), monospace",
                  minimap: { enabled: false },
                  padding: { top: 16 },
                  scrollBeyondLastLine: false,
                  automaticLayout: true,
                  contextmenu: true,
                  selectionClipboard: true,
                  copyWithSyntaxHighlighting: false,
                }}
              />
            )}
          </div>

          {/* Draggable output panel */}
          {panelOpen && (
            <div
              className="shrink-0 border-t border-white/10 bg-black/40 backdrop-blur-sm flex flex-col"
              style={{ height: panelHeight }}
            >
              {/* Drag handle */}
              <div
                onMouseDown={onDragStart}
                className="group shrink-0 flex items-center justify-center h-3 cursor-row-resize hover:bg-white/5 transition-colors"
              >
                <div className="w-8 h-0.5 rounded-full bg-white/20 group-hover:bg-violet-400/60 transition-colors" />
              </div>

              {/* Tab bar */}
              <div className="flex items-center border-b border-white/5 shrink-0">
                <button
                  onClick={() => setOutputTab("run")}
                  className={`px-4 py-2 font-mono text-xs transition-colors ${
                    outputTab === "run"
                      ? "text-slate-200 border-b border-violet-400"
                      : "text-slate-600 hover:text-slate-400"
                  }`}
                >
                  output
                </button>

                <button
                  onClick={() => setOutputTab("test")}
                  className={`px-4 py-2 font-mono text-xs transition-colors flex items-center gap-1.5 ${
                    outputTab === "test"
                      ? "text-slate-200 border-b border-violet-400"
                      : "text-slate-600 hover:text-slate-400"
                  }`}
                >
                  tests
                  {testResults !== null && (
                    <span
                      className={`text-[10px] px-1.5 py-0.5 rounded-full font-semibold ${
                        allPassed
                          ? "bg-emerald-400/15 text-emerald-300"
                          : "bg-rose-400/15 text-rose-300"
                      }`}
                    >
                      {passed}/{total}
                    </span>
                  )}
                </button>

                <button
                  onClick={() => {
                    setRunOutput(null);
                    setTestResults(null);
                  }}
                  className="ml-auto px-4 py-2 font-mono text-xs text-slate-600 hover:text-slate-400 transition-colors"
                >
                  clear
                </button>
              </div>

              {/* Output */}
              <div className="overflow-y-auto flex-1">
                {outputTab === "run" && runOutput !== null && (
                  <pre className="font-mono text-xs text-slate-300 p-4 leading-relaxed">
                    {runOutput}
                  </pre>
                )}

                {outputTab === "test" && testResults !== null && (
                  <TestResultsList results={testResults} />
                )}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* ANSWER MODAL */}
      {showAnswer && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-2 sm:p-6"
          onClick={() => setShowAnswer(false)}
        >
          <div
            className="w-full max-w-4xl h-[calc(100dvh-1rem)] sm:h-[85vh] max-h-full flex flex-col rounded-xl border border-white/10 bg-[#111122] shadow-2xl shadow-black/50 overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal header */}
            <div className="flex items-center justify-between gap-3 px-4 sm:px-5 py-3 sm:py-4 border-b border-white/10 shrink-0">
              <div>
                <h2 className="font-mono text-sm font-semibold text-white">
                  Solution
                </h2>

                <p className="font-mono text-xs text-slate-500 mt-1">
                  {problem.title}
                </p>
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={copyAnswerCode}
                  aria-label="Copy solution code"
                  className="rounded border border-white/10 px-2 py-1 font-mono text-xs text-slate-300 hover:bg-white/10"
                >
                  {answerCopied ? "Copied!" : "Copy"}
                </button>
                <button
                  type="button"
                  onClick={() => setAnswerFontSize((size) => Math.max(8, size - 1))}
                  disabled={answerFontSize <= 8}
                  aria-label="Zoom out answer text"
                  className="rounded border border-white/10 px-2 py-1 font-mono text-xs text-slate-300 hover:bg-white/10 disabled:opacity-40"
                >
                  A−
                </button>
                <span className="min-w-8 text-center font-mono text-[10px] text-slate-500">
                  {answerFontSize}px
                </span>
                <button
                  type="button"
                  onClick={() => setAnswerFontSize((size) => Math.min(28, size + 1))}
                  disabled={answerFontSize >= 28}
                  aria-label="Zoom in answer text"
                  className="rounded border border-white/10 px-2 py-1 font-mono text-xs text-slate-300 hover:bg-white/10 disabled:opacity-40"
                >
                  A+
                </button>
                <button
                  onClick={() => setShowAnswer(false)}
                  className="flex items-center justify-center w-8 h-8 rounded-lg text-slate-500 hover:text-white hover:bg-white/10 transition-colors"
                  aria-label="Close answer"
                >
                <svg
                  className="w-4 h-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
                </button>
              </div>
            </div>

            {/* Answer code: custom pinch handling adjusts font size on both layouts. */}
            <div
              ref={answerContainerRef}
              className="flex-1 min-h-0 overflow-hidden"
              style={{ touchAction: "pan-x pan-y" }}
            >
              {/* Use native text on every screen size so long-press selection works in mobile desktop mode. */}
              <div className="h-full overflow-auto overscroll-contain touch-pan-x touch-pan-y">
                <pre
                  className="min-w-max select-text p-4 font-mono leading-relaxed text-slate-200 whitespace-pre"
                  style={{ fontSize: answerFontSize, userSelect: "text", WebkitUserSelect: "text" }}
                >
                  <code>{problem.answer}</code>
                </pre>
              </div>
            </div>

            {/* Modal footer */}
            <div className="flex items-center justify-between px-4 sm:px-5 py-3 border-t border-white/10 shrink-0">
              <span className="font-mono text-xs text-slate-600">
                solution.cpp
              </span>

              <button
                onClick={() => setShowAnswer(false)}
                className="px-4 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-slate-300 hover:text-white text-sm font-semibold font-mono transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function TestResultsList({ results }: { results: TestResult[] }) {
  const [collapsed, setCollapsed] = useState<Record<number, boolean>>({});

  const toggle = (i: number) =>
    setCollapsed((prev) => ({
      ...prev,
      [i]: !prev[i],
    }));

  return (
    <div className="p-3 flex flex-col gap-2">
      {results.map((r, i) => {
        const isCollapsed = collapsed[i] ?? false;

        return (
          <div
            key={i}
            className={`rounded-lg border text-xs font-mono ${
              r.passed
                ? "bg-emerald-400/5 border-emerald-400/20"
                : "bg-rose-400/5 border-rose-400/20"
            }`}
          >
            {/* Header row */}
            <button
              onClick={() => toggle(i)}
              className="w-full flex items-center gap-2 px-3 py-2 text-left"
            >
              <span className={r.passed ? "text-emerald-400" : "text-rose-400"}>
                {r.passed ? "✓" : "✗"}
              </span>

              <span className="text-slate-400">Case {i + 1}</span>

              {!r.passed && (
                <span className="text-slate-600 text-[10px]">{r.status}</span>
              )}

              <svg
                className={`ml-auto w-3 h-3 text-slate-600 transition-transform ${
                  isCollapsed ? "-rotate-90" : ""
                }`}
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2.5}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M19 9l-7 7-7-7"
                />
              </svg>
            </button>

            {/* Details */}
            {!isCollapsed && (
              <div className="flex flex-col gap-1.5 px-3 pb-2 text-[11px]">
                <div>
                  <span className="text-slate-600">input</span>

                  <pre className="text-slate-300 whitespace-pre-wrap break-all mt-0.5">
                    {r.input || "(empty)"}
                  </pre>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-2 sm:gap-x-4">
                  <div>
                    <span className="text-slate-600">expected</span>

                    <pre className="text-emerald-300 whitespace-pre-wrap break-all mt-0.5">
                      {r.expected || "(empty)"}
                    </pre>
                  </div>

                  <div>
                    <span className="text-slate-600">got</span>

                    <pre
                      className={`whitespace-pre-wrap break-all mt-0.5 ${
                        r.passed ? "text-emerald-300" : "text-rose-300"
                      }`}
                    >
                      {r.got || "(empty)"}
                    </pre>
                  </div>
                </div>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

function SpinIcon() {
  return (
    <svg className="w-3.5 h-3.5 animate-spin" fill="none" viewBox="0 0 24 24">
      <circle
        className="opacity-25"
        cx="12"
        cy="12"
        r="10"
        stroke="currentColor"
        strokeWidth="4"
      />

      <path
        className="opacity-75"
        fill="currentColor"
        d="M4 12a8 8 0 018-8v8H4z"
      />
    </svg>
  );
}
