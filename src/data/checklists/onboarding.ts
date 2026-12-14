export const onboardingChecklist = {
  slug: "onboarding",
  title: "Onboarding Flow",
  description: "Checklist for creating smooth, non-intrusive user onboarding experiences.",
  sections: [
    {
      title: "User Control",
      items: [
        {
          id: "onboard-skip",
          title: "Clear Skip Option",
          description: "Always provide a visible 'Skip' button to exit the onboarding flow immediately.",
          why: "Forcing users through a tutorial creates friction. Power users or returning users will abandon the app if they are trapped in a tour."
        },
        {
          id: "onboard-dismiss",
          title: "Dismiss on Outside Click",
          description: "If the onboarding is a modal or tooltip, clicking the backdrop should dismiss it.",
          why: "Matches standard user expectations for closing overlays quickly."
        }
      ]
    },
    {
      title: "State & Progress",
      items: [
        {
          id: "onboard-progress",
          title: "Progress Indicator",
          description: "Show a clear progress bar or step counter (e.g., 'Step 2 of 4').",
          why: "Users need to know how much time they are committing to. Open-ended flows cause fatigue and drop-offs."
        },
        {
          id: "onboard-persistence",
          title: "Persistent State",
          description: "Save the user's completion or skipped state to the database or local storage.",
          why: "Users should never see the same onboarding flow twice on subsequent logins unless explicitly requested."
        }
      ]
    }
  ]
};