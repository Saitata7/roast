"use client";

import { useState, useCallback } from "react";
import { motion } from "framer-motion";
import { Flame } from "lucide-react";
import { UrlInput } from "@/components/url-input";
import { RoastDisplay } from "@/components/roast-display";
import { LoadingState } from "@/components/loading-state";
import { ExampleRoasts } from "@/components/example-roasts";
import { getScreenshotDisplayUrl } from "@/lib/screenshot";
import type { RoastStatus } from "@/types/roast";

interface ParsedSection {
  name: string;
  score: number;
  commentary: string;
}

function parseScores(
  text: string,
): { sections: ParsedSection[]; overallScore: number } | null {
  const scoresMatch = text.match(/SCORES_JSON:\s*({[^}]+})/);
  if (!scoresMatch) return null;

  try {
    const scores = JSON.parse(scoresMatch[1]);
    const sections: ParsedSection[] = [
      { name: "First Impression", score: scores.first_impression ?? 0, commentary: "" },
      { name: "Design", score: scores.design ?? 0, commentary: "" },
      { name: "Copy", score: scores.copy ?? 0, commentary: "" },
      { name: "UX", score: scores.ux ?? 0, commentary: "" },
      { name: "Trust", score: scores.trust ?? 0, commentary: "" },
    ];
    const overallScore =
      sections.reduce((sum, s) => sum + s.score, 0) / sections.length;
    return { sections, overallScore };
  } catch {
    return null;
  }
}

function cleanStreamText(text: string): string {
  // Remove the SCORES_JSON block from displayed text
  return text.replace(/SCORES_JSON:\s*{[^}]+}\s*END_SCORES\s*/g, "").trim();
}

export default function Home() {
  const [status, setStatus] = useState<RoastStatus>("idle");
  const [streamingText, setStreamingText] = useState("");
  const [sections, setSections] = useState<ParsedSection[]>([]);
  const [overallScore, setOverallScore] = useState<number | null>(null);
  const [currentUrl, setCurrentUrl] = useState("");
  const [screenshotUrl, setScreenshotUrl] = useState<string | null>(null);
  const [error, setError] = useState("");

  const handleSubmit = useCallback(async (url: string) => {
    setStatus("capturing");
    setStreamingText("");
    setSections([]);
    setOverallScore(null);
    setCurrentUrl(url);
    setScreenshotUrl(null);
    setError("");

    // Fetch display screenshot in parallel
    getScreenshotDisplayUrl(url).then((displayUrl) => {
      setScreenshotUrl(displayUrl);
    });

    try {
      // Short delay to show capturing state
      await new Promise((r) => setTimeout(r, 1000));
      setStatus("roasting");

      const response = await fetch("/api/roast", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url }),
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.error || "Failed to generate roast");
      }

      const reader = response.body?.getReader();
      if (!reader) throw new Error("No response stream");

      const decoder = new TextDecoder();
      let fullText = "";

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        const chunk = decoder.decode(value, { stream: true });
        fullText += chunk;
        setStreamingText(cleanStreamText(fullText));

        // Try to parse scores as they come in
        const parsed = parseScores(fullText);
        if (parsed && sections.length === 0) {
          setSections(parsed.sections);
          setOverallScore(parsed.overallScore);
        }
      }

      // Final parse
      const parsed = parseScores(fullText);
      if (parsed) {
        setSections(parsed.sections);
        setOverallScore(parsed.overallScore);
      }

      setStatus("done");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
      setStatus("error");
    }
  }, [sections.length]);

  const handleReset = useCallback(() => {
    setStatus("idle");
    setStreamingText("");
    setSections([]);
    setOverallScore(null);
    setCurrentUrl("");
    setScreenshotUrl(null);
    setError("");
  }, []);

  const isLoading = status === "capturing" || status === "roasting";

  return (
    <div className="relative min-h-screen">
      {/* Background gradient */}
      <div className="pointer-events-none fixed inset-0 bg-[radial-gradient(ellipse_at_top,oklch(0.15_0.02_50)_0%,transparent_60%)]" />

      <main className="relative flex min-h-screen flex-col items-center px-4 py-8 sm:px-8">
        {/* Nav */}
        <nav className="flex w-full max-w-4xl items-center justify-between py-4">
          <button onClick={handleReset} className="flex items-center gap-2">
            <Flame className="h-6 w-6 text-primary" />
            <span className="font-[family-name:var(--font-display)] text-2xl tracking-widest text-foreground">
              ROAST
            </span>
          </button>
          <span className="font-mono text-xs text-muted-foreground/50">
            brutally honest
          </span>
        </nav>

        {/* Hero / Idle State */}
        {status === "idle" && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex flex-1 flex-col items-center justify-center gap-12 py-16"
          >
            {/* Hero text */}
            <div className="text-center">
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="font-[family-name:var(--font-display)] text-5xl leading-none tracking-wider text-foreground sm:text-7xl md:text-8xl"
              >
                YOUR WEBSITE
                <br />
                <span className="text-primary">NEEDS THERAPY.</span>
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.25 }}
                className="mt-6 font-mono text-base text-muted-foreground sm:text-lg"
              >
                Paste any URL. Get a brutally honest AI review.
              </motion.p>
            </div>

            {/* URL Input */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="w-full max-w-2xl"
            >
              <UrlInput onSubmit={handleSubmit} isLoading={isLoading} />
              <p className="mt-4 text-center font-mono text-xs text-muted-foreground/40">
                No sign-up. No sugar-coating. Just truth.
              </p>
            </motion.div>

            {/* Example roasts */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="w-full pt-16"
            >
              <ExampleRoasts />
            </motion.div>
          </motion.div>
        )}

        {/* Loading State */}
        {isLoading && !streamingText && <LoadingState status={status} />}

        {/* Results */}
        {(status === "roasting" || status === "done") && streamingText && (
          <div className="flex w-full flex-col items-center py-8">
            <RoastDisplay
              url={currentUrl}
              screenshotUrl={screenshotUrl}
              sections={sections}
              streamingText={streamingText}
              isStreaming={status === "roasting"}
              overallScore={overallScore}
              onRoastAnother={handleReset}
            />
          </div>
        )}

        {/* Error State */}
        {status === "error" && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-1 flex-col items-center justify-center gap-6 text-center"
          >
            <div className="rounded-xl border border-destructive/30 bg-destructive/10 px-8 py-6">
              <p className="font-mono text-sm text-destructive">
                {error || "Something went wrong. Even we have limits."}
              </p>
            </div>
            <button
              onClick={handleReset}
              className="font-mono text-sm text-muted-foreground underline underline-offset-4 transition-colors hover:text-foreground"
            >
              Try again
            </button>
          </motion.div>
        )}

        {/* Footer */}
        <footer className="mt-auto w-full max-w-4xl border-t border-border/50 py-6">
          <p className="text-center font-mono text-xs text-muted-foreground/30">
            ROAST roasts the product, not the person. Powered by Claude.
          </p>
        </footer>
      </main>
    </div>
  );
}
