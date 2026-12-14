export const toastChecklist = {
  slug: "toast",
  title: "Toast Notification",
  description: "Checks for building accessible, non-intrusive floating status messages.",
  sections: [
    {
      title: "Lifespan & Interaction",
      items: [
        {
          id: "toast-pause",
          title: "Pause Timer on Hover/Focus",
          description: "If the toast auto-dismisses, pause the countdown while the user hovers over it or focuses inside it.",
          why: "Users read at different speeds. If a user is actively reading an error message, it shouldn't disappear out from under them."
        },
        {
          id: "toast-stacking",
          title: "Handle Multiple Toasts",
          description: "Ensure toasts stack neatly or limit the screen to a maximum of 3 at a time.",
          why: "Rapid-fire server errors can spawn dozens of toasts, obscuring the entire viewport and blocking the UI."
        }
      ]
    }
  ]
};