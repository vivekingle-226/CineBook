/* 
   🎬 CineBook — Seat & Booking Multi-Step Logic
   File: js/seat.js
   */

"use strict";

/* Movie DB for reference */
const MOVIES_DB = [
  { id: 1, title: "Kalki 2898 AD", poster: "https://image.tmdb.org/t/p/w500/1E5baAaEse26fej7uHcjOgEE2t2.jpg", cert: "UA", lang: "Telugu, Hindi", dur: "3h 1m" },
  { id: 2, title: "Stree 2", poster: "https://image.tmdb.org/t/p/w500/vBZ0qvaRxqEfh3GuJhnEZerv2j7.jpg", cert: "UA", lang: "Hindi", dur: "2h 20m" },
  { id: 3, title: "Pushpa 2", poster: "https://image.tmdb.org/t/p/w500/bJFSajkFVWGMAbNtDCMhUKkjfr5.jpg", cert: "A", lang: "Telugu, Hindi", dur: "3h 20m" },
  { id: 4, title: "The Batman", poster: "https://image.tmdb.org/t/p/w500/74xTEgt7R36Fpooo50r9T25onhq.jpg", cert: "A", lang: "English", dur: "2h 56m" },
  { id: 5, title: "Animal", poster: "https://image.tmdb.org/t/p/w500/oaGvjB0DvdhXhOAuADfHb261ZHa.jpg", cert: "A", lang: "Hindi", dur: "3h 21m" },
  { id: 6, title: "Jawan", poster: "https://image.tmdb.org/t/p/w500/cIFVAdCdoiK40oc8gRfpjnrZ8Nk.jpg", cert: "UA", lang: "Hindi", dur: "2h 49m" },
  { id: 7, title: "Leo", poster: "https://image.tmdb.org/t/p/w500/5tWhWdCz5G2f4mBPnhvRKqJUMnT.jpg", cert: "UA", lang: "Tamil", dur: "2h 44m" },
  { id: 8, title: "Article 370", poster: "https://image.tmdb.org/t/p/w500/vBZ0qvaRxqEfh3GuJhnEZerv2j7.jpg", cert: "UA", lang: "Hindi", dur: "2h 20m" },
  { id: 9, title: "Mufasa", poster: "https://image.tmdb.org/t/p/w500/1E5baAaEse26fej7uHcjOgEE2t2.jpg", cert: "U", lang: "English", dur: "1h 58m" },
  { id: 10, title: "Fighter", poster: "https://image.tmdb.org/t/p/w500/bJFSajkFVWGMAbNtDCMhUKkjfr5.jpg", cert: "UA", lang: "Hindi", dur: "2h 46m" },
  { id: 11, title: "Ramayana: Part 1", poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSAPErsbVhkL_HQqsCxViuhG7mAocyqBb5GlwIZdj1Rbg&s=10", cert: "UA", lang: "Hindi", dur: "2h 20m" },
  { id: 12, title: "Drishyam: The Conclusion", poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQrqdIR4VKTB-_acjujHN-AIaRGaM9NQjgLg2Ilurh7JJZytPw1dueupKk&s=10", cert: "UA", lang: "Telugu", dur: "3h 20m" },
];

/* Cinema & Showtime Mock Data */
const CINEMAS = [
  {
    id: "c1",
    name: "PVR: INORBIT MALL",
    location: "Malad West, Mumbai",
    distance: "1.8 km",
    formats: ["IMAX", "3D", "2D"],
    shows: [
      { id: "s1", time: "10:15 AM", period: "morning", format: "2D", status: "Available", price: 220 },
      { id: "s2", time: "01:45 PM", period: "afternoon", format: "3D", status: "Fast Filling", price: 320 },
      { id: "s3", time: "05:30 PM", period: "evening", format: "IMAX", status: "Available", price: 450 },
      { id: "s4", time: "09:15 PM", period: "night", format: "IMAX", status: "Fast Filling", price: 480 },
    ]
  },
  {
    id: "c2",
    name: "INOX: MEGASTORE",
    location: "Andheri West, Mumbai",
    distance: "3.4 km",
    formats: ["4DX", "2D"],
    shows: [
      { id: "s5", time: "11:00 AM", period: "morning", format: "2D", status: "Available", price: 200 },
      { id: "s6", time: "03:15 PM", period: "afternoon", format: "4DX", status: "Fast Filling", price: 500 },
      { id: "s7", time: "07:30 PM", period: "evening", format: "4DX", status: "Available", price: 550 },
      { id: "s8", time: "10:45 PM", period: "night", format: "2D", status: "Available", price: 250 },
    ]
  },
  {
    id: "c3",
    name: "CINÉPOLIS: VIVIANA MALL",
    location: "Thane West, Mumbai",
    distance: "8.5 km",
    formats: ["3D", "2D"],
    shows: [
      { id: "s9", time: "09:30 AM", period: "morning", format: "2D", status: "Available", price: 180 },
      { id: "s10", time: "02:00 PM", period: "afternoon", format: "3D", status: "Available", price: 290 },
      { id: "s11", time: "06:15 PM", period: "evening", format: "2D", status: "Fast Filling", price: 240 },
    ]
  }
];

/* State Store */
let currentBooking = {
  movie: null,
  date: null,
  cinema: null,
  show: null,
  ticketQuota: 1,
  selectedSeats: [] // Array of { id: "G4", tier: "Gold", price: 350 }
};

/* Seat tiers config */
const SEAT_TIERS = [
  { name: "Diamond", priceOffset: 120, rows: ["A", "B"], seatsPerRow: 12 },
  { name: "Gold", priceOffset: 40, rows: ["C", "D", "E"], seatsPerRow: 14 },
  { name: "Silver", priceOffset: 0, rows: ["F", "G", "H"], seatsPerRow: 14 }
];

/* Pre-booked mock seats */
const BOOKED_SEATS = new Set(["A3", "A4", "B6", "C5", "C6", "D7", "D8", "E1", "E2", "G9", "H4"]);

// DOM Cache
const DOM = {
  barPoster: document.getElementById("barPoster"),
  barTitle: document.getElementById("barTitle"),
  barMeta: document.getElementById("barMeta"),
  barCrumb: document.getElementById("barCrumb"),

  dateRow: document.getElementById("dateRow"),
  cinemaList: document.getElementById("cinemaList"),
  formatChips: document.getElementById("formatChips"),
  showCardsGrid: document.getElementById("showCardsGrid"),
  timePeriodTabs: document.getElementById("timePeriodTabs"),
  seatMapWrap: document.getElementById("seatMapWrap"),
  bookingSummaryBar: document.getElementById("bookingSummaryBar"),

  ticketCount: document.getElementById("ticketCount"),
  decreaseTickets: document.getElementById("decreaseTickets"),
  increaseTickets: document.getElementById("increaseTickets"),
  totalAmount: document.getElementById("totalAmount"),

  bottomBar: document.getElementById("bottomBar"),
  bottomSeatsLabel: document.getElementById("bottomSeatsLabel"),
  bottomMovieLabel: document.getElementById("bottomMovieLabel"),
  bottomTotal: document.getElementById("bottomTotal"),
  proceedBtn: document.getElementById("proceedBtn")
};

/* --- Helpers --- */
function getParam(name) {
  return new URLSearchParams(window.location.search).get(name);
}

/* 1. Setup Movie Bar */
function initMovie() {
  const movieId = parseInt(getParam("id") || "1", 10);
  currentBooking.movie = MOVIES_DB.find(m => m.id === movieId) || MOVIES_DB[0];

  DOM.barPoster.src = currentBooking.movie.poster;
  DOM.barTitle.textContent = currentBooking.movie.title;
  DOM.barMeta.textContent = `${currentBooking.movie.cert} • ${currentBooking.movie.lang} • ${currentBooking.movie.dur}`;
}

/* 2. Step 1: Render 14 Dates */
function initDates() {
  DOM.dateRow.innerHTML = "";
  const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

  for (let i = 0; i < 14; i++) {
    const d = new Date();
    d.setDate(d.getDate() + i);

    const btn = document.createElement("button");
    btn.className = "date-btn" + (i === 0 ? " selected" : "");
    btn.innerHTML = `
      <span class="d-day">${i === 0 ? "Today" : days[d.getDay()]}</span>
      <span class="d-num">${d.getDate()}</span>
      <span class="d-month">${months[d.getMonth()]}</span>
    `;

    const dateStr = `${days[d.getDay()]}, ${d.getDate()} ${months[d.getMonth()]}`;
    if (i === 0) currentBooking.date = dateStr;

    btn.addEventListener("click", () => {
      document.querySelectorAll(".date-btn").forEach(b => b.classList.remove("selected"));
      btn.classList.add("selected");
      currentBooking.date = dateStr;
      goToStep(2);
    });

    DOM.dateRow.appendChild(btn);
  }
}

/* 3. Step 2: Render Cinema List */
function renderCinemas(filterFmt = "all") {
  DOM.cinemaList.innerHTML = "";
  const filtered = CINEMAS.filter(c => filterFmt === "all" || c.formats.includes(filterFmt));

  filtered.forEach(c => {
    const card = document.createElement("div");
    card.className = "cinema-card" + (currentBooking.cinema && currentBooking.cinema.id === c.id ? " selected" : "");
    card.innerHTML = `
      <div>
        <div class="cinema-name">${c.name}</div>
        <div class="cinema-sub">
          <span>📍 ${c.location}</span>
          <span>• ${c.distance}</span>
        </div>
      </div>
      <div style="display:flex; gap:6px;">
        ${c.formats.map(f => `<span class="cinema-badge">${f}</span>`).join("")}
      </div>
    `;

    card.addEventListener("click", () => {
      document.querySelectorAll(".cinema-card").forEach(el => el.classList.remove("selected"));
      card.classList.add("selected");
      currentBooking.cinema = c;
      goToStep(3);
    });

    DOM.cinemaList.appendChild(card);
  });
}

function initCinemaFilters() {
  DOM.formatChips.querySelectorAll(".fmt-chip").forEach(btn => {
    btn.addEventListener("click", () => {
      DOM.formatChips.querySelectorAll(".fmt-chip").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      renderCinemas(btn.dataset.fmt);
    });
  });
}

/* 4. Step 3: Render Showtimings */
function renderShows(period = "all") {
  if (!currentBooking.cinema) return;
  DOM.showCardsGrid.innerHTML = "";

  const shows = currentBooking.cinema.shows.filter(s => period === "all" || s.period === period);

  if (shows.length === 0) {
    DOM.showCardsGrid.innerHTML = `<p style="grid-column: 1/-1; color: var(--text-muted);">No shows scheduled for this period.</p>`;
    return;
  }

  shows.forEach(s => {
    const card = document.createElement("button");
    card.className = "show-card-btn" + (currentBooking.show && currentBooking.show.id === s.id ? " selected" : "");
    card.innerHTML = `
      <span class="show-card-time">${s.time}</span>
      <span class="show-card-fmt">${s.format}</span>
      <span class="show-card-status ${s.status === 'Fast Filling' ? 'fast-filling' : ''}">● ${s.status}</span>
    `;

    card.addEventListener("click", () => {
      document.querySelectorAll(".show-card-btn").forEach(el => el.classList.remove("selected"));
      card.classList.add("selected");
      currentBooking.show = s;
      goToStep(4);
    });

    DOM.showCardsGrid.appendChild(card);
  });
}

function initTimingFilters() {
  DOM.timePeriodTabs.querySelectorAll(".period-tab").forEach(tab => {
    tab.addEventListener("click", () => {
      DOM.timePeriodTabs.querySelectorAll(".period-tab").forEach(t => t.classList.remove("active"));
      tab.classList.add("active");
      renderShows(tab.dataset.period);
    });
  });
}

/* 5. Step 4: Render Seat Map */
function renderSeatMap() {
  if (!currentBooking.show || !currentBooking.cinema) return;

  // Render header details
  DOM.bookingSummaryBar.innerHTML = `
    <div class="summary-chip">Cinema: <strong>${currentBooking.cinema.name}</strong></div>
    <div class="summary-chip">Date: <strong>${currentBooking.date}</strong></div>
    <div class="summary-chip">Show: <strong>${currentBooking.show.time} (${currentBooking.show.format})</strong></div>
  `;

  DOM.seatMapWrap.innerHTML = "";
  const basePrice = currentBooking.show.price;

  SEAT_TIERS.forEach(tier => {
    const tierDiv = document.createElement("div");
    tierDiv.className = "seat-tier";

    const tierPrice = basePrice + tier.priceOffset;
    tierDiv.innerHTML = `
      <div class="tier-header">
        <span>${tier.name}</span>
        <span class="tier-price">₹${tierPrice}</span>
      </div>
    `;

    tier.rows.forEach(r => {
      const rowDiv = document.createElement("div");
      rowDiv.className = "seat-row";

      const rowLabel = document.createElement("div");
      rowLabel.className = "row-id";
      rowLabel.textContent = r;
      rowDiv.appendChild(rowLabel);

      for (let s = 1; s <= tier.seatsPerRow; s++) {
        const seatId = `${r}${s}`;
        const seatBtn = document.createElement("div");
        seatBtn.className = "seat";
        seatBtn.textContent = s;

        // Add aisle gap
        if (s === 4 || s === tier.seatsPerRow - 4) {
          seatBtn.classList.add("gap");
        }

        if (BOOKED_SEATS.has(seatId)) {
          seatBtn.classList.add("booked");
        } else {
          // Check if already selected
          if (currentBooking.selectedSeats.some(item => item.id === seatId)) {
            seatBtn.classList.add("selected");
          }

          seatBtn.addEventListener("click", () => toggleSeat(seatId, tier.name, tierPrice, seatBtn));
        }

        rowDiv.appendChild(seatBtn);
      }

      tierDiv.appendChild(rowDiv);
    });

    DOM.seatMapWrap.appendChild(tierDiv);
  });

  updateTotal();
}

function toggleSeat(id, tier, price, element) {
  const existingIdx = currentBooking.selectedSeats.findIndex(s => s.id === id);

  if (existingIdx > -1) {
    // Deselect
    currentBooking.selectedSeats.splice(existingIdx, 1);
    element.classList.remove("selected");
  } else {
    // Check ticket limit
    if (currentBooking.selectedSeats.length >= currentBooking.ticketQuota) {
      alert(`You can only choose ${currentBooking.ticketQuota} seat(s). Increase ticket count below or deselect one!`);
      return;
    }
    currentBooking.selectedSeats.push({ id, tier, price });
    element.classList.add("selected");
  }

  updateTotal();
}

function updateTotal() {
  const count = currentBooking.selectedSeats.length;
  const total = currentBooking.selectedSeats.reduce((acc, curr) => acc + curr.price, 0);

  DOM.totalAmount.textContent = `₹${total}`;

  if (count > 0) {
    DOM.bottomBar.classList.remove("hidden");
    DOM.bottomSeatsLabel.textContent = `${count} Seat(s) selected: ${currentBooking.selectedSeats.map(s => s.id).join(", ")}`;
    DOM.bottomMovieLabel.textContent = `${currentBooking.movie.title} • ${currentBooking.cinema.name}`;
    DOM.bottomTotal.textContent = `₹${total}`;
  } else {
    DOM.bottomBar.classList.add("hidden");
  }
}

/* 6. Step Controller */
function goToStep(stepNum) {
  // Update indicator UI
  for (let i = 1; i <= 4; i++) {
    const indicator = document.getElementById(`step-indicator-${i}`);
    const line = document.getElementById(`line-${i}`);

    if (i < stepNum) {
      indicator.className = "step completed";
      if (line) line.className = "step-line completed";
    } else if (i === stepNum) {
      indicator.className = "step active";
      if (line) line.className = "step-line";
    } else {
      indicator.className = "step";
      if (line) line.className = "step-line";
    }
  }

  // Show target container
  for (let i = 1; i <= 4; i++) {
    const stepEl = document.getElementById(`step${i}`);
    if (i <= stepNum) {
      stepEl.classList.remove("hidden");
    } else {
      stepEl.classList.add("hidden");
    }
  }

  // Specific triggers
  if (stepNum === 2) renderCinemas();
  if (stepNum === 3) renderShows();
  if (stepNum === 4) renderSeatMap();

  // Update Breadcrumbs
  updateBreadcrumb();

  // Scroll to active section smoothly
  const targetEl = document.getElementById(`step${stepNum}`);
  if (targetEl) {
    targetEl.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

function updateBreadcrumb() {
  const parts = [];
  if (currentBooking.date) parts.push(currentBooking.date);
  if (currentBooking.cinema) parts.push(currentBooking.cinema.name);
  if (currentBooking.show) parts.push(currentBooking.show.time);
  DOM.barCrumb.innerHTML = parts.join(" &nbsp;›&nbsp; ");
}

/* Stepper handlers */
function initTicketStepper() {
  DOM.increaseTickets.addEventListener("click", () => {
    if (currentBooking.ticketQuota < 10) {
      currentBooking.ticketQuota++;
      DOM.ticketCount.textContent = currentBooking.ticketQuota;
    }
  });

  DOM.decreaseTickets.addEventListener("click", () => {
    if (currentBooking.ticketQuota > 1) {
      if (currentBooking.selectedSeats.length > currentBooking.ticketQuota - 1) {
        alert("Please deselect a seat before lowering your ticket count.");
        return;
      }
      currentBooking.ticketQuota--;
      DOM.ticketCount.textContent = currentBooking.ticketQuota;
    }
  });

  DOM.proceedBtn.addEventListener("click", () => {
    alert(`🎉 Booking Confirmed!\n\nMovie: ${currentBooking.movie.title}\nCinema: ${currentBooking.cinema.name}\nShowtime: ${currentBooking.show.time}\nSeats: ${currentBooking.selectedSeats.map(s => s.id).join(", ")}\nTotal: ${DOM.bottomTotal.textContent}\n\nProceeding to payment gateway...`);
  });
}

/* Wire Progress indicators */
function initProgressClicks() {
  for (let i = 1; i <= 4; i++) {
    document.getElementById(`step-indicator-${i}`).addEventListener("click", () => {
      // Allowed if previous data is available
      if (i === 1) goToStep(1);
      if (i === 2 && currentBooking.date) goToStep(2);
      if (i === 3 && currentBooking.cinema) goToStep(3);
      if (i === 4 && currentBooking.show) goToStep(4);
    });
  }
}

/* Lifecycle Boot */
document.addEventListener("DOMContentLoaded", () => {
  initMovie();
  initDates();
  initCinemaFilters();
  initTimingFilters();
  initTicketStepper();
  initProgressClicks();

  // Default to step 1
  goToStep(1);
});