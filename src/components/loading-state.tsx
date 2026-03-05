"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import type { RoastStatus } from "@/types/roast";

const LOADING_MESSAGES = [
  "Taking a screenshot...",
  "Examining your design choices...",
  "Counting the red flags...",
  "Finding everything wrong...",
  "Sharpening our insults...",
  "This might hurt a little...",
  "Preparing the brutality...",
  "Almost done judging you...",
];

interface LoadingStateProps {
  status: RoastStatus;
}

export function LoadingState({ status }: LoadingStateProps) {
  const [messageIndex, setMessageIndex] = useState(0);

  useEffect(() => {
    if (status !== "capturing" && status !== "roasting") return;

    const interval = setInterval(() => {
      setMessageIndex((prev) => (prev + 1) % LOADING_MESSAGES.length);
    }, 2200);

    return () => clearInterval(interval);
  }, [status]);

  if (status !== "capturing" && status !== "roasting") return null;

  return (
    <div className="flex flex-col items-center gap-8 py-16">
      {/* Fire animation */}
      <div className="relative">
        <motion.div
          className="h-16 w-16 rounded-full bg-primary/20"
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.3, 0.6, 0.3],
          }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute inset-2 rounded-full bg-primary/40"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.5, 0.8, 0.5],
          }}
          transition={{
            duration: 1.5,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 0.2,
          }}
        />
        <motion.div
          className="absolute inset-4 rounded-full bg-primary"
          animate={{
            scale: [1, 1.1, 1],
          }}
          transition={{
            duration: 1,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 0.4,
          }}
        />
      </div>

      <AnimatePresence mode="wait">
        <motion.p
          key={messageIndex}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.3 }}
          className="font-mono text-lg text-muted-foreground"
        >
          {LOADING_MESSAGES[messageIndex]}
        </motion.p>
      </AnimatePresence>
    </div>
  );
}
