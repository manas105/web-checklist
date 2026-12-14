export const datePickerChecklist = {
  slug: "date-picker",
  title: "Date Picker Component",
  description: "Checklist for building calendar inputs that don't trap keyboard users or confuse global audiences.",
  sections: [
    {
      title: "Input & Formatting",
      items: [
        {
          id: "date-manual-entry",
          title: "Allow Manual Typing",
          description: "Do not force users to use the visual calendar popup. Allow them to type the date directly into the input field.",
          why: "Power users can type '10/31/2026' much faster than clicking through a calendar UI to find the month and year."
        },
        {
          id: "date-format-hint",
          title: "Explicit Format Hints",
          description: "Clearly display the expected date format (e.g., DD/MM/YYYY or MM/DD/YYYY) near the input.",
          why: "Eliminates localization confusion, preventing users from accidentally booking a flight for November 4th instead of April 11th."
        }
      ]
    },
    {
      title: "Accessibility (a11y)",
      items: [
        {
          id: "date-keyboard-grid",
          title: "Calendar Grid Navigation",
          description: "When the calendar is open, users must be able to navigate the days using the arrow keys.",
          why: "Users relying on keyboards or assistive tech need spatial navigation to traverse the grid without a mouse."
        },
        {
          id: "date-trap",
          title: "Avoid Keyboard Traps",
          description: "Ensure the user can press 'Escape' to close the calendar popup and return focus to the input.",
          why: "Without an escape hatch, a keyboard user might get stuck inside the calendar widget forever."
        }
      ]
    }
  ]
};