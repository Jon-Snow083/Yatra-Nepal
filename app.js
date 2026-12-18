// =========================================================
// 1. DATA
// =========================================================
const regionData = {
  Gandaki: {
    districts: ["Kaski", "Manang", "Mustang", "Gorkha", "Myagdi", "Lamjung"],
    places: [
      [
        "Pokhara",
        "Lakeside, viewpoints and outdoor activities",
        "https://www.google.com/maps/search/?api=1&query=Pokhara+Nepal",
      ],
      [
        "Annapurna Base Camp",
        "A demanding high-altitude trek. Check permits and current conditions.",
        "https://www.google.com/maps/search/?api=1&query=Annapurna+Base+Camp",
      ],
      [
        "Muktinath",
        "A major pilgrimage destination in Mustang.",
        "https://www.google.com/maps/search/?api=1&query=Muktinath+Nepal",
      ],
    ],
  },
  Bagmati: {
    districts: ["Kathmandu", "Lalitpur", "Bhaktapur", "Rasuwa", "Chitwan", "Sindhupalchok"],
    places: [
      [
        "Kathmandu Durbar Square",
        "Historic architecture and heritage sites.",
        "https://www.google.com/maps/search/?api=1&query=Kathmandu+Durbar+Square",
      ],
      [
        "Langtang Valley",
        "Mountain trekking. Check trail and weather conditions.",
        "https://www.google.com/maps/search/?api=1&query=Langtang+Valley",
      ],
      [
        "Chitwan National Park",
        "Wildlife and nature experiences.",
        "https://www.google.com/maps/search/?api=1&query=Chitwan+National+Park",
      ],
    ],
  },
  Koshi: {
    districts: ["Solukhumbu", "Ilam", "Taplejung", "Sankhuwasabha", "Dhankuta"],
    places: [
      [
        "Everest Region",
        "High-altitude trekking; careful acclimatisation and planning are essential.",
        "https://www.google.com/maps/search/?api=1&query=Everest+Region+Nepal",
      ],
      [
        "Ilam",
        "Tea gardens and green hill landscapes.",
        "https://www.google.com/maps/search/?api=1&query=Ilam+Nepal",
      ],
      [
        "Pathibhara",
        "A well-known pilgrimage destination.",
        "https://www.google.com/maps/search/?api=1&query=Pathibhara+Temple",
      ],
    ],
  },
  Madhesh: {
    districts: ["Dhanusha", "Parsa", "Bara", "Saptari", "Mahottari"],
    places: [
      [
        "Janakpur",
        "Visit Janaki Mandir and explore Mithila culture.",
        "https://www.google.com/maps/search/?api=1&query=Janaki+Mandir+Janakpur",
      ],
      [
        "Parsa National Park",
        "Explore protected forest landscapes.",
        "https://www.google.com/maps/search/?api=1&query=Parsa+National+Park",
      ],
      [
        "Gadhimai",
        "A prominent religious site in Bara.",
        "https://www.google.com/maps/search/?api=1&query=Gadhimai+Temple",
      ],
    ],
  },
  Lumbini: {
    districts: ["Rupandehi", "Kapilvastu", "Palpa", "Dang", "Banke"],
    places: [
      [
        "Lumbini",
        "Explore the birthplace of Gautama Buddha.",
        "https://www.google.com/maps/search/?api=1&query=Lumbini+Nepal",
      ],
      [
        "Rani Mahal",
        "Historic palace beside the Kali Gandaki River.",
        "https://www.google.com/maps/search/?api=1&query=Rani+Mahal+Palpa",
      ],
      [
        "Bardiya National Park",
        "Wildlife and nature experiences.",
        "https://www.google.com/maps/search/?api=1&query=Bardiya+National+Park",
      ],
    ],
  },
  Karnali: {
    districts: ["Jumla", "Mugu", "Dolpa", "Humla", "Surkhet"],
    places: [
      [
        "Rara Lake",
        "A beautiful lake surrounded by mountain scenery.",
        "https://www.google.com/maps/search/?api=1&query=Rara+Lake+Nepal",
      ],
      [
        "Shey Phoksundo",
        "A remote high-altitude lake and national park.",
        "https://www.google.com/maps/search/?api=1&query=Shey+Phoksundo+Lake",
      ],
      [
        "Jumla",
        "Explore remote landscapes and local culture.",
        "https://www.google.com/maps/search/?api=1&query=Jumla+Nepal",
      ],
    ],
  },
  Sudurpashchim: {
    districts: ["Kailali", "Kanchanpur", "Darchula", "Bajhang", "Bajura"],
    places: [
      [
        "Khaptad National Park",
        "Rolling grasslands, forests and peaceful trails.",
        "https://www.google.com/maps/search/?api=1&query=Khaptad+National+Park",
      ],
      [
        "Api Himal",
        "Remote mountain scenery; requires careful preparation.",
        "https://www.google.com/maps/search/?api=1&query=Api+Himal",
      ],
      [
        "Shuklaphanta",
        "Grasslands and wildlife habitat.",
        "https://www.google.com/maps/search/?api=1&query=Shuklaphanta+National+Park",
      ],
    ],
  },
};

const products = [
  {
    name: "All-weather trekking jacket",
    cat: "Clothing",
    price: 4200,
    img: "https://images.unsplash.com/photo-1544923246-77307dd654cb?auto=format&fit=crop&w=700&q=80",
  },
  {
    name: "Trail daypack",
    cat: "Bags",
    price: 2800,
    img: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=700&q=80",
  },
  {
    name: "Insulated water bottle",
    cat: "Accessories",
    price: 950,
    img: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=700&q=80",
  },
  {
    name: "Hiking boots",
    cat: "Clothing",
    price: 5600,
    img: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=700&q=80",
  },
  {
    name: "Compact rain cover",
    cat: "Accessories",
    price: 650,
    img: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=700&q=80",
  },
  {
    name: "Trekking backpack",
    cat: "Bags",
    price: 4900,
    img: "https://images.unsplash.com/photo-1622260614153-03223fb72052?auto=format&fit=crop&w=700&q=80",
  },
];

// =========================================================
// 2. STATE & HELPERS
// =========================================================
let selectedProvince = "Gandaki";
let selectedDistrict = "Kaski";
let cart = 0;

function money(amount) {
  return "NPR " + Math.round(amount).toLocaleString("en-IN");
}

function toast(msg) {
  const el = document.getElementById("toast");
  el.textContent = msg;
  el.style.display = "block";
  clearTimeout(window.toastTimer);
  window.toastTimer = setTimeout(() => {
    el.style.display = "none";
  }, 2600);
}

// =========================================================
// 3. PROVINCE EXPLORER
// =========================================================
function showRegion(name) {
  selectedProvince = name;
  const data = regionData[name];

  document.getElementById("provinceTitle").textContent = name + " Province";
  document.querySelectorAll(".province").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.province === name);
  });

  document.getElementById("districts").innerHTML = data.districts
    .map(
      (district, index) => `
      <button
        class="district ${index === 0 ? "active" : ""}"
        onclick="selectDistrict(this, '${district}')"
      >
        ${district}
      </button>`
    )
    .join("");

  renderDestinations(data.places);
}

function selectDistrict(el, name) {
  selectedDistrict = name;
  document.querySelectorAll(".district").forEach((btn) => {
    btn.classList.remove("active");
  });
  el.classList.add("active");
  toast("Showing featured places in " + name + ".");
}

function renderDestinations(places) {
  document.getElementById("destinations").innerHTML = places
    .map(
      ([title, description, url]) => `
      <div class="destination">
        <div>
          <strong>${title}</strong>
          <div class="muted" style="font-size: 0.82rem; margin-top: 4px">
            ${description}
          </div>
        </div>
        <a href="${url}" target="_blank" rel="noopener">Map ↗</a>
      </div>`
    )
    .join("");
}

// =========================================================
// 4. TRIP & BUDGET PLANNER
// =========================================================
function generateTrip() {
  const budget = Number(document.getElementById("budget").value);
  const days = Number(document.getElementById("days").value);
  const fitness = document.getElementById("fitness").value;
  const style = document.getElementById("style").value;

  if (!budget || budget < 3000) {
    toast("Please enter a budget of at least NPR 3,000.");
    return;
  }

  let destination = "Pokhara & surroundings";
  if (style === "culture") {
    destination = "Kathmandu Valley";
  } else if (style === "trek") {
    destination =
      fitness === "beginner"
        ? "Nagarkot & nearby trails"
        : fitness === "moderate"
        ? "Australian Camp"
        : "Ghorepani region";
  }

  const transport = budget * 0.25;
  const stay = budget * 0.25;
  const food = budget * 0.22;
  const activities = budget * 0.18;
  const buffer = budget * 0.1;

  let titles = [
    "Arrival and local orientation",
    "Explore the local area",
    "Scenic day trip or short hike",
    "Culture, food and viewpoints",
    "Return and departure",
  ];
  let desc = [
    "Arrive, settle in and explore nearby places.",
    "Spend the day discovering local highlights at a comfortable pace.",
    "Choose a suitable guided activity or marked trail.",
    "Explore cultural sites, viewpoints and local food.",
    "Keep time for your return journey and a final local stop.",
  ];

  if (style === "culture") {
    titles = [
      "Arrival and heritage walk",
      "Temples and local markets",
      "Day trip to nearby heritage sites",
      "Food and culture day",
      "Departure",
    ];
    desc = [
      "Arrive and take a relaxed walk around your base.",
      "Explore historic sites and local markets.",
      "Visit a nearby heritage destination.",
      "Discover local food, crafts and culture.",
      "Return journey and departure.",
    ];
  } else if (style === "trek") {
    titles = [
      "Travel to trailhead",
      "Trek day",
      "Trek and viewpoint",
      "Return trek",
      "Departure",
    ];
    desc = [
      "Travel to the starting point and check in with a local guide.",
      "Follow an appropriate, established trail at a comfortable pace.",
      "Continue only if weather, health and local advice allow.",
      "Return along the planned route.",
      "Allow time for onward travel.",
    ];
  }

  const itinerary = Array.from(
    { length: days },
    (_, i) => `
    <div class="day">
      <strong>Day ${i + 1}: ${titles[i % titles.length]}</strong>
      <div class="muted" style="font-size: 0.88rem; margin-top: 4px">
        ${desc[i % desc.length]}
      </div>
    </div>`
  ).join("");

  const fitNote =
    fitness === "beginner"
      ? "Beginner-friendly pace selected. Choose easy, well-marked activities."
      : fitness === "moderate"
      ? "Moderate pace selected. Build in rest and acclimatisation where needed."
      : "Experienced pace selected. Difficulty still depends on route, altitude and conditions.";

  const resultEl = document.getElementById("tripResult");
  resultEl.style.display = "block";
  resultEl.innerHTML = `
    <span class="tag">Sample itinerary · ${days} days</span>
    <h3 style="font: 1.7rem Georgia, serif; color: var(--navy); margin: 5px 0">
      ${destination}
    </h3>
    <p class="muted" style="font-size: 0.88rem">${fitNote}</p>
    ${itinerary}
    <h4 style="color: var(--navy); margin: 18px 0 8px">Estimated budget allocation</h4>
    <div class="budget-row"><span>Transport</span><strong>${money(transport)}</strong></div>
    <div class="budget-row"><span>Accommodation</span><strong>${money(stay)}</strong></div>
    <div class="budget-row"><span>Food</span><strong>${money(food)}</strong></div>
    <div class="budget-row"><span>Activities</span><strong>${money(activities)}</strong></div>
    <div class="budget-row"><span>Emergency / buffer</span><strong>${money(buffer)}</strong></div>
    <div class="budget-row" style="border-top: 1px solid var(--line); margin-top: 8px; padding-top: 12px; color: var(--green)">
      <strong>Planned total</strong><strong>${money(budget)}</strong>
    </div>
    <p class="muted" style="font-size: 0.76rem; margin-bottom: 0">
      Planning demo, not a live quote. This is a budget allocation, not a verified
      route package. Check permits, transport, weather, altitude risks and local
      operator advice before booking.
    </p>
  `;
}

// =========================================================
// 5. GEAR SHELF & CART
// =========================================================
function renderProducts() {
  const filter = document.getElementById("categoryFilter").value;
  document.getElementById("productGrid").innerHTML = products
    .filter((p) => filter === "all" || p.cat === filter)
    .map(
      (p) => `
      <article class="card product-card">
        <img src="${p.img}" alt="${p.name}" />
        <div class="card-body">
          <span class="tag">${p.cat}</span>
          <h3>${p.name}</h3>
          <div class="price">${money(p.price)}</div>
          <button class="btn" onclick="addCart()">Add to cart +</button>
        </div>
      </article>`
    )
    .join("");
}

function addCart() {
  cart++;
  document.getElementById("cartCount").textContent = cart;
  toast("Added to demo cart.");
}

// =========================================================
// 6. MODAL & NAVIGATION
// =========================================================
function openLogin() {
  document.getElementById("loginModal").style.display = "flex";
}

function closeLogin() {
  document.getElementById("loginModal").style.display = "none";
}

// =========================================================
// 7. EVENT LISTENERS & INIT
// =========================================================
document.querySelectorAll(".province").forEach((btn) => {
  btn.addEventListener("click", () => showRegion(btn.dataset.province));
});

document.getElementById("menuBtn").addEventListener("click", () => {
  document.getElementById("navlinks").classList.toggle("open");
});

document.querySelectorAll(".navlinks a").forEach((link) => {
  link.addEventListener("click", () => {
    document.getElementById("navlinks").classList.remove("open");
  });
});

document.getElementById("loginForm").addEventListener("submit", (e) => {
  e.preventDefault();
  closeLogin();
  toast("Demo sign-in complete. Welcome to Yatra Nepal!");
});

document.getElementById("loginModal").addEventListener("click", (e) => {
  if (e.target.id === "loginModal") closeLogin();
});

document.getElementById("contactForm").addEventListener("submit", (e) => {
  e.preventDefault();
  document.getElementById("formNotice").textContent =
    "Thanks! Your message has been validated in this demo. No email was sent.";
  e.target.reset();
});

// Initialize default views
showRegion("Gandaki");
renderProducts();