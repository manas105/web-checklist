export const accordionChecklist = {
  slug: "accordion",
  title: "Accordion Component",
  description: "Checklist for crafting collapsible content panels that are accessible and animate smoothly without layout jank.",
  sections: [
    {
      title: "Accessibility (a11y)",
      items: [
        {
          id: "acc-aria-expanded",
          title: "Manage aria-expanded",
          description: "The accordion trigger button must dynamically toggle aria-expanded between true and false.",
          why: "Screen readers rely on this specific attribute to announce whether the hidden content is currently visible or collapsed.",
          example: "<button aria-expanded={isOpen} aria-controls=\"panel-1\">...</button>"
        },
        {
          id: "acc-button-role",
          title: "Use Native Buttons",
          description: "The clickable header must be a <button> element, not a <div>.",
          why: "Native buttons automatically receive keyboard focus and respond to the Enter and Space keys."
        }
      ]
    },
    {
      title: "UX & Animation",
      items: [
        {
          id: "acc-icon-indicator",
          title: "Visual State Indicator",
          description: "Include an icon (like a chevron or plus/minus) that rotates or changes based on the open/closed state.",
          why: "Users need immediate visual cues to understand that the element expands and whether it is currently open."
        },
        {
          id: "acc-hit-area",
          title: "Full-Width Hit Area",
          description: "Ensure the entire header row is clickable, not just the text or the icon.",
          why: "Increases the clickable surface area, making it significantly easier for touch-screen and mouse users to interact with the component.",
          example: "className=\"w-full flex justify-between items-center p-4\""
        }
      ]
    }
  ]
};