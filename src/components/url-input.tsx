"use client";

import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import { Flame } from "lucide-react";

interface UrlInputProps {
  onSubmit: (url: string) => void;
  isLoading: boolean;
}

function normalizeUrl(input: string): string {
  let url = input.trim();
  if (!url) return "";
  if (!/^https?:\/\//i.test(url)) {
    url = "https://" + url;
  }
  return url;
}

function isValidUrl(input: string): boolean {
  try {
    const url = new URL(normalizeUrl(input));
    return url.protocol === "http:" || url.protocol === "https:";
  } catch {
    return false;
  }
}

export function UrlInput({ onSubmit, isLoading }: UrlInputProps) {
  const [url, setUrl] = useState("");
  const [error, setError] = useState("");

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError("");

    if (!url.trim()) {
      setError("You gotta give us something to roast.");
      return;
    }

    if (!isValidUrl(url)) {
      setError("That doesn't look like a real URL. Try again.");
      return;
    }

    onSubmit(normalizeUrl(url));
  }

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-2xl">
      <div className="relative">
        <motion.div
          className="relative flex items-center gap-0 rounded-xl border border-border bg-card/80 p-1.5 backdrop-blur-sm transition-all duration-300 focus-within:border-primary/50 focus-within:fire-glow"
          whileTap={{ scale: 0.995 }}
        >
          <input
            type="text"
            value={url}
            onChange={(e) => {
              setUrl(e.target.value);
              setError("");
            }}
            placeholder="Paste a URL to roast..."
            disabled={isLoading}
            className="h-14 flex-1 bg-transparent px-5 font-mono text-lg text-foreground placeholder:text-muted-foreground/50 focus:outline-none disabled:opacity-50 sm:text-xl"
            autoFocus
          />
          <motion.button
            type="submit"
            disabled={isLoading}
            className="flex h-14 items-center gap-2.5 rounded-lg bg-primary px-6 font-[family-name:var(--font-display)] text-xl tracking-wider text-primary-foreground transition-colors hover:bg-primary/90 disabled:opacity-50 sm:px-8 sm:text-2xl"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <Flame className="h-5 w-5" />
            <span>ROAST IT</span>
          </motion.button>
        </motion.div>
      </div>

      {error && (
        <motion.p
          initial={{ opacity: 0, y: -5 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-3 pl-2 font-mono text-sm text-ember"
        >
          {error}
        </motion.p>
      )}
    </form>
  );
}
