export const stepperChecklist = {
  slug: "stepper",
  title: "Stepper Component",
  description: "Ensure multi-step forms clearly communicate progress, current state, and error locations.",
  sections: [
    {
      title: "State & Progress",
      items: [
        {
          id: "step-visuals",
          title: "Distinct Step States",
          description: "Use unique visual treatments for 'Completed', 'Current', and 'Upcoming' steps.",
          why: "Reduces cognitive load by explicitly showing the user where they are in the journey and what remains."
        },
        {
          id: "step-errors",
          title: "Global Error Visibility",
          description: "If a validation error occurs on a previous step, flag that specific step in the stepper UI.",
          why: "If a user attempts to submit a multi-step form and fails, they need to know exactly which step to navigate back to in order to fix the issue."
        }
      ]
    },
    {
      title: "Accessibility (a11y)",
      items: [
        {
          id: "step-aria-current",
          title: "Indicate Current Step",
          description: "Apply aria-current=\"step\" to the active step indicator.",
          why: "Visually impaired users need programmatic confirmation of their current location within the sequence.",
          example: "<li aria-current={isActive ? 'step' : undefined}>Step 2</li>"
        },
        {
          id: "step-list",
          title: "Ordered List Semantics",
          description: "Wrap the steps in an <ol> (ordered list) tag.",
          why: "Informs screen readers that this is a sequential process with a specific number of items."
        }
      ]
    }
  ]
};