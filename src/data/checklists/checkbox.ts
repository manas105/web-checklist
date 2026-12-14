export const checkboxChecklist = {
  slug: "checkbox",
  title: "Checkbox Component",
  description: "Essential checks for accessible, multi-select input controls and indeterminate states.",
  sections: [
    {
      title: "Accessibility & Labels",
      items: [
        {
          id: "checkbox-label",
          title: "Clickable Label Area",
          description: "Use the htmlFor attribute on the <label> to link it to the checkbox input's ID.",
          why: "Users should not have to precisely click the tiny 16x16px box. The text label must trigger the state change.",
          example: "<label htmlFor=\"terms\">I agree</label>\n<input type=\"checkbox\" id=\"terms\" />"
        },
        {
          id: "checkbox-keyboard",
          title: "Spacebar Toggle",
          description: "Ensure the checkbox state can be toggled using the Spacebar when focused.",
          why: "This is the native browser behavior for checkboxes. Custom UI implementations often break this if they use generic divs instead of actual inputs."
        }
      ]
    },
    {
      title: "Visual States",
      items: [
        {
          id: "checkbox-indeterminate",
          title: "Support Indeterminate State",
          description: "Provide a specific visual state (often a dash or minus sign) for a parent checkbox when only some of its children are selected.",
          why: "Crucial for complex data tables or nested settings trees so users understand partial selections."
        },
        {
          id: "checkbox-focus",
          title: "Distinct Focus Ring",
          description: "Apply a high-contrast focus outline that sits outside the bounds of the checkbox.",
          why: "Keyboard navigators need to know exactly which form control is currently active."
        }
      ]
    }
  ]
};