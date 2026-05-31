import type { BaseContent, LivedExperience } from "./types";

/**
 * Person = embedded actor in systems, not isolated "great man".
 */
export interface Person extends BaseContent {
  type: "person";

  lifespan?: {
    birth?: string;
    death?: string;
  };
  roles?: string[];
  systems?: string[];
  constraints?: string[];
  actions?: string[];
  livedExperience?: LivedExperience;
}