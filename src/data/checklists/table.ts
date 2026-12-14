export const tableChecklist = {
  slug: "table",
  title: "Table Component",
  description: "Essential checks for building accessible, responsive, and robust data matrices (tables) that don't break the layout.",
  sections: [
    {
      title: "Responsiveness & Layout",
      items: [
        {
          id: "table-overflow",
          title: "Horizontal Scrolling on Mobile",
          description: "Wrap the table in a container with overflow-x-auto to prevent breaking the viewport on small screens.",
          why: "Data tables are inherently wide. If they aren't allowed to scroll horizontally, they will stretch the entire page layout, causing horizontal scrollbars on the body element, which ruins the mobile experience.",
          example: "<div className=\"w-full overflow-x-auto\">\n  <table>...</table>\n</div>"
        },
        {
          id: "table-sticky-header",
          title: "Sticky Headers for Long Data",
          description: "Ensure the <th> elements stick to the top of the container when scrolling down.",
          why: "When users scroll deep into a long list of data, they lose the context of what each column represents. Sticky headers act as a persistent compass.",
          example: "<th className=\"sticky top-0 bg-white\">Column Name</th>"
        }
      ]
    },
    {
      title: "Accessibility (a11y)",
      items: [
        {
          id: "table-scope",
          title: "Define Header Scopes",
          description: "Use the scope attribute on <th> elements (scope=\"col\" or scope=\"row\").",
          why: "Assistive technologies rely on scopes to understand the relationship between header cells and data cells. Without it, screen readers read the table as a confusing grid of disconnected text.",
          example: "<th scope=\"col\">Status</th>"
        },
        {
          id: "table-caption",
          title: "Provide a Table Caption",
          description: "Include a visually hidden or visible <caption> element immediately inside the <table>.",
          why: "Acts as a title for the table. Screen reader users can pull up a list of tables on a page, and the caption helps them find the exact data they are looking for without traversing the whole page."
        }
      ]
    },
    {
      title: "UX & Interaction",
      items: [
        {
          id: "table-hover",
          title: "Row Hover States",
          description: "Apply a subtle background color change when hovering over a <tr> body row.",
          why: "In dense, wide tables, users easily lose their place as their eyes track from left to right. A hover state creates a physical highlight to guide their reading.",
          example: "<tr className=\"hover:bg-slate-50 transition-colors\">...</tr>"
        },
        {
          id: "table-empty",
          title: "Clear Empty States",
          description: "Design a specific visual state for when the table has zero rows of data.",
          why: "A blank table looks like a bug. An explicit empty state (e.g., 'No users found') reassures the user that the system is working, but there is simply no data to display."
        }
      ]
    }
  ]
};