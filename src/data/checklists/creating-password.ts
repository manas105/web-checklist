export const creatingPasswordChecklist = {
  slug: "creating-password",
  title: "Creating Password",
  description: "Best practices for password creation interfaces to maximize security without frustrating the user.",
  sections: [
    {
      title: "Validation & UX",
      items: [
        {
          id: "create-pwd-rules",
          title: "Upfront Requirements",
          description: "Display password complexity requirements clearly before the user starts typing.",
          why: "Users shouldn't have to guess the rules and wait for a validation error to find out they need a special character."
        },
        {
          id: "create-pwd-realtime",
          title: "Real-time Validation",
          description: "Check off the requirement rules (e.g., 'At least 8 characters') dynamically as the user types.",
          why: "Provides immediate, satisfying feedback and prevents frustrating form-submission errors."
        },
        {
          id: "create-pwd-paste",
          title: "Allow Pasting",
          description: "Never disable paste functionality (onPaste={(e) => e.preventDefault()}) on password fields.",
          why: "Disabling paste prevents users from using secure, auto-generated passwords from their password managers, actively reducing security."
        }
      ]
    },
    {
      title: "Semantics",
      items: [
        {
          id: "create-pwd-autocomplete",
          title: "Correct Autocomplete",
          description: "Use autocomplete=\"new-password\" on the input.",
          why: "Signals to the browser and password managers to suggest generating a new, secure password rather than offering an existing login.",
          example: "<input type=\"password\" autocomplete=\"new-password\" />"
        }
      ]
    }
  ]
};