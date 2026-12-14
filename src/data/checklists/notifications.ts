export const notificationsChecklist = {
  slug: "notifications",
  title: "Notifications (Toast) Component",
  description: "Ensure your system alerts are helpful, non-intrusive, and accessible to screen readers.",
  sections: [
    {
      title: "Screen Reader Experience",
      items: [
        {
          id: "toast-aria-live",
          title: "Polite vs. Assertive Announcements",
          description: "Use aria-live=\"polite\" for general updates and aria-live=\"assertive\" (or role=\"alert\") for critical errors.",
          why: "Screen readers need to know if they should interrupt the user immediately (errors) or wait until the user finishes their current action (success messages).",
          example: "<div role=\"alert\" aria-live=\"assertive\">Payment Failed</div>"
        },
        {
          id: "toast-focus",
          title: "Do Not Steal Focus",
          description: "A new toast notification should never pull keyboard focus away from what the user is currently doing.",
          why: "Stealing focus abruptly stops the user's workflow, which is highly disorienting, especially if they are typing in an input field."
        }
      ]
    },
    {
      title: "Interaction & Lifespan",
      items: [
        {
          id: "toast-dismiss",
          title: "Manual Dismiss Button",
          description: "Always provide an explicit 'X' close button, even if the toast auto-dismisses.",
          why: "Some users read slower than others. They need a way to control the UI if they missed the message the first time."
        },
        {
          id: "toast-pause-hover",
          title: "Pause on Hover",
          description: "If the toast auto-dismisses (e.g., after 5 seconds), pause the timer when the user hovers their mouse over it.",
          why: "If a user is actively trying to read a long error message, having it disappear right out from under them is extremely frustrating."
        }
      ]
    }
  ]
};