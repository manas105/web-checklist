export const loginChecklist = {
  slug: "login",
  title: "Login Flow",
  description: "Crucial checks to ensure a secure, frictionless, and accessible authentication experience.",
  sections: [
    {
      title: "UX & Inputs",
      items: [
        {
          id: "login-autofocus",
          title: "Autofocus First Field",
          description: "Automatically focus the email or username input when the login page loads.",
          why: "Saves the user a click and allows them to immediately start typing or triggering their password manager."
        },
        {
          id: "login-visibility",
          title: "Password Visibility Toggle",
          description: "Provide a 'Show/Hide' toggle for the password field.",
          why: "Reduces login friction and typos, especially on mobile devices where complex passwords are hard to type accurately.",
          example: "<input type={showPassword ? 'text' : 'password'} />"
        },
        {
          id: "login-enter-key",
          title: "Submit on Enter",
          description: "Ensure pressing the 'Enter' key while focused inside any input submits the form.",
          why: "Standard keyboard interaction. Users expect to type their password and hit Enter without reaching for their mouse.",
          example: "<form onSubmit={handleLogin}>...</form>"
        }
      ]
    },
    {
      title: "Security & Errors",
      items: [
        {
          id: "login-error-messages",
          title: "Vague Error Messages",
          description: "Use generic error messages like 'Invalid email or password' instead of specifying which one is wrong.",
          why: "Prevents user enumeration attacks where malicious actors try to figure out which email addresses exist in your database."
        },
        {
          id: "login-autocomplete",
          title: "Support Password Managers",
          description: "Include correct autocomplete attributes on all fields.",
          why: "Allows password managers to instantly detect and fill the form.",
          example: "<input type=\"email\" autocomplete=\"username\" />\n<input type=\"password\" autocomplete=\"current-password\" />"
        }
      ]
    }
  ]
};