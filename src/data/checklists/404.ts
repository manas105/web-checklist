export const notFoundChecklist = {
  slug: "404",
  title: "404 Error Page",
  description: "Best practices for handling lost users and guiding them back to safety.",
  sections: [
    {
      title: "Navigation & Recovery",
      items: [
        {
          id: "404-home-link",
          title: "Back to Home Button",
          description: "Provide a massive, unmissable primary button that returns the user to the application's root dashboard or homepage.",
          why: "Users hitting a 404 are typically frustrated or confused. The fastest way to resolve this is a single-click escape hatch."
        },
        {
          id: "404-search",
          title: "Include a Search Bar",
          description: "If applicable, include a search input directly on the 404 page.",
          why: "If a user clicked a broken link to a specific article or product, a search bar lets them find it immediately without navigating away."
        }
      ]
    },
    {
      title: "Messaging",
      items: [
        {
          id: "404-blame",
          title: "Avoid Blaming the User",
          description: "Use neutral language ('We can't find this page') rather than aggressive phrasing ('You typed the wrong URL').",
          why: "Maintains a polite, professional tone. Often, 404s are caused by broken internal links, not user error."
        }
      ]
    }
  ]
};