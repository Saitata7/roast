export interface RoastCategory {
  name: string;
  score: number;
  commentary: string;
}

export interface RoastResult {
  url: string;
  screenshotUrl: string | null;
  categories: RoastCategory[];
  verdict: string;
  niceThig: string;
  overallScore: number;
}

export type RoastStatus = "idle" | "capturing" | "roasting" | "done" | "error";
