import { BadgeCheck, Headset, Truck, CreditCard } from "lucide-react";

/** Editable site copy. Replace placeholders with verified business information. */
export const siteConfig = {
  name: "APATA Gadgets",
  description:
    "Smartphones, tablets, laptops and accessories from leading brands. Browse the range, compare prices and shop with confidence.",
  contact: {
    phone: "+234 000 000 0000",
    email: "hello@your-domain.com",
    address: "Store address to be added",
    hours: "Opening hours to be added",
  },
  socials: [
    { label: "Instagram", href: "#" },
    { label: "Facebook", href: "#" },
    { label: "X", href: "#" },
    { label: "WhatsApp", href: "#" },
  ],
};

export const whyShop = [
  {
    icon: BadgeCheck,
    title: "Product authenticity",
    body: "Add a statement here about how you source and verify your products.",
  },
  {
    icon: Headset,
    title: "Customer support",
    body: "Add your support channels and response times here.",
  },
  {
    icon: Truck,
    title: "Delivery information",
    body: "Add your delivery areas, timelines and fees here.",
  },
  {
    icon: CreditCard,
    title: "Payment options",
    body: "Add the payment methods you accept here.",
  },
];
