export const cardChecklist = {
  slug: "card",
  title: "Card Component",
  description: "Best practices for building semantic content blocks without nesting interactive elements illegally.",
  sections: [
    {
      title: "Structure & Clicks",
      items: [
        {
          id: "card-nested-links",
          title: "Avoid Nested Interactive Elements",
          description: "Do not wrap an entire card in an <a> tag if the card also contains internal <button> or <a> tags.",
          why: "HTML specification forbids nesting interactive elements. It completely breaks screen reader navigation and causes unpredictable click behavior."
        },
        {
          id: "card-pseudo-link",
          title: "The Pseudo-Block Link Pattern",
          description: "If the whole card needs to be clickable, put a standard link on the title, and use a ::before pseudo-element with absolute positioning to stretch the hit area over the whole card.",
          why: "Maintains perfect semantic HTML while delivering the large UX hit area users expect on mobile.",
          example: "<h3 className=\"relative\">\n  <a href=\"#\" className=\"before:absolute before:inset-0\">\n    Card Title\n  </a>\n</h3>"
        }
      ]
    },
    {
      title: "Semantics",
      items: [
        {
          id: "card-heading",
          title: "Semantic Headings",
          description: "Ensure the card's title uses an appropriate heading level (h2, h3, etc.) based on the page hierarchy.",
          why: "Cards are distinct content groups. Properly labeled headings allow screen readers to scan and jump directly to specific cards."
        }
      ]
    }
  ]
};