export const skeletonChecklist = {
  slug: "skeleton",
  title: "Skeleton Loader",
  description: "Checks for creating smooth perceived performance without causing accessibility issues or layout shifts.",
  sections: [
    {
      title: "Layout & Motion",
      items: [
        {
          id: "skeleton-dimensions",
          title: "Match Final Dimensions",
          description: "The skeleton placeholder must be the exact height and width of the component it represents.",
          why: "Prevents jarring Cumulative Layout Shifts (CLS) when the real data finally loads and replaces the placeholder."
        },
        {
          id: "skeleton-motion",
          title: "Respect Reduced Motion",
          description: "Disable the pulsing/shimmering animation if the user has requested reduced motion.",
          why: "Flashing or pulsing animations can trigger nausea or seizures in users with vestibular disorders.",
          example: "className=\"animate-pulse motion-reduce:animate-none\""
        }
      ]
    },
    {
      title: "Semantics",
      items: [
        {
          id: "skeleton-aria-busy",
          title: "Indicate Loading State",
          description: "Apply aria-busy=\"true\" to the container while the skeleton is visible.",
          why: "Informs assistive technologies that the section is currently updating and to wait for the final content."
        }
      ]
    }
  ]
};
