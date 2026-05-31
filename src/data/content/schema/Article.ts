import type { BaseContent } from "./types";

/**
 * Article = narrative synthesis over the graph.
 */
export interface Article extends BaseContent {
  type: "article";

  body: string;

  structure?: {
    context?: string;
    pressureBuildUp?: string;
    catalyst?: string;
    humanExperience?: string;
    consequences?: string;
    modernEchoes?: string;
  };

  entities?: {
    events?: string[];
    people?: string[];
    eras?: string[];
    animals?: string[];
    places?: string[];
  };
}