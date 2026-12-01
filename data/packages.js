// Tour packages for One Trust Travel.
// Prices are per person and already include the +₹10,000 premium adjustment.

export const categories = [
  { slug: "taj-mahal", label: "Taj Mahal" },
  { slug: "same-day", label: "Same Day" },
  { slug: "golden-triangle", label: "Golden Triangle" },
  { slug: "rajasthan", label: "Rajasthan" },
  { slug: "varanasi", label: "Varanasi" },
  { slug: "wildlife", label: "Wildlife" },
];

export const packages = [
  {
    id: 1,
    slug: "taj-mahal-day-tour-from-delhi-by-car",
    title: "Taj Mahal Day Tour from Delhi by Car",
    destinations: ["Delhi", "Agra"],
    durationDays: 1,
    durationLabel: "1 Day",
    priceINR: 17900,
    cover: "/img/photos/taj-garden-800.webp",
    gallery: [
      "/img/photos/taj-garden-800.webp",
      "/img/photos/agra-fort-palace-800.webp",
      "/img/photos/mehtab-bagh-800.webp",
    ],
    categories: ["taj-mahal", "same-day"],
    featured: true,
    summary:
      "A private same-day drive from Delhi to the Taj Mahal and Agra Fort, back to your hotel by night.",
    description:
      "Leave Delhi after an early breakfast and travel comfortably by private car to Agra. Stand before the Taj Mahal with a licensed local guide, explore the mighty Agra Fort, and still be back at your Delhi hotel the same evening. It is the easiest way to see the world's most famous monument without changing hotels.",
    highlights: [
      "Private air-conditioned car both ways",
      "Licensed guide at the Taj Mahal",
      "Agra Fort and marble-inlay workshop",
      "Door-to-door from your Delhi hotel",
    ],
    inclusions: ["Private car & driver", "English-speaking guide", "Monument assistance", "Bottled water"],
  },
  {
    id: 2,
    slug: "taj-mahal-sunrise-tour-from-delhi",
    title: "Taj Mahal Sunrise Tour from Delhi",
    destinations: ["Delhi", "Agra"],
    durationDays: 1,
    durationLabel: "1 Day",
    priceINR: 19400,
    cover: "/img/photos/taj-sunrise-800.webp",
    gallery: [
      "/img/photos/taj-sunrise-800.webp",
      "/img/photos/taj-garden-800.webp",
      "/img/photos/marble-inlay-800.webp",
    ],
    categories: ["taj-mahal", "same-day"],
    featured: true,
    summary:
      "Catch the Taj Mahal in the first soft light of day, long before the crowds arrive.",
    description:
      "A pre-dawn departure from Delhi places you at the Taj Mahal for sunrise, when the marble shifts from grey to rose to brilliant white and the gardens are almost empty. After the monument you'll see Agra Fort and be back in Delhi by mid-afternoon. For photographers, this is the trip to take.",
    highlights: [
      "Sunrise entry before the crowds",
      "Best light for photography",
      "Agra Fort after breakfast",
      "Return to Delhi by mid-afternoon",
    ],
    inclusions: ["Private car & driver", "Sunrise-timed guide", "Monument assistance", "Bottled water"],
  },
  {
    id: 3,
    slug: "taj-mahal-tour-by-gatimaan-express-train",
    title: "Taj Mahal Tour by Gatimaan Express Train",
    destinations: ["Delhi", "Agra"],
    durationDays: 1,
    durationLabel: "1 Day",
    priceINR: 21500,
    cover: "/img/photos/agra-fort-palace-800.webp",
    gallery: [
      "/img/photos/agra-fort-palace-800.webp",
      "/img/photos/taj-garden-800.webp",
      "/img/photos/sikandra-800.webp",
    ],
    categories: ["taj-mahal", "same-day"],
    featured: false,
    summary:
      "Skip the highway — ride India's fastest train to Agra for a full, relaxed day at the monuments.",
    description:
      "Board the Gatimaan Express from Delhi and reach Agra in around 100 minutes, leaving the long road drive behind. A private guide and car meet you at the station for the Taj Mahal, Agra Fort and more, before the evening train brings you back to Delhi. A smooth, rail-first way to experience Agra.",
    highlights: [
      "India's fastest train to Agra",
      "More time at the monuments",
      "Private guide & car in Agra",
      "No long highway driving",
    ],
    inclusions: ["Return train tickets", "Private car in Agra", "English-speaking guide", "Monument assistance"],
  },
  {
    id: 4,
    slug: "taj-mahal-luxury-car-tour-from-delhi",
    title: "Taj Mahal Luxury Car Tour from Delhi",
    destinations: ["Delhi", "Agra"],
    durationDays: 1,
    durationLabel: "1 Day",
    priceINR: 26500,
    cover: "/img/photos/taj-pool-800.webp",
    gallery: [
      "/img/photos/taj-pool-800.webp",
      "/img/photos/taj-garden-800.webp",
      "/img/photos/mughal-detail-800.webp",
    ],
    categories: ["taj-mahal", "same-day"],
    featured: true,
    summary:
      "The same-day Agra trip, elevated — a chauffeured luxury car, a five-star lunch and NCR pickup.",
    description:
      "This is our most comfortable way to visit the Taj in a day. Travel in a chauffeur-driven luxury sedan, with pickup anywhere across Delhi NCR, a leisurely lunch at a five-star hotel in Agra, and a private guide throughout. All the icons of Agra, none of the compromise.",
    highlights: [
      "Chauffeur-driven luxury sedan",
      "Five-star lunch in Agra",
      "Pickup anywhere in Delhi NCR",
      "Private guide all day",
    ],
    inclusions: ["Luxury car & chauffeur", "5-star lunch", "English-speaking guide", "All monument entry support"],
  },
  {
    id: 5,
    slug: "2-days-golden-triangle-tour",
    title: "2 Days Golden Triangle Tour",
    destinations: ["Delhi", "Agra", "Jaipur"],
    durationDays: 2,
    durationLabel: "2 Days",
    priceINR: 34900,
    cover: "/img/photos/hawa-mahal-800.webp",
    gallery: [
      "/img/photos/hawa-mahal-800.webp",
      "/img/photos/amber-fort-800.webp",
      "/img/photos/taj-garden-800.webp",
    ],
    categories: ["golden-triangle"],
    featured: true,
    summary:
      "Agra on day one, Jaipur on day two — the Golden Triangle at an energetic pace.",
    description:
      "For travellers short on time, this two-day route packs in the essentials: the Taj Mahal and Agra Fort on the first day, then Jaipur's Amber Fort, City Palace and Hawa Mahal on the second. It moves quickly, but you'll leave having seen the headline sights of all three cities.",
    highlights: [
      "Taj Mahal & Agra Fort",
      "Amber Fort, Jaipur",
      "City Palace & Hawa Mahal",
      "Private car throughout",
    ],
    inclusions: ["1 night hotel", "Private car & driver", "City guides", "Daily breakfast"],
  },
  {
    id: 6,
    slug: "3-days-golden-triangle-private-tour",
    title: "3 Days Golden Triangle Private Tour",
    destinations: ["Delhi", "Agra", "Jaipur"],
    durationDays: 3,
    durationLabel: "3 Days",
    priceINR: 42500,
    cover: "/img/photos/amber-fort-800.webp",
    gallery: [
      "/img/photos/amber-fort-800.webp",
      "/img/photos/india-gate-800.webp",
      "/img/photos/taj-sunrise-800.webp",
    ],
    categories: ["golden-triangle"],
    featured: true,
    summary:
      "The classic Delhi–Agra–Jaipur loop in three days, fully private from start to finish.",
    description:
      "A tight, well-paced version of India's most loved route. See Old and New Delhi, a sunrise Taj Mahal in Agra, and the forts and palaces of Jaipur — all with your own car, driver and city guides. A strong first taste of North India for a long weekend.",
    highlights: [
      "Old & New Delhi highlights",
      "Sunrise Taj Mahal",
      "Amber Fort & Jaipur city tour",
      "Private vehicle & guides",
    ],
    inclusions: ["2 nights hotels", "Private car & driver", "City guides", "Daily breakfast"],
  },
  {
    id: 7,
    slug: "4-days-golden-triangle-classic-tour",
    title: "4 Days Golden Triangle Classic Tour",
    destinations: ["Delhi", "Agra", "Jaipur"],
    durationDays: 4,
    durationLabel: "4 Days",
    priceINR: 51900,
    cover: "/img/photos/fatehpur-sikri-800.webp",
    gallery: [
      "/img/photos/fatehpur-sikri-800.webp",
      "/img/photos/amber-fort-800.webp",
      "/img/photos/hawa-mahal-800.webp",
    ],
    categories: ["golden-triangle"],
    featured: false,
    summary:
      "The Golden Triangle with room to breathe, plus the ghost city of Fatehpur Sikri.",
    description:
      "Four days gives you a full day in Jaipur and a stop at the abandoned Mughal capital of Fatehpur Sikri on the Agra–Jaipur road. The itinerary keeps the famous sights but adds the space to enjoy them, with comfortable hotels and unhurried mornings.",
    highlights: [
      "Fatehpur Sikri en route",
      "Full day in Jaipur",
      "Taj Mahal & Agra Fort",
      "Relaxed, unrushed pacing",
    ],
    inclusions: ["3 nights hotels", "Private car & driver", "City guides", "Daily breakfast"],
  },
  {
    id: 8,
    slug: "5-days-golden-triangle-discovery-tour",
    title: "5 Days Golden Triangle Discovery Tour",
    destinations: ["Delhi", "Agra", "Jaipur"],
    durationDays: 5,
    durationLabel: "5 Days",
    priceINR: 62400,
    cover: "/img/photos/jal-mahal-800.webp",
    gallery: [
      "/img/photos/jal-mahal-800.webp",
      "/img/photos/hawa-mahal-800.webp",
      "/img/photos/fatehpur-sikri-800.webp",
    ],
    categories: ["golden-triangle"],
    featured: false,
    summary:
      "A gentle five-day Golden Triangle with an arrival day and two nights in Jaipur.",
    description:
      "An arrival day in Delhi eases jet lag before the touring begins, and two nights in Jaipur let you go beyond the forts into its bazaars, step-wells and local life. This is the Golden Triangle for travellers who would rather savour than sprint.",
    highlights: [
      "Easy arrival day in Delhi",
      "Fatehpur Sikri & Taj Mahal",
      "Two nights in Jaipur",
      "Markets, step-wells & local life",
    ],
    inclusions: ["4 nights hotels", "Private car & driver", "City guides", "Daily breakfast"],
  },
  {
    id: 9,
    slug: "6-days-golden-triangle-heritage-tour",
    title: "6 Days Golden Triangle Heritage Tour",
    destinations: ["Delhi", "Agra", "Jaipur"],
    durationDays: 6,
    durationLabel: "6 Days",
    priceINR: 74800,
    cover: "/img/photos/haveli-800.webp",
    gallery: [
      "/img/photos/haveli-800.webp",
      "/img/photos/taj-sunrise-800.webp",
      "/img/photos/amber-fort-800.webp",
    ],
    categories: ["golden-triangle"],
    featured: true,
    summary:
      "Heritage hotels, full days in each city and both sunrise and sunset at the Taj.",
    description:
      "Our heritage edition trades standard hotels for restored havelis and palace stays, and gives a full, measured day to Delhi and to Jaipur. In Agra you'll see the Taj Mahal at both sunrise and sunset — two very different monuments in the same marble.",
    highlights: [
      "Stay in heritage havelis",
      "Taj at sunrise and sunset",
      "Full days in Delhi & Jaipur",
      "Slower, richer itinerary",
    ],
    inclusions: ["5 nights heritage hotels", "Private car & driver", "City guides", "Daily breakfast"],
  },
  {
    id: 10,
    slug: "7-days-golden-triangle-tour",
    title: "7 Days Golden Triangle Tour",
    destinations: ["Delhi", "Agra", "Jaipur"],
    durationDays: 7,
    durationLabel: "7 Days",
    priceINR: 84500,
    cover: "/img/photos/india-gate-800.webp",
    gallery: [
      "/img/photos/india-gate-800.webp",
      "/img/photos/hawa-mahal-800.webp",
      "/img/photos/taj-garden-800.webp",
    ],
    categories: ["golden-triangle"],
    featured: false,
    summary:
      "Two nights in every city and days that end before dark — the Triangle, unrushed.",
    description:
      "A week spent the slow way, with two nights in Delhi, Agra and Jaipur each. Mornings start gently and days wrap up before evening, leaving time for a long lunch, a spa hour or an unplanned wander. Ideal for travellers who dislike being rushed from sight to sight.",
    highlights: [
      "Two nights per city",
      "Early-finishing days",
      "Time for markets & leisure",
      "Comfortable 4-star hotels",
    ],
    inclusions: ["6 nights hotels", "Private car & driver", "City guides", "Daily breakfast"],
  },
  {
    id: 11,
    slug: "7-days-golden-triangle-tour-with-ranthambore",
    title: "7 Days Golden Triangle Tour with Ranthambore",
    destinations: ["Delhi", "Agra", "Ranthambore", "Jaipur"],
    durationDays: 7,
    durationLabel: "7 Days",
    priceINR: 96500,
    cover: "/img/photos/tiger-ranthambore-800.webp",
    gallery: [
      "/img/photos/tiger-ranthambore-800.webp",
      "/img/photos/tiger-portrait-800.webp",
      "/img/photos/amber-fort-800.webp",
    ],
    categories: ["golden-triangle", "wildlife"],
    featured: true,
    summary:
      "The classic cities plus two tiger safaris in Ranthambore National Park.",
    description:
      "This route adds a wild heart to the Golden Triangle: two safaris into Ranthambore National Park in search of its famous Bengal tigers, set against ruined forts and lakes. Monuments by day in Delhi, Agra and Jaipur; jungle at dawn and dusk in Ranthambore.",
    highlights: [
      "Two Ranthambore tiger safaris",
      "Taj Mahal & Agra Fort",
      "Amber Fort, Jaipur",
      "Forts, lakes & wildlife",
    ],
    inclusions: ["6 nights hotels", "2 jungle safaris", "Private car & driver", "City guides"],
  },
  {
    id: 12,
    slug: "8-days-golden-triangle-tour-with-pushkar-and-jodhpur",
    title: "8 Days Golden Triangle Tour with Pushkar & Jodhpur",
    destinations: ["Delhi", "Agra", "Jaipur", "Pushkar", "Jodhpur"],
    durationDays: 8,
    durationLabel: "8 Days",
    priceINR: 106500,
    cover: "/img/photos/mehrangarh-800.webp",
    gallery: [
      "/img/photos/mehrangarh-800.webp",
      "/img/photos/blue-city-800.webp",
      "/img/photos/jaswant-thada-800.webp",
    ],
    categories: ["golden-triangle", "rajasthan"],
    featured: false,
    summary:
      "The three cities, then the holy town of Pushkar and Jodhpur's blue old city.",
    description:
      "Beyond the Golden Triangle lies deeper Rajasthan. After Delhi, Agra and Jaipur, this journey continues to the lake-side temple town of Pushkar and on to Jodhpur, where the Mehrangarh Fort towers over a sea of blue-washed houses. A fine balance of icons and atmosphere.",
    highlights: [
      "Pushkar lake & temples",
      "Jodhpur's blue city",
      "Mehrangarh Fort",
      "Full Golden Triangle included",
    ],
    inclusions: ["7 nights hotels", "Private car & driver", "City guides", "Daily breakfast"],
  },
  {
    id: 13,
    slug: "8-days-golden-triangle-tour-with-udaipur",
    title: "8 Days Golden Triangle Tour with Udaipur",
    destinations: ["Delhi", "Agra", "Jaipur", "Udaipur"],
    durationDays: 8,
    durationLabel: "8 Days",
    priceINR: 108000,
    cover: "/img/photos/udaipur-lake-800.webp",
    gallery: [
      "/img/photos/udaipur-lake-800.webp",
      "/img/photos/udaipur-800.webp",
      "/img/photos/hawa-mahal-800.webp",
    ],
    categories: ["golden-triangle", "rajasthan"],
    featured: true,
    summary:
      "The Triangle at a steady pace, ending among the lakes and palaces of Udaipur.",
    description:
      "This itinerary closes with Udaipur, the most romantic of Rajasthan's cities, where white palaces seem to float on Lake Pichola. See Delhi, Agra and Jaipur first, then fly or drive to Udaipur for a graceful finale before flying home from there.",
    highlights: [
      "Lake Pichola & City Palace",
      "Golden Triangle classics",
      "Boat ride in Udaipur",
      "Depart from Udaipur",
    ],
    inclusions: ["7 nights hotels", "Private car & driver", "City guides", "Daily breakfast"],
  },
  {
    id: 14,
    slug: "8-days-golden-triangle-tour-with-varanasi",
    title: "8 Days Golden Triangle Tour with Varanasi",
    destinations: ["Delhi", "Jaipur", "Agra", "Varanasi"],
    durationDays: 8,
    durationLabel: "8 Days",
    priceINR: 114000,
    cover: "/img/photos/varanasi-ghats-800.webp",
    gallery: [
      "/img/photos/varanasi-ghats-800.webp",
      "/img/photos/ganga-aarti-800.webp",
      "/img/photos/taj-sunrise-800.webp",
    ],
    categories: ["golden-triangle", "varanasi"],
    featured: true,
    summary:
      "The classic cities, ending with the aarti, a sunrise boat ride and Sarnath in Varanasi.",
    description:
      "From the monuments of the Triangle to the spiritual intensity of Varanasi, this route ends on the banks of the Ganges. Watch the evening Ganga aarti, take a boat out at sunrise as the city wakes to prayer, and visit nearby Sarnath where the Buddha first taught.",
    highlights: [
      "Evening Ganga aarti",
      "Sunrise boat ride on the Ganges",
      "Sarnath excursion",
      "Fly home from Varanasi",
    ],
    inclusions: ["7 nights hotels", "Private car & driver", "Flights/transfers within tour", "City guides"],
  },
  {
    id: 15,
    slug: "8-days-golden-triangle-tour-with-amritsar",
    title: "8 Days Golden Triangle Tour with Amritsar",
    destinations: ["Delhi", "Agra", "Jaipur", "Amritsar"],
    durationDays: 8,
    durationLabel: "8 Days",
    priceINR: 109500,
    cover: "/img/photos/golden-temple-800.webp",
    gallery: [
      "/img/photos/golden-temple-800.webp",
      "/img/photos/india-gate-800.webp",
      "/img/photos/taj-garden-800.webp",
    ],
    categories: ["golden-triangle"],
    featured: false,
    summary:
      "The Golden Triangle plus two days in Amritsar — the Golden Temple and the Wagah border.",
    description:
      "After Delhi, Agra and Jaipur, head north to Amritsar. Spend an evening at the luminous Golden Temple, share a meal in the world's largest free kitchen, and witness the theatrical Wagah border ceremony on the India–Pakistan frontier. History and devotion in equal measure.",
    highlights: [
      "The Golden Temple at night",
      "Wagah border ceremony",
      "Langar community kitchen",
      "Full Golden Triangle",
    ],
    inclusions: ["7 nights hotels", "Private car & driver", "City guides", "Daily breakfast"],
  },
  {
    id: 16,
    slug: "10-days-golden-triangle-tour-with-jodhpur-and-udaipur",
    title: "10 Days Golden Triangle Tour with Jodhpur & Udaipur",
    destinations: ["Delhi", "Agra", "Jaipur", "Pushkar", "Jodhpur", "Udaipur"],
    durationDays: 10,
    durationLabel: "10 Days",
    priceINR: 134000,
    cover: "/img/photos/udaipur-800.webp",
    gallery: [
      "/img/photos/udaipur-800.webp",
      "/img/photos/mehrangarh-800.webp",
      "/img/photos/blue-city-800.webp",
    ],
    categories: ["rajasthan", "golden-triangle"],
    featured: false,
    summary:
      "A longer loop through Pushkar, Jodhpur and the Ranakpur temples, ending in Udaipur.",
    description:
      "Ten days to travel the Triangle and much of southern Rajasthan at a comfortable rhythm. Pushkar's ghats, Jodhpur's Mehrangarh Fort, the marble Ranakpur Jain temples and Udaipur's lakes all feature, with a departure flight from Udaipur at the end.",
    highlights: [
      "Pushkar & Jodhpur",
      "Ranakpur Jain temples",
      "Udaipur lakes & palaces",
      "Depart from Udaipur",
    ],
    inclusions: ["9 nights hotels", "Private car & driver", "City guides", "Daily breakfast"],
  },
  {
    id: 17,
    slug: "13-days-classic-rajasthan-cultural-tour",
    title: "13 Days Classic Rajasthan Cultural Tour",
    destinations: ["Delhi", "Agra", "Jaipur", "Bikaner", "Jaisalmer", "Jodhpur", "Udaipur"],
    durationDays: 13,
    durationLabel: "13 Days",
    priceINR: 172000,
    cover: "/img/photos/jaisalmer-800.webp",
    gallery: [
      "/img/photos/jaisalmer-800.webp",
      "/img/photos/jaisalmer-city-800.webp",
      "/img/photos/mehrangarh-800.webp",
    ],
    categories: ["rajasthan"],
    featured: true,
    summary:
      "The full desert circuit — a night under the stars at a Jaisalmer camp and every great fort.",
    description:
      "Our most complete Rajasthan journey. From the Golden Triangle it sweeps through Bikaner, the golden sandstone city of Jaisalmer with a night at a desert camp, Jodhpur's blue lanes and finally Udaipur's lakes. Thirteen days of forts, dunes, havelis and living craft.",
    highlights: [
      "Jaisalmer desert camp night",
      "Bikaner & Jodhpur forts",
      "Camel ride in the Thar",
      "Ends in lakeside Udaipur",
    ],
    inclusions: ["12 nights hotels & camp", "Private car & driver", "City guides", "Daily breakfast"],
  },
];

export const getPackage = (slug) => packages.find((p) => p.slug === slug);
export const featuredPackages = packages.filter((p) => p.featured);

export const formatINR = (n) =>
  "₹" + Number(n).toLocaleString("en-IN");
