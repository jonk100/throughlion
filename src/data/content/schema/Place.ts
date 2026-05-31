import type { BaseContent } from "./types";

/**
 * Place = geographic + systemic node.
 */
export interface Place extends BaseContent {
  type: "place";

  coordinates?: {
    lat: number;
    lng: number;
  };

  region?: string;

  significance?: string;

  systems?: string[];

  events?: string[];
}