"use client";

import { motion } from "framer-motion";

interface ScoreGaugeProps {
  score: number;
  label: string;
  delay?: number;
}

function getScoreColor(score: number): string {
  if (score <= 3) return "bg-red-500";
  if (score <= 5) return "bg-orange-500";
  if (score <= 7) return "bg-amber-400";
  return "bg-emerald-400";
}

function getScoreLabel(score: number): string {
  if (score <= 2) return "Catastrophic";
  if (score <= 4) return "Rough";
  if (score <= 6) return "Mediocre";
  if (score <= 8) return "Decent";
  return "Impressive";
}

export function ScoreGauge({ score, label, delay = 0 }: ScoreGaugeProps) {
  return (
    <div className="space-y-2">
      <div className="flex items-baseline justify-between">
        <span className="font-mono text-sm uppercase tracking-wider text-muted-foreground">
          {label}
        </span>
        <div className="flex items-baseline gap-2">
          <span className="text-xs text-muted-foreground/70">
            {getScoreLabel(score)}
          </span>
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: delay + 0.5 }}
            className="font-[family-name:var(--font-display)] text-2xl text-foreground"
          >
            {score}
            <span className="text-base text-muted-foreground">/10</span>
          </motion.span>
        </div>
      </div>

      <div className="h-2 overflow-hidden rounded-full bg-muted">
        <motion.div
          className={`h-full rounded-full ${getScoreColor(score)}`}
          initial={{ width: 0 }}
          animate={{ width: `${score * 10}%` }}
          transition={{
            duration: 1.2,
            delay,
            ease: [0.16, 1, 0.3, 1],
          }}
        />
      </div>
    </div>
  );
}
