// ==================== MANA RUCHULU WEB APPLICATION LOGIC ====================

// 1. PRODUCTS DATASTORE (Expanded Full Catalog)
const PRODUCTS = [
  {
    id: "p1",
    nameEn: "Guntur Cut Mango Avakaya",
    nameTe: "గుంటూరు కట్ ఆవకాయ",
    category: "veg-pickles",
    spiceLevel: "guntur",
    image: "assets/pickle_avakaya.jpg",
    descEn: "Raw mango cubes cured in cold-pressed sesame oil, mustard and Guntur Teja chilli.",
    descTe: "స్వచ్ఛమైన నువ్వుల నూనె, ఆవపిండి మరియు గుంటూరు తేజ మిర్చితో చేసిన ఆవకాయ.",
    priceINR: 349,
    batchNo: "MR-408",
    prepDate: "Aug 12, 2026",
    shelfLife: "12 Months",
    pairedWithEn: "Hot steamed Sona Masoori rice, melted pure ghee, and crispy udad papad.",
    pairedWithTe: "వేడి వేడి అన్నం, నెయ్యి మరియు అప్పడాలతో అత్యద్భుతమైన కాంబినేషన్.",
    ingredientsEn: "Raw Mango, Cold-Pressed Sesame Oil, Guntur Red Chilli Powder, Mustard Powder, Garlic, Salt, Fenugreek.",
    ingredientsTe: "మామిడికాయ ముక్కలు, నువ్వుల నూనె, గుంటూరు కారం, ఆవపిండి, వెల్లుల్లి, ఉప్పు."
  },
  {
    id: "p2",
    nameEn: "Gongura Pachadi",
    nameTe: "గోంగూర పచ్చడి",
    category: "veg-pickles",
    spiceLevel: "high",
    image: "assets/pickle_gongura.jpg",
    descEn: "Sun-wilted sorrel leaves pounded on stone with garlic and red chilli.",
    descTe: "రాతి రోట్లో తొక్కిన నాటు గోంగూర, వెల్లుల్లి మరియు ఎండుమిర్చి పచ్చడి.",
    priceINR: 299,
    batchNo: "MR-411",
    prepDate: "Aug 10, 2026",
    shelfLife: "6 Months",
    pairedWithEn: "Hot rice with ghee, curd rice, or hot onion dosa.",
    pairedWithTe: "వేడి అన్నం లేదా చద్దన్నం మరియు వేడి దోసెలతో సుస్వాదువు.",
    ingredientsEn: "Fresh Sorrel Leaves (Gongura), Red Chillies, Garlic, Mustard Seeds, Salt, Peanut Oil.",
    ingredientsTe: "తాజా గోంగూర, ఎండుమిర్చి, వెల్లుల్లి, తాలింపు దినుసులు, పల్లీ నూనె."
  },
  {
    id: "p3",
    nameEn: "Pandu Mirchi Thokku",
    nameTe: "పండు మిర్చి తొక్కు",
    category: "veg-pickles",
    spiceLevel: "guntur",
    image: "assets/pickle_pandu_mirchi.jpg",
    descEn: "Ripened red chillies slow-cooked with tamarind and fenugreek.",
    descTe: "తాజా ఎర్ర పండు మిరపకాయలు, చింతపండు మరియు మెంతిపొడితో చేసిన ఘాటైన తొక్కు.",
    priceINR: 329,
    batchNo: "MR-402",
    prepDate: "Aug 08, 2026",
    shelfLife: "9 Months",
    pairedWithEn: "Hot rice with ghee, idli, or vada.",
    pairedWithTe: "వేడి అన్నం, ఇడ్లీ మరియు గారెలతో అద్భుతం.",
    ingredientsEn: "Ripened Red Chillies, Tamarind, Salt, Fenugreek, Mustard Seeds, Cold-Pressed Oil.",
    ingredientsTe: "పండు మిరపకాయలు, చింతపండు, ఉప్పు, మెంతులు, నూనె."
  },
  {
    id: "p4",
    nameEn: "Home-Style Tomato Pickle",
    nameTe: "ఇంటి తయారీ టమాటో పచ్చడి",
    category: "veg-pickles",
    spiceLevel: "mild",
    image: "assets/pickle_tomato.jpg",
    descEn: "Vine-ripened tomatoes simmered down with curry leaves and mustard tempering.",
    descTe: "ఎర్రటి తాజా టమాటాలు, కరివేపాకు మరియు ఆవాల తాలింపుతో చేసిన నిల్వ పచ్చడి.",
    priceINR: 249,
    batchNo: "MR-415",
    prepDate: "Aug 13, 2026",
    shelfLife: "6 Months",
    pairedWithEn: "Hot steamed rice, chapati, or curd rice.",
    pairedWithTe: "అన్నం, చపాతీ మరియు పెరుగన్నంతో చక్కని నంజుడు.",
    ingredientsEn: "Tomatoes, Red Chilli Powder, Garlic, Tamarind, Mustard, Curry Leaves, Oil.",
    ingredientsTe: "టమాటాలు, కారం, వెల్లుల్లి, చింతపండు, కరివేపాకు, నూనె."
  },
  {
    id: "p5",
    nameEn: "Sweet Mango Chutney",
    nameTe: "తీపి మామిడి చట్నీ",
    category: "veg-pickles",
    spiceLevel: "mild",
    image: "assets/pickle_sweet_mango.jpg",
    descEn: "Jaggery-sweetened raw mango with cardamom and a whisper of chilli.",
    descTe: "ఆర్గానిక్ బెల్లం, యాలకులు మరియు మామిడి ముక్కలతో చేసిన తియ్యని చట్నీ.",
    priceINR: 269,
    batchNo: "MR-407",
    prepDate: "Aug 11, 2026",
    shelfLife: "8 Months",
    pairedWithEn: "Rotis, parathas, poori, or cheese toast.",
    pairedWithTe: "చపాతీ, పూరీ మరియు పరోటాలతో చట్నీగా.",
    ingredientsEn: "Raw Mango, Organic Jaggery, Cardamom, Cumin, Mild Red Chilli, Salt.",
    ingredientsTe: "మామిడి ముక్కలు, బెల్లం, యాలకులు, జీలకర్ర, ఉప్పు."
  },
  {
    id: "p6",
    nameEn: "Nimmakaya Lemon Pickle",
    nameTe: "నిమ్మకాయ ఊరగాయ",
    category: "veg-pickles",
    spiceLevel: "medium",
    image: "assets/pickle_lemon.jpg",
    descEn: "Salt-cured lemons matured for 21 days in clay jars.",
    descTe: "21 రోజుల పాటు మట్టి జాడీలలో ఊరబెట్టిన సువాసనగల నిమ్మకాయ ఊరగాయ.",
    priceINR: 279,
    batchNo: "MR-404",
    prepDate: "Aug 06, 2026",
    shelfLife: "12 Months",
    pairedWithEn: "Curd rice, lemon rice, or upma.",
    pairedWithTe: "పెరుగన్నం, ఉప్మా మరియు నిమ్మకాయ అన్నంతో.",
    ingredientsEn: "Farm Lemons, Salt, Turmeric, Red Chilli Powder, Roasted Mustard Powder, Gingelly Oil.",
    ingredientsTe: "నిమ్మకాయలు, ఉప్పు, పసుపు, కారం, ఆవపిండి, నూనె."
  },
  {
    id: "p7",
    nameEn: "Kandi Podi",
    nameTe: "కంది పొడి",
    category: "podis",
    spiceLevel: "medium",
    image: "assets/podi_kandi.jpg",
    descEn: "Toor dal roasted on a cast-iron kadai, stone ground with garlic and cumin.",
    descTe: "బాండీలో వేయించిన కందిపప్పు, వెల్లుల్లి మరియు జీలకర్రతో చేసిన కంది పొడి.",
    priceINR: 219,
    batchNo: "MR-421",
    prepDate: "Aug 12, 2026",
    shelfLife: "6 Months",
    pairedWithEn: "Hot rice with 2 spoons of pure cow ghee.",
    pairedWithTe: "వేడి వేడి అన్నంలో 2 స్పూన్ల గేదె లేదా ఆవు నెయ్యితో.",
    ingredientsEn: "Toor Dal, Roasted Chana Dal, Cumin, Red Chillies, Salt, Asafoetida.",
    ingredientsTe: "కందిపప్పు, శనగపప్పు, జీలకర్ర, ఎండుమిర్చి, ఇంగువ."
  },
  {
    id: "p8",
    nameEn: "Karivepaku Podi",
    nameTe: "కరివేపాకు పొడి",
    category: "podis",
    spiceLevel: "mild",
    image: "assets/podi_karivepaku.jpg",
    descEn: "Shade-dried curry leaves, urad dal and sesame — iron-rich and fragrant.",
    descTe: "నీడన ఎండబెట్టిన తాజా కరివేపాకు, మినుములు మరియు నువ్వుల హెల్తీ పొడి.",
    priceINR: 229,
    batchNo: "MR-418",
    prepDate: "Aug 09, 2026",
    shelfLife: "6 Months",
    pairedWithEn: "Steamed rice with ghee, idlis, or dosas.",
    pairedWithTe: "అన్నం, ఇడ్లీ మరియు దోసెలపై చల్లుకోవడానికి.",
    ingredientsEn: "Fresh Curry Leaves, Urad Dal, White Sesame, Garlic, Cumin, Red Chilli, Salt.",
    ingredientsTe: "కరివేపాకు, మినుములు, నువ్వులు, వెల్లుల్లి, జీలకర్ర, ఉప్పు."
  },
  {
    id: "p9",
    nameEn: "Nuvvula Podi",
    nameTe: "నువ్వుల పొడి",
    category: "podis",
    spiceLevel: "medium",
    image: "assets/podi_nuvvula.jpg",
    descEn: "White sesame slow-roasted with dry red chilli and rock salt.",
    descTe: "దోరగా వేయించిన తెల్ల నువ్వులు, ఎండుమిర్చి మరియు సైంధవ లవణం పొడి.",
    priceINR: 239,
    batchNo: "MR-419",
    prepDate: "Aug 10, 2026",
    shelfLife: "6 Months",
    pairedWithEn: "Hot rice, ghee, or stuffed brinjal curry.",
    pairedWithTe: "వేడి అన్నం, నెయ్యి మరియు గుత్తి వంకాయ కూరలో.",
    ingredientsEn: "Roasted White Sesame Seeds, Dry Red Chillies, Cumin, Salt, Garlic.",
    ingredientsTe: "నువ్వులు, ఎండుమిర్చి, జీలకర్ర, వెల్లుల్లి, ఉప్పు."
  },
  {
    id: "p10",
    nameEn: "Idli Karam Podi",
    nameTe: "ఇడ్లీ కారం పొడి",
    category: "podis",
    spiceLevel: "high",
    image: "assets/podi_idli_karam.jpg",
    descEn: "The fiery breakfast podi — chana dal, urad dal, Guntur chilli, and roasted garlic.",
    descTe: "ఇడ్లీలు, దోసెల కోసం ఘాటైన గుంటూరు మిర్చి మరియు వెల్లుల్లి కారం పొడి.",
    priceINR: 209,
    batchNo: "MR-423",
    prepDate: "Aug 13, 2026",
    shelfLife: "6 Months",
    pairedWithEn: "Hot fluffy idlis or crispy ghee roast dosa.",
    pairedWithTe: "వేడి ఇడ్లీలు లేదా గీ రోస్ట్ దోసెలపై నూనె/నెయ్యితో.",
    ingredientsEn: "Bengal Gram, Black Gram, Guntur Red Chillies, Roasted Garlic, Salt, Cumin.",
    ingredientsTe: "శనగపప్పు, మినుములు, కారం, వెల్లుల్లి, ఉప్పు."
  },
  {
    id: "p11",
    nameEn: "Bellam Sunnundalu",
    nameTe: "బెల్లం సున్నుండలు",
    category: "sweets",
    spiceLevel: "mild",
    image: "assets/sweet_sunnundalu.jpg",
    descEn: "Urad dal laddus bound with jaggery and pure cow ghee.",
    descTe: "మినుములు, తాటి బెల్లం మరియు స్వచ్ఛమైన ఆవు నెయ్యితో చేసిన బెల్లం సున్నుండలు.",
    priceINR: 389,
    batchNo: "MR-431",
    prepDate: "Aug 12, 2026",
    shelfLife: "3 Months",
    pairedWithEn: "Evening snack with hot milk or coffee.",
    pairedWithTe: "సాయంత్రం టీ/కాఫీతో పాటు ఆరోగ్యకరమైన తినుబండారం.",
    ingredientsEn: "Whole Roasted Urad Dal, Organic Jaggery, Desi Cow Ghee, Cardamom.",
    ingredientsTe: "మినుములు, బెల్లం, ఆవు నెయ్యి, యాలకులు."
  },
  {
    id: "p12",
    nameEn: "Ariselu (Jaggery)",
    nameTe: "బెల్లం అరిసెలు",
    category: "sweets",
    spiceLevel: "mild",
    image: "assets/sweet_sunnundalu.jpg",
    descEn: "Rice flour and jaggery discs, fried in ghee — a Sankranti heirloom recipe.",
    descTe: "బియ్యప్పిండి, బెల్లం పాకం మరియు నెయ్యితో చేసిన సాంప్రదాయ అరిసెలు.",
    priceINR: 359,
    batchNo: "MR-429",
    prepDate: "Aug 11, 2026",
    shelfLife: "2 Months",
    pairedWithEn: "Traditional festival treat with tea.",
    pairedWithTe: "పండుగ వాతావరణం నింపే తీపి వంటకం.",
    ingredientsEn: "Soaked Rice Flour, Organic Jaggery, Desi Ghee, Sesame Seeds, Cardamom.",
    ingredientsTe: "బియ్యప్పిండి, బెల్లం, నెయ్యి, నువ్వులు, యాలకులు."
  },
  {
    id: "p13",
    nameEn: "Chekkalu Rice Crackers",
    nameTe: "కారం చెక్కలు",
    category: "sweets",
    spiceLevel: "medium",
    image: "assets/podi_nuvvula.jpg",
    descEn: "Crisp rice crackers with chana dal, curry leaf and cumin.",
    descTe: "శనగపప్పు, కరివేపాకు మరియు జీలకర్రతో చేసిన క్రిస్పీ ఆంధ్రా చెక్కలు.",
    priceINR: 249,
    batchNo: "MR-433",
    prepDate: "Aug 13, 2026",
    shelfLife: "2 Months",
    pairedWithEn: "Crispy tea-time snack.",
    pairedWithTe: "సాయంత్రం టీ టైమ్ క్రంచీ స్నాక్.",
    ingredientsEn: "Rice Flour, Butter, Chana Dal, Green Chilies, Ginger, Curry Leaves, Sesame, Salt, Oil.",
    ingredientsTe: "బియ్యప్పిండి, వెన్న, శనగపప్పు, పచ్చిమిర్చి, అల్లం, నూనె."
  },
  {
    id: "p14",
    nameEn: "Organic Filter Coffee Blend",
    nameTe: "ఆర్గానిక్ ఫిల్టర్ కాఫీ పొడి",
    category: "coffee",
    spiceLevel: "mild",
    image: "assets/coffee_blend.jpg",
    descEn: "80:20 Arabica-Chicory from Araku Valley, roasted and ground to order.",
    descTe: "అరకు వ్యాలీ నుండి తెచ్చిన 80:20 అరబికా కాఫీ మరియు చికోరీ పొడి.",
    priceINR: 449,
    batchNo: "MR-440",
    prepDate: "Aug 13, 2026",
    shelfLife: "6 Months",
    pairedWithEn: "Boiled whole milk in traditional South Indian brass filter.",
    pairedWithTe: "చిక్కటి వేడి పాలు మరియు దబరా సెట్‌తో.",
    ingredientsEn: "Roasted Arabica Coffee Beans (80%), Premium Chicory (20%).",
    ingredientsTe: "వేపిన కాఫీ గింజలు, చికోరీ."
  },
  {
    id: "p15",
    nameEn: "Araku Peaberry Dark Roast",
    nameTe: "అరకు పీబెర్రీ డార్క్ రోస్ట్ కాఫీ",
    category: "coffee",
    spiceLevel: "mild",
    image: "assets/coffee_blend.jpg",
    descEn: "Single-origin peaberry, dark roast, notes of cocoa and jaggery.",
    descTe: "అరకు లోయ సింగిల్-ఆరిజిన్ పీబెర్రీ గింజలతో చేసిన డార్క్ రోస్ట్ కాఫీ పొడి.",
    priceINR: 529,
    batchNo: "MR-442",
    prepDate: "Aug 12, 2026",
    shelfLife: "6 Months",
    pairedWithEn: "Espresso, South Indian Filter, or French Press.",
    pairedWithTe: "ఫ్రెంచ్ ప్రెస్ లేదా ఫిల్టర్ కాఫీగా.",
    ingredientsEn: "100% Single Origin Araku Peaberry Coffee Beans.",
    ingredientsTe: "100% అరకు పీబెర్రీ కాఫీ గింజలు."
  },
  {
    id: "p16",
    nameEn: "Natu Kodi Chicken Pickle",
    nameTe: "నాటుకోడి చికెన్ పచ్చడి",
    category: "nonveg-pickles",
    spiceLevel: "guntur",
    image: "assets/pickle_avakaya.jpg",
    descEn: "Country chicken boneless chunks slow cooked in spicy Andhra masala gravy.",
    descTe: "నాటుకోడి ముక్కలు గుంటూరు మసాలాలు మరియు నూనెలో మగ్గించిన ఘాటైన చికెన్ పచ్చడి.",
    priceINR: 420,
    batchNo: "MR-415",
    prepDate: "Aug 12, 2026",
    shelfLife: "3 Months",
    pairedWithEn: "Steamed rice, Biryani, or Chapati.",
    pairedWithTe: "వేడి అన్నం, బిర్యానీ లేదా చపాతీతో.",
    ingredientsEn: "Boneless Country Chicken, Guntur Red Chilies, Ginger Garlic Paste, Whole Spices, Oil.",
    ingredientsTe: "బోన్‌లెస్ చికెన్, గుంటూరు కారం, అల్లం వెల్లుల్లి, మసాలాలు."
  }
];

// 2. STATE MANAGEMENT
let appState = {
  language: "en",           // "en" | "te"
  currency: "INR",          // "INR" | "USD"
  usdExchangeRate: 0.012,   // 1 INR = 0.012 USD
  activeCategory: "all",
  activeSpice: "all",
  searchQuery: "",
  cart: JSON.parse(localStorage.getItem("mana_cart")) || [],
  appliedPromo: null,       // null | { code: "MANA10", discount: 0.1 }
  
  // Feast Box Builder State
  feastBox: {
    pickles: [],
    podis: [],
    sweets: []
  }
};

// 3. DOM ELEMENTS
const productsGrid = document.getElementById("products-grid");
const cartBadge = document.getElementById("cart-badge");
const cartDrawer = document.getElementById("cart-drawer");
const cartBackdrop = document.getElementById("cart-backdrop");
const cartItemsContainer = document.getElementById("cart-items");

// 4. INIT APP
document.addEventListener("DOMContentLoaded", () => {
  renderProducts();
  updateCartUI();
  setupEventListeners();
});

// 5. RENDER PRODUCTS
function renderProducts() {
  productsGrid.innerHTML = "";
  
  const filtered = PRODUCTS.filter(product => {
    // Category match
    const matchCat = (appState.activeCategory === "all") || (product.category === appState.activeCategory);
    // Spice match
    const matchSpice = (appState.activeSpice === "all") || (product.spiceLevel === appState.activeSpice);
    // Search match
    const title = (appState.language === "en" ? product.nameEn : product.nameTe).toLowerCase();
    const matchSearch = title.includes(appState.searchQuery.toLowerCase());
    
    return matchCat && matchSpice && matchSearch;
  });

  if (filtered.length === 0) {
    productsGrid.innerHTML = `
      <div style="grid-column: 1/-1; text-align: center; padding: 40px; color: var(--text-muted);">
        <i class="fa-solid fa-cookie-bite" style="font-size: 3rem; margin-bottom: 10px;"></i>
        <h3>No matching items found</h3>
        <p>Try clearing your filters or search query!</p>
      </div>
    `;
    return;
  }

  filtered.forEach(product => {
    const card = document.createElement("div");
    card.className = "product-card";
    
    // Format price
    const formattedPrice = formatPrice(product.priceINR);
    const title = appState.language === "en" ? product.nameEn : product.nameTe;
    const desc = appState.language === "en" ? product.descEn : product.descTe;
    
    // Spice label HTML
    const spiceHTML = getSpiceBadge(product.spiceLevel);

    card.innerHTML = `
      <div class="product-img-wrapper" onclick="openProductModal('${product.id}')">
        <img src="${product.image}" alt="${product.nameEn}" loading="lazy">
        <div class="spice-tag">${spiceHTML}</div>
        <div class="batch-tag">Batch ${product.batchNo}</div>
      </div>
      <div class="product-info">
        <h3 class="product-title" onclick="openProductModal('${product.id}')" style="cursor:pointer">${title}</h3>
        <p class="product-desc">${desc}</p>
        
        <div style="margin-bottom:8px; font-size:0.75rem; color:var(--text-muted);">
          <span><i class="fa-solid fa-calendar-day"></i> Prepared: ${product.prepDate}</span><br>
          <span><i class="fa-solid fa-hourglass-half"></i> Shelf life: ${product.shelfLife}</span> • 
          <span style="color:var(--accent-green); font-weight:600;"><i class="fa-solid fa-leaf"></i> 100% Natural</span>
        </div>

        <div class="weight-selector">
          <button class="weight-btn active" data-weight="250g" onclick="selectWeight(this)">250g</button>
          <button class="weight-btn" data-weight="500g" onclick="selectWeight(this)">500g</button>
          <button class="weight-btn" data-weight="1kg" onclick="selectWeight(this)">1kg</button>
        </div>

        <div class="product-bottom">
          <div class="price-tag" data-base="${product.priceINR}">${formattedPrice}</div>
          <button class="btn btn-primary" onclick="addToCartDirect('${product.id}', this)">
            <i class="fa-solid fa-cart-plus"></i> <span data-en="Add to cart" data-te="కార్ట్‌కు జోడించు">Add to cart</span>
          </button>
        </div>
      </div>
    `;
    productsGrid.appendChild(card);
  });
}

// Helper: Format Price
function formatPrice(amountINR) {
  if (appState.currency === "USD") {
    const usd = (amountINR * appState.usdExchangeRate).toFixed(2);
    return `$${usd}`;
  }
  return `₹${amountINR}`;
}

// Helper: Get Spice Badge Text
function getSpiceBadge(level) {
  switch(level) {
    case "mild": return `🟢 Mild`;
    case "medium": return `🟡 Medium`;
    case "high": return `🔴 High`;
    case "guntur": return `🔥 Guntur Fire`;
    default: return `🌶️ Spice`;
  }
}

// Weight Selector Switcher
function selectWeight(btn) {
  const card = btn.closest(".product-card");
  card.querySelectorAll(".weight-btn").forEach(b => b.classList.remove("active"));
  btn.classList.add("active");
  
  const weight = btn.getAttribute("data-weight");
  const priceEl = card.querySelector(".price-tag");
  const basePrice = parseFloat(priceEl.getAttribute("data-base"));
  
  let multiplier = 1;
  if (weight === "500g") multiplier = 1.8;
  if (weight === "1kg") multiplier = 3.4;
  
  const newPrice = Math.round(basePrice * multiplier);
  priceEl.textContent = formatPrice(newPrice);
}

// 6. EVENT LISTENERS
function setupEventListeners() {
  // Category Nav Buttons
  document.querySelectorAll(".nav-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".nav-btn").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      appState.activeCategory = btn.getAttribute("data-category");
      renderProducts();
    });
  });

  // Spice Selector Buttons
  document.querySelectorAll(".spice-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".spice-btn").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      appState.activeSpice = btn.getAttribute("data-spice");
      renderProducts();
    });
  });

  // Search Input
  document.getElementById("search-input").addEventListener("input", (e) => {
    appState.searchQuery = e.target.value;
    renderProducts();
  });

  // Language Toggle Button
  document.getElementById("lang-toggle-btn").addEventListener("click", () => {
    appState.language = appState.language === "en" ? "te" : "en";
    document.getElementById("lang-label").textContent = appState.language === "en" ? "తెలుగు" : "English";
    updateLanguageText();
    renderProducts();
  });

  // Currency Select
  document.getElementById("currency-select").addEventListener("change", (e) => {
    appState.currency = e.target.value;
    renderProducts();
    updateCartUI();
  });

  // Hero CTA buttons
  document.getElementById("hero-shop-btn")?.addEventListener("click", () => {
    document.getElementById("products-grid").scrollIntoView({ behavior: 'smooth' });
  });

  document.getElementById("hero-fire-btn")?.addEventListener("click", () => {
    document.querySelectorAll(".spice-btn").forEach(b => b.classList.remove("active"));
    const gunturBtn = document.querySelector(".spice-btn.guntur");
    if (gunturBtn) {
      gunturBtn.classList.add("active");
      appState.activeSpice = "guntur";
      renderProducts();
      document.getElementById("products-grid").scrollIntoView({ behavior: 'smooth' });
    }
  });

  // Cart Drawer Triggers
  document.getElementById("open-cart-btn").addEventListener("click", openCartDrawer);
  document.getElementById("close-cart-btn").addEventListener("click", closeCartDrawer);
  cartBackdrop.addEventListener("click", closeCartDrawer);

  // Feast Box Builder Triggers
  document.getElementById("open-feast-builder").addEventListener("click", openFeastBuilder);
  document.getElementById("open-feast-banner-btn").addEventListener("click", openFeastBuilder);
  document.getElementById("close-feast-modal").addEventListener("click", () => {
    document.getElementById("feast-modal").classList.remove("active");
  });

  // Checkout Triggers
  document.getElementById("checkout-btn").addEventListener("click", () => {
    if (appState.cart.length === 0) {
      alert("Your cart is empty!");
      return;
    }
    closeCartDrawer();
    openCheckoutModal();
  });

  document.getElementById("close-checkout-modal").addEventListener("click", () => {
    document.getElementById("checkout-modal").classList.remove("active");
  });

  // Checkout Form Submission
  document.getElementById("checkout-form").addEventListener("submit", handleCheckoutSubmit);

  // Close Invoice Modal
  document.getElementById("close-invoice-btn")?.addEventListener("click", () => {
    document.getElementById("invoice-modal").classList.remove("active");
  });

  // Promo Code
  document.getElementById("apply-promo-btn")?.addEventListener("click", () => {
    const input = document.getElementById("promo-input").value.trim().toUpperCase();
    if (input === "MANA10") {
      appState.appliedPromo = { code: "MANA10", discount: 0.10 };
      alert("🎉 Coupon MANA10 applied! 10% discount added.");
      updateCartUI();
    } else {
      alert("Invalid coupon code. Try 'MANA10'");
    }
  });
}

// 7. LANGUAGE SWITCHER HELPER
function updateLanguageText() {
  document.querySelectorAll("[data-en]").forEach(el => {
    const textEn = el.getAttribute("data-en");
    const textTe = el.getAttribute("data-te");
    if (textEn && textTe) {
      el.textContent = appState.language === "en" ? textEn : textTe;
    }
  });

  // Placeholders
  const searchInp = document.getElementById("search-input");
  if (searchInp) {
    searchInp.placeholder = appState.language === "en" 
      ? searchInp.getAttribute("data-en-ph") 
      : searchInp.getAttribute("data-te-ph");
  }
}

// 8. CART DRAWER FUNCTIONS
function openCartDrawer() {
  cartDrawer.classList.add("active");
  cartBackdrop.classList.add("active");
}

function closeCartDrawer() {
  cartDrawer.classList.remove("active");
  cartBackdrop.classList.remove("active");
}

function addToCartDirect(productId, btnElement) {
  const card = btnElement.closest(".product-card");
  const activeWeightBtn = card.querySelector(".weight-btn.active");
  const weight = activeWeightBtn ? activeWeightBtn.getAttribute("data-weight") : "250g";
  const product = PRODUCTS.find(p => p.id === productId);
  
  let multiplier = 1;
  if (weight === "500g") multiplier = 1.8;
  if (weight === "1kg") multiplier = 3.4;
  const itemPriceINR = Math.round(product.priceINR * multiplier);

  // Check if item exists in cart
  const existing = appState.cart.find(item => item.id === productId && item.weight === weight);
  if (existing) {
    existing.qty += 1;
  } else {
    appState.cart.push({
      id: product.id,
      nameEn: product.nameEn,
      nameTe: product.nameTe,
      image: product.image,
      weight: weight,
      priceINR: itemPriceINR,
      qty: 1
    });
  }

  saveCart();
  updateCartUI();
  openCartDrawer();
}

function saveCart() {
  localStorage.setItem("mana_cart", JSON.stringify(appState.cart));
}

function updateCartUI() {
  const totalCount = appState.cart.reduce((sum, item) => sum + item.qty, 0);
  cartBadge.textContent = totalCount;

  cartItemsContainer.innerHTML = "";
  if (appState.cart.length === 0) {
    cartItemsContainer.innerHTML = `
      <div style="text-align:center; padding: 30px; color: var(--text-muted);">
        <i class="fa-solid fa-basket-shopping" style="font-size:2.5rem; margin-bottom:10px;"></i>
        <p>Your shopping bag is empty.</p>
      </div>
    `;
  } else {
    appState.cart.forEach((item, index) => {
      const itemEl = document.createElement("div");
      itemEl.className = "cart-item-card";
      const name = appState.language === "en" ? item.nameEn : item.nameTe;
      
      itemEl.innerHTML = `
        <img src="${item.image}" alt="${name}">
        <div class="cart-item-details">
          <div class="cart-item-name">${name}</div>
          <div class="cart-item-meta">${item.weight} • ${formatPrice(item.priceINR)}</div>
          <div class="cart-qty-controls">
            <button class="qty-btn" onclick="changeCartQty(${index}, -1)">-</button>
            <span>${item.qty}</span>
            <button class="qty-btn" onclick="changeCartQty(${index}, 1)">+</button>
            <button style="margin-left:auto; color:var(--accent-guntur);" onclick="removeCartItem(${index})"><i class="fa-solid fa-trash"></i></button>
          </div>
        </div>
      `;
      cartItemsContainer.appendChild(itemEl);
    });
  }

  // Totals calculation
  const subtotalINR = appState.cart.reduce((sum, item) => sum + (item.priceINR * item.qty), 0);
  let discountINR = 0;
  if (appState.appliedPromo) {
    discountINR = Math.round(subtotalINR * appState.appliedPromo.discount);
    document.getElementById("discount-row").classList.remove("hidden");
    document.getElementById("cart-discount").textContent = `-${formatPrice(discountINR)}`;
  } else {
    document.getElementById("discount-row").classList.add("hidden");
  }

  const shippingINR = (subtotalINR > 999 || subtotalINR === 0) ? 0 : 79;
  const grandTotalINR = subtotalINR - discountINR + shippingINR;

  document.getElementById("cart-subtotal").textContent = formatPrice(subtotalINR);
  document.getElementById("cart-shipping").textContent = shippingINR === 0 ? "FREE" : formatPrice(shippingINR);
  document.getElementById("cart-grandtotal").textContent = formatPrice(grandTotalINR);

  // Free shipping progress
  const freeThresholdINR = 999;
  const progressFill = document.getElementById("shipping-progress");
  const shippingMsg = document.getElementById("shipping-msg");
  if (subtotalINR >= freeThresholdINR) {
    progressFill.style.width = "100%";
    shippingMsg.textContent = "🎉 Congratulations! You unlocked FREE Express Shipping!";
  } else {
    const pct = Math.min(100, (subtotalINR / freeThresholdINR) * 100);
    progressFill.style.width = `${pct}%`;
    const needed = freeThresholdINR - subtotalINR;
    shippingMsg.textContent = `Add ${formatPrice(needed)} more for FREE Express Delivery!`;
  }
}

function changeCartQty(index, delta) {
  appState.cart[index].qty += delta;
  if (appState.cart[index].qty <= 0) {
    appState.cart.splice(index, 1);
  }
  saveCart();
  updateCartUI();
}

function removeCartItem(index) {
  appState.cart.splice(index, 1);
  saveCart();
  updateCartUI();
}

// 9. PRODUCT DETAIL MODAL
function openProductModal(productId) {
  const product = PRODUCTS.find(p => p.id === productId);
  const modal = document.getElementById("product-modal");
  const body = document.getElementById("product-modal-body");
  
  const title = appState.language === "en" ? product.nameEn : product.nameTe;
  const desc = appState.language === "en" ? product.descEn : product.descTe;
  const paired = appState.language === "en" ? product.pairedWithEn : product.pairedWithTe;
  const ingredients = appState.language === "en" ? product.ingredientsEn : product.ingredientsTe;

  body.innerHTML = `
    <div style="display:grid; grid-template-columns: 1fr 1fr; gap:20px; align-items:center;">
      <div>
        <img src="${product.image}" alt="${title}" style="width:100%; border-radius:var(--radius-md);">
      </div>
      <div>
        <div style="margin-bottom:8px;">${getSpiceBadge(product.spiceLevel)}</div>
        <h2 style="font-family:var(--font-heading); font-size:1.5rem; margin-bottom:8px;">${title}</h2>
        <p style="color:var(--text-muted); font-size:0.9rem; margin-bottom:14px;">${desc}</p>
        
        <div style="background:#FEF9E7; padding:12px; border-radius:8px; margin-bottom:14px;">
          <h4 style="font-size:0.85rem; color:#7D6608; margin-bottom:4px;"><i class="fa-solid fa-utensils"></i> Best Paired With:</h4>
          <p style="font-size:0.85rem;">${paired}</p>
        </div>

        <div style="margin-bottom:14px; font-size:0.8rem; color:var(--text-muted);">
          <p><strong>Ingredients:</strong> ${ingredients}</p>
          <p><strong>Prepared:</strong> ${product.prepDate} | <strong>Shelf Life:</strong> ${product.shelfLife} | <strong>Batch:</strong> ${product.batchNo}</p>
        </div>

        <div style="display:flex; justify-content:space-between; align-items:center; border-top:1px solid var(--border-color); padding-top:14px;">
          <span style="font-size:1.4rem; font-weight:800; color:var(--primary-color);">${formatPrice(product.priceINR)}</span>
          <button class="btn btn-primary" onclick="addToCartDirect('${product.id}', this); closeProductModal();">
            <i class="fa-solid fa-cart-plus"></i> Add to Cart
          </button>
        </div>
      </div>
    </div>
  `;

  modal.classList.add("active");
}

function closeProductModal() {
  document.getElementById("product-modal").classList.remove("active");
}

document.getElementById("close-product-modal").addEventListener("click", closeProductModal);

// 10. FEAST BOX BUILDER LOGIC
let feastStep = 1;

function openFeastBuilder() {
  feastStep = 1;
  appState.feastBox = { pickles: [], podis: [], sweets: [] };
  updateFeastBuilderStep();
  document.getElementById("feast-modal").classList.add("active");
}

function updateFeastBuilderStep() {
  // Update step indicators
  document.querySelectorAll(".step-indicator").forEach((ind, i) => {
    ind.classList.toggle("active", i + 1 === feastStep);
  });

  // Step contents
  document.getElementById("builder-step-1").classList.toggle("hidden", feastStep !== 1);
  document.getElementById("builder-step-2").classList.toggle("hidden", feastStep !== 2);
  document.getElementById("builder-step-3").classList.toggle("hidden", feastStep !== 3);

  // Render items for step
  if (feastStep === 1) renderFeastGrid("builder-pickles-grid", PRODUCTS.filter(p => p.category.includes("pickle")), "pickles", 2);
  if (feastStep === 2) renderFeastGrid("builder-podis-grid", PRODUCTS.filter(p => p.category === "podis"), "podis", 2);
  if (feastStep === 3) renderFeastGrid("builder-sweets-grid", PRODUCTS.filter(p => p.category === "sweets" || p.category === "coffee"), "sweets", 1);

  // Button controls
  document.getElementById("feast-prev-btn").disabled = feastStep === 1;
  if (feastStep === 3) {
    document.getElementById("feast-next-btn").classList.add("hidden");
    document.getElementById("feast-add-cart-btn").classList.remove("hidden");
  } else {
    document.getElementById("feast-next-btn").classList.remove("hidden");
    document.getElementById("feast-add-cart-btn").classList.add("hidden");
  }

  updateFeastSummary();
}

function renderFeastGrid(targetId, items, key, maxSelect) {
  const container = document.getElementById(targetId);
  container.innerHTML = "";
  items.forEach(product => {
    const card = document.createElement("div");
    const isSelected = appState.feastBox[key].some(p => p.id === product.id);
    card.className = `builder-item-card ${isSelected ? 'selected' : ''}`;
    const name = appState.language === "en" ? product.nameEn : product.nameTe;

    card.innerHTML = `
      <img src="${product.image}" alt="${name}">
      <div class="builder-item-title">${name}</div>
    `;

    card.addEventListener("click", () => {
      const idx = appState.feastBox[key].findIndex(p => p.id === product.id);
      if (idx > -1) {
        appState.feastBox[key].splice(idx, 1);
      } else {
        if (appState.feastBox[key].length >= maxSelect) {
          alert(`You can only pick ${maxSelect} item(s) for this step!`);
          return;
        }
        appState.feastBox[key].push(product);
      }
      renderFeastGrid(targetId, items, key, maxSelect);
      updateFeastSummary();
    });

    container.appendChild(card);
  });
}

function updateFeastSummary() {
  const countPickles = appState.feastBox.pickles.length;
  const countPodis = appState.feastBox.podis.length;
  const countSweets = appState.feastBox.sweets.length;

  document.getElementById("feast-summary-text").textContent = `Selected: ${countPickles}/2 Pickles, ${countPodis}/2 Podis, ${countSweets}/1 Sweet`;
}

document.getElementById("feast-next-btn").addEventListener("click", () => {
  if (feastStep === 1 && appState.feastBox.pickles.length < 2) {
    alert("Please select 2 pickles to proceed!");
    return;
  }
  if (feastStep === 2 && appState.feastBox.podis.length < 2) {
    alert("Please select 2 podis to proceed!");
    return;
  }
  if (feastStep < 3) {
    feastStep++;
    updateFeastBuilderStep();
  }
});

document.getElementById("feast-prev-btn").addEventListener("click", () => {
  if (feastStep > 1) {
    feastStep--;
    updateFeastBuilderStep();
  }
});

document.getElementById("feast-add-cart-btn").addEventListener("click", () => {
  if (appState.feastBox.sweets.length < 1) {
    alert("Please select 1 sweet to finish your box!");
    return;
  }

  // Bundle item
  const bundleItem = {
    id: "feast-box-" + Date.now(),
    nameEn: "Custom South Indian Feast Box (5 Items)",
    nameTe: "సౌత్ ఇండియన్ ఫీస్ట్ బాక్స్ (5 వస్తువులు)",
    image: "assets/hero_feast.jpg",
    weight: "5x 250g Box",
    priceINR: 899,
    qty: 1
  };

  appState.cart.push(bundleItem);
  saveCart();
  updateCartUI();
  document.getElementById("feast-modal").classList.remove("active");
  openCartDrawer();
});

// 11. CHECKOUT & INVOICE GENERATOR
function openCheckoutModal() {
  const subtotalINR = appState.cart.reduce((sum, item) => sum + (item.priceINR * item.qty), 0);
  let discountINR = appState.appliedPromo ? Math.round(subtotalINR * appState.appliedPromo.discount) : 0;
  const shippingINR = (subtotalINR > 999 || subtotalINR === 0) ? 0 : 79;
  const grandTotalINR = subtotalINR - discountINR + shippingINR;

  document.getElementById("checkout-payable-amount").textContent = formatPrice(grandTotalINR);
  document.getElementById("checkout-modal").classList.add("active");
}

function handleCheckoutSubmit(e) {
  e.preventDefault();

  const name = document.getElementById("cust-name").value;
  const phone = document.getElementById("cust-phone").value;
  const email = document.getElementById("cust-email").value;
  const address = document.getElementById("cust-address").value;
  const city = document.getElementById("cust-city").value;
  const pincode = document.getElementById("cust-pincode").value;
  const payMethod = document.querySelector('input[name="pay-method"]:checked').value.toUpperCase();

  const orderId = "MR-" + Math.floor(100000 + Math.random() * 900000);
  const orderDate = new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });

  // Generate Invoice HTML
  const subtotalINR = appState.cart.reduce((sum, item) => sum + (item.priceINR * item.qty), 0);
  let discountINR = appState.appliedPromo ? Math.round(subtotalINR * appState.appliedPromo.discount) : 0;
  const shippingINR = (subtotalINR > 999 || subtotalINR === 0) ? 0 : 79;
  const grandTotalINR = subtotalINR - discountINR + shippingINR;

  let itemsRows = appState.cart.map(item => `
    <tr>
      <td>${item.nameEn} (${item.weight})</td>
      <td>${item.qty}</td>
      <td>${formatPrice(item.priceINR)}</td>
      <td>${formatPrice(item.priceINR * item.qty)}</td>
    </tr>
  `).join('');

  const invoiceHTML = `
    <div class="invoice-header">
      <div>
        <h1 style="color:var(--primary-color); font-family:var(--font-heading);">Mana Ruchulu (మనా రుచులు)</h1>
        <p style="font-size:0.85rem; color:#555;">Authentic South Indian Pickles & Spices</p>
        <p style="font-size:0.85rem; color:#555;">Guntur & Hyderabad, Telangana, India</p>
      </div>
      <div style="text-align:right;">
        <h3 style="margin-bottom:4px;">TAX INVOICE / RECEIPT</h3>
        <p><strong>Order ID:</strong> ${orderId}</p>
        <p><strong>Date:</strong> ${orderDate}</p>
        <p><strong>Payment Method:</strong> ${payMethod}</p>
      </div>
    </div>

    <div style="display:flex; justify-content:space-between; margin-bottom:20px; font-size:0.9rem;">
      <div>
        <h4>Billed & Shipped To:</h4>
        <p><strong>${name}</strong></p>
        <p>${address}</p>
        <p>${city} - ${pincode}</p>
        <p>Phone: ${phone} | Email: ${email}</p>
      </div>
    </div>

    <table class="invoice-table">
      <thead>
        <tr>
          <th>Item Description</th>
          <th>Qty</th>
          <th>Unit Price</th>
          <th>Total</th>
        </tr>
      </thead>
      <tbody>
        ${itemsRows}
      </tbody>
    </table>

    <div style="display:flex; justify-content:space-between; align-items:center;">
      <div style="font-size:0.8rem; color:#666;">
        <p><i class="fa-solid fa-circle-check" style="color:green;"></i> 100% Natural • Homemade • Vacuum Sealed</p>
        <p>Thank you for choosing Mana Ruchulu!</p>
      </div>
      <div style="text-align:right; width:220px;">
        <p>Subtotal: ${formatPrice(subtotalINR)}</p>
        ${discountINR > 0 ? `<p style="color:green;">Discount: -${formatPrice(discountINR)}</p>` : ''}
        <p>Shipping Fee: ${shippingINR === 0 ? 'FREE' : formatPrice(shippingINR)}</p>
        <h3 style="border-top:1px solid #CCC; padding-top:6px; margin-top:6px; color:var(--primary-color);">Grand Total: ${formatPrice(grandTotalINR)}</h3>
      </div>
    </div>
  `;

  document.getElementById("printable-invoice-content").innerHTML = invoiceHTML;
  document.getElementById("checkout-modal").classList.remove("active");
  document.getElementById("invoice-modal").classList.add("active");

  // Reset cart
  appState.cart = [];
  saveCart();
  updateCartUI();
}
