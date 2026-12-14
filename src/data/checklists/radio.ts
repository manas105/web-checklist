export const radioChecklist = {
  slug: "radio",
  title: "Radio Group",
  description: "Checks for building accessible, mutually exclusive selection inputs.",
  sections: [
    {
      title: "Grouping & Semantics",
      items: [
        {
          id: "radio-fieldset",
          title: "Wrap in Fieldset",
          description: "Group related radio buttons inside a <fieldset> with a descriptive <legend>.",
          why: "When a screen reader enters the radio group, it announces the legend contextually. Without it, users hear 'Option 1' but don't know what question they are answering.",
          example: "<fieldset>\n  <legend>Choose a shipping method:</legend>\n  ...\n</fieldset>"
        },
        {
          id: "radio-labels",
          title: "Linked Labels",
          description: "Every radio input must have an associated <label> using the htmlFor attribute.",
          why: "Allows users to click the text to select the radio button, providing a much larger hit area than the tiny circle."
        }
      ]
    },
    {
      title: "Keyboard & Visuals",
      items: [
        {
          id: "radio-focus",
          title: "Visible Focus State",
          description: "Apply a clear focus ring to the selected or focused radio button.",
          why: "Keyboard users must know exactly which option in the group currently has focus before pressing Space to select it."
        },
        {
          id: "radio-arrows",
          title: "Arrow Key Support",
          description: "Ensure the Up/Down and Left/Right arrow keys cycle through the options.",
          why: "Standard browser behavior for native radio groups. If building a custom radio group, you must manually implement this interaction."
        }
      ]
    }
  ]
};