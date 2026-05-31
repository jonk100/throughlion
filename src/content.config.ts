import { defineCollection } from "astro:content";
import { z } from "astro/zod";

/**
 * SHARED FRAGMENTS
 */

// Handles various temporal representations [3]
const historicalDate = z.union([
  z.string(),
  z.object({
    label: z.string(),
    start: z.string().optional(),
    end: z.string().optional(),
    approximate: z.boolean().optional(),
  }),
]);

// Layered causation model: primary, secondary, structural [3, 4]
const causalBlock = z.object({
  primary: z.array(z.string()).optional(),
  secondary: z.array(z.string()).optional(),
  structural: z.array(z.string()).optional(),
});

// NEW: Structured lived experience to capture sensory detail and texture [5, 6]
const livedExperienceSection = z.object({
  summary: z.string().optional(),
  details: z.array(z.string()).optional(),
});

const livedExperience = z.object({
  work: livedExperienceSection.optional(),
  home: livedExperienceSection.optional(),
  food: livedExperienceSection.optional(),
  animals: livedExperienceSection.optional(),
  communication: livedExperienceSection.optional(),
  fear: livedExperienceSection.optional(),
  socialStructure: livedExperienceSection.optional(),
});

// Tight normalized graph relationships [7, 8]
const related = z.object({
  events: z.array(z.string()).optional(),
  people: z.array(z.string()).optional(),
  eras: z.array(z.string()).optional(),
  places: z.array(z.string()).optional(),
  animals: z.array(z.string()).optional(),
});

// Common fields for all collection types
const baseSchema = {
  id: z.string(),
  title: z.string(),
  slug: z.string(),
  summary: z.string().optional(),
  themes: z.array(z.string()).optional(),
  // UPDATED: Uncertainty as an array per the Uncertainty Principle [2, 8]
  uncertainty: z.array(z.string()).optional(),
  // NEW: Atmosphere field for cinematic and thematic clustering [2, 9]
  atmosphere: z.array(z.string()).optional(),
  related: related.optional(),
  regions: z.array(z.string()).optional(),
};

/**
 * COLLECTIONS
 */

const eras = defineCollection({
  schema: z.object({
    ...baseSchema,
    type: z.literal("era"),
    period: historicalDate,
    systems: z.object({
      political: z.array(z.string()).optional(),
      economic: z.array(z.string()).optional(),
      technological: z.array(z.string()).optional(),
      cultural: z.array(z.string()).optional(),
    }).optional(),
    narrative: z.string().optional(),
    livedExperience: livedExperience.optional(), // Added for era-wide social texture
  }),
});

const events = defineCollection({
  schema: z.object({
    ...baseSchema,
    type: z.literal("event"),
    date: historicalDate,
    scale: z.enum(["local", "regional", "civilizational", "global"]).optional(),
    description: z.string(),
    causes: causalBlock.optional(),
    consequences: z.object({
      immediate: z.array(z.string()).optional(),
      longTerm: z.array(z.string()).optional(),
      cultural: z.array(z.string()).optional(),
      technological: z.array(z.string()).optional(),
    }).optional(),
    livedExperience: livedExperience.optional(),
    contemporaries: z.array(z.string()).optional(),
  }),
});

const people = defineCollection({
  schema: z.object({
    ...baseSchema,
    type: z.literal("person"),
    // LIFESPAN: Replaces birth_year/death_year for consistency [10]
    lifespan: z.object({
      birth: z.string().optional(),
      death: z.string().optional(),
    }).optional(),
    roles: z.array(z.string()).optional(),
    systems: z.array(z.string()).optional(),
    constraints: z.array(z.string()).optional(),
    actions: z.array(z.string()).optional(),
    livedExperience: livedExperience.optional(),
  }),
});

const animals = defineCollection({
  schema: z.object({
    ...baseSchema,
    type: z.literal("animal"),
    species: z.string(),
    roles: z.array(z.enum([
      "companion", "labor", "transport", "food", "symbolic", "military", "wild",
    ])).optional(),
    humanRelationship: z.string().optional(),
    ecologicalRole: z.string().optional(),
    historicalContext: z.string().optional(),
    livedExperience: livedExperience.optional(), // Added to capture animal perspective
  }),
});

const places = defineCollection({
  schema: z.object({
    ...baseSchema,
    type: z.literal("place"),
    coordinates: z.object({
      lat: z.number(),
      lng: z.number(),
    }).optional(),
    significance: z.string().optional(),
    systems: z.array(z.string()).optional(),
    events: z.array(z.string()).optional(),
  }),
});

const articles = defineCollection({
  schema: z.object({
    ...baseSchema,
    type: z.literal("article"),
    // BODY: Supporting machine-queryable content in frontmatter [11]
    body: z.string(),
    structure: z.object({
      context: z.string().optional(),
      pressureBuildUp: z.string().optional(),
      catalyst: z.string().optional(),
      humanExperience: z.string().optional(),
      consequences: z.string().optional(),
      modernEchoes: z.string().optional(),
    }).optional(),
    entities: z.object({
      events: z.array(z.string()).optional(),
      people: z.array(z.string()).optional(),
      eras: z.array(z.string()).optional(),
      animals: z.array(z.string()).optional(),
      places: z.array(z.string()).optional(),
    }).optional(),
  }),
});

export const collections = { eras, events, people, animals, places, articles };