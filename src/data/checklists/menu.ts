export const menuChecklist = {
  slug: "menu",
  title: "Menu Component",
  description: "Critical checks for crafting accessible, collapsible navigation and context menus without breaking your UI layout.",
  sections: [
    {
      title: "Keyboard & Focus (Redstone)",
      items: [
        {
          id: "menu-esc",
          title: "Dismiss on Escape",
          description: "Pressing the 'Escape' key must close the menu and immediately return focus to the trigger button.",
          why: "Keyboard users need a reliable, standard escape hatch to exit the menu without making a selection. If focus isn't returned to the trigger, they lose their place on the page.",
          example: "if (e.key === 'Escape') { closeMenu(); triggerRef.current?.focus(); }"
        },
        {
          id: "menu-arrows",
          title: "Arrow Key Navigation",
          description: "Users should be able to cycle through menu items using the Up and Down arrow keys.",
          why: "Standard accessibility behavior for menus dictates directional key navigation so users don't have to strictly use the 'Tab' key to cycle through tightly grouped options."
        }
      ]
    },
    {
      title: "UX & Layout",
      items: [
        {
          id: "menu-click-outside",
          title: "Click Outside to Close",
          description: "Clicking anywhere outside the menu boundaries should automatically close it.",
          why: "Matches standard user expectations for dismissing popovers, dropdowns, and context menus quickly."
        },
        {
          id: "menu-collision",
          title: "Viewport Collision Detection",
          description: "The menu must dynamically reposition itself if it is about to bleed off the edge of the screen.",
          why: "Prevents menu items from becoming permanently hidden or inaccessible on smaller viewports or when triggered near the bottom edge of the screen."
        },
        {
          id: "menu-touch",
          title: "Adequate Hit Areas",
          description: "Ensure each menu item has enough padding to be easily tappable on touch devices.",
          why: "Prevents frustrating 'fat-finger' mistakes where a user accidentally selects the wrong navigation link. Aim for at least 44px of vertical height per item."
        }
      ]
    },
    {
      title: "Accessibility (a11y)",
      items: [
        {
          id: "menu-aria-expanded",
          title: "Manage aria-expanded",
          description: "The trigger element must toggle aria-expanded between true and false.",
          why: "Informs screen readers whether the collapsible menu is currently visible or hidden, providing crucial context to non-visual users.",
          example: "<button aria-expanded={isOpen} aria-controls=\"menu-list\" aria-haspopup=\"true\">Options</button>"
        },
        {
          id: "menu-roles",
          title: "Correct ARIA Roles",
          description: "Apply role=\"menu\" to the container and role=\"menuitem\" to the clickable children.",
          why: "Provides semantic context to assistive technologies about the structure and expected interaction patterns of the list."
        }
      ]
    }
  ]
};