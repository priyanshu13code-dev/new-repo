// ── DESTINATION DATA ─────────────────────────────────────────────────────────

const destinations = [
  {
    id: "goa",
    name: "Goa",
    tagline: "The Beach Paradise of India",
    image: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=800&q=80",
    hotels: [
      { name: "Taj Exotica Resort & Spa",   type: "5-Star Luxury",          price: "₹15,000/night", stars: 5 },
      { name: "Lemon Tree Hotel Candolim",  type: "3-Star Budget-Friendly", price: "₹4,500/night",  stars: 3 },
      { name: "The Leela Goa",              type: "5-Star Beachfront",      price: "₹18,000/night", stars: 5 },
      { name: "Ibis Goa Calangute",         type: "2-Star Budget",          price: "₹2,800/night",  stars: 2 },
    ],
    food: [
      { name: "Fisherman's Wharf",      cuisine: "Goan Seafood",       specialty: "Fish Curry Rice, Prawn Balchão" },
      { name: "Martin's Corner",        cuisine: "Goan & Continental", specialty: "Crab Xec Xec, Sorpotel" },
      { name: "Infantaria Pastry Shop", cuisine: "Bakery & Café",      specialty: "Bebinca, Serradura" },
      { name: "Gunpowder Restaurant",   cuisine: "South Indian",       specialty: "Pork Vindaloo, Bebinca Dessert" },
    ],
    transport: [
      { mode: "Flight", icon: "✈️", details: "Direct flights from Delhi, Mumbai, Bangalore — Dabolim Airport" },
      { mode: "Train",  icon: "🚂", details: "Madgaon & Vasco da Gama railway stations — well connected" },
      { mode: "Bus",    icon: "🚌", details: "KSRTC and private buses from major cities" },
      { mode: "Local",  icon: "🛵", details: "Rent scooters/bikes ₹300–500/day, Taxis ₹200–500 per trip" },
    ],
    attractions: [
      { name: "Calangute Beach",       icon: "🏖️", desc: "Most popular beach, perfect for water sports and nightlife" },
      { name: "Basilica of Bom Jesus", icon: "⛪",  desc: "UNESCO World Heritage Site, 16th century Portuguese church" },
      { name: "Dudhsagar Waterfalls",  icon: "🌊", desc: "One of India's tallest waterfalls, 310 meters high" },
      { name: "Aguada Fort",           icon: "🏰", desc: "17th century Portuguese fort with panoramic sea views" },
      { name: "Anjuna Flea Market",    icon: "🛍️", desc: "Famous Wednesday market for souvenirs and local crafts" },
    ],
    tip: "Best time to visit: November to February. Carry sunscreen! Avoid monsoon season (June–September) for beach activities.",
  },
  {
    id: "manali",
    name: "Manali",
    tagline: "The Snow Kingdom of Himachal Pradesh",
    image: "https://images.unsplash.com/photo-1599661046289-e31897846e41?w=800&q=80",
    hotels: [
      { name: "The Himalayan Hotel",  type: "4-Star Heritage",        price: "₹8,000/night",  stars: 4 },
      { name: "Snow Valley Resorts",  type: "3-Star Mountain Resort", price: "₹5,000/night",  stars: 3 },
      { name: "Span Resort & Spa",    type: "5-Star Luxury",          price: "₹14,000/night", stars: 5 },
      { name: "Hotel John Banon",     type: "Budget Guesthouse",      price: "₹1,500/night",  stars: 2 },
    ],
    food: [
      { name: "Johnson's Café",        cuisine: "Continental & Indian", specialty: "Trout Fish, Apple Pie" },
      { name: "Chopsticks Restaurant", cuisine: "Tibetan & Chinese",    specialty: "Thukpa, Momos, Thenthuk" },
      { name: "Drifter's Café",        cuisine: "Café & Bakery",        specialty: "Himalayan Tea, Local Bread" },
      { name: "Vashisht Restaurant",   cuisine: "Local Himachali",      specialty: "Dham (traditional feast), Sidu" },
    ],
    transport: [
      { mode: "Flight", icon: "✈️", details: "Nearest airport: Bhuntar (Kullu) — 50 km away from Manali" },
      { mode: "Bus",    icon: "🚌", details: "HRTC Volvo buses from Delhi (overnight, 14–15 hrs), Chandigarh" },
      { mode: "Taxi",   icon: "🚕", details: "Shared taxis from Chandigarh & Delhi available throughout the day" },
      { mode: "Local",  icon: "🛵", details: "Hire bikes/scooters ₹400–700/day, local taxis available" },
    ],
    attractions: [
      { name: "Rohtang Pass",        icon: "⛄",  desc: "High mountain pass at 3,978m — snow all year, stunning views" },
      { name: "Solang Valley",       icon: "🏔️", desc: "Adventure hub — skiing, paragliding, zorbing and cable car" },
      { name: "Hadimba Devi Temple", icon: "🛕",  desc: "Ancient cave temple surrounded by cedar forest — must visit" },
      { name: "Old Manali",          icon: "🏘️", desc: "Charming village lanes, cafes, handicraft shops" },
      { name: "Beas River",          icon: "🌊", desc: "Riverside walks and white water rafting opportunities" },
    ],
    tip: "Best time: October–June for snow, July–September for greenery. Carry warm clothes even in summer. Rohtang pass requires permits.",
  },
  {
    id: "jaipur",
    name: "Jaipur",
    tagline: "The Pink City of Rajasthan",
    image: "https://images.unsplash.com/photo-1477587458883-47145ed31769?w=800&q=80",
    hotels: [
      { name: "Rambagh Palace",     type: "5-Star Heritage Palace", price: "₹35,000/night", stars: 5 },
      { name: "ITC Rajputana",      type: "5-Star Luxury",          price: "₹10,000/night", stars: 5 },
      { name: "Hotel Pearl Palace", type: "Budget Boutique",        price: "₹1,200/night",  stars: 3 },
      { name: "Jai Mahal Palace",   type: "4-Star Heritage",        price: "₹8,000/night",  stars: 4 },
    ],
    food: [
      { name: "LMB (Laxmi Mishtan Bhandar)", cuisine: "Rajasthani Sweets",     specialty: "Dal Baati Churma, Ghevar" },
      { name: "Chokhi Dhani",               cuisine: "Traditional Rajasthani", specialty: "Laal Maas, Ker Sangri" },
      { name: "Niros Restaurant",           cuisine: "Mughlai & Indian",       specialty: "Chicken Tikka, Dal Makhani" },
      { name: "Peacock Roof Top",           cuisine: "Rooftop Dining",         specialty: "Rajasthani Thali, Kulhad Chai" },
    ],
    transport: [
      { mode: "Flight", icon: "✈️", details: "Jaipur International Airport — connected to all major cities" },
      { mode: "Train",  icon: "🚂", details: "Jaipur Junction — superfast trains from Delhi (4–5 hrs), Mumbai" },
      { mode: "Bus",    icon: "🚌", details: "RSRTC buses from Delhi (5–6 hrs), Agra, Ajmer, Jodhpur" },
      { mode: "Local",  icon: "🛺", details: "Auto-rickshaws, Ola/Uber, cycle rickshaws for sightseeing" },
    ],
    attractions: [
      { name: "Hawa Mahal",    icon: "🏛️", desc: "Palace of Winds — iconic 5-storey structure with 953 small windows" },
      { name: "Amber Fort",    icon: "🏰", desc: "Majestic fort-palace on a hilltop with intricate mirror work" },
      { name: "City Palace",   icon: "👑", desc: "Royal residence with museums, courtyards and beautiful architecture" },
      { name: "Jantar Mantar", icon: "🔭", desc: "UNESCO World Heritage astronomical observatory from 1734" },
      { name: "Johari Bazaar", icon: "💎", desc: "Famous market for jewelry, textiles, traditional crafts and gems" },
    ],
    tip: "Best time: October to March. Avoid summers (April–June) — very hot! Bargaining is normal in local markets.",
  },
  {
    id: "kerala",
    name: "Kerala",
    tagline: "God's Own Country",
    image: "https://images.unsplash.com/photo-1602301935248-4174e76dc8fe?w=800&q=80",
    hotels: [
      { name: "Kumarakom Lake Resort", type: "5-Star Backwaters Resort", price: "₹20,000/night", stars: 5 },
      { name: "Vivanta Kovalam",       type: "5-Star Beach Resort",      price: "₹12,000/night", stars: 5 },
      { name: "Green Woods Bethlehem", type: "3-Star Eco Resort",        price: "₹3,500/night",  stars: 3 },
      { name: "Backwater Ripples",     type: "Budget Houseboat",         price: "₹6,000/night",  stars: 3 },
    ],
    food: [
      { name: "Paragon Restaurant", cuisine: "Kerala Cuisine",     specialty: "Malabar Biryani, Kerala Fish Curry" },
      { name: "Dal Roti Restaurant",cuisine: "South Indian",       specialty: "Appam with Stew, Puttu & Kadala" },
      { name: "Dhe Puttu",          cuisine: "Traditional Kerala", specialty: "Various Puttu dishes, Avial" },
      { name: "Kashi Art Café",     cuisine: "Café & Fusion",      specialty: "Banana Pancakes, Fresh Juice" },
    ],
    transport: [
      { mode: "Flight", icon: "✈️", details: "Airports at Kochi, Thiruvananthapuram, Calicut — international flights" },
      { mode: "Train",  icon: "🚂", details: "Excellent rail network — Rajdhani, Superfast from Delhi, Mumbai" },
      { mode: "Bus",    icon: "🚌", details: "KSRTC buses connecting all towns, comfortable AC Volvo available" },
      { mode: "Local",  icon: "⛵", details: "Houseboats for backwaters, auto-rickshaws, ferries on rivers" },
    ],
    attractions: [
      { name: "Alleppey Backwaters",        icon: "⛵", desc: "Houseboat cruise through scenic backwaters — unique experience" },
      { name: "Munnar Tea Gardens",         icon: "🍃", desc: "Lush green tea plantations in the Western Ghats — breathtaking" },
      { name: "Periyar Wildlife Sanctuary", icon: "🐘", desc: "Tiger reserve with elephant safaris and boat rides" },
      { name: "Kovalam Beach",              icon: "🏖️", desc: "Famous crescent-shaped beach with lighthouse and Ayurvedic spas" },
      { name: "Fort Kochi",                 icon: "🎣", desc: "Historic area with Chinese fishing nets and colonial architecture" },
    ],
    tip: "Best time: September to March. Try traditional Ayurvedic massage. The houseboat experience is a must! Carry mosquito repellent.",
  },
  {
    id: "agra",
    name: "Agra",
    tagline: "Home of the Taj Mahal — A Wonder of the World",
    image: "https://images.unsplash.com/photo-1564507592333-c60657eea523?w=800&q=80",
    hotels: [
      { name: "The Oberoi Amarvilas",   type: "5-Star Luxury, Taj View", price: "₹55,000/night", stars: 5 },
      { name: "ITC Mughal Agra",        type: "5-Star Heritage",         price: "₹12,000/night", stars: 5 },
      { name: "Hotel Mansingh Palace",  type: "3-Star Comfort",          price: "₹3,500/night",  stars: 3 },
      { name: "Hotel Amar Yatri Niwas", type: "Budget",                  price: "₹1,200/night",  stars: 2 },
    ],
    food: [
      { name: "Pind Balluchi",      cuisine: "Mughlai & North Indian", specialty: "Mughlai Korma, Kebabs" },
      { name: "Esphahan Restaurant",cuisine: "Fine Dining Mughlai",    specialty: "Dum Biryani, Shahi Tukda" },
      { name: "Dasaprakash",        cuisine: "South Indian",           specialty: "Idli, Masala Dosa, Thali" },
      { name: "Agra Chaat Gali",    cuisine: "Street Food",            specialty: "Bedai Sabji, Petha Sweets, Jalebi" },
    ],
    transport: [
      { mode: "Train",  icon: "🚂", details: "Agra Cantt station — Shatabdi from Delhi (2 hrs)" },
      { mode: "Bus",    icon: "🚌", details: "Agra Idgah Bus Stand — buses from Delhi, Jaipur, Lucknow" },
      { mode: "Flight", icon: "✈️", details: "Agra Airport (limited flights); Delhi is the nearest major hub" },
      { mode: "Local",  icon: "🛺", details: "E-rickshaws near Taj Mahal, tuk-tuks and prepaid taxis available" },
    ],
    attractions: [
      { name: "Taj Mahal",        icon: "🕌", desc: "UNESCO World Heritage, one of the Seven Wonders — magical at sunrise" },
      { name: "Agra Fort",        icon: "🏰", desc: "Massive 16th-century Mughal fort — UNESCO World Heritage Site" },
      { name: "Fatehpur Sikri",   icon: "🏛️", desc: "Ghost Mughal capital 37 km away — perfectly preserved city" },
      { name: "Itimad-ud-Daulah", icon: "🏯", desc: "Baby Taj — beautiful marble mausoleum on the Yamuna river" },
      { name: "Mehtab Bagh",      icon: "🌅", desc: "Garden across from Taj — best sunset view of the monument" },
    ],
    tip: "Visit Taj Mahal at sunrise for the best experience. Avoid Fridays (closed for prayers). Buy Petha sweet — the Agra specialty!",
  },
];

// ── BUILD HOME PAGE CARDS ────────────────────────────────────────────────────

const grid = document.getElementById("dest-grid");

destinations.forEach(function(d) {
  const card = document.createElement("div");
  card.className = "dest-card";
  card.innerHTML =
    '<div class="card-img" style="background-image:url(\'' + d.image + '\')">' +
      '<div class="card-img-overlay">' + d.name + '</div>' +
    '</div>' +
    '<div class="card-body">' +
      '<p>' + d.tagline + '</p>' +
      '<div class="tag-row">' +
        '<span class="tag">Hotels</span>' +
        '<span class="tag">Food</span>' +
        '<span class="tag">Transport</span>' +
        '<span class="tag">Attractions</span>' +
      '</div>' +
      '<button class="btn-explore" onclick="openDest(\'' + d.id + '\')">Explore ' + d.name + ' →</button>' +
    '</div>';
  grid.appendChild(card);
});

// ── NAVIGATION ───────────────────────────────────────────────────────────────

function openDest(id) {
  const dest = destinations.find(function(d) { return d.id === id; });
  if (!dest) return;

  // Set hero
  document.getElementById("hero-banner").style.backgroundImage = "url('" + dest.image + "')";
  document.getElementById("dest-name").textContent    = dest.name;
  document.getElementById("dest-tagline").textContent = dest.tagline;
  document.getElementById("dest-tip").textContent     = dest.tip;

  // Build Hotels
  const hotelGrid = document.getElementById("hotel-grid");
  hotelGrid.innerHTML = "";
  dest.hotels.forEach(function(h) {
    hotelGrid.innerHTML +=
      '<div class="info-card">' +
        '<div class="hotel-type">' + h.type + '</div>' +
        '<div class="hotel-name">' + h.name + '</div>' +
        '<div class="hotel-stars">' + "⭐".repeat(h.stars) + '</div>' +
        '<span class="hotel-price">' + h.price + '</span>' +
      '</div>';
  });

  // Build Food
  const foodGrid = document.getElementById("food-grid");
  foodGrid.innerHTML = "";
  dest.food.forEach(function(f) {
    foodGrid.innerHTML +=
      '<div class="info-card">' +
        '<div class="food-cuisine">' + f.cuisine + '</div>' +
        '<div class="food-name">' + f.name + '</div>' +
        '<div class="food-special">🌟 <strong>Must try:</strong> ' + f.specialty + '</div>' +
      '</div>';
  });

  // Build Transport
  const transportList = document.getElementById("transport-list");
  transportList.innerHTML = "";
  dest.transport.forEach(function(t) {
    transportList.innerHTML +=
      '<div class="transport-card">' +
        '<div class="transport-icon">' + t.icon + '</div>' +
        '<div>' +
          '<div class="transport-mode">' + t.mode + '</div>' +
          '<div class="transport-details">' + t.details + '</div>' +
        '</div>' +
      '</div>';
  });

  // Build Attractions
  const attrGrid = document.getElementById("attractions-grid");
  attrGrid.innerHTML = "";
  dest.attractions.forEach(function(a) {
    attrGrid.innerHTML +=
      '<div class="info-card">' +
        '<div class="attr-icon">' + a.icon + '</div>' +
        '<div class="attr-name">' + a.name + '</div>' +
        '<div class="attr-desc">' + a.desc + '</div>' +
      '</div>';
  });

  // Reset to Hotels tab
  switchTab("hotels", document.querySelector(".tab-btn"));

  // Show detail page
  document.getElementById("home-page").classList.add("hidden");
  document.getElementById("detail-page").classList.remove("hidden");
  window.scrollTo(0, 0);
}

function goHome() {
  document.getElementById("detail-page").classList.add("hidden");
  document.getElementById("home-page").classList.remove("hidden");
  window.scrollTo(0, 0);
}

function switchTab(tabName, clickedBtn) {
  // Hide all tab panels
  var tabs = ["hotels", "food", "transport", "attractions"];
  tabs.forEach(function(t) {
    document.getElementById("tab-" + t).classList.add("hidden");
  });

  // Remove active from all tab buttons
  document.querySelectorAll(".tab-btn").forEach(function(btn) {
    btn.classList.remove("active");
  });

  // Show selected tab panel
  document.getElementById("tab-" + tabName).classList.remove("hidden");

  // Mark clicked button as active
  if (clickedBtn) {
    clickedBtn.classList.add("active");
  }
}
