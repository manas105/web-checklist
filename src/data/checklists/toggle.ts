export const toggleChecklist = {
  slug: "toggle",
  title: "Toggle (Switch) Component",
  description: "Crucial checks for building accessible, binary state switches (like a Redstone lever) that users can trust.",
  sections: [
    {
      title: "Accessibility (a11y)",
      items: [
        {
          id: "toggle-role",
          title: "Correct ARIA Role",
          description: "Use role=\"switch\" rather than just a generic button or checkbox.",
          why: "Assistive technologies use this specific role to announce the element as a switch, helping users understand they are toggling a binary state.",
          example: "<button role=\"switch\" aria-checked={isActive}>...</button>"
        },
        {
          id: "toggle-labels",
          title: "Linked Label Text",
          description: "The toggle must have a clear, clickable text label associated with it.",
          why: "Increases the clickable hit area and provides context. Users shouldn't have to guess what turning the switch 'on' actually does."
        }
      ]
    },
    {
      title: "UX & Visual Feedback",
      items: [
        {
          id: "toggle-instant",
          title: "Instant State Change",
          description: "The visual state (color and knob position) should change immediately on click, even if a backend request is pending.",
          why: "Toggles imply an instant preference change. Waiting for a server response before animating the switch feels broken and sluggish."
        },
        {
          id: "toggle-colors",
          title: "Clear Active/Inactive Colors",
          description: "Use distinct background colors (e.g., green for ON, grey for OFF) alongside the physical movement of the knob.",
          why: "Colorblind users might not distinguish between subtle shade changes, so the physical translation of the knob combined with strong contrast is essential."
        }
      ]
    }
  ]
};