export const emptyStateChecklist = {
  slug: "empty-state",
  title: "Empty State",
  description: "Turn blank screens into helpful onboarding moments for your users.",
  sections: [
    {
      title: "Content & Messaging",
      items: [
        {
          id: "empty-context",
          title: "Explain the 'Why'",
          description: "Clearly state why the area is empty (e.g., 'You haven't received any messages yet').",
          why: "A completely blank white screen looks like a loading error or a bug. Context reassures the user the app is functioning properly."
        },
        {
          id: "empty-cta",
          title: "Clear Call to Action",
          description: "Provide a primary button that helps the user populate the screen (e.g., 'Create your first project').",
          why: "Empty states are dead ends. A CTA transforms a dead end into an activation funnel."
        }
      ]
    },
    {
      title: "Visuals",
      items: [
        {
          id: "empty-illustration",
          title: "Supportive Illustration",
          description: "Include a subtle, relevant illustration or icon to make the page feel intentional.",
          why: "Breaks up the visual monotony and makes the application feel polished and welcoming."
        }
      ]
    }
  ]
};