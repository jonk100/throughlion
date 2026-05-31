import type { BaseContent, HistoricalDate, Theme } from "./types";

/**
 * Era = contextual system of time (not strictly linear).
 */
export interface Era extends BaseContent {
  type: "era";

  period: HistoricalDate;

  regions?: string[];

  themes?: Theme[];

  /**
   * Systems active during this era.
   */
  systems?: {
    political?: string[];
    economic?: string[];
    technological?: string[];
    cultural?: string[];
  };

  /**
   * High-level interpretive framing of the era.
   * (Important for narrative coherence.)
   */
  narrative?: string;
}