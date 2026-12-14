export const drawerChecklist = {
  slug: "drawer",
  title: "Drawer (Slide-over)",
  description: "Critical checks for accessible, non-janky off-canvas menus and side panels.",
  sections: [
    {
      title: "Focus & Accessibility",
      items: [
        {
          id: "drawer-focus-trap",
          title: "Trap Keyboard Focus",
          description: "When the drawer is open, pressing 'Tab' must cycle focus only within the drawer, never escaping to the background.",
          why: "If focus escapes, screen reader users will unknowingly interact with hidden background elements."
        },
        {
          id: "drawer-aria-hidden",
          title: "Hide the Background",
          description: "Apply aria-hidden=\"true\" to the main application container when the drawer opens.",
          why: "Ensures screen readers treat the background as temporarily invisible, matching the visual overlay experience.",
          example: "<div id=\"main-content\" aria-hidden={isDrawerOpen}>...</div>"
        }
      ]
    },
    {
      title: "Interaction",
      items: [
        {
          id: "drawer-esc",
          title: "Dismiss on Escape",
          description: "Pressing the 'Escape' key must close the drawer and return focus to the trigger button.",
          why: "Provides a standard, expected emergency exit for keyboard users."
        },
        {
          id: "drawer-overlay-click",
          title: "Click Backdrop to Close",
          description: "Clicking the dimmed background overlay should immediately dismiss the drawer.",
          why: "Mouse and touch users expect to click outside the boundaries of a modal/drawer to close it without hunting for an 'X' button."
        }
      ]
    }
  ]
};