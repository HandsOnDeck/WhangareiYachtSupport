export interface Testimonial {
  name?: string;
  yachtName: string;
  country: string;
  rating: number;
  content: string;
  reviewUrl?: string;
}

export const TESTIMONIALS: Testimonial[] = [
  {
    yachtName: "SV Thetis",
    country: "Germany",
    rating: 5,
    content:
      "Very recommendable - our boat is on a jetty in Whangarei for the NZ winter and WYS has been looking after her for the last few months.   Helen checks on everything aboard, gets active when necessary and keeps us informed.   We are also happy with her proactive attitude when high winds or heavy rain are expected.   Her monthly reports are to the point and communication is as easy and prompt as you could wish. We would never have left our boat alone for so long if we didn't know it was in good and reliable hands.   It surely is!",
    reviewUrl: "https://maps.app.goo.gl/XLkLhTysZFfWiH9t9",
  },
  {
    yachtName: "SV Ohana",
    country: "United States",
    rating: 5,
    content:
      "....Helen was beyond incredible. I initially talked to her and was impressed. She is a former cruiser and current boat owner so I knew she would understand my issues. Once in the thick of things she was very detail oriented and kept the work on pace. Now keep in mind we had over 70 jobs she was trying to get done on my boat. The only way to stay on pace was with good communication and she was very good at communicating.  We were so happy that we are coming back to NZ next year and will have Helen in charge of our boat again.",
    reviewUrl: "https://maps.app.goo.gl/CxSMj4QwiKnZnNBJ8",
  },
  {
    yachtName: "SV Ruffian",
    country: "Great Britain",
    rating: 5,
    content:
      "WYS were instrumental in helping us following our dismasting en-route to NZ from Tonga. We would highly recommend WYS for all your shoreside needs, boat guardianage and project management requirements",
    reviewUrl: "https://maps.app.goo.gl/vFeqNnLtGoA9fDN47",
  },
  {
    name: "Google review",
    yachtName: "",
    country: "",
    rating: 5,
    content:
      "Helen was the foundation of our successful maintenance stop in Whangarei. Encyclopedic local knowledge and above and beyond helpful and reliable. Engage with confidence!!",
    reviewUrl: "https://maps.app.goo.gl/VGxjPRDaN3WpncwS6",
  },
  {
    name: "Google review",
    yachtName: "",
    country: "",
    rating: 5,
    content:
      "Helen from Whangarei Yacht support(WYS) has been invaluable this season while we carried out upgrades and repairs to our Oyster 56. She had sourced specialist tradesmen prior to our arrival ensuring they were booked in for our time frame. This helped things flow effortlessly with the right people visiting the boat and completing the work in the right order. She always has a smile on her face and nothing is too much trouble. We would highly recommend her services.",
    reviewUrl: "https://maps.app.goo.gl/mxzKYjUqK2mMnCxQ8",
  },
  {
    name: "Google review",
    yachtName: "",
    country: "",
    rating: 5,
    content:
      "When we urgently needed rigging parts in Vanuatu, WYS stepped in to facilitate fast shipping from New Zealand. Very happy to recommend.",
    reviewUrl: "https://maps.app.goo.gl/C4SUt2qLXkXuwsWQ9",
  },
  {
    name: "Google review",
    yachtName: "",
    country: "",
    rating: 5,
    content:
      "Helen was incredibly helpful when we left our boat in Whangarei during our off-season. She has a wealth of local knowledge and endless connections and assisted with guardianage and storage of boat parts.",
    reviewUrl: "https://maps.app.goo.gl/L9QuKyC7ktkMrxoN6",
  },
  {
    name: "Google review",
    yachtName: "",
    country: "",
    rating: 5,
    content:
      "Knowledgeable, competent, enthusiastic. So reassuring to find that in someone you can trust.",
    reviewUrl: "https://maps.app.goo.gl/PF28ysCJ5mdDc3Vz7",
  },
  {
    name: "Yacht owner, Whangārei",
    yachtName: "",
    country: "",
    rating: 0,
    content:
      "We are lucky to have you",
  },
];

export const GUARDIANAGE_SERVICES = [
  {
    title: "Flexible Inspection Schedule",
    description:
      "Monthly, fortnightly (two weekly), or weekly inspections tailored to your vessel, insurance, and peace-of-mind requirements.",
    icon: "Calendar",
  },
  {
    title: "Storm Preparation",
    description:
      "Proactive storm securing, additional mooring lines, fender adjustment, post-storm damage assessment and visit/clearing of debris.",
    icon: "CloudRain",
  },
  {
    title: "Mooring Checks",
    description:
      "Regular inspection of mooring lines, cleats, and fender placement to ensure vessel security.",
    icon: "Anchor",
  },
  {
    title: "Bilge Monitoring",
    description:
      "Regular bilge level checks, clearing and pump testing to detect any water ingress early.",
    icon: "Droplets",
  },
  {
    title: "Battery Management",
    description:
      "Battery voltage monitoring to prevent flat batteries.",
    icon: "Battery",
  },
  {
    title: "Engine/Generator Start-ups",
    description:
      "Regular engine runs to maintain lubrication, charge batteries, and identify potential issues.",
    icon: "Cog",
  },
  {
    title: "Interior Ventilation",
    description:
      "Opening hatches, running dehumidifiers, and ensuring airflow to prevent mould and odours.",
    icon: "Wind",
  },
  {
    title: "Cleaning Coordination",
    description:
      "Scheduling and supervising exterior washes, interior cleans, and wiping services to avoid mould.",
    icon: "Sparkles",
  },
  {
    title: "General Checks",
    description:
      "Including bird nesting, loose halyards, leaks, checking cover protection, walking decks to check for anything unusual and anything else appropriate to specific needs.",
    icon: "Shield",
  },
  {
    title: "Inspection Reports",
    description:
      "Detailed electronic reports with photos emailed directly to owners after every visit.",
    icon: "FileText",
  },
];

export const PROJECT_SERVICES = [
  {
    title: "Refit Management",
    description: "End-to-end management of refits and upgrades.",
    icon: "Wrench",
  },
  {
    title: "Maintenance Scheduling",
    description: "Planned maintenance programmes tailored to your vessel.",
    icon: "Calendar",
  },
  {
    title: "Contractor Coordination",
    description: "Local contractors managed on your behalf.",
    icon: "Users",
  },
  {
    title: "Marine Electricians",
    description: "Electrical systems, navigation, and lighting installations.",
    icon: "Zap",
  },
  {
    title: "Boat Builders",
    description: "Structural repairs, joinery, and custom fabrication.",
    icon: "Hammer",
  },
  {
    title: "Mechanics",
    description: "Engine, generator, and mechanical system servicing.",
    icon: "Cog",
  },
  {
    title: "Painters",
    description: "Antifouling, topside, and interior painting.",
    icon: "Paintbrush",
  },
  {
    title: "Cabinetmakers",
    description: "Galley/heads upgrades, woodwork repair or other bespoke projects.",
    icon: "Hammer",
  },
    {
    title: "Sails, Upholstery and Canvas Work",
    description: "Repair, clean or new sails, upgrade shadecover, sailbag, dinghy chaps, new carpet or update cushions.",
    icon: "Yacht",
  },
  {
    title: "Survey Coordination",
    description: "Insurance and pre-purchase survey arrangements.",
    icon: "ClipboardCheck",
  },
  {
    title: "Budget Management",
    description: "Transparent budgeting with regular cost reporting.",
    icon: "DollarSign",
  },
  {
    title: "Progress Reporting",
    description: "Regular updates with photos and milestone tracking.",
    icon: "BarChart",
  },
  {
    title: "Photo Documentation",
    description: "Before, during, and after photo records of all work.",
    icon: "Camera",
  },
  {
    title: "Completion Inspections",
    description: "Final quality checks before sign-off and handover.",
    icon: "CheckCircle",
  },
];

export const ACCOMMODATION_AMENITIES = [
  "Fully furnished apartment",
  "High-speed WiFi",
  "Fully equipped kitchens",
  "Laundry facilities",
  "Secure parking",
  "Quiet location",
  "A short drive to the Town Basin's restaurants and cafes",
  "Air conditioning & heating",
  "Weekly housekeeping available",
];

export const GALLERY_IMAGES = {
  guardianage: [
    { url: "/images/gallery/guardianage/weekly-inspection.jpg", title: "Weekly Inspection" },
    { url: "/images/gallery/guardianage/marina-security.jpg", title: "Marina Security" },
    { url: "/images/gallery/guardianage/yacht-care.jpg", title: "Yacht Care" },
    { url: "/images/gallery/guardianage/storm-prep.jpg", title: "Storm Prep" },
    { url: "/images/gallery/guardianage/battery-monitor.jpg", title: "Battery checks", alt: "Battery monitor showing voltage, charge level and temperature" },
    { url: "/images/gallery/guardianage/canvas-wear.jpg", title: "Canvas wear", alt: "Torn canvas cover beside a stainless steel boat rail" },
    { url: "/images/gallery/guardianage/no-uninvited-guests.jpg", title: "No uninvited guests", alt: "Ducks resting on a yacht's swim platform" },
  ],
  projects: [
    { url: "/images/gallery/projects/refit-work.jpg", title: "Refit Work" },
    { url: "/images/gallery/projects/engine-service.jpg", title: "Engine Service" },
    { url: "/images/gallery/projects/electrical-work.jpg", title: "Electrical Work" },
    { url: "/images/gallery/projects/painting.jpg", title: "Painting" },
    { url: "/images/gallery/projects/cockpit-table.jpg", title: "Folding cockpit table", alt: "Wooden folding cockpit table with stainless steel hinges" },
    { url: "/images/gallery/projects/saloon-table-varnish.jpg", title: "Varnished saloon table", alt: "Glossy varnished wooden saloon table on trestles in a workshop" },
    { url: "/images/gallery/projects/winch-service.jpg", title: "Winch servicing", alt: "Hands cleaning a dismantled winch during servicing" },
    { url: "/images/gallery/projects/cabin-refit.jpg", title: "Cabin refit", alt: "Yacht cabin interior partway through a refit, with timber and ventilation ducting laid out" },
    { url: "/images/gallery/projects/timber-cabinet-doors.jpg", title: "Cabinetry", alt: "Set of timber-finish cabinet doors laid out in a workshop" },
    { url: "/images/gallery/projects/marine-equipment-transport.jpg", title: "Transporting marine equipment", alt: "Life raft and marine equipment loaded into the back of a car" },
  ],
  accommodation: [
    { url: "/images/gallery/accommodation/1Kitchen.jpg", title: "Kitchen/Dining" },
    { url: "/images/gallery/accommodation/2Bedroom.jpg", title: "Master Bedroom" },
    { url: "/images/gallery/accommodation/3Living.jpg", title: "Living Area" },
    { url: "/images/gallery/accommodation/4Kitchen.jpg", title: "Kitchen" },
	{ url: "/images/gallery/accommodation/5Bathroom.jpg", title: "Bathroom" },
	{ url: "/images/gallery/accommodation/6Bathroom.jpg", title: "Bathroom" },
  ],
  marina: [
    { url: "/images/gallery/marina/townbasin.png", title: "Town Basin Marina" },
    { url: "/images/gallery/marina/okara.png", title: "Okara Marina" },
    { url: "/images/gallery/marina/oceania", title: "Oceania Boatyard" },
    { url: "/images/gallery/marina/norsand.jpg", title: "Norsand Boatyard" },
	{ url: "/images/gallery/marina/riverside.jpg", title: "Riverside Drive Marina" },
	{ url: "/images/gallery/marina/harbourside.jpg", title: "Harbourside Boatworks" },
    { url: "/images/marina/marina-calm-day.jpg", title: "Calm day at the marina", alt: "Yachts reflected in calm water at a marina on a sunny day" },
    { url: "/images/marina/harbour-pohutukawa.jpg", title: "Yachts beneath a pōhutukawa", alt: "Yachts on the water beneath a flowering pōhutukawa, with forested hills behind" },
  ],
};

export const WHY_CHOOSE_US = [
  {
    title: "Local Expertise",
    description:
      "Deep knowledge of Whangarei Marina services, from haulout yards to the best contractors to use. We can introduce you to the best suppliers, so you can communicate with them directly, or we’re happy to be the main point of contact with them – whatever suits you.",
  },
  {
    title: "Proven Track Record",
    description:
      "Experience caring for yachts from around the world, going the extra mile to make sure the overall experience in Whangarei is a good one.",
  },
  {
    title: "Transparent Communication",
    description:
      "Regular photo updates and detailed reports emailed directly to you, wherever you are in the world.",
  },
  {
    title: "Trusted Contractor Network",
    description:
      "Established relationships with Northland's best marine tradespeople, electricians, mechanics and specialists.",
  },
];

export const VALUES = [
  { title: "Safety", description: "Safety of your vessel, crew, and our team is our highest priority." },
  { title: "Reliability", description: "Consistent, dependable service you can count on, rain or shine." },
  { title: "Professionalism", description: "Qualified, experienced staff who treat every vessel as their own." },
];
