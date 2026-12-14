export const faqChecklist = {
  slug: "faq",
  title: "FAQ Section",
  description: "Checklist for building scannable, accessible, and SEO-friendly Frequently Asked Questions.",
  sections: [
    {
      title: "Structure & Searchability",
      items: [
        {
          id: "faq-categories",
          title: "Logical Categorization",
          description: "Group questions into distinct categories (e.g., 'Billing', 'Technical') if there are more than 10 total questions.",
          why: "Prevents overwhelming the user with a massive wall of text and helps them jump directly to their area of concern."
        },
        {
          id: "faq-search",
          title: "Client-side Filtering",
          description: "Include a fast, client-side search bar that filters the questions as the user types.",
          why: "Users come to FAQs with specific problems. Forcing them to manually read every header is inefficient."
        }
      ]
    },
    {
      title: "SEO & Markup",
      items: [
        {
          id: "faq-schema",
          title: "FAQPage Schema Markup",
          description: "Inject structured JSON-LD FAQPage schema into the document head.",
          why: "Allows search engines like Google to display your questions and answers directly in the search results as rich snippets.",
          example: "<script type=\"application/ld+json\">{ \"@context\": \"https://schema.org\", \"@type\": \"FAQPage\" ... }</script>"
        }
      ]
    }
  ]
};