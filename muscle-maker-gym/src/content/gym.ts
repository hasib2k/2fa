// All business facts come from the gym's Google Maps listing and Facebook page.
// Edit here to update the site.

export const gym = {
  name: "Muscle Maker Gym",
  nameBn: "মাসল মেকার জিম",
  since: "May 2021",
  rating: 4.9,
  reviews: 1350,
  phone: "+880 1849-847841",
  phoneHref: "tel:+8801849847841",
  phone2: "+880 1860-949241",
  phone2Href: "tel:+8801860949241",
  whatsappHref: "https://wa.me/8801849847841",
  facebook: "https://www.facebook.com/musclemaker.mmg/",
  maps: "https://maps.app.goo.gl/C2n5Xym86Aj8XPiS7",
  mapEmbed:
    "https://www.google.com/maps?q=Muscle+Maker+Gym,+La-60/1+Progoti+Soroni,+Middle+Badda,+Dhaka+1212&output=embed",
  address: "La-60/1 (2nd floor), Progoti Soroni",
  area: "Middle Badda, Dhaka 1212",
  landmark: "East side of the Middle Badda U-loop",
  hours: { open: "7:00 AM", close: "11:00 PM" },
};

export const services = [
  {
    title: "Personal training",
    tag: "1 : 1",
    body: "A certified trainer builds your plan, corrects your form and keeps you accountable, set by set.",
    points: ["Form and technique coaching", "Plan built around your goal", "Progress check-ins"],
    image: "/gym/lifters.jpg",
  },
  {
    title: "Bodybuilding",
    tag: "Strength",
    body: "Plate-loaded and selectorized machines, full dumbbell racks and free-weight stations for serious hypertrophy work.",
    points: ["Dumbbells up to 30 kg", "Hammer-style plate machines", "Cable towers and benches"],
    image: "/gym/chest-press.jpg",
  },
  {
    title: "Weight loss",
    tag: "Burn",
    body: "Cardio, strength and nutrition working together, so the weight comes off and stays off.",
    points: ["Weight management training", "Cardio programming", "Nutrition guidance"],
    image: "/gym/cardio-floor.jpg",
  },
  {
    title: "Cardio & cycling",
    tag: "Engine",
    body: "A window-side row of commercial treadmills, ellipticals and upright bikes overlooking Progoti Soroni.",
    points: ["Commercial treadmills", "Ellipticals and upright bikes", "Interval and endurance sessions"],
    image: "/gym/cardio-room.jpg",
  },
  {
    title: "Zumba & aerobics",
    tag: "Group",
    body: "High-energy group fitness classes. Music on, energy up, everyone moves together.",
    points: ["Group fitness classes", "Aerobics", "Zumba"],
    image: "/gym/yellow-hall.jpg",
  },
  {
    title: "Nutrition consulting",
    tag: "Fuel",
    body: "Practical guidance on what to eat for your goal, built around Bangladeshi food, not imported fads.",
    points: ["Goal-based meal guidance", "Bulking and cutting support", "Habit tracking"],
    image: "/gym/dumbbells.jpg",
  },
  {
    title: "Youth classes",
    tag: "Next gen",
    body: "Supervised sessions that teach young members safe technique and good training habits early.",
    points: ["Supervised training", "Safe technique first", "Confidence and discipline"],
    image: "/gym/machine-row.jpg",
  },
];

export const gallery = [
  { src: "/gym/cardio-room.jpg", alt: "Cardio zone with treadmills and ellipticals by the windows" },
  { src: "/gym/chest-press.jpg", alt: "Plate-loaded chest press machine" },
  { src: "/gym/lifters.jpg", alt: "Members training at the dumbbell rack" },
  { src: "/gym/dumbbells.jpg", alt: "Rubber dumbbell rack" },
  { src: "/gym/machine-row.jpg", alt: "Row of selectorized strength machines" },
  { src: "/gym/cable-tower.jpg", alt: "Cable tower against the yellow wall" },
  { src: "/gym/ceiling.jpg", alt: "Strength floor under the black ceiling grid" },
  { src: "/gym/treadmill.jpg", alt: "Commercial treadmill" },
  { src: "/gym/bike.jpg", alt: "Upright bikes overlooking the street" },
  { src: "/gym/yellow-hall.jpg", alt: "Functional training hall" },
  { src: "/gym/cardio-floor.jpg", alt: "Members on the treadmills" },
];
