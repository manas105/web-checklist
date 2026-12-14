export const inputChecklist = {
  slug: "input",
  title: "Input Component",
  description: "Essential checks for building robust, accessible text fields.",
  sections: [
    {
      title: "Visual States",
      items: [
        {
          id: "input-focus",
          title: "Clear Focus State",
          description: "Apply a distinct border or ring when the input is active.",
          why: "Users must immediately know which form field they are currently typing into.",
          example: "className=\"focus:ring-2 focus:ring-primary focus:border-transparent outline-none\""
        },
        {
          id: "input-error",
          title: "Error State Styling",
          description: "Change the border color to red and provide an error icon or text.",
          why: "Color alone should not be the only indicator of an error for color-blind users."
        },
        {
          id: "input-disabled",
          title: "Disabled State",
          description: "Lower the opacity and change the background to a muted color.",
          why: "Prevents users from attempting to interact with fields that are currently unavailable."
        }
      ]
    },
    {
      title: "Accessibility & UX",
      items: [
        {
          id: "input-label",
          title: "Linked Label",
          description: "Every input must have an associated <label> using the htmlFor attribute.",
          why: "Screen readers rely on this to announce the input's purpose, and clicking the label focuses the input.",
          example: "<label htmlFor=\"email\">Email</label> <input id=\"email\" />"
        },
        {
          id: "input-autocomplete",
          title: "Appropriate Autocomplete",
          description: "Add correct autocomplete attributes for common fields (email, name, password).",
          why: "Reduces friction by allowing browsers and password managers to fill out forms automatically.",
          example: "autoComplete=\"email\""
        },
        {
          id: "input-type",
          title: "Correct Input Type",
          description: "Use specific types (email, tel, url, number) instead of generic text.",
          why: "Triggers the appropriate virtual keyboard layout on mobile devices."
        }
      ]
    }
  ]
};