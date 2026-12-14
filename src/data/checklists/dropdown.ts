export const dropdownChecklist = {
  slug: "dropdown",
  title: "Dropdown Component",
  description: "Crucial checks for building accessible and robust dropdown menus and popovers.",
  sections: [
    {
      title: "Keyboard & Focus Management",
      items: [
        {
          id: "dropdown-esc",
          title: "Dismiss on Escape",
          description: "Pressing the 'Escape' key must immediately close the dropdown and return focus to the trigger button.",
          why: "Keyboard users need a reliable way to exit the menu without making a selection."
        },
        {
          id: "dropdown-arrows",
          title: "Arrow Key Navigation",
          description: "Users should be able to navigate through menu items using the Up and Down arrow keys.",
          why: "Standard accessibility behavior dictates that complex widgets like menus support directional key navigation."
        },
        {
          id: "dropdown-focus-return",
          title: "Return Focus on Close",
          description: "When the dropdown closes, focus must automatically return to the button that triggered it.",
          why: "Prevents screen reader and keyboard users from losing their place in the document flow."
        }
      ]
    },
    {
      title: "Accessibility (ARIA)",
      items: [
        {
          id: "dropdown-aria-expanded",
          title: "aria-expanded State",
          description: "The trigger button must toggle aria-expanded between 'true' and 'false' based on the menu's state.",
          why: "Informs screen readers whether the menu is currently visible or hidden.",
          example: "<button aria-expanded=\"true\" aria-haspopup=\"menu\">Options</button>"
        },
        {
          id: "dropdown-roles",
          title: "Appropriate ARIA Roles",
          description: "The container should have role=\"menu\" and the interactive children should have role=\"menuitem\".",
          why: "Provides semantic context to assistive technologies about how to interact with the list of options."
        }
      ]
    },
    {
      title: "UX & Positioning",
      items: [
        {
          id: "dropdown-click-outside",
          title: "Click Outside to Close",
          description: "Clicking anywhere outside the dropdown menu should automatically close it.",
          why: "Matches standard user expectations for dismissing popovers and overlays."
        },
        {
          id: "dropdown-collision",
          title: "Collision Detection",
          description: "Ensure the dropdown dynamically repositions itself if it is about to bleed off the edge of the screen.",
          why: "Prevents options from becoming inaccessible or hidden by screen edges, especially on mobile devices."
        }
      ]
    }
  ]
};