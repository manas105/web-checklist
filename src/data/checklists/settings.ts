export const settingsChecklist = {
  slug: "settings",
  title: "Settings Page",
  description: "Critical checks for complex configuration pages, focusing on user feedback and destructive actions.",
  sections: [
    {
      title: "Data & State Management",
      items: [
        {
          id: "settings-unsaved",
          title: "Unsaved Changes Warning",
          description: "Warn users if they attempt to navigate away from the page with unsaved form changes.",
          why: "Prevents accidental data loss after a user has spent time configuring complex preferences."
        },
        {
          id: "settings-success",
          title: "Clear Save Confirmation",
          description: "Display a prominent success message (toast or inline text) when settings are successfully updated.",
          why: "Users need absolute certainty that their account changes (like updating a billing email) were actually applied."
        }
      ]
    },
    {
      title: "Danger Zones",
      items: [
        {
          id: "settings-destructive",
          title: "Isolate Destructive Actions",
          description: "Visually separate account deletion or subscription cancellation buttons (e.g., placing them at the bottom with a red UI theme).",
          why: "Prevents accidental clicks on irreversible actions by breaking the standard visual pattern of primary buttons."
        },
        {
          id: "settings-confirm",
          title: "Require Explicit Confirmation",
          description: "Force the user to type their password or type 'DELETE' in a modal before executing a destructive action.",
          why: "Acts as a final friction point to ensure the user fully understands the consequences of deleting their data."
        }
      ]
    }
  ]
};