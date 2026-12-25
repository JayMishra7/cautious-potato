// Fictional Mumbai night-delivery mission catalogue.
// Distances are game-design targets. Route geometry and playability are not implemented yet.
export const DELIVERY_MISSIONS = Object.freeze([
  {
    id: "medicine-two-blocks",
    title: "Two Blocks Away",
    category: "MEDICINE",
    distanceMeters: 420,
    distanceLabel: "ABOUT 2 BLOCKS",
    persona: "Rohan, a night-shift rider",
    story: "A neighbour needs a routine pharmacy refill collected before the chemist closes. The parcel is sealed and the handoff is at the society entrance.",
    objective: "Collect the sealed pharmacy parcel and hand it to the correct society desk.",
    environment: ["late-night chemist frontage", "residential lane", "parked scooters", "speed breakers", "watchman cabin", "balconies with warm windows"],
    gameplay: ["short route", "tight turns", "gentle braking", "package-care score", "clear apartment entrance marker"],
    destinationPool: ["fictional-society-gate-a", "fictional-society-gate-b"],
    status: "design"
  },
  {
    id: "food-five-km",
    title: "Dinner Before It Gets Cold",
    category: "FOOD",
    distanceMeters: 5000,
    distanceLabel: "5 KM",
    persona: "Sana, a local food rider",
    story: "A late dinner order is ready. The customer is a fictional family in a randomly selected home along the route corridor.",
    objective: "Deliver the food bag to the selected fictional building entrance while keeping the order upright and on time.",
    environment: ["busy junctions", "local shops", "bus stop", "auto-rickshaws", "black-yellow taxis", "apartment clusters", "service road"],
    gameplay: ["long mixed-neighbourhood route", "traffic-light decisions", "route navigation", "food-condition meter", "random authored destination"],
    destinationPool: ["fictional-home-01", "fictional-home-02", "fictional-home-03", "fictional-home-04"],
    status: "design"
  },
  {
    id: "essentials-documents-518m",
    title: "The 518 Metre Handover",
    category: "ESSENTIALS",
    distanceMeters: 518,
    distanceLabel: "518 M",
    persona: "Meera, a junior office runner",
    story: "A sealed set of original documents must reach a nearby night-shift reception desk before the handover window closes.",
    objective: "Carry the sealed document envelope from the local office to the correct reception/security desk and confirm delivery.",
    environment: ["office frontage", "shuttered shops", "society gate", "security cabin", "streetlights", "parked motorcycles"],
    gameplay: ["short precision route", "waypoint navigation", "document-care meter", "destination verification", "handoff confirmation"],
    destinationPool: ["fictional-office-reception-a", "fictional-office-reception-b"],
    status: "design"
  }
]);
