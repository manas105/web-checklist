export const alertChecklist = {
  slug: "alert",
  title: "Alert (Banner)",
  description: "Ensure static alerts and inline banners are visible, semantic, and easy to understand.",
  sections: [
    {
      title: "Accessibility (a11y)",
      items: [
        {
          id: "alert-role",
          title: "Appropriate ARIA Role",
          description: "Use role=\"alert\" for critical errors and role=\"status\" for generic informational banners.",
          why: "Dictates whether a screen reader should interrupt the user immediately or wait until they finish their current task."
        },
        {
          id: "alert-color-reliance",
          title: "Do Not Rely Only on Color",
          description: "Include a distinct icon (e.g., a triangle warning sign or checkmark) alongside the text.",
          why: "Colorblind users may not be able to distinguish a pale red error banner from a pale green success banner.",
          example: "<Alert variant=\"destructive\">\n  <AlertTriangle className=\"w-4 h-4\" />\n  <span>Error</span>\n</Alert>"
        }
      ]
    }
  ]
};