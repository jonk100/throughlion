import type { BaseContent } from "./types";

/**
 * Animal = first-class historical entity.
 */
export interface Animal extends BaseContent {
  type: "animal";

  species: string;

  roles?: (
    | "companion"
    | "labor"
    | "transport"
    | "food"
    | "symbolic"
    | "military"
    | "wild"
  )[];

  humanRelationship?: string;

  ecologicalRole?: string;

  historicalContext?: string;
}