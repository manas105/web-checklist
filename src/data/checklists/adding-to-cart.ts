export const addingToCartChecklist = {
  slug: "adding-to-cart",
  title: "Adding to Cart",
  description: "Ensure adding items to a shopping cart provides robust feedback and handles network latency.",
  sections: [
    {
      title: "Feedback & Performance",
      items: [
        {
          id: "cart-immediate-feedback",
          title: "Optimistic UI Updates",
          description: "Instantly change the button state to 'Adding...' or 'Added!' while the network request resolves.",
          why: "If there is no immediate visual feedback, users will click the button multiple times, resulting in duplicate items and a frustrating experience."
        },
        {
          id: "cart-toast",
          title: "Success Notification",
          description: "Trigger a non-blocking toast notification confirming the item was added.",
          why: "Provides explicit confirmation without forcing the user to navigate away from the current product page.",
          example: "toast.success('Diamond Pickaxe added to inventory!')"
        }
      ]
    },
    {
      title: "Edge Cases",
      items: [
        {
          id: "cart-disable",
          title: "Disable While Processing",
          description: "Disable the Add to Cart button immediately after click.",
          why: "Prevents double-submissions during high network latency."
        },
        {
          id: "cart-inventory",
          title: "Inventory Limits",
          description: "Handle scenarios where the user attempts to add more items than are currently in stock.",
          why: "Prevents downstream checkout errors by stopping invalid quantities at the point of action."
        }
      ]
    }
  ]
};