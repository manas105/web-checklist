export const modalChecklist = {
  slug: "modal",
  title: "Modal (Dialog) Component",
  description: "Critical UX and accessibility checks for building safe, un-intrusive modal overlays.",
  sections: [
    {
      title: "Keyboard Accessibility",
      items: [
        {
          id: "modal-esc",
          title: "Dismiss on Escape",
          description: "The modal must close immediately when the user presses the 'Escape' key.",
          why: "Provides a standard, expected escape hatch for users navigating via keyboard.",
        },
        {
          id: "modal-focus-trap",
          title: "Focus Trapping",
          description: "Focus must remain inside the modal while it is open. Tabbing should cycle through the modal's interactive elements and not reach the background page.",
          why: "Prevents screen readers and keyboard users from accidentally interacting with the hidden page behind the modal.",
        },
        {
          id: "modal-auto-focus",
          title: "Initial Focus Management",
          description: "Automatically focus the first interactive element (or the close button) when the modal opens.",
          why: "Ensures keyboard users don't have to tab manually through the entire DOM to find the newly opened dialog."
        }
      ]
    },
    {
      title: "Visual & UX State",
      items: [
        {
          id: "modal-backdrop",
          title: "Clickable Backdrop",
          description: "Clicking the dimmed background overlay should close the modal.",
          why: "Offers a larger, intuitive click target for pointer users to dismiss the dialog quickly."
        },
        {
          id: "modal-scroll-lock",
          title: "Body Scroll Locking",
          description: "Disable scrolling on the main `<body>` while the modal is open.",
          why: "Prevents a disorienting double-scroll bar effect and keeps the user anchored to their current position on the underlying page.",
          example: "document.body.style.overflow = 'hidden';"
        },
        {
          id: "modal-aria",
          title: "Correct ARIA Attributes",
          description: "Apply role=\"dialog\" and aria-modal=\"true\" to the modal container.",
          why: "Instructs assistive technologies to treat the element as a modal dialog and restrict reading to its contents."
        }
      ]
    }
  ]
};
