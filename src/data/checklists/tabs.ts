export const tabsChecklist = {
  slug: "tab-bar", // Matches "Tab bar" tag
  title: "Tabs Component",
  description: "Ensure your tabbed interfaces navigate cleanly via keyboard and correctly announce their relationships.",
  sections: [
    {
      title: "ARIA Roles & Relationships",
      items: [
        {
          id: "tabs-roles",
          title: "Define Tab Roles",
          description: "Assign role=\"tablist\" to the container, role=\"tab\" to the buttons, and role=\"tabpanel\" to the content areas.",
          why: "This explicitly tells assistive technologies that these elements function as a tabbed interface, overriding their default HTML semantics."
        },
        {
          id: "tabs-aria-controls",
          title: "Link Tabs to Panels",
          description: "Use aria-controls on the tab to point to the panel's ID, and aria-labelledby on the panel to point to the tab's ID.",
          why: "Creates a programmatic relationship so screen readers know exactly which content belongs to which button.",
          example: "<button role=\"tab\" aria-controls=\"panel-1\" id=\"tab-1\">...</button>\n<div role=\"tabpanel\" aria-labelledby=\"tab-1\" id=\"panel-1\">...</div>"
        }
      ]
    },
    {
      title: "Keyboard Interaction",
      items: [
        {
          id: "tabs-arrows",
          title: "Arrow Key Navigation",
          description: "Users should be able to switch between tabs using the Left and Right arrow keys.",
          why: "Standard accessibility behavior dictates that Tab moves focus *into* the panel, while arrow keys move focus *between* the tabs."
        },
        {
          id: "tabs-focus",
          title: "Roving tabindex",
          description: "The active tab should have tabindex=\"0\", while inactive tabs should have tabindex=\"-1\".",
          why: "Ensures that when a user presses the 'Tab' key, they don't get forced to step through every single inactive tab button before reaching the content."
        }
      ]
    }
  ]
};