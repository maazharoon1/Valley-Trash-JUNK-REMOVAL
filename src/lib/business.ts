export const business = {
  name: "Valley Trash & Junk Removal",
  shortName: "Valley Trash",
  category: "Junk Removal",
  phone: "+1 (907) 414-7405",
  phoneHref: "tel:+19074147405",
  email: "hello@valleytrashak.com",
  address: {
    line1: "12617 W Lucille Creek Dr",
    line2: "Big Lake, AK 99652",
    full: "12617 W Lucille Creek Dr, Big Lake, AK 99652",
  },
  rating: 4.7,
  reviewCount: 15,
  serviceArea: "Big Lake, AK & the surrounding Mat-Su Valley",
  hours: "Mon–Sat, 8:00 AM – 6:00 PM",
  social: {
    facebook: "#",
  },
} as const;

export const services = [
  {
    id: "household",
    ticket: "JR-01",
    title: "Household Junk Removal",
    description:
      "Old furniture, boxes, broken electronics, general clutter — we clear it room by room so you don't have to lift a finger.",
  },
  {
    id: "furniture",
    ticket: "JR-02",
    title: "Furniture Removal",
    description:
      "Couches, mattresses, dressers, and bed frames hauled out safely, including tight stairwells and narrow hallways.",
  },
  {
    id: "appliance",
    ticket: "JR-03",
    title: "Appliance Removal",
    description:
      "Refrigerators, washers, dryers, and water heaters removed and disposed of the right way.",
  },
  {
    id: "garage",
    ticket: "JR-04",
    title: "Garage Cleanouts",
    description:
      "Reclaim your garage from years of overflow — tools, storage bins, and everything that's been pushed to the back.",
  },
  {
    id: "yard",
    ticket: "JR-05",
    title: "Yard Waste Removal",
    description:
      "Branches, brush, old fencing, and general yard debris cleared from your property.",
  },
  {
    id: "construction",
    ticket: "JR-06",
    title: "Construction Debris",
    description:
      "Drywall, lumber scraps, flooring, and renovation leftovers hauled off your job site.",
  },
  {
    id: "estate",
    ticket: "JR-07",
    title: "Estate Cleanouts",
    description:
      "A respectful, thorough clear-out for a full property, handled with care and at your pace.",
  },
  {
    id: "hauling",
    ticket: "JR-08",
    title: "General Hauling",
    description:
      "Not sure what to call it? If it needs to leave your property, there's a good chance we can haul it.",
  },
] as const;

export const processSteps = [
  {
    step: "01",
    title: "Request a Quote",
    description: "Call or send us a few details on what needs to go — no walkthrough required to get started.",
  },
  {
    step: "02",
    title: "We Haul It Away",
    description: "Our team shows up, does the heavy lifting, and loads it out on the day that works for you.",
  },
  {
    step: "03",
    title: "Enjoy Your Space",
    description: "We sweep up on the way out. The clutter's gone and the space is yours again.",
  },
] as const;

export const whyChooseUs = [
  {
    title: "Local & Convenient",
    description: "Based right in Big Lake, so scheduling is simple and response times stay short.",
  },
  {
    title: "Fast Response",
    description: "Reach out and get a straightforward answer on timing — not a runaround.",
  },
  {
    title: "Professional Service",
    description: "A team that shows up ready to work, treats your property with care, and gets it done.",
  },
  {
    title: "No Heavy Lifting for You",
    description: "We handle the loading, the hauling, and the disposal — start to finish.",
  },
  {
    title: "Simple Quote Process",
    description: "Tell us what's going and get a clear next step, without a complicated back-and-forth.",
  },
  {
    title: "Responsible Removal",
    description: "Items are sorted and disposed of thoughtfully rather than dumped without a second thought.",
  },
] as const;

export const navLinks = [
  { label: "Services", href: "#services" },
  { label: "How It Works", href: "#how-it-works" },
  { label: "Reviews", href: "#reviews" },
  { label: "Service Area", href: "#service-area" },
  { label: "Contact", href: "#contact" },
] as const;
