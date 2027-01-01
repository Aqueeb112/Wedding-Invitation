import muslimPreview01 from "@templates/muslim-wedding/template-01/assets/home1.jpg";
import muslimPreview02 from "@templates/muslim-wedding/template-02/preview.svg";
import hinduPreview01 from "@templates/hindu-wedding/template-01/preview.svg";
import christianPreview01 from "@templates/christian-wedding/template-01/preview.svg";
import birthdayPreview01 from "@templates/birthday/template-01/preview.svg";
import anniversaryPreview01 from "@templates/anniversary/template-01/preview.svg";
import engagementPreview01 from "@templates/engagement/template-01/preview.svg";

/**
 * Template registry: category → template id → loader + catalogue metadata.
 */
export const TEMPLATES = {
  "muslim-wedding": {
    "template-01": {
      label: "Luxury Islamic",
      tagline: "Curtain reveal · music · floral motion",
      description:
        "Deep green and gold hero, opening curtain, petal animation, countdown, nikah & dinner details.",
      previewImage: muslimPreview01,
      load: () => import("@templates/muslim-wedding/template-01"),
    },
    "template-02": {
      label: "Minimal Nikah",
      tagline: "Clean layout · demo-friendly",
      description: "Streamlined Muslim wedding invite without curtain — quick to personalise.",
      previewImage: muslimPreview02,
      load: () => import("@templates/muslim-wedding/template-02"),
    },
    "template-03": {
      label: "Golden Nikah",
      tagline: "Golden · Nikah",
      description: "Golden theme · Nikah",
      previewImage: muslimPreview02,
      load: () => import("@templates/muslim-wedding/template-03"),
    },
  },
  "hindu-wedding": {
    "template-01": {
      label: "Vivah Maroon Gold",
      tagline: "Haldi · wedding · reception",
      description: "Warm maroon and gold demo with ceremony schedule and venue card.",
      previewImage: hinduPreview01,
      load: () => import("@templates/hindu-wedding/template-01"),
    },
    "template-02": {
      label: "Gulnaar Wedding Invitation",
      tagline: "Haldi · wedding · reception",
      description: "Warm maroon and gold demo with ceremony schedule and venue card.",
      previewImage: hinduPreview01,
      load: () => import("@templates/hindu-wedding/template-02"),
    },
  },
  "christian-wedding": {
    "template-01": {
      label: "Chapel Classic",
      tagline: "Ceremony & reception",
      description: "Navy and gold styling for church wedding and evening reception.",
      previewImage: christianPreview01,
      load: () => import("@templates/christian-wedding/template-01"),
    },
  },
  birthday: {
    "template-01": {
      label: "Milestone Fiesta",
      tagline: "Bold & playful",
      description: "Colourful birthday demo with countdown and party schedule.",
      previewImage: birthdayPreview01,
      load: () => import("@templates/birthday/template-01"),
    },
  },
  anniversary: {
    "template-01": {
      label: "Silver Celebration",
      tagline: "Elegant milestone",
      description: "Refined palette for anniversary dinners and renewals.",
      previewImage: anniversaryPreview01,
      load: () => import("@templates/anniversary/template-01"),
    },
  },
  engagement: {
    "template-01": {
      label: "Blush Engagement",
      tagline: "Ring ceremony",
      description: "Romantic blush tones for engagement and dinner invite.",
      previewImage: engagementPreview01,
      load: () => import("@templates/engagement/template-01"),
    },
  },
};

export function getTemplatesForCategory(categoryId) {
  const group = TEMPLATES[categoryId];
  if (!group) return [];
  return Object.entries(group).map(([templateId, meta]) => ({
    category: categoryId,
    templateId,
    path: `/${categoryId}/${templateId}`,
    ...meta,
  }));
}

export function getTemplateRoutePaths() {
  const paths = [];
  for (const [category, templates] of Object.entries(TEMPLATES)) {
    for (const [templateId, meta] of Object.entries(templates)) {
      paths.push({
        category,
        templateId,
        path: `/${category}/${templateId}`,
        ...meta,
      });
    }
  }
  return paths;
}