import type {
  BaseContent,
  HistoricalDate,
  CausalBlock,
  LivedExperience,
} from "./types";

/**
 * Event = causal node in a historical system.
 */
export interface Event extends BaseContent {
  type: "event";

  date: HistoricalDate;

  scale?: "local" | "regional" | "civilizational" | "global";

  description: string;

  causes?: CausalBlock;

  consequences?: {
    immediate?: string[];
    longTerm?: string[];
    cultural?: string[];
    technological?: string[];
  };

  livedExperience?: LivedExperience;

  /**
   * Other events happening in parallel timeframes.
   */
  contemporaries?: string[];
}