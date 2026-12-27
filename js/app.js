/* =========================================================
   CREA HOTELS — Interactive Booking, Gallery & Concierge JS
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {
  renderShell();
  initDrawer();
  initHomeStrip();
  initHome();
  initRoomsPage();
  initRoomDetailPage();
  initDiningPage();
  initGalleryPage();
  initReservationPage();
  initDashboardPage();
  initEnquiryForms();
});

function curPage() {
  return window.location.pathname.split("/").pop() || "index.html";
}

function waUrl(msg) {
  return `https://wa.me/${HOTEL_CONFIG.whatsapp}?text=${encodeURIComponent(msg || "Hello Crea Hotels Concierge, I would like to enquire about a luxury stay or dining reservation.")}`;
}

function getReservations() {
  const saved = JSON.parse(localStorage.getItem("ch_reservations") || "[]");
  if (saved.length) return saved;
  const seed = [
    { id: "CH-RES-501", guest: "Vikramaditya Rao (Demo)", phone: "9876543210", room: "Executive Suite", checkin: "2026-12-10", checkout: "2026-12-13", nights: 3, guests: "2 Adults", roomsQty: 1, total: 51072, status: "Enquiry Logged (Demo)" },
    { id: "CH-RES-502", guest: "Meera Kulkarni (Demo)", phone: "9876500199", room: "Deluxe Room", checkin: "2026-12-15", checkout: "2026-12-17", nights: 2, guests: "2 Adults, 1 Child", roomsQty: 1, total: 17024, status: "Reviewed by Desk (Demo)" }
  ];
  localStorage.setItem("ch_reservations", JSON.stringify(seed));
  return seed;
}

function saveReservations(list) {
  localStorage.setItem("ch_reservations", JSON.stringify(list));
}

const HOTEL_ICONS = {
  menu: `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="18" y2="18"/></svg>`,
  chevronDown: `<svg class="icon-xs" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>`,
  close: `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>`,
  ruler: `<svg class="icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21.3 15.3a2.4 2.4 0 0 1 0 3.4l-2.6 2.6a2.4 2.4 0 0 1-3.4 0L2.7 8.7a2.41 2.41 0 0 1 0-3.4l2.6-2.6a2.41 2.41 0 0 1 3.4 0Z"/><path d="m14.5 12.5 2-2"/><path d="m11.5 9.5 2-2"/><path d="m8.5 6.5 2-2"/><path d="m17.5 15.5 2-2"/></svg>`,
  bed: `<svg class="icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 4v16"/><path d="M2 8h18a2 2 0 0 1 2 2v10"/><path d="M2 17h20"/><path d="M6 8v9"/></svg>`,
  user: `<svg class="icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>`,
  sparkle: `<svg class="icon-xs" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2l2.4 7.2L22 12l-7.6 2.8L12 22l-2.4-7.2L2 12l7.6-2.8z"/></svg>`,
  star: `<svg class="icon-xs" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`,
  phone: `<svg class="icon-xs" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>`
};
const FIVE_STARS = HOTEL_ICONS.star.repeat(5);

/* ---------- Header & Footer Shell ---------- */
function renderShell() {
  const p = curPage();
  const act = (f) => (p === f ? "active" : "");

  const hm = document.getElementById("header-mount");
  if (hm) {
    const mqGroup = `
      <span class="top-bar-marquee-group">
        <span class="top-bar-marquee-item"><span class="top-tag">Crea Hotels</span></span>
        <span class="top-bar-marquee-sep" aria-hidden="true"></span>
        <span class="top-bar-marquee-item">Check-In: ${HOTEL_CONFIG.checkinTime} | Check-Out: ${HOTEL_CONFIG.checkoutTime}</span>
        <span class="top-bar-marquee-sep" aria-hidden="true"></span>
        <a class="top-bar-marquee-item" href="tel:${HOTEL_CONFIG.whatsapp}">${HOTEL_ICONS.phone} ${HOTEL_CONFIG.phone}</a>
        <span class="top-bar-marquee-sep" aria-hidden="true"></span>
        <a class="top-bar-marquee-item" href="dashboard.html" style="color:var(--gold);">Demo Reservation Dashboard</a>
        <span class="top-bar-marquee-sep" aria-hidden="true"></span>
      </span>
    `;
    hm.innerHTML = `
      <div class="top-bar">
        <div class="container top-bar-inner">
          <div><span class="top-tag">Crea Hotels</span> &nbsp; Check-In: ${HOTEL_CONFIG.checkinTime} &nbsp;|&nbsp; Check-Out: ${HOTEL_CONFIG.checkoutTime}</div>
          <div style="display:flex;gap:18px;flex-wrap:wrap;">
            <a href="tel:${HOTEL_CONFIG.whatsapp}" class="icon-inline">${HOTEL_ICONS.phone} ${HOTEL_CONFIG.phone}</a>
            <a href="dashboard.html" style="color:var(--gold);">Demo Reservation Dashboard</a>
          </div>
        </div>
        <div class="top-bar-marquee" aria-label="Hotel check-in times and concierge contact">
          <div class="top-bar-marquee-track">
            ${mqGroup}
            <span aria-hidden="true">${mqGroup}</span>
          </div>
        </div>
      </div>

      <header class="site-header">
        <div class="container nav-wrap">
          <a href="index.html" class="brand">
            <div class="brand-crest">C</div>
            <div>
              <div class="brand-name">CREA HOTELS</div>
              <div class="brand-sub">Luxury &amp; Hospitality</div>
            </div>
          </a>

          <nav aria-label="Primary Navigation">
            <ul class="nav-menu">
              <li><a href="index.html" class="nav-link ${act('index.html')}">Home</a></li>
              <li><a href="about.html" class="nav-link ${act('about.html')}">About</a></li>
              <li><a href="rooms.html" class="nav-link ${act('rooms.html') || act('room-detail.html')}">Rooms &amp; Suites</a></li>
              <li>
                <a href="dining.html" class="nav-link ${['dining.html','amenities.html','experiences.html','offers.html'].includes(p)?'active':''}">Experience ${HOTEL_ICONS.chevronDown}</a>
                <div class="nav-drop">
                  <a href="amenities.html">Hotel Amenities</a>
                  <a href="dining.html">Restaurant &amp; Dining</a>
                  <a href="experiences.html">Guest Experiences</a>
                  <a href="offers.html">Special Offers</a>
                </div>
              </li>
              <li>
                <a href="events.html" class="nav-link ${['events.html','meetings.html'].includes(p)?'active':''}">Events ${HOTEL_ICONS.chevronDown}</a>
                <div class="nav-drop">
                  <a href="events.html">Events &amp; Weddings</a>
                  <a href="meetings.html">Corporate Meetings</a>
                </div>
              </li>
              <li>
                <a href="gallery.html" class="nav-link ${['gallery.html','reviews.html','contact.html'].includes(p)?'active':''}">Discover ${HOTEL_ICONS.chevronDown}</a>
                <div class="nav-drop">
                  <a href="gallery.html">Photo Gallery</a>
                  <a href="reviews.html">Guest Reviews</a>
                  <a href="contact.html">Contact &amp; Location</a>
                  <a href="dashboard.html">Demo Reservation Dashboard</a>
                </div>
              </li>
            </ul>
          </nav>

          <div class="nav-actions">
            <a href="reservation.html" class="btn btn-gold btn-sm">Check Availability</a>
            <button type="button" class="hamburger" id="open-drawer" aria-label="Open menu">${HOTEL_ICONS.menu}</button>
          </div>
        </div>
      </header>

      <div class="drawer" id="mobile-drawer" aria-hidden="true">
        <div class="drawer-bg" data-close-drawer></div>
        <div class="drawer-panel">
          <div style="display:flex;justify-content:space-between;align-items:center;">
            <strong style="font-family:'Playfair Display',serif;font-size:1.15rem;color:var(--charcoal);">CREA HOTELS</strong>
            <button type="button" data-close-drawer style="border:none;background:none;font-size:1.6rem;cursor:pointer;">&times;</button>
          </div>
          <div class="drawer-links">
            <a href="index.html" class="${act('index.html')}">Home</a>
            <a href="about.html" class="${act('about.html')}">About Crea Hotels</a>
            <a href="rooms.html" class="${act('rooms.html')}">Rooms &amp; Suites</a>
            <a href="amenities.html" class="${act('amenities.html')}">Hotel Amenities</a>
            <a href="dining.html" class="${act('dining.html')}">Restaurant &amp; Dining</a>
            <a href="events.html" class="${act('events.html')}">Events &amp; Weddings</a>
            <a href="meetings.html" class="${act('meetings.html')}">Corporate Meetings</a>
            <a href="offers.html" class="${act('offers.html')}">Special Offers</a>
            <a href="experiences.html" class="${act('experiences.html')}">Guest Experiences</a>
            <a href="gallery.html" class="${act('gallery.html')}">Gallery</a>
            <a href="reviews.html" class="${act('reviews.html')}">Guest Reviews</a>
            <a href="reservation.html" class="${act('reservation.html')}">Reservation</a>
            <a href="dashboard.html" class="${act('dashboard.html')}">Demo Reservation Dashboard</a>
            <a href="contact.html" class="${act('contact.html')}">Contact &amp; Location</a>
          </div>
        </div>
      </div>
    `;
  }

  const fm = document.getElementById("footer-mount");
  if (fm) {
    fm.innerHTML = `
      <footer class="site-footer">
        <div class="container">
          <div class="footer-grid">
            <div class="footer-col">
              <div class="brand" style="margin-bottom:16px;">
                <div class="brand-crest">C</div>
                <div>
                  <div class="brand-name" style="color:#fff;">CREA HOTELS</div>
                  <div class="brand-sub" style="color:var(--gold);">Luxury &amp; Hospitality</div>
                </div>
              </div>
              <p style="font-size:0.88rem;margin-bottom:12px;">
                Stay Beyond Ordinary. A fictional luxury hospitality brand crafted for discerning travellers, fine dining connoisseurs, and bespoke corporate gatherings.
              </p>
              <p style="font-size:0.82rem;color:#9C9488;">${HOTEL_CONFIG.address}</p>
            </div>

            <div class="footer-col">
              <h4>Accommodations</h4>
              <ul class="footer-links">
                ${ROOMS.map(r => `<li><a href="room-detail.html?id=${r.id}">${r.name}</a></li>`).join("")}
                <li><a href="offers.html">Special Offers</a></li>
              </ul>
            </div>

            <div class="footer-col">
              <h4>Hospitality</h4>
              <ul class="footer-links">
                <li><a href="amenities.html">Amenities &amp; Spa</a></li>
                <li><a href="dining.html">Restaurant &amp; Dining</a></li>
                <li><a href="events.html">Events &amp; Weddings</a></li>
                <li><a href="meetings.html">Corporate Meetings</a></li>
                <li><a href="experiences.html">Guest Experiences</a></li>
                <li><a href="gallery.html">Gallery</a></li>
                <li><a href="reviews.html">Guest Reviews</a></li>
              </ul>
            </div>

            <div class="footer-col">
              <h4>Concierge &amp; Policies</h4>
              <div style="font-size:0.87rem;display:flex;flex-direction:column;gap:8px;">
                <div><strong>Concierge:</strong> ${HOTEL_CONFIG.phone}</div>
                <div><strong>Email:</strong> ${HOTEL_CONFIG.email}</div>
                <div style="margin-top:8px;display:flex;flex-direction:column;gap:8px;">
                  <a href="reservation.html" class="btn btn-gold btn-sm">Reserve a Stay</a>
                  <a href="${waUrl()}" target="_blank" rel="noopener noreferrer" class="btn btn-outline-light btn-sm">WhatsApp Concierge</a>
                </div>
              </div>
            </div>
          </div>

          <div class="footer-bottom">
            <span>&copy; 2026 Crea Hotels — Fictional Luxury Hospitality Portfolio Demo. All rates &amp; bookings are demonstration data.</span>
            <div style="display:flex;gap:18px;">
              <a href="privacy.html">Privacy Policy</a>
              <a href="terms.html">Terms &amp; Conditions</a>
              <a href="dashboard.html">Admin Demo</a>
            </div>
          </div>
        </div>
      </footer>

      <a href="${waUrl()}" target="_blank" rel="noopener noreferrer" class="wa-float" aria-label="WhatsApp Concierge">${HOTEL_ICONS.sparkle} WhatsApp Concierge</a>
    `;
  }
}

function initDrawer() {
  const d = document.getElementById("mobile-drawer");
  const btn = document.getElementById("open-drawer");
  if (!d || !btn) return;
  btn.addEventListener("click", () => d.classList.add("open"));
  d.querySelectorAll("[data-close-drawer]").forEach(el => el.addEventListener("click", () => d.classList.remove("open")));
}

function roomCardHTML(r) {
  return `
    <article class="card">
      <div class="card-img-wrap">
        <a href="room-detail.html?id=${r.id}"><img src="${r.heroImg}" alt="${r.name}" class="card-img" loading="lazy"></a>
      </div>
      <div class="card-body">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
          <span class="tag tag-gold">${r.tier} Collection</span>
          <span class="tag tag-green">${r.availableDemo} Available (Demo)</span>
        </div>
        <h3 style="font-size:1.3rem;"><a href="room-detail.html?id=${r.id}">${r.name}</a></h3>
        <div class="room-price">₹${r.rate.toLocaleString()} <small>/ night (Sample Rate)</small></div>
        <p style="font-size:0.9rem;color:var(--muted);flex:1;margin-bottom:14px;">${r.shortDesc}</p>
        <div class="room-specs">
          <span class="icon-inline">${HOTEL_ICONS.ruler} ${r.size}</span>
          <span class="icon-inline">${HOTEL_ICONS.bed} ${r.bed}</span>
          <span class="icon-inline">${HOTEL_ICONS.user} ${r.capacityLabel}</span>
        </div>
        <div style="display:flex;gap:10px;">
          <a href="room-detail.html?id=${r.id}" class="btn btn-outline btn-sm" style="flex:1;">View Room</a>
          <a href="reservation.html?room=${r.id}" class="btn btn-charcoal btn-sm" style="flex:1;">Reserve</a>
        </div>
      </div>
    </article>
  `;
}

/* ---------- Home Quick Availability Strip ---------- */
function initHomeStrip() {
  const form = document.getElementById("home-avail-form");
  if (!form) return;
  const today = new Date();
  const t1 = new Date(today.getTime() + 86400000).toISOString().split("T")[0];
  const t2 = new Date(today.getTime() + 3 * 86400000).toISOString().split("T")[0];
  const ci = document.getElementById("hs-ci");
  const co = document.getElementById("hs-co");
  if (ci) { ci.min = t1; ci.value = t1; }
  if (co) { co.min = t2; co.value = t2; }

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const qs = new URLSearchParams({
      ci: ci.value,
      co: co.value,
      adults: document.getElementById("hs-adults").value,
      rooms: document.getElementById("hs-rooms").value
    });
    location.href = `reservation.html?${qs.toString()}`;
  });
}

function initHome() {
  const hr = document.getElementById("home-rooms");
  if (hr) hr.innerHTML = ROOMS.slice(0, 3).map(roomCardHTML).join("");

  const ha = document.getElementById("home-amenities");
  if (ha) ha.innerHTML = AMENITIES.slice(0, 6).map(a => `
    <article class="card"><div class="card-body">
      <span class="tag tag-gold" style="align-self:flex-start;margin-bottom:10px;">${a.tag}</span>
      <h3 style="font-size:1.15rem;margin-bottom:8px;">${a.name}</h3>
      <p style="font-size:0.89rem;color:var(--muted);">${a.desc}</p>
    </div></article>
  `).join("");

  const ho = document.getElementById("home-offers");
  if (ho) ho.innerHTML = OFFERS.slice(0, 3).map(o => `
    <article class="card"><div class="card-body">
      <span class="tag tag-gold" style="align-self:flex-start;margin-bottom:8px;">${o.badge}</span>
      <h3 style="font-size:1.2rem;margin-bottom:6px;">${o.title}</h3>
      <div style="font-weight:700;color:var(--brown);margin-bottom:10px;font-size:0.92rem;">${o.rateNote}</div>
      <p style="font-size:0.89rem;color:var(--muted);flex:1;margin-bottom:16px;">${o.desc}</p>
      <a href="reservation.html" class="btn btn-outline btn-sm">Enquire Offer</a>
    </div></article>
  `).join("");

  const hrev = document.getElementById("home-reviews");
  if (hrev) hrev.innerHTML = REVIEWS.slice(0, 3).map(r => `
    <article class="card"><div class="card-body">
      <div style="color:var(--gold);display:flex;gap:2px;margin-bottom:10px;" aria-label="5 out of 5 stars">${FIVE_STARS}</div>
      <p style="font-size:0.93rem;color:var(--muted);flex:1;margin-bottom:16px;">"${r.quote}"</p>
      <strong style="color:var(--charcoal);">${r.name}</strong>
      <span style="font-size:0.8rem;color:var(--brown);">${r.stay}</span>
    </div></article>
  `).join("");

  const hgal = document.getElementById("home-gallery");
  if (hgal) {
    hgal.innerHTML = GALLERY_ITEMS.slice(0, 4).map((g, i) => `
      <div class="card" style="cursor:pointer;" onclick="openLightbox(${i})">
        <div class="card-img-wrap"><img src="${g.img}" alt="${g.title}" class="card-img" loading="lazy"></div>
      </div>
    `).join("");
  }
}

/* ---------- Rooms & Suites Directory ---------- */
function initRoomsPage() {
  const grid = document.getElementById("all-rooms-grid");
  if (!grid) return;
  const search = document.getElementById("room-search");
  const tabs = document.querySelectorAll("[data-room-tier]");
  const capSel = document.getElementById("room-guests-filter");
  let tier = "All";

  const render = () => {
    const q = (search ? search.value : "").trim().toLowerCase();
    const minGuests = capSel ? Number(capSel.value) : 1;
    const list = ROOMS.filter(r =>
      (tier === "All" || r.tier === tier) &&
      (r.maxAdults + r.maxChildren >= minGuests) &&
      (!q || r.name.toLowerCase().includes(q) || r.shortDesc.toLowerCase().includes(q) || r.amenities.join(" ").toLowerCase().includes(q))
    );
    grid.innerHTML = list.length ? list.map(roomCardHTML).join("") : `<p style="grid-column:1/-1;text-align:center;color:var(--muted);padding:40px;">No rooms matched your filter criteria.</p>`;
  };

  tabs.forEach(t => t.addEventListener("click", () => { tabs.forEach(x=>x.classList.remove("active")); t.classList.add("active"); tier = t.dataset.roomTier; render(); }));
  if (search) search.addEventListener("input", render);
  if (capSel) capSel.addEventListener("change", render);
  render();
}

/* ---------- Individual Room Detail Page ---------- */
function initRoomDetailPage() {
  const mount = document.getElementById("room-detail-mount");
  if (!mount) return;
  const id = new URLSearchParams(location.search).get("id");
  const r = ROOMS.find(x => x.id === id) || ROOMS[0];
  document.title = `${r.name} | Crea Hotels`;
  const bt = document.getElementById("rd-banner-title");
  if (bt) bt.textContent = r.name;

  const similar = ROOMS.filter(x => x.id !== r.id).slice(0, 3);

  mount.innerHTML = `
    <div class="demo-banner"><strong>Demonstration Inventory Notice:</strong> Room sizes, nightly tariffs, and availability counts are sample demonstration data.</div>
    <div class="grid-2" style="gap:36px;align-items:start;margin-bottom:56px;">
      <div>
        <img id="rd-main-img" src="${r.heroImg}" alt="${r.name}" style="width:100%;aspect-ratio:16/10;object-fit:cover;border-radius:12px;margin-bottom:14px;">
        <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:12px;">
          ${r.gallery.map(img => `<img src="${img}" alt="${r.name} view" style="aspect-ratio:16/10;object-fit:cover;border-radius:8px;cursor:pointer;border:2px solid var(--border);" onclick="document.getElementById('rd-main-img').src='${img}'">`).join("")}
        </div>
      </div>

      <div class="card" style="padding:32px;border-top:4px solid var(--gold);">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
          <span class="tag tag-gold">${r.tier} Collection</span>
          <span class="tag tag-green">${r.availableDemo} Rooms Available (Demo)</span>
        </div>
        <h2 style="font-size:2rem;margin-bottom:6px;">${r.name}</h2>
        <div class="room-price">₹${r.rate.toLocaleString()} <small>/ night + taxes (Sample Rate)</small></div>
        <p style="color:var(--muted);margin-bottom:20px;">${r.overview}</p>

        <div class="grid-3" style="gap:12px;margin-bottom:22px;">
          <div style="background:var(--ivory);padding:12px;border-radius:8px;font-size:0.82rem;"><span style="color:var(--muted);display:block;">Room Size</span><strong>${r.size}</strong></div>
          <div style="background:var(--ivory);padding:12px;border-radius:8px;font-size:0.82rem;"><span style="color:var(--muted);display:block;">Capacity</span><strong>${r.capacityLabel}</strong></div>
          <div style="background:var(--ivory);padding:12px;border-radius:8px;font-size:0.82rem;"><span style="color:var(--muted);display:block;">Bed Config</span><strong>${r.bed}</strong></div>
        </div>

        <h4 style="margin-bottom:10px;font-family:'Manrope',sans-serif;text-transform:uppercase;font-size:0.82rem;letter-spacing:0.08em;color:var(--brown);">In-Room Amenities</h4>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;font-size:0.88rem;margin-bottom:24px;">
          ${r.amenities.map(a => `<div class="icon-inline"><span style="color:var(--gold-dark);display:inline-flex;">${HOTEL_ICONS.sparkle}</span> ${a}</div>`).join("")}
        </div>

        <div style="display:flex;gap:12px;flex-wrap:wrap;">
          <a href="reservation.html?room=${r.id}" class="btn btn-gold" style="flex:1;">Enquire Availability &amp; Price</a>
          <a href="${waUrl(`Hello Crea Hotels Concierge, I would like to enquire about the ${r.name}.`)}" target="_blank" rel="noopener noreferrer" class="btn btn-outline">WhatsApp Concierge</a>
        </div>
      </div>
    </div>

    <div>
      <span class="eyebrow">Explore Further</span>
      <h2 class="section-title" style="margin-bottom:28px;">Similar Rooms &amp; Suites</h2>
      <div class="grid-3">${similar.map(roomCardHTML).join("")}</div>
    </div>
  `;
}

/* ---------- Dining Page ---------- */
function initDiningPage() {
  const menuWrap = document.getElementById("dining-menu-grid");
  if (!menuWrap) return;
  const tabs = document.querySelectorAll("[data-menu-cat]");
  const render = (cat = "All") => {
    const list = cat === "All" ? DINING_MENU : DINING_MENU.filter(m => m.cat === cat);
    menuWrap.innerHTML = list.map(m => `
      <article class="card"><div class="card-body">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
          <span class="tag tag-gold">${m.cat}</span>
          <strong style="color:var(--brown);">${m.price}</strong>
        </div>
        <h3 style="font-size:1.15rem;margin-bottom:6px;">${m.item}</h3>
        <p style="font-size:0.88rem;color:var(--muted);">${m.desc}</p>
      </div></article>
    `).join("");
  };
  tabs.forEach(t => t.addEventListener("click", () => { tabs.forEach(x=>x.classList.remove("active")); t.classList.add("active"); render(t.dataset.menuCat); }));
  render("All");
}

/* ---------- Gallery Lightbox ---------- */
let currentLightboxIdx = 0;
function openLightbox(idx) {
  currentLightboxIdx = idx;
  let lb = document.getElementById("ch-lightbox");
  if (!lb) {
    lb = document.createElement("div");
    lb.id = "ch-lightbox";
    lb.className = "lightbox";
    lb.innerHTML = `
      <button type="button" class="lightbox-close" onclick="closeLightbox()" aria-label="Close gallery">&times;</button>
      <div class="lightbox-inner">
        <img id="lb-img" src="" alt="">
        <div id="lb-cap" class="lightbox-caption"></div>
        <div style="margin-top:16px;display:flex;justify-content:center;gap:12px;">
          <button type="button" class="btn btn-outline-light btn-sm" onclick="stepLightbox(-1)">&#8592; Prev</button>
          <button type="button" class="btn btn-outline-light btn-sm" onclick="stepLightbox(1)">Next &#8594;</button>
        </div>
      </div>
    `;
    lb.addEventListener("click", (e) => { if (e.target === lb) closeLightbox(); });
    document.body.appendChild(lb);
  }
  updateLightbox();
  lb.classList.add("open");
}
function updateLightbox() {
  const item = GALLERY_ITEMS[currentLightboxIdx];
  document.getElementById("lb-img").src = item.img;
  document.getElementById("lb-img").alt = item.title;
  document.getElementById("lb-cap").textContent = `${item.title} (${item.cat})`;
}
function stepLightbox(dir) {
  currentLightboxIdx = (currentLightboxIdx + dir + GALLERY_ITEMS.length) % GALLERY_ITEMS.length;
  updateLightbox();
}
function closeLightbox() {
  const lb = document.getElementById("ch-lightbox");
  if (lb) lb.classList.remove("open");
}

function initGalleryPage() {
  const grid = document.getElementById("full-gallery-grid");
  if (!grid) return;
  const tabs = document.querySelectorAll("[data-gal-cat]");
  const render = (cat = "All") => {
    const list = GALLERY_ITEMS.map((g, idx) => ({ ...g, idx })).filter(g => cat === "All" || g.cat === cat);
    grid.innerHTML = list.map(g => `
      <article class="card" style="cursor:pointer;" onclick="openLightbox(${g.idx})">
        <div class="card-img-wrap"><img src="${g.img}" alt="${g.title}" class="card-img" loading="lazy"></div>
        <div class="card-body" style="padding:16px 20px;">
          <span class="tag tag-gold" style="align-self:flex-start;margin-bottom:6px;">${g.cat}</span>
          <h4 style="font-size:1.05rem;">${g.title}</h4>
        </div>
      </article>
    `).join("");
  };
  tabs.forEach(t => t.addEventListener("click", () => { tabs.forEach(x=>x.classList.remove("active")); t.classList.add("active"); render(t.dataset.galCat); }));
  render("All");
}

/* ---------- Full 11-Step Reservation Experience ---------- */
function initReservationPage() {
  const form = document.getElementById("reservation-form");
  if (!form) return;

  const ci = document.getElementById("res-ci");
  const co = document.getElementById("res-co");
  const adults = document.getElementById("res-adults");
  const children = document.getElementById("res-children");
  const roomsQty = document.getElementById("res-rooms");
  const searchBtn = document.getElementById("res-search-btn");
  const availWrap = document.getElementById("res-available-rooms");
  const summaryBox = document.getElementById("res-summary");
  const dateErr = document.getElementById("res-date-error");

  const today = new Date();
  const defIn = new Date(today.getTime() + 86400000).toISOString().split("T")[0];
  const defOut = new Date(today.getTime() + 3 * 86400000).toISOString().split("T")[0];

  const params = new URLSearchParams(location.search);
  ci.min = defIn;
  ci.value = params.get("ci") || defIn;
  co.min = defOut;
  co.value = params.get("co") || defOut;
  if (params.get("adults")) adults.value = params.get("adults");
  if (params.get("rooms")) roomsQty.value = params.get("rooms");

  let selectedRoomId = params.get("room") || ROOMS[1].id;

  const getNights = () => {
    const d1 = new Date(ci.value);
    const d2 = new Date(co.value);
    if (!ci.value || !co.value || d2 <= d1) return 0;
    return Math.round((d2 - d1) / 86400000);
  };

  const renderAvailability = () => {
    const nights = getNights();
    if (nights <= 0) {
      dateErr.style.display = "block";
      availWrap.innerHTML = "";
      summaryBox.innerHTML = `<p style="color:#991B1B;font-size:0.9rem;">Please select a Check-Out date after your Check-In date.</p>`;
      return;
    }
    dateErr.style.display = "none";

    const aNum = Number(adults.value);
    const cNum = Number(children.value);
    const rQty = Number(roomsQty.value);
    const perRoomAdults = Math.ceil(aNum / rQty);
    const perRoomChildren = Math.ceil(cNum / rQty);

    const eligible = ROOMS.filter(r => r.maxAdults >= perRoomAdults && r.maxChildren >= perRoomChildren && r.availableDemo >= rQty);
    if (!eligible.length) {
      availWrap.innerHTML = `<div class="demo-banner">No single room category accommodates ${aNum} adult(s) and ${cNum} child(ren) in ${rQty} room(s). Please increase the number of rooms.</div>`;
      summaryBox.innerHTML = `<p style="color:var(--muted);font-size:0.9rem;">Adjust room count or guest count to see eligible suites.</p>`;
      return;
    }

    if (!eligible.some(r => r.id === selectedRoomId)) selectedRoomId = eligible[0].id;

    availWrap.innerHTML = eligible.map(r => {
      const isSel = r.id === selectedRoomId;
      return `
        <div class="card" style="padding:18px;border:${isSel ? '2px solid var(--gold)' : '1px solid var(--border)'};background:${isSel ? 'var(--ivory)' : '#fff'};cursor:pointer;" onclick="window._selectResRoom('${r.id}')">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;">
            <div>
              <span class="tag tag-gold">${r.tier}</span>
              <h4 style="font-size:1.18rem;margin-top:4px;">${r.name}</h4>
              <div style="font-size:0.82rem;color:var(--muted);">${r.size} • ${r.bed} • Max ${r.capacityLabel}</div>
            </div>
            <div style="text-align:right;">
              <div style="font-family:'Playfair Display',serif;font-size:1.3rem;font-weight:700;color:var(--brown);">₹${r.rate.toLocaleString()} <small style="font-family:'Manrope';font-size:0.74rem;color:var(--muted);">/ night (Demo)</small></div>
              <span class="tag ${isSel ? 'tag-green' : ''}" style="margin-top:4px;">${isSel ? '✓ Selected' : 'Click to Select'}</span>
            </div>
          </div>
        </div>
      `;
    }).join("");

    const sel = eligible.find(r => r.id === selectedRoomId);
    const roomSubtotal = sel.rate * nights * rQty;
    const tax = Math.round(roomSubtotal * 0.12);
    const grand = roomSubtotal + tax;

    summaryBox.innerHTML = `
      <div style="display:flex;flex-direction:column;gap:8px;font-size:0.9rem;">
        <div style="display:flex;justify-content:space-between;"><span>Selected Category</span><strong>${sel.name}</strong></div>
        <div style="display:flex;justify-content:space-between;"><span>Stay Dates</span><strong>${ci.value} &rarr; ${co.value} (${nights} Night${nights>1?'s':''})</strong></div>
        <div style="display:flex;justify-content:space-between;"><span>Guests &amp; Rooms</span><strong>${aNum} Adult(s), ${cNum} Child(ren) • ${rQty} Room(s)</strong></div>
        <div style="display:flex;justify-content:space-between;padding-top:8px;border-top:1px solid var(--border);"><span>Sample Room Tariff</span><strong>₹${roomSubtotal.toLocaleString()}</strong></div>
        <div style="display:flex;justify-content:space-between;color:var(--muted);"><span>Estimated Demo Taxes (12%)</span><span>₹${tax.toLocaleString()}</span></div>
        <div style="display:flex;justify-content:space-between;padding-top:10px;border-top:1px solid var(--border);font-size:1.12rem;">
          <strong>Estimated Total (Demo)</strong>
          <strong style="color:var(--brown);">₹${grand.toLocaleString()}</strong>
        </div>
        <div style="font-size:0.78rem;color:var(--muted);margin-top:4px;">* Sample demonstration calculation only. No payment is collected and no real room reservation is confirmed online.</div>
      </div>
    `;
    form.dataset.selectedRoomName = sel.name;
    form.dataset.nights = nights;
    form.dataset.total = grand;
  };

  window._selectResRoom = (id) => { selectedRoomId = id; renderAvailability(); };

  [ci, co, adults, children, roomsQty].forEach(el => el.addEventListener("change", renderAvailability));
  if (searchBtn) searchBtn.addEventListener("click", renderAvailability);
  renderAvailability();

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    if (getNights() <= 0) { dateErr.style.display = "block"; return; }
    if (!validateSimpleForm(form)) return;

    const fd = new FormData(form);
    const list = getReservations();
    const refId = "CH-RES-" + Math.floor(600 + Math.random() * 399);
    list.unshift({
      id: refId,
      guest: fd.get("name"),
      phone: fd.get("phone"),
      room: form.dataset.selectedRoomName || "Deluxe Room",
      checkin: ci.value,
      checkout: co.value,
      nights: Number(form.dataset.nights) || 1,
      guests: `${adults.value} Adult(s), ${children.value} Child(ren)`,
      roomsQty: Number(roomsQty.value),
      total: Number(form.dataset.total) || 0,
      status: "Enquiry Logged (Demo)"
    });
    saveReservations(list);

    const alertBox = form.querySelector(".alert");
    alertBox.className = "alert ok";
    alertBox.textContent = `Reservation Enquiry ${refId} logged for ${fd.get("name")} (${form.dataset.selectedRoomName}). Our concierge desk will review availability and contact you. (Simulated demo — not a confirmed hotel booking or payment.)`;
    form.reset();
    ci.value = defIn; co.value = defOut;
    renderAvailability();
  });
}

/* ---------- Demo Reservation Dashboard ---------- */
function renderDashboard() {
  const tbody = document.getElementById("ch-dashboard-tbody");
  if (!tbody) return;
  const list = getReservations();
  document.getElementById("db-total").textContent = list.length;
  document.getElementById("db-rooms").textContent = ROOMS.reduce((s, r) => s + r.availableDemo, 0);
  document.getElementById("db-rev").textContent = "₹" + list.reduce((s, x) => s + (Number(x.total) || 0), 0).toLocaleString();

  tbody.innerHTML = list.map((r, i) => `
    <tr>
      <td><strong>${r.id}</strong></td>
      <td>${r.guest}<br><small style="color:var(--muted);">${r.phone}</small></td>
      <td>${r.room} (${r.roomsQty || 1} rm)</td>
      <td>${r.checkin} &rarr; ${r.checkout}<br><small style="color:var(--muted);">${r.nights} night(s) • ${r.guests}</small></td>
      <td><strong>₹${(Number(r.total)||0).toLocaleString()}</strong></td>
      <td><span class="tag tag-green">${r.status}</span></td>
      <td><button type="button" class="btn btn-outline btn-sm" onclick="cycleResStatus(${i})">Update Status</button></td>
    </tr>
  `).join("");
}

function cycleResStatus(idx) {
  const list = getReservations();
  if (!list[idx]) return;
  list[idx].status = list[idx].status.includes("Logged") ? "Reviewed by Desk (Demo)" : "Enquiry Logged (Demo)";
  saveReservations(list);
  renderDashboard();
}

function initDashboardPage() {
  if (document.getElementById("ch-dashboard-tbody")) renderDashboard();
}

/* ---------- Validation for Dining, Event & Contact Forms ---------- */
function validateSimpleForm(form) {
  let ok = true;
  const alertBox = form.querySelector(".alert");
  form.querySelectorAll("[required]").forEach(el => {
    const err = el.parentElement.querySelector(".err-msg");
    const val = el.value.trim();
    let valid = !!val;
    if (valid && el.type === "email") valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val);
    if (valid && el.type === "tel") valid = /^[6-9][0-9]{9}$/.test(val.replace(/[\s-]/g, ""));
    el.classList.toggle("invalid", !valid);
    if (err) err.classList.toggle("show", !valid);
    if (!valid) ok = false;
  });
  if (!ok && alertBox) {
    alertBox.className = "alert err";
    alertBox.textContent = "Please complete all required fields with valid contact information.";
  }
  return ok;
}

function initEnquiryForms() {
  document.querySelectorAll("form.enq-form").forEach(form => {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      if (!validateSimpleForm(form)) return;
      const name = (form.querySelector("[name='name']") || {}).value || "Guest";
      const label = form.dataset.label || "enquiry";
      const alertBox = form.querySelector(".alert");
      if (alertBox) {
        alertBox.className = "alert ok";
        alertBox.textContent = `Thank you, ${name}! Your ${label} has been received by the Crea Hotels demo concierge desk. (Demonstration submission only.)`;
      }
      form.reset();
    });
  });
}
