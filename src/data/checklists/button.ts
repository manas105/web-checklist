export const buttonChecklist = {
  slug: "button",
  title: "Button Component",
  description: "Everything you need to verify before shipping a production-ready interactive button.",
  sections: [
    {
      title: "Visual States",
      items: [
        {
          id: "state-hover",
          title: "Distinct Hover State",
          description: "Provide clear visual feedback when a cursor rests on the button.",
          why: "Users need immediate visual confirmation that the element is clickable and interactive.",
          example: "className=\"bg-blue-600 hover:bg-blue-700 transition-colors\""
        },
        {
          id: "state-active",
          title: "Active (Pressed) State",
          description: "Scale down slightly or change background color when the button is actively clicked.",
          why: "Mimics physical button behavior, providing tactile-like visual feedback during interaction."
        },
        {
          id: "state-disabled",
          title: "Disabled State Styling",
          description: "Reduce opacity and change the cursor to 'not-allowed'.",
          why: "Prevents user frustration by clearly indicating when an action is currently unavailable.",
          example: "className=\"disabled:opacity-50 disabled:cursor-not-allowed\""
        },
        {
          id: "state-loading",
          title: "Loading State Indication",
          description: "Display a spinner and maintain the button's physical dimensions.",
          why: "Prevents layout shift when a spinner replaces text, and reassures the user that their request is processing."
        }
      ]
    },
    {
      title: "Accessibility (a11y)",
      items: [
        {
          id: "a11y-focus",
          title: "Visible Focus Indicator",
          description: "Render a high-contrast outline when navigating via keyboard.",
          why: "Essential for users navigating with a keyboard to know exactly which element currently has focus.",
          example: "className=\"focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600\""
        },
        {
          id: "a11y-contrast",
          title: "WCAG Color Contrast",
          description: "Ensure text and background colors meet a minimum 4.5:1 contrast ratio.",
          why: "Guarantees readability for users with visual impairments or color blindness."
        },
        {
          id: "a11y-semantics",
          title: "Correct Semantic Tag",
          description: "Use an actual <button> element, not a <div> with an onClick handler.",
          why: "Native buttons automatically receive keyboard focus and provide correct screen reader announcements."
        }
      ]
    },
    {
      title: "UX & Responsiveness",
      items: [
        {
          id: "ux-touch-target",
          title: "Adequate Touch Target",
          description: "Ensure the button is at least 44x44px on mobile viewports.",
          why: "Prevents missed taps and accidental clicks on adjacent elements on touch screens."
        },
        {
          id: "ux-double-submit",
          title: "Prevent Double Submission",
          description: "Automatically disable the button immediately upon form submission.",
          why: "Prevents users from accidentally creating duplicate database entries or processing multiple payments."
        }
      ]
    }
  ]
};