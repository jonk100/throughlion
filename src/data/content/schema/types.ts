/**
 * Shared primitives for all Throughlion content nodes.
 * Defines time, themes, relationships, and base structure.
 */

/**
 * Controlled vocabulary for discovery + filtering.
 * This replaces loose tagging as the primary system.
 */
export type Theme =
  | "war"
  | "trade"
  | "animals"
  | "technology"
  | "collapse"
  | "culture"
  | "religion"
  | "daily-life"
  | "migration"
  | "legitimacy";

/**
 * Flexible historical time representation.
 * Supports uncertainty and approximate dating.
 */
export type HistoricalDate =
  | string
  | {
      label: string;
      start?: string;
      end?: string;
      approximate?: boolean;
    };

/**
 * Causal structure with hierarchy.
 * Enables pressure-system modeling.
 */
export interface CausalBlock {
  primary?: string[];
  secondary?: string[];
  structural?: string[];
}

/**
 * Shared relationship graph for all entities.
 */
export interface Related {
  events?: string[];
  people?: string[];
  eras?: string[];
  places?: string[];
  animals?: string[];
}

/**
 * Structured lived experience model.
 * Used across events, people, and eras.
 */
export interface LivedExperience {
  work?: string;
  home?: string;
  food?: string;
  animals?: string;
  communication?: string;
  fear?: string;
  socialStructure?: string;
}

/**
 * Base content node used by all entities.
 */
export interface BaseContent {
  id: string;
  title: string;
  slug: string;
  summary?: string;

  themes?: Theme[];

  related?: Related;

  uncertainty?: string;
}