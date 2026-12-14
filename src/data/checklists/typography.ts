export const typographyChecklist = {
  slug: "typography",
  title: "Typography System",
  description: "Guidelines for implementing a robust, readable, and responsive text hierarchy.",
  sections: [
    {
      title: "Structure & Semantics",
      items: [
        {
          id: "type-hierarchy",
          title: "Sequential Heading Levels",
          description: "Ensure headings nest sequentially (h1 -> h2 -> h3) without skipping levels.",
          why: "Screen reader users often navigate pages by jumping between headings. Skipping levels (e.g., h2 to h4) breaks their mental map of the page structure."
        },
        {
          id: "type-single-h1",
          title: "Single H1 per Page",
          description: "Each page should have exactly one <h1> element describing the main content.",
          why: "Improves SEO and provides a clear, primary anchor point for assistive technologies."
        }
      ]
    },
    {
      title: "Readability & UX",
      items: [
        {
          id: "type-line-length",
          title: "Optimal Line Length",
          description: "Restrict paragraph text widths to 60-80 characters.",
          why: "Lines that are too long cause eye strain, while lines that are too short break the reader's rhythm.",
          example: "className=\"max-w-prose\""
        },
        {
          id: "type-line-height",
          title: "Adequate Line Height",
          description: "Use a minimum line-height of 1.5 for body text.",
          why: "Prevents text from looking cramped and makes it significantly easier for users with dyslexia or cognitive disabilities to track lines of text."
        }
      ]
    }
  ]
};