export const sliderChecklist = {
  slug: "slider",
  title: "Slider Component",
  description: "Checks for creating smooth, touch-friendly range sliders with proper ARIA attributes.",
  sections: [
    {
      title: "Semantics & Keyboard",
      items: [
        {
          id: "slider-aria",
          title: "ARIA Value Attributes",
          description: "Provide aria-valuemin, aria-valuemax, and a dynamic aria-valuenow.",
          why: "Screen readers need these attributes to calculate and announce the current percentage or position of the slider.",
          example: "role=\"slider\" aria-valuenow={50} aria-valuemin={0} aria-valuemax={100}"
        },
        {
          id: "slider-arrows",
          title: "Arrow Key Adjustments",
          description: "The Left/Down keys must decrease the value, and the Right/Up keys must increase the value.",
          why: "Provides fine-grained control for users who cannot physically drag the slider thumb."
        }
      ]
    },
    {
      title: "UX & Touch",
      items: [
        {
          id: "slider-hit-area",
          title: "Large Touch Target",
          description: "The draggable thumb should be at least 44x44px, even if the visible element is smaller.",
          why: "Sliders are notoriously difficult to grab on mobile devices. A larger invisible hit area prevents missed drags."
        },
        {
          id: "slider-output",
          title: "Visible Output Value",
          description: "Display the exact numeric value alongside or above the slider.",
          why: "Without a printed number, users have to guess the exact value they are selecting on the visual track."
        }
      ]
    }
  ]
};