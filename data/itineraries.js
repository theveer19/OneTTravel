// Day-by-day itineraries for each tour package, keyed by package slug.
// Kept in a separate file so package data stays readable and itineraries
// are easy to edit. Every tour is fully private and can be customised —
// the website shows a "Customise this itinerary" action next to this.
//
// Shape: { day: "<badge>", title: "<short title>", detail: "<1–2 lines>" }
// For single-day tours the "day" badge holds a time-of-day label instead.

export const itineraries = {
  // ---------- SINGLE-DAY TAJ TOURS ----------
  "taj-mahal-day-tour-from-delhi-by-car": [
    { day: "Early start", title: "Delhi → Agra by expressway", detail: "Your chauffeur collects you from your Delhi hotel around 6 AM. Glide down the Yamuna Expressway to Agra (about 3.5 hours) with a tea-and-snack stop on the way." },
    { day: "Mid-morning", title: "The Taj Mahal", detail: "Meet your Agra guide and tour the Taj Mahal — Shah Jahan's white-marble monument to love — with plenty of time for photos from the classic reflecting-pool bench." },
    { day: "Midday", title: "Agra Fort", detail: "Explore the red-sandstone Mughal fort, its marble palaces and the tower where Shah Jahan spent his final years gazing at the Taj." },
    { day: "Afternoon", title: "Lunch & the Baby Taj", detail: "Lunch at a rooftop restaurant facing the Taj, then visit the delicate Itimad-ud-Daulah — the jewel-box 'Baby Taj' that inspired it." },
    { day: "Evening", title: "Return to Delhi", detail: "Relaxed drive back, reaching your Delhi hotel by night — the whole icon seen in a single comfortable day." },
  ],

  "taj-mahal-sunrise-tour-from-delhi": [
    { day: "Pre-dawn", title: "Depart Delhi in the dark", detail: "Leave your Delhi hotel around 3 AM by private car so you reach Agra before first light — ahead of the crowds and the heat." },
    { day: "Sunrise", title: "The Taj at first light", detail: "Enter as the gates open and watch the marble shift from soft pink to glowing gold. The sunrise hour is the quietest and most magical time to stand before the Taj." },
    { day: "Morning", title: "Breakfast & Agra Fort", detail: "A proper breakfast with Taj views, then a guided tour of the great red fort of the Mughal emperors." },
    { day: "Midday", title: "Mehtab Bagh viewpoint", detail: "Cross the river to the Mehtab Bagh garden for the postcard view of the Taj framed by the Yamuna — or swap in the Baby Taj if you prefer." },
    { day: "Evening", title: "Return to Delhi", detail: "Unhurried drive back, reaching Delhi by evening with the best light of the day already captured." },
  ],

  "taj-mahal-tour-by-gatimaan-express-train": [
    { day: "Morning", title: "Board the Gatimaan Express", detail: "Transfer to Hazrat Nizamuddin station and board India's fastest train to Agra — just under 100 minutes, with breakfast served at your seat." },
    { day: "Late morning", title: "The Taj Mahal", detail: "Your Agra guide meets you at the station for a privately guided visit to the Taj Mahal." },
    { day: "Midday", title: "Agra Fort", detail: "Tour the UNESCO-listed Mughal fort, with its palaces, mosques and sweeping views back to the Taj." },
    { day: "Afternoon", title: "Taj-view lunch", detail: "Lunch at a rooftop restaurant overlooking the Taj before heading back to the station." },
    { day: "Evening", title: "Gatimaan back to Delhi", detail: "Board the evening Gatimaan Express and arrive back in Delhi relaxed — no highway, no rush-hour traffic." },
  ],

  "taj-mahal-luxury-car-tour-from-delhi": [
    { day: "Luxury start", title: "Chauffeur pickup in Delhi", detail: "A premium sedan or SUV collects you from your hotel. Settle in with water and Wi-Fi as you glide down the expressway to Agra." },
    { day: "Morning", title: "Privately guided Taj Mahal", detail: "Priority entry and a private expert guide at the Taj Mahal, timed to avoid the busiest hours." },
    { day: "Midday", title: "Agra Fort", detail: "The red fort's marble palaces and Taj views, at your own unhurried pace." },
    { day: "Afternoon", title: "Fine lunch & the Baby Taj", detail: "Lunch at a five-star hotel or Taj-view restaurant, then the exquisite Itimad-ud-Daulah, often beautifully quiet." },
    { day: "Evening", title: "Return in comfort", detail: "An easy evening drive back to Delhi — the icon seen the luxurious way, door to door." },
  ],

  // ---------- GOLDEN TRIANGLE (2–7 DAYS) ----------
  "2-days-golden-triangle-tour": [
    { day: "Day 1", title: "Delhi highlights → Agra", detail: "Morning tour of Old and New Delhi — India Gate, Qutub Minar and a drive past the Red Fort — then the expressway to Agra. Evening at Agra Fort or a Mehtab Bagh sunset. Overnight in Agra." },
    { day: "Day 2", title: "Sunrise Taj → Jaipur", detail: "Sunrise at the Taj Mahal, then drive to Jaipur via the ghost-city of Fatehpur Sikri. Evening in Jaipur's bazaars before your onward departure." },
  ],

  "3-days-golden-triangle-private-tour": [
    { day: "Day 1", title: "Old & New Delhi", detail: "A full day across the capital — Jama Masjid and the lanes of Old Delhi, Qutub Minar, Humayun's Tomb and India Gate. Overnight in Delhi." },
    { day: "Day 2", title: "Delhi → Agra", detail: "Drive to Agra and tour the mighty Agra Fort, then a Mehtab Bagh sunset over the Taj. Overnight in Agra." },
    { day: "Day 3", title: "Sunrise Taj → Jaipur", detail: "Sunrise at the Taj Mahal, then on to Jaipur via Fatehpur Sikri. Arrive the Pink City for an evening at the markets before departure." },
  ],

  "4-days-golden-triangle-classic-tour": [
    { day: "Day 1", title: "Arrive Delhi", detail: "Airport welcome and transfer to your hotel. An afternoon introduction to the capital and a comfortable first night in India." },
    { day: "Day 2", title: "Delhi → Agra", detail: "Old and New Delhi in the morning, then the expressway to Agra. Evening at Agra Fort. Overnight in Agra." },
    { day: "Day 3", title: "Sunrise Taj → Jaipur", detail: "Sunrise at the Taj Mahal, then drive to Jaipur via Fatehpur Sikri. Evening in the Pink City. Overnight in Jaipur." },
    { day: "Day 4", title: "Jaipur & departure", detail: "Amber Fort, City Palace, Jantar Mantar and a Hawa Mahal photo stop, then transfer back to Delhi for your onward journey." },
  ],

  "5-days-golden-triangle-discovery-tour": [
    { day: "Day 1", title: "Arrive Delhi", detail: "Airport welcome and hotel transfer. Settle in and, if time allows, an easy evening walk or Old Delhi street-food taste." },
    { day: "Day 2", title: "Delhi → Agra", detail: "Full Old and New Delhi tour, then drive to Agra. Evening at Agra Fort or Mehtab Bagh. Overnight in Agra." },
    { day: "Day 3", title: "Taj Mahal → Jaipur", detail: "Sunrise Taj Mahal, then on to Jaipur via Fatehpur Sikri and the ancient Abhaneri step-well. Overnight in Jaipur." },
    { day: "Day 4", title: "Jaipur sightseeing", detail: "Amber Fort with a jeep ride up to the gates, City Palace, Jantar Mantar, Hawa Mahal and the colourful bazaars." },
    { day: "Day 5", title: "Jaipur leisure & departure", detail: "A relaxed morning — Nahargarh viewpoint or last-minute shopping — then transfer back to Delhi for departure." },
  ],

  "6-days-golden-triangle-heritage-tour": [
    { day: "Day 1", title: "Arrive Delhi", detail: "Warm airport welcome and transfer to your hotel to rest and acclimatise." },
    { day: "Day 2", title: "Delhi sightseeing", detail: "A full day across Old and New Delhi — Jama Masjid, Red Fort, Qutub Minar, Humayun's Tomb and India Gate." },
    { day: "Day 3", title: "Delhi → Agra", detail: "Drive to Agra and tour Agra Fort, with an evening Mehtab Bagh sunset over the Taj. Overnight in Agra." },
    { day: "Day 4", title: "Taj Mahal → Jaipur", detail: "Sunrise at the Taj Mahal, then to Jaipur via Fatehpur Sikri and the Abhaneri step-well. Overnight in Jaipur." },
    { day: "Day 5", title: "Jaipur sightseeing", detail: "Amber Fort, City Palace, Jantar Mantar and Hawa Mahal, with time in the heritage bazaars." },
    { day: "Day 6", title: "Jaipur leisure & departure", detail: "A gentle final morning before the drive back to Delhi for your onward flight." },
  ],

  "7-days-golden-triangle-tour": [
    { day: "Day 1", title: "Arrive Delhi", detail: "Airport welcome and transfer. An easy first evening to find your feet in India." },
    { day: "Day 2", title: "Old & New Delhi", detail: "A full day of the capital's icons — the lanes of Old Delhi, Qutub Minar, Humayun's Tomb and India Gate." },
    { day: "Day 3", title: "Delhi → Agra", detail: "Drive to Agra, tour Agra Fort and enjoy a Mehtab Bagh sunset over the Taj. Overnight in Agra." },
    { day: "Day 4", title: "Taj Mahal → Jaipur", detail: "Sunrise at the Taj Mahal, then to Jaipur via Fatehpur Sikri and the Abhaneri step-well. Overnight in Jaipur." },
    { day: "Day 5", title: "Jaipur forts & palaces", detail: "Amber Fort, City Palace, Jantar Mantar and the Hawa Mahal — the full Pink City." },
    { day: "Day 6", title: "Jaipur culture day", detail: "A slower day — a hands-on cooking class, the bazaars, and a Nahargarh Fort sunset over the city." },
    { day: "Day 7", title: "Departure", detail: "Transfer back to Delhi for your onward journey, with a week of North India behind you." },
  ],

  // ---------- GOLDEN TRIANGLE + EXTENSIONS ----------
  "7-days-golden-triangle-tour-with-ranthambore": [
    { day: "Day 1", title: "Arrive Delhi", detail: "Airport welcome and hotel transfer; a restful first night." },
    { day: "Day 2", title: "Delhi → Agra", detail: "Old and New Delhi, then the expressway to Agra. Evening at Agra Fort. Overnight in Agra." },
    { day: "Day 3", title: "Taj Mahal → Ranthambore", detail: "Sunrise at the Taj Mahal, then drive to Ranthambore via Fatehpur Sikri. Overnight at the park's edge." },
    { day: "Day 4", title: "Tiger safaris", detail: "Morning and afternoon safaris in Ranthambore National Park — your best chance to spot a wild Bengal tiger — with the hilltop fort rising above the jungle." },
    { day: "Day 5", title: "Ranthambore → Jaipur", detail: "Drive to Jaipur and begin the Pink City — City Palace and the Hawa Mahal in the evening light. Overnight in Jaipur." },
    { day: "Day 6", title: "Jaipur sightseeing", detail: "Amber Fort, Jantar Mantar and the bazaars of Jaipur at your own pace." },
    { day: "Day 7", title: "Departure", detail: "Transfer back to Delhi for your onward flight." },
  ],

  "8-days-golden-triangle-tour-with-pushkar-and-jodhpur": [
    { day: "Day 1", title: "Arrive Delhi", detail: "Airport welcome and transfer to your hotel." },
    { day: "Day 2", title: "Delhi → Agra", detail: "Old and New Delhi, then drive to Agra. Evening at Agra Fort. Overnight in Agra." },
    { day: "Day 3", title: "Taj Mahal → Jaipur", detail: "Sunrise Taj Mahal, then to Jaipur via Fatehpur Sikri. Overnight in Jaipur." },
    { day: "Day 4", title: "Jaipur sightseeing", detail: "Amber Fort, City Palace, Jantar Mantar and Hawa Mahal, with time in the bazaars." },
    { day: "Day 5", title: "Jaipur → Pushkar", detail: "Drive to the holy town of Pushkar — the sacred lake, the ghats and one of the world's few Brahma temples. Overnight in Pushkar." },
    { day: "Day 6", title: "Pushkar → Jodhpur", detail: "On to the Blue City of Jodhpur, dominated by the towering Mehrangarh Fort. Evening in the old city. Overnight in Jodhpur." },
    { day: "Day 7", title: "Jodhpur sightseeing", detail: "Mehrangarh Fort, the marble Jaswant Thada and a walk through the indigo lanes and Clock Tower market." },
    { day: "Day 8", title: "Departure", detail: "Transfer to the airport or station for your onward journey from Jodhpur." },
  ],

  "8-days-golden-triangle-tour-with-udaipur": [
    { day: "Day 1", title: "Arrive Delhi", detail: "Airport welcome and hotel transfer." },
    { day: "Day 2", title: "Delhi → Agra", detail: "Old and New Delhi, then to Agra. Evening at Agra Fort. Overnight in Agra." },
    { day: "Day 3", title: "Taj Mahal → Jaipur", detail: "Sunrise Taj Mahal, then to Jaipur via Fatehpur Sikri. Overnight in Jaipur." },
    { day: "Day 4", title: "Jaipur sightseeing", detail: "Amber Fort, City Palace, Jantar Mantar and Hawa Mahal, plus the bazaars." },
    { day: "Day 5", title: "Jaipur → Udaipur", detail: "Travel to Udaipur, the romantic City of Lakes. Evening at leisure by Lake Pichola. Overnight in Udaipur." },
    { day: "Day 6", title: "Udaipur sightseeing", detail: "The grand City Palace, Jagdish Temple, Saheliyon-ki-Bari gardens and a sunset boat ride on Lake Pichola past the Lake Palace." },
    { day: "Day 7", title: "Udaipur at leisure", detail: "A free day to wander the old city, shop for miniature paintings, or take an optional trip to the Eklingji and Nagda temples." },
    { day: "Day 8", title: "Departure", detail: "Transfer to Udaipur airport for your onward flight." },
  ],

  "8-days-golden-triangle-tour-with-varanasi": [
    { day: "Day 1", title: "Arrive Delhi", detail: "Airport welcome and transfer to your hotel." },
    { day: "Day 2", title: "Delhi → Jaipur", detail: "Morning Delhi sightseeing, then travel to Jaipur. Evening in the Pink City. Overnight in Jaipur." },
    { day: "Day 3", title: "Jaipur sightseeing", detail: "Amber Fort, City Palace, Jantar Mantar and Hawa Mahal, with time in the bazaars." },
    { day: "Day 4", title: "Jaipur → Agra", detail: "Drive to Agra via Fatehpur Sikri. Evening at Agra Fort. Overnight in Agra." },
    { day: "Day 5", title: "Taj Mahal → fly to Varanasi", detail: "Sunrise at the Taj Mahal, then transfer to Delhi to fly to Varanasi. Evening Ganga aarti — the river ceremony of lamps and chanting. Overnight in Varanasi." },
    { day: "Day 6", title: "Varanasi sunrise & Sarnath", detail: "A dawn boat ride along the ghats of the Ganges, then Sarnath, where the Buddha gave his first sermon." },
    { day: "Day 7", title: "Varanasi at leisure", detail: "Explore the temples and silk-weaving lanes of India's holiest city at your own pace." },
    { day: "Day 8", title: "Departure", detail: "Transfer to Varanasi airport for your onward journey." },
  ],

  "8-days-golden-triangle-tour-with-amritsar": [
    { day: "Day 1", title: "Arrive Delhi", detail: "Airport welcome and hotel transfer." },
    { day: "Day 2", title: "Delhi → Agra", detail: "Old and New Delhi, then to Agra. Evening at Agra Fort. Overnight in Agra." },
    { day: "Day 3", title: "Taj Mahal → Jaipur", detail: "Sunrise Taj Mahal, then to Jaipur via Fatehpur Sikri. Overnight in Jaipur." },
    { day: "Day 4", title: "Jaipur sightseeing", detail: "Amber Fort, City Palace, Jantar Mantar and Hawa Mahal, with the bazaars." },
    { day: "Day 5", title: "Jaipur → Amritsar", detail: "Transfer to Delhi and travel on to Amritsar. Evening at the Golden Temple, luminous on its sacred pool. Overnight in Amritsar." },
    { day: "Day 6", title: "Golden Temple & Wagah border", detail: "Morning at the Golden Temple and the moving Jallianwala Bagh, then the theatrical flag-lowering ceremony at the Wagah border." },
    { day: "Day 7", title: "Amritsar at leisure", detail: "A dawn visit to the Golden Temple at its most peaceful, then time to explore the old city and its famous Punjabi food." },
    { day: "Day 8", title: "Departure", detail: "Transfer to Amritsar airport for your onward flight." },
  ],

  "10-days-golden-triangle-tour-with-jodhpur-and-udaipur": [
    { day: "Day 1", title: "Arrive Delhi", detail: "Airport welcome and transfer to your hotel." },
    { day: "Day 2", title: "Delhi → Agra", detail: "Old and New Delhi, then to Agra. Evening at Agra Fort. Overnight in Agra." },
    { day: "Day 3", title: "Taj Mahal → Jaipur", detail: "Sunrise Taj Mahal, then to Jaipur via Fatehpur Sikri. Overnight in Jaipur." },
    { day: "Day 4", title: "Jaipur sightseeing", detail: "Amber Fort, City Palace, Jantar Mantar and Hawa Mahal, with the bazaars." },
    { day: "Day 5", title: "Jaipur → Pushkar", detail: "Drive to the holy town of Pushkar — its sacred lake, ghats and rare Brahma temple. Overnight in Pushkar." },
    { day: "Day 6", title: "Pushkar → Jodhpur", detail: "On to the Blue City of Jodhpur beneath mighty Mehrangarh Fort. Overnight in Jodhpur." },
    { day: "Day 7", title: "Jodhpur sightseeing", detail: "Mehrangarh Fort, Jaswant Thada and the indigo lanes and markets of the old city." },
    { day: "Day 8", title: "Jodhpur → Udaipur", detail: "Travel to Udaipur, stopping at the astonishing marble Jain temples of Ranakpur. Overnight in Udaipur." },
    { day: "Day 9", title: "Udaipur sightseeing", detail: "City Palace, Jagdish Temple, Saheliyon-ki-Bari and a sunset boat ride on Lake Pichola." },
    { day: "Day 10", title: "Departure", detail: "Transfer to Udaipur airport for your onward journey." },
  ],

  // ---------- GRAND RAJASTHAN ----------
  "13-days-classic-rajasthan-cultural-tour": [
    { day: "Day 1", title: "Arrive Delhi", detail: "Airport welcome and transfer to your hotel to settle in." },
    { day: "Day 2", title: "Delhi sightseeing", detail: "A full day across Old and New Delhi — Jama Masjid, Red Fort, Qutub Minar, Humayun's Tomb and India Gate." },
    { day: "Day 3", title: "Delhi → Agra", detail: "Drive to Agra and tour Agra Fort, with a Mehtab Bagh sunset over the Taj. Overnight in Agra." },
    { day: "Day 4", title: "Taj Mahal → Jaipur", detail: "Sunrise Taj Mahal, then to Jaipur via Fatehpur Sikri. Overnight in Jaipur." },
    { day: "Day 5", title: "Jaipur sightseeing", detail: "Amber Fort, City Palace, Jantar Mantar, Hawa Mahal and the bazaars." },
    { day: "Day 6", title: "Jaipur → Bikaner", detail: "Travel to Bikaner and the splendid Junagarh Fort. Overnight in Bikaner." },
    { day: "Day 7", title: "Bikaner → Jaisalmer", detail: "Cross into the Thar Desert to the golden city of Jaisalmer. Overnight in Jaisalmer." },
    { day: "Day 8", title: "Jaisalmer sightseeing", detail: "The living Jaisalmer Fort, the carved Patwon-ki-Haveli and the sandstone lanes of the old town." },
    { day: "Day 9", title: "Sam sand dunes", detail: "Afternoon camel safari over the Sam dunes and a desert-camp evening of folk music and dance under the stars." },
    { day: "Day 10", title: "Jaisalmer → Jodhpur", detail: "Drive to the Blue City of Jodhpur and its towering Mehrangarh Fort. Overnight in Jodhpur." },
    { day: "Day 11", title: "Jodhpur → Udaipur", detail: "Explore Jodhpur's old city, then travel to Udaipur via the marble temples of Ranakpur. Overnight in Udaipur." },
    { day: "Day 12", title: "Udaipur sightseeing", detail: "City Palace, Jagdish Temple, Saheliyon-ki-Bari and a sunset boat ride on Lake Pichola." },
    { day: "Day 13", title: "Departure", detail: "Transfer to Udaipur airport for your onward journey, Rajasthan fully explored." },
  ],
};

export function getItinerary(slug) {
  return itineraries[slug] || [];
}
