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
  // ---------- SOUTH INDIA ----------
  "kerala-backwaters-and-munnar-tour": [
    { day: "Day 1", title: "Arrive Kochi", detail: "Arrive in Kochi and transfer to Fort Kochi. Evening stroll past the Chinese fishing nets, the old churches and the harbour, with an optional Kathakali dance performance." },
    { day: "Day 2", title: "Kochi → Munnar", detail: "Drive up into the hills to Munnar through spice plantations and waterfalls. Overnight amid the tea gardens." },
    { day: "Day 3", title: "Munnar tea hills", detail: "A full day among the emerald tea estates — a tea-museum visit, Eravikulam National Park and the cool mountain viewpoints." },
    { day: "Day 4", title: "Munnar → Alleppey", detail: "Descend to the backwaters at Alleppey and board your private houseboat in the afternoon." },
    { day: "Day 5", title: "Backwater houseboat", detail: "A full cruise through the palm-lined canals and paddy fields, with all meals cooked fresh on board and a night moored on the water." },
    { day: "Day 6", title: "Disembark & departure", detail: "Disembark after breakfast and transfer to Kochi airport for your onward journey." },
  ],
  "goa-beaches-and-old-goa-tour": [
    { day: "Day 1", title: "Arrive Goa", detail: "Arrive and settle into your beachside hotel. An easy first evening on the sand to watch the sunset." },
    { day: "Day 2", title: "North Goa", detail: "Explore North Goa — Fort Aguada, the beaches of Baga, Calangute and Anjuna, and a flea-market browse." },
    { day: "Day 3", title: "Old Goa & Panjim", detail: "The UNESCO baroque churches of Old Goa, the Portuguese Latin Quarter of Panjim, and a sunset cruise on the Mandovi river." },
    { day: "Day 4", title: "Beach & departure", detail: "A relaxed final morning on a quieter southern beach before your transfer to the airport." },
  ],
  "hampi-heritage-tour": [
    { day: "Day 1", title: "Arrive Hampi", detail: "Arrive via Hospet and head to Hampi bazaar for the living Virupaksha temple, with sunset over the boulders from Hemakuta Hill." },
    { day: "Day 2", title: "The sacred & royal centre", detail: "A full guided day — the Vittala temple and stone chariot, the royal enclosure, the stepped tank and elephant stables, ending with sunset from Matanga Hill." },
    { day: "Day 3", title: "Across the river & departure", detail: "An optional morning across the Tungabhadra to the quieter temples, then transfer for your onward journey." },
  ],
  "pondicherry-and-auroville-tour": [
    { day: "Day 1", title: "Arrive Pondicherry", detail: "Arrive and wander the French Quarter's mustard-yellow villas and cafes, with a sunset walk along the seafront promenade." },
    { day: "Day 2", title: "Auroville & the Ashram", detail: "Visit the Sri Aurobindo Ashram and the experimental township of Auroville with its golden Matrimandir, then time for the boutiques and cafes." },
    { day: "Day 3", title: "Beach & departure", detail: "A morning at Paradise or Serenity beach before your transfer onward, often toward Chennai or the temple trail." },
  ],
  "mysore-city-tour": [
    { day: "Day 1", title: "Mysore city", detail: "Tour the magnificent Mysore Palace, climb Chamundi Hill for its temple and city views, and browse the colourful Devaraja flower and sandalwood market. Stay for the palace illumination if it is a Sunday or festival night." },
    { day: "Day 2", title: "Srirangapatna & departure", detail: "Visit the island fort and summer palace of Tipu Sultan at Srirangapatna, then transfer onward to Bangalore or your next stop." },
  ],
  // ---------- HIMALAYA / YOGA ----------
  "rishikesh-yoga-and-rafting-tour": [
    { day: "Day 1", title: "Arrive Rishikesh", detail: "Arrive and settle by the Ganges. In the evening, join the moving Ganga aarti of lamps and chanting at the riverside." },
    { day: "Day 2", title: "Yoga & the town", detail: "A sunrise yoga session, then cross the Laxman Jhula footbridge to the riverside temples, the Beatles Ashram and the cafes." },
    { day: "Day 3", title: "Ganges rafting", detail: "A morning of white-water rafting through the foothills, with the afternoon free to relax by the river." },
    { day: "Day 4", title: "Haridwar & departure", detail: "An optional stop at Haridwar's Har-ki-Pauri ghat on the way out, then transfer toward Delhi or Dehradun." },
  ],
  "leh-ladakh-tour": [
    { day: "Day 1", title: "Arrive Leh", detail: "Fly in to Leh and rest for the day — essential to acclimatise to the 3,500 m altitude. An easy evening in the market." },
    { day: "Day 2", title: "Leh monasteries", detail: "A gentle acclimatisation day visiting Shey, Thiksey and Hemis monasteries above the Indus valley." },
    { day: "Day 3", title: "Leh → Nubra Valley", detail: "Cross the Khardung La, one of the highest motorable passes on earth, to the Nubra Valley. Diskit monastery and the sand dunes with a camel ride." },
    { day: "Day 4", title: "Nubra → Pangong Lake", detail: "A spectacular drive to the vast, colour-shifting Pangong Lake on the Tibet border. Overnight beside the lake." },
    { day: "Day 5", title: "Pangong → Leh", detail: "Sunrise at the lake, then the long, scenic return drive to Leh over the Chang La pass." },
    { day: "Day 6", title: "Leh at leisure", detail: "A relaxed day for Leh Palace, Shanti Stupa and last-minute shopping, with a buffer for mountain weather." },
    { day: "Day 7", title: "Departure", detail: "Transfer to Leh airport for your onward flight." },
  ],
  "dharamshala-mcleodganj-tour": [
    { day: "Day 1", title: "Arrive McLeod Ganj", detail: "Arrive in the hill town above Dharamshala and settle in, with an easy first evening among the prayer wheels and cafes." },
    { day: "Day 2", title: "Dalai Lama's temple", detail: "The Tsuglagkhang complex and the Dalai Lama's temple, the Namgyal Monastery and the Tibet Museum." },
    { day: "Day 3", title: "Bhagsu & the forest", detail: "The Bhagsu waterfall and the laid-back village of Dharamkot, with an optional forest hike toward Triund for Himalayan views." },
    { day: "Day 4", title: "Departure", detail: "Transfer to Gaggal (Kangra) airport or begin the onward drive toward Delhi." },
  ],
  "kashmir-srinagar-tour": [
    { day: "Day 1", title: "Arrive Srinagar", detail: "Arrive and transfer to your houseboat on the Dal Lake, with a late-afternoon shikara ride across the water." },
    { day: "Day 2", title: "Srinagar sights", detail: "The terraced Mughal gardens of Shalimar and Nishat Bagh, the Shankaracharya temple and the old city." },
    { day: "Day 3", title: "Gulmarg", detail: "A day trip to the alpine meadows of Gulmarg, with a ride on the high Gondola cable car." },
    { day: "Day 4", title: "Pahalgam", detail: "A day in the river valley of Pahalgam — pine forests, meadows and gentle walks." },
    { day: "Day 5", title: "Departure", detail: "A final shikara morning if time allows, then transfer to Srinagar airport." },
  ],
  // ---------- BUDDHIST & OFFBEAT ----------
  "buddhist-circuit-tour": [
    { day: "Day 1", title: "Arrive Bodh Gaya", detail: "Arrive via Gaya and transfer to Bodh Gaya. Evening visit to the Mahabodhi Temple and the Bodhi tree where the Buddha found enlightenment." },
    { day: "Day 2", title: "Bodh Gaya", detail: "The international monasteries, the Great Buddha statue and quiet time for meditation at the Mahabodhi complex." },
    { day: "Day 3", title: "Rajgir & Nalanda", detail: "A day trip to the hills and hot springs of Rajgir and the vast ruins of the ancient Nalanda university." },
    { day: "Day 4", title: "To Varanasi & Sarnath", detail: "Travel to Varanasi and visit nearby Sarnath, where the Buddha gave his first teaching, with its stupa and museum." },
    { day: "Day 5", title: "Varanasi", detail: "A sunrise boat on the Ganges and the evening Ganga aarti — the spiritual heart of India." },
    { day: "Day 6", title: "Departure", detail: "Transfer to Varanasi airport for your onward journey." },
  ],
  "khajuraho-temples-tour": [
    { day: "Day 1", title: "Western Group & light show", detail: "A guided tour of the Western Group of temples, including the great Kandariya Mahadev, followed in the evening by the sound-and-light show that tells their story." },
    { day: "Day 2", title: "Eastern group & departure", detail: "The quieter Jain and Hindu temples of the Eastern and Southern groups, with an optional add-on to medieval Orchha before your onward transfer." },
  ],
  "pushkar-tour": [
    { day: "Day 1", title: "Arrive Pushkar", detail: "Arrive and walk the ghats of the sacred lake, visit the rare Brahma temple, browse the colourful bazaar and watch the sun set over the desert." },
    { day: "Day 2", title: "Lake morning & departure", detail: "A peaceful morning by the lake, an optional stop at the Ajmer Sharif Dargah, then onward toward Jaipur or Jodhpur." },
  ],
};

export function getItinerary(slug) {
  return itineraries[slug] || [];
}
