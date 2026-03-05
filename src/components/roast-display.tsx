"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ScoreGauge } from "./score-gauge";
import { Flame, RotateCcw, Share2, Globe } from "lucide-react";

interface RoastSection {
  name: string;
  score: number;
  commentary: string;
}

interface RoastDisplayProps {
  url: string;
  screenshotUrl: string | null;
  sections: RoastSection[];
  streamingText: string;
  isStreaming: boolean;
  overallScore: number | null;
  onRoastAnother: () => void;
}

export function RoastDisplay({
  url,
  screenshotUrl,
  sections,
  streamingText,
  isStreaming,
  overallScore,
  onRoastAnother,
}: RoastDisplayProps) {
  const hostname = (() => {
    try {
      return new URL(url).hostname;
    } catch {
      return url;
    }
  })();

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="w-full max-w-4xl space-y-8"
    >
      {/* Header */}
      <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="font-mono text-sm text-muted-foreground">
            Roast results for
          </p>
          <h2 className="font-[family-name:var(--font-display)] text-3xl tracking-wide text-foreground sm:text-4xl">
            {hostname}
          </h2>
        </div>

        {overallScore !== null && (
          <motion.div
            initial={{ scale: 0, rotate: -20 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ type: "spring", stiffness: 200, delay: 0.5 }}
            className="fire-glow-intense flex h-20 w-20 flex-col items-center justify-center rounded-2xl bg-primary/10 border border-primary/30"
          >
            <span className="font-[family-name:var(--font-display)] text-3xl text-primary">
              {overallScore.toFixed(1)}
            </span>
            <span className="text-[10px] uppercase tracking-wider text-muted-foreground">
              Overall
            </span>
          </motion.div>
        )}
      </div>

      {/* Screenshot */}
      <ScreenshotPreview url={url} screenshotUrl={screenshotUrl} hostname={hostname} />

      {/* Score Gauges */}
      {sections.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="grid gap-5 rounded-xl border border-border bg-card/50 p-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {sections.map((section, i) => (
            <ScoreGauge
              key={section.name}
              label={section.name}
              score={section.score}
              delay={0.3 + i * 0.15}
            />
          ))}
        </motion.div>
      )}

      {/* Roast Text */}
      {streamingText && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="rounded-xl border border-border bg-card/50 p-6 sm:p-8"
        >
          <div className="flex items-center gap-2 mb-6">
            <Flame className="h-5 w-5 text-primary" />
            <h3 className="font-[family-name:var(--font-display)] text-xl tracking-wider text-foreground">
              THE ROAST
            </h3>
          </div>
          <div
            className={`prose-invert max-w-none space-y-4 font-mono text-sm leading-relaxed text-muted-foreground sm:text-base ${isStreaming ? "cursor-blink" : ""}`}
          >
            {streamingText.split("\n\n").map((paragraph, i) => {
              if (paragraph.startsWith("##")) {
                const text = paragraph.replace(/^#+\s*/, "");
                return (
                  <h4
                    key={i}
                    className="mt-6 font-[family-name:var(--font-display)] text-lg tracking-wider text-foreground first:mt-0"
                  >
                    {text}
                  </h4>
                );
              }
              return (
                <p key={i} className="text-muted-foreground/90">
                  {paragraph}
                </p>
              );
            })}
          </div>
        </motion.div>
      )}

      {/* Actions */}
      {!isStreaming && streamingText && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="flex flex-col items-center gap-4 pt-4 sm:flex-row sm:justify-center"
        >
          <button
            onClick={onRoastAnother}
            className="flex items-center gap-2 rounded-lg border border-border bg-card/80 px-6 py-3 font-mono text-sm text-foreground transition-colors hover:border-primary/50 hover:bg-card"
          >
            <RotateCcw className="h-4 w-4" />
            Roast Another
          </button>
          <button
            onClick={() => {
              navigator.clipboard.writeText(window.location.href);
            }}
            className="flex items-center gap-2 rounded-lg border border-primary/30 bg-primary/10 px-6 py-3 font-mono text-sm text-primary transition-colors hover:bg-primary/20"
          >
            <Share2 className="h-4 w-4" />
            Share This Roast
          </button>
        </motion.div>
      )}
    </motion.div>
  );
}

function ScreenshotPreview({
  url,
  screenshotUrl,
  hostname,
}: {
  url: string;
  screenshotUrl: string | null;
  hostname: string;
}) {
  const [imgStatus, setImgStatus] = useState<"loading" | "loaded" | "error">(
    screenshotUrl ? "loading" : "error",
  );

  if (!screenshotUrl || imgStatus === "error") {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="flex flex-col items-center justify-center gap-3 rounded-xl border border-border bg-card/30 py-16"
      >
        <Globe className="h-10 w-10 text-muted-foreground/30" />
        <p className="font-mono text-sm text-muted-foreground/50">
          Screenshot unavailable for {hostname}
        </p>
        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className="font-mono text-xs text-primary/70 underline underline-offset-4 hover:text-primary"
        >
          Open site in new tab
        </a>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.1 }}
      className="overflow-hidden rounded-xl border border-border"
    >
      {imgStatus === "loading" && (
        <div className="flex h-64 items-center justify-center bg-card/30">
          <p className="ember-pulse font-mono text-sm text-muted-foreground/50">
            Loading preview...
          </p>
        </div>
      )}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={screenshotUrl}
        alt={`Screenshot of ${hostname}`}
        className={`w-full ${imgStatus === "loading" ? "hidden" : ""}`}
        onLoad={(e) => {
          const img = e.currentTarget;
          // Detect blank screenshots (tiny natural size = blank page)
          if (img.naturalWidth < 50 || img.naturalHeight < 50) {
            setImgStatus("error");
          } else {
            setImgStatus("loaded");
          }
        }}
        onError={() => setImgStatus("error")}
      />
    </motion.div>
  );
}
