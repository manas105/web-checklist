export const tooltipChecklist = {
  slug: "tooltip",
  title: "Tooltip Component",
  description: "Ensure your tooltips are accessible via keyboard and don't get cut off by the screen.",
  sections: [
    {
      title: "Accessibility (a11y)",
      items: [
        {
          id: "tooltip-focus",
          title: "Trigger on Focus",
          description: "The tooltip must appear when the trigger element receives keyboard focus, not just on mouse hover.",
          why: "Keyboard-only users must be able to read the tooltip context before pressing Enter."
        },
        {
          id: "tooltip-describedby",
          title: "Link via aria-describedby",
          description: "The trigger element should use aria-describedby pointing to the tooltip's ID.",
          why: "Ensures the screen reader reads the button's name, pauses, and then reads the tooltip text as supplementary context.",
          example: "<button aria-describedby=\"tooltip-1\">Save</button>\n<div id=\"tooltip-1\" role=\"tooltip\">Saves to cloud</div>"
        }
      ]
    },
    {
      title: "UX & Positioning",
      items: [
        {
          id: "tooltip-collision",
          title: "Viewport Collision Detection",
          description: "The tooltip must flip to a different side (e.g., bottom instead of top) if it would render off-screen.",
          why: "Tooltips near the edge of a window often bleed out of the visible viewport, hiding critical information."
        },
        {
          id: "tooltip-delay",
          title: "Intentional Hover Delay",
          description: "Add a ~200ms delay before showing the tooltip.",
          why: "Prevents a chaotic flashing of tooltips as a user rapidly moves their mouse across a dense toolbar."
        }
      ]
    }
  ]
};