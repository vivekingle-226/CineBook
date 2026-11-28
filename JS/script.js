/* 
   🎬 CineBook — Main JavaScript
   File: js/main.js
   Description: All interactivity for the Home Page:
     - City Selector Popup
     - Hero Banner Auto-Slider
     - Movie Cards (Now Showing + Coming Soon)
     - Genre Filter Tabs
     - Navbar Scroll Behaviour
     - Hamburger Mobile Menu
    */

"use strict";

/* 
    DATA — Movie & City Data
   In a real app this would come from an API fetch call.
   Here we use hardcoded data to simulate the backend response.
    */

/** @type {string[]} List of cities to show in the city popup */
const CITIES = [
  { name: "Mumbai", icon: "🌆" },
  { name: "Delhi", icon: "🏛️" },
  { name: "Bangalore", icon: "🌿" },
  { name: "Hyderabad", icon: "🕌" },
  { name: "Chennai", icon: "🌊" },
  { name: "Kolkata", icon: "🌉" },
  { name: "Pune", icon: "🏙️" },
  { name: "Ahmedabad", icon: "🏗️" },
  { name: "Jaipur", icon: "🏯" },
  { name: "Surat", icon: "💎" },
  { name: "Lucknow", icon: "🕌" },
  { name: "Chandigarh", icon: "🌳" },
];

/**
 * @typedef  {Object} Movie
 * @property {number} id
 * @property {string} title
 * @property {string} genre       — displayed as badge & filter key
 * @property {string} rating      — e.g. "8.5"
 * @property {string} duration    — e.g. "2h 30m"
 * @property {string} poster      — URL to poster image
 * @property {string} banner      — URL to wide hero banner image
 * @property {string} desc        — Short description for hero
 * @property {string} language
 */

/** @type {Movie[]} Now Showing movies */
const NOW_SHOWING = [
  {
    id: 1,
    title: "Kalki 2898 AD",
    genre: "action",
    rating: "8.5",
    duration: "3h 1m",
    poster: "https://image.tmdb.org/t/p/original/xOMo8BRK7PfcJv9JCnx7s5hj0PX.jpg",
    banner: "https://image.tmdb.org/t/p/original/xOMo8BRK7PfcJv9JCnx7s5hj0PX.jpg",
    desc: "In a futuristic dystopia, an ancient warrior rises to protect the last hope of humanity against a tyrannical ruler.",
    language: "Telugu",
  },
  {
    id: 11,
    title: "Ramayana: Part 1",
    genre: "mythology",
    rating: "8.9",
    duration: "2h 20m",
    poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSAPErsbVhkL_HQqsCxViuhG7mAocyqBb5GlwIZdj1Rbg&s=10",
    banner: "https://media.assettype.com/freepressjournal/2026-09-28/mfa0u8vb/Ramayana-Part-1-Release-Date.jpg",
    desc: "An ancient epic follows a young prince and princess whose marriage and subsequent exile mark the beginning of a legendary journey. Their story of love, duty and destiny sets the stage for greater challenges ahead.",
    language: "Hindi",
  },
  {
    id: 12,
    title: "dhrushyam the conclusion",
    genre: "crime",
    rating: "8.0",
    duration: "3h 20m",
    poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQrqdIR4VKTB-_acjujHN-AIaRGaM9NQjgLg2Ilurh7JJZytPw1dueupKk&s=10",
    banner: "https://www.bollywoodhungama.com/wp-content/uploads/2025/02/Drishyam-banner.jpeg",
    desc: "Drishyam: The Conclusion is a 2026 Hindi-language crime thriller directed by Abhishek Pathak and starring Ajay Devgn as Vijay Salgaonka.",
    language: "Telugu",
  },
  {
    id: 4,
    title: "The Batman",
    genre: "thriller",
    rating: "7.8",
    duration: "2h 56m",
    poster: "https://image.tmdb.org/t/p/w500/74xTEgt7R36Fpooo50r9T25onhq.jpg",
    banner: "https://image.tmdb.org/t/p/original/5P8SmMzSNYikXpxil6BYzJ16611.jpg",
    desc: "Gotham City's descent into crime forces the Dark Knight to unravel the city's greatest corruption with his razor-sharp detective mind.",
    language: "English",
  },
  {
    id: 5,
    title: "Animal",
    genre: "drama",
    rating: "7.2",
    duration: "3h 21m",
    poster: "https://image.tmdb.org/t/p/w500/oaGvjB0DvdhXhOAuADfHb261ZHa.jpg",
    banner: "https://image.tmdb.org/t/p/original/t3nkRMuH2OtXAkmFPZFqEOtABDq.jpg",
    desc: "A son's obsessive love for his father turns into a path of violence, revenge, and destruction that reshapes his entire world.",
    language: "Hindi",
  },
  {
    id: 6,
    title: "Jawan",
    genre: "action",
    rating: "7.0",
    duration: "2h 49m",
    poster: "https://image.tmdb.org/t/p/w500/cIFVAdCdoiK40oc8gRfpjnrZ8Nk.jpg",
    banner: "https://image.tmdb.org/t/p/original/xM3bKNdgBekXfxnOaJTiNFQoiMa.jpg",
    desc: "A man is driven by a personal vendetta to dismantle a vicious cycle of crime, while simultaneously evading a determined cop.",
    language: "Hindi",
  },
  {
    id: 7,
    title: "Leo",
    genre: "thriller",
    rating: "7.4",
    duration: "2h 44m",
    poster: "https://image.tmdb.org/t/p/w500/5tWhWdCz5G2f4mBPnhvRKqJUMnT.jpg",
    banner: "https://image.tmdb.org/t/p/original/t5zCBSB5xMDKcDqe91qahCOUYVV.jpg",
    desc: "A mild-mannered café owner's mysterious past catches up with him as gangsters arrive at his doorstep in a Himalayan village.",
    language: "Tamil",
  },
  {
    id: 8,
    title: "Article 370",
    genre: "drama",
    rating: "8.3",
    duration: "2h 20m",
    poster: "https://image.tmdb.org/t/p/w500/vBZ0qvaRxqEfh3GuJhnEZerv2j7.jpg",
    banner: "https://image.tmdb.org/t/p/original/jBvwG4EYB4bKBfUNEo0V1EWVJQ5.jpg",
    desc: "A gripping political drama about the intelligence operation that led to the historic abrogation of Article 370 in Jammu & Kashmir.",
    language: "Hindi",
  },
  {
    id: 9,
    title: "Mufasa",
    genre: "comedy",
    rating: "7.1",
    duration: "1h 58m",
    poster: "https://image.tmdb.org/t/p/w500/1E5baAaEse26fej7uHcjOgEE2t2.jpg",
    banner: "https://image.tmdb.org/t/p/original/xOMo8BRK7PfcJv9JCnx7s5hj0PX.jpg",
    desc: "The untold story of an orphaned lion cub who would eventually become the great king — Mufasa, father of Simba.",
    language: "English",
  },
  {
    id: 10,
    title: "Fighter",
    genre: "action",
    rating: "6.9",
    duration: "2h 46m",
    poster: "https://image.tmdb.org/t/p/w500/bJFSajkFVWGMAbNtDCMhUKkjfr5.jpg",
    banner: "https://image.tmdb.org/t/p/original/6KErczPBROKmZ1mHJGVxFfGMg0A.jpg",
    desc: "India's top Air Force pilot joins an elite unit to take on a terrorist threat that challenges the entire nation.",
    language: "Hindi",
  },
];

/** @type {Movie[]} Coming Soon movies */
const COMING_SOON = [
  {
    id: 101,
    title: "Chhaava",
    genre: "drama",
    rating: "N/A",
    duration: "2h 40m",
    releaseDate: "14 Feb 2026",
    poster: "https://image.tmdb.org/t/p/w500/74xTEgt7R36Fpooo50r9T25onhq.jpg",
    desc: "The epic saga of Chhatrapati Sambhaji Maharaj, the fierce Maratha warrior king.",
    language: "Hindi",
  },
  {
    id: 102,
    title: "Singham Returns 2",
    genre: "action",
    rating: "N/A",
    duration: "TBA",
    releaseDate: "15 Aug 2026",
    poster: "https://image.tmdb.org/t/p/w500/5tWhWdCz5G2f4mBPnhvRKqJUMnT.jpg",
    desc: "India's toughest cop is back for a new mission against the country's most dangerous syndicate.",
    language: "Hindi",
  },
  {
    id: 103,
    title: "Dhoom 4",
    genre: "thriller",
    rating: "N/A",
    duration: "TBA",
    releaseDate: "25 Dec 2026",
    poster: "https://image.tmdb.org/t/p/w500/oaGvjB0DvdhXhOAuADfHb261ZHa.jpg",
    desc: "The legendary franchise roars back with a brand-new villain and the most daring heist in history.",
    language: "Hindi",
  },
  {
    id: 104,
    title: "RRR 2",
    genre: "action",
    rating: "N/A",
    duration: "TBA",
    releaseDate: "2027",
    poster: "https://image.tmdb.org/t/p/w500/cIFVAdCdoiK40oc8gRfpjnrZ8Nk.jpg",
    desc: "The epic return of the most celebrated Indian film — a new chapter of fire and fury begins.",
    language: "Telugu",
  },
  {
    id: 105,
    title: "War 2",
    genre: "action",
    rating: "N/A",
    duration: "TBA",
    releaseDate: "May 2026",
    poster: "https://image.tmdb.org/t/p/w500/1E5baAaEse26fej7uHcjOgEE2t2.jpg",
    desc: "Two of India's most elite operatives clash in a deadly cat-and-mouse battle across the globe.",
    language: "Hindi",
  },
];

/** @type {string[]} IDs of movies where "Notify Me" was clicked */
const notifiedMovies = new Set();


/* 
   🎯 DOM ELEMENTS — Cache all elements we'll use
    */
const DOM = {
  // Navbar
  navbar: document.getElementById("navbar"),
  hamburger: document.getElementById("hamburger"),
  mobileMenu: document.getElementById("mobileMenu"),
  mobileCityBtn: document.getElementById("mobileCityBtn"),

  // City Popup
  cityBtn: document.getElementById("cityBtn"),
  cityName: document.getElementById("cityName"),
  cityOverlay: document.getElementById("cityOverlay"),
  cityClose: document.getElementById("cityClose"),
  citySearchInput: document.getElementById("citySearchInput"),
  cityGrid: document.getElementById("cityGrid"),

  // Hero Slider
  heroTrack: document.getElementById("heroTrack"),
  heroPrev: document.getElementById("heroPrev"),
  heroNext: document.getElementById("heroNext"),
  heroDots: document.getElementById("heroDots"),

  // Movie Grids
  nowShowingGrid: document.getElementById("nowShowingGrid"),
  comingSoonGrid: document.getElementById("comingSoonGrid"),
  nowShowingSeeAll: document.getElementById("nowShowingSeeAll"),
};


/* 
    MODULE 1: NAVBAR SCROLL BEHAVIOUR
   Adds a background shadow when user scrolls down
   */
function initNavbarScroll() {
  const handleScroll = () => {
    // If scrolled more than 60px, add .scrolled class for heavier shadow
    if (window.scrollY > 60) {
      DOM.navbar.style.boxShadow = "0 4px 30px rgba(0,0,0,0.8)";
    } else {
      DOM.navbar.style.boxShadow = "0 2px 20px rgba(0,0,0,0.5)";
    }
  };

  window.addEventListener("scroll", handleScroll, { passive: true });
}


/* 
   MODULE 2: HAMBURGER MOBILE MENU TOGGLE
    */
function initHamburger() {
  DOM.hamburger.addEventListener("click", () => {
    // Toggle hamburger icon animation (3 lines → X)
    DOM.hamburger.classList.toggle("open");
    // Toggle mobile menu visibility
    DOM.mobileMenu.classList.toggle("open");
  });

  // Mobile city button opens the same city popup
  DOM.mobileCityBtn.addEventListener("click", () => {
    openCityPopup();
  });
}


/*
   📌 MODULE 3: CITY SELECTOR POPUP
   */

/** Renders city chips into the city grid */
function renderCityGrid(cities) {
  DOM.cityGrid.innerHTML = ""; // Clear existing chips

  if (cities.length === 0) {
    DOM.cityGrid.innerHTML = `<p style="color:var(--text-muted);font-size:0.85rem;grid-column:1/-1;padding:10px 0">No cities found.</p>`;
    return;
  }

  cities.forEach((city) => {
    const chip = document.createElement("button");
    chip.className = "city-chip";
    chip.setAttribute("data-city", city.name);
    chip.innerHTML = `
      <span class="city-chip-icon">${city.icon}</span>
      <span>${city.name}</span>
    `;

    // Highlight already selected city
    if (DOM.cityName.textContent === city.name) {
      chip.classList.add("selected");
    }

    chip.addEventListener("click", () => selectCity(city.name));
    DOM.cityGrid.appendChild(chip);
  });
}

/** Opens the city popup overlay */
function openCityPopup() {
  DOM.cityOverlay.classList.add("active");
  DOM.cityBtn.classList.add("active");
  DOM.citySearchInput.value = "";
  renderCityGrid(CITIES);
  // Focus search after short delay (animation)
  setTimeout(() => DOM.citySearchInput.focus(), 150);
  // Prevent background scroll
  document.body.style.overflow = "hidden";
}

/** Closes the city popup overlay */
function closeCityPopup() {
  DOM.cityOverlay.classList.remove("active");
  DOM.cityBtn.classList.remove("active");
  document.body.style.overflow = "";
}

/** Handles city selection — updates navbar label */
function selectCity(cityName) {
  DOM.cityName.textContent = cityName;
  DOM.mobileCityBtn.textContent = `📍 ${cityName}`;
  closeCityPopup();

  // Optional: show a brief confirmation (console log here, in production: toast notification)
  console.log(`City selected: ${cityName}`);
}

/** Initialises all city popup event listeners */
function initCityPopup() {
  // Open popup
  DOM.cityBtn.addEventListener("click", openCityPopup);

  // Close popup via close button
  DOM.cityClose.addEventListener("click", closeCityPopup);

  // Close popup when clicking the dark overlay background
  DOM.cityOverlay.addEventListener("click", (e) => {
    if (e.target === DOM.cityOverlay) closeCityPopup();
  });

  // Close popup on Escape key
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeCityPopup();
  });

  // Live-filter cities as user types in city search
  DOM.citySearchInput.addEventListener("input", () => {
    const query = DOM.citySearchInput.value.toLowerCase().trim();
    const filtered = CITIES.filter((c) =>
      c.name.toLowerCase().includes(query)
    );
    renderCityGrid(filtered);
  });
}


/* 
   📌 MODULE 4: HERO BANNER SLIDER
   Auto-slides every 4 seconds | Manual prev/next | Dot nav
   */

/** Current slide index */
let heroIndex = 0;

/** Total number of slides (now showing first 5) */
const HERO_MOVIES = NOW_SHOWING.slice(0, 5);

/** Auto-play interval reference (so we can pause/clear it) */
let heroAutoPlay;

/**
 * Builds and injects all hero slides into DOM
 * Uses movie data for realistic content
 */
function buildHeroSlides() {
  // Build slide HTML for each movie
  DOM.heroTrack.innerHTML = HERO_MOVIES.map((movie) => `
    <div class="hero-slide" style="background-image: url('${movie.banner}');">
      <div class="hero-content">
        <span class="hero-badge">🎬 Featured</span>
        <h1 class="hero-title">${movie.title}</h1>
        <div class="hero-meta">
          <span class="hero-rating">⭐ ${movie.rating}</span>
          <span class="hero-genre">${capitalise(movie.genre)}</span>
          <span class="hero-duration">⏱ ${movie.duration}</span>
          <span class="hero-genre">${movie.language}</span>
        </div>
        <p class="hero-desc">${movie.desc}</p>
        <div class="hero-actions">
          <button class="btn-primary" onclick="alert('Trailer coming soon!')">▶ Watch Trailer</button>
          <button class="btn-ghost" onclick="bookMovie(${movie.id})">🎟 Book Now</button>
        </div>
      </div>
    </div>
  `).join("");

  // Build dot indicators
  DOM.heroDots.innerHTML = HERO_MOVIES.map((_, i) => `
    <span class="hero-dot ${i === 0 ? "active" : ""}" data-index="${i}"></span>
  `).join("");

  // Add click event to each dot
  DOM.heroDots.querySelectorAll(".hero-dot").forEach((dot) => {
    dot.addEventListener("click", () => {
      goToSlide(parseInt(dot.dataset.index));
      resetAutoPlay();
    });
  });
}

/**
 * Moves the slider to the given index
 * @param {number} index — target slide index
 */
function goToSlide(index) {
  // Clamp index within bounds
  heroIndex = (index + HERO_MOVIES.length) % HERO_MOVIES.length;

  // Move the track using CSS transform
  DOM.heroTrack.style.transform = `translateX(-${heroIndex * 100}%)`;

  // Update active dot
  DOM.heroDots.querySelectorAll(".hero-dot").forEach((dot, i) => {
    dot.classList.toggle("active", i === heroIndex);
  });
}

/** Advances to the next slide */
function nextSlide() {
  goToSlide(heroIndex + 1);
}

/** Goes to the previous slide */
function prevSlide() {
  goToSlide(heroIndex - 1);
}

/** Starts the auto-play interval (4 seconds) */
function startAutoPlay() {
  heroAutoPlay = setInterval(nextSlide, 4000);
}

/** Clears and restarts auto-play (called when user clicks manually) */
function resetAutoPlay() {
  clearInterval(heroAutoPlay);
  startAutoPlay();
}

/** Wires up all hero slider controls */
function initHeroSlider() {
  buildHeroSlides();

  // Arrow buttons
  DOM.heroNext.addEventListener("click", () => { nextSlide(); resetAutoPlay(); });
  DOM.heroPrev.addEventListener("click", () => { prevSlide(); resetAutoPlay(); });

  // Pause auto-play when mouse is over hero
  document.getElementById("hero").addEventListener("mouseenter", () => {
    clearInterval(heroAutoPlay);
  });
  document.getElementById("hero").addEventListener("mouseleave", () => {
    startAutoPlay();
  });

  // Start auto-play
  startAutoPlay();
}


/* 
    MODULE 5: MOVIE CARDS RENDERING
   Renders Now Showing and Coming Soon card grids
    */

/**
 * Creates a "Now Showing" movie card HTML string
 * @param {Movie} movie
 * @returns {string} HTML string
 */
function createNowShowingCard(movie) {
  return `
    <div class="movie-card" data-genre="${movie.genre}" data-id="${movie.id}">

      <!-- Poster -->
      <div class="card-poster">
        <img
          src="${movie.poster}"
          alt="${movie.title} poster"
          loading="lazy"
          onerror="this.src='https://via.placeholder.com/300x450/1a1a1a/666666?text=No+Image'"
        />
        <!-- Rating badge (top right) -->
        <span class="card-rating-badge">⭐ ${movie.rating}</span>
        <!-- Genre badge (top left) -->
        <span class="card-genre-badge">${capitalise(movie.genre)}</span>
        <!-- Hover overlay with quick Book button -->
        <div class="card-overlay">
          <button class="overlay-btn" onclick="bookMovie(${movie.id})">🎟 Book Now</button>
        </div>
      </div>

      <!-- Card Info -->
      <div class="card-info">
        <h3 class="card-title" title="${movie.title}">${movie.title}</h3>
        <div class="card-meta">
          <span class="card-rating">⭐ ${movie.rating}</span>
          <span class="card-duration">${movie.duration}</span>
        </div>
        <button class="card-book-btn" onclick="bookMovie(${movie.id})">Book Now</button>
      </div>

    </div>
  `;
}

/**
 * Creates a "Coming Soon" movie card HTML string
 * @param {Movie} movie
 * @returns {string} HTML string
 */
function createComingSoonCard(movie) {
  return `
    <div class="movie-card coming-soon" data-id="${movie.id}">

      <!-- Poster -->
      <div class="card-poster">
        <img
          src="${movie.poster}"
          alt="${movie.title} poster"
          loading="lazy"
          onerror="this.src='https://via.placeholder.com/300x450/1a1a1a/666666?text=No+Image'"
        />
        <!-- Genre badge -->
        <span class="card-genre-badge">${capitalise(movie.genre)}</span>
        <!-- Release date strip (bottom of poster) -->
        <div class="card-release-badge">🗓 ${movie.releaseDate}</div>
      </div>

      <!-- Card Info -->
      <div class="card-info">
        <h3 class="card-title" title="${movie.title}">${movie.title}</h3>
        <div class="card-meta">
          <span class="card-duration" style="color:var(--text-muted)">Coming Soon</span>
          <span class="card-duration">${movie.duration}</span>
        </div>
        <!-- Notify Me Button -->
        <button
          class="card-notify-btn"
          id="notify-${movie.id}"
          onclick="notifyMe(${movie.id}, this)"
        >🔔 Notify Me</button>
      </div>

    </div>
  `;
}

/** Renders the Now Showing grid with given movie array */
function renderNowShowing(movies) {
  DOM.nowShowingGrid.innerHTML = movies.map(createNowShowingCard).join("");
}

let nowShowingExpanded = false;
let activeNowShowingGenre = "all";

/** Updates the limited Now Showing grid and See All link */
function updateNowShowingGrid() {
  const movies = activeNowShowingGenre === "all"
    ? NOW_SHOWING
    : NOW_SHOWING.filter((movie) => movie.genre === activeNowShowingGenre);

  const visibleMovies = nowShowingExpanded ? movies : movies.slice(0, 5);
  renderNowShowing(visibleMovies);

  if (movies.length <= 5) {
    DOM.nowShowingSeeAll.style.display = "none";
  } else {
    DOM.nowShowingSeeAll.style.display = "";
    DOM.nowShowingSeeAll.textContent = nowShowingExpanded ? "Show Less ↑" : "See All →";
  }

  if (visibleMovies.length === 0) {
    DOM.nowShowingGrid.innerHTML = `
      <div style="grid-column:1/-1;text-align:center;padding:40px;color:var(--text-muted)">
        <div style="font-size:2.5rem;margin-bottom:12px">🎬</div>
        <p style="font-size:0.95rem">No movies in this genre right now.</p>
      </div>
    `;
  }
}

/** Initialises the Now Showing See All/Show Less link */
function initNowShowingSeeAll() {
  DOM.nowShowingSeeAll.addEventListener("click", (event) => {
    event.preventDefault();
    nowShowingExpanded = !nowShowingExpanded;
    updateNowShowingGrid();
  });
}

/** Renders the Coming Soon grid */
function renderComingSoon() {
  DOM.comingSoonGrid.innerHTML = COMING_SOON.map(createComingSoonCard).join("");
}

/** Initialises all movie grids */
function initMovieGrids() {
  updateNowShowingGrid();
  renderComingSoon();
}


/* 
   📌 MODULE 6: GENRE FILTER TABS
   Filters the Now Showing grid by genre
    */
function initGenreTabs() {
  const tabs = document.querySelectorAll(".genre-tab");

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      // Remove active from all tabs
      tabs.forEach((t) => t.classList.remove("active"));
      // Set clicked tab as active
      tab.classList.add("active");

      const genre = tab.dataset.genre;
      activeNowShowingGenre = genre;
      nowShowingExpanded = false;

      if (genre === "all") {
        // Show the first five movies
        updateNowShowingGrid();
      } else {
        updateNowShowingGrid();
      }
    });
  });
}


/*
    MODULE 7: ACTION HANDLERS
   Handlers for Book Now and Notify Me buttons
    */

/**
 * Handles "Book Now" button click
 * Opens the movie details page for booking.
 * @param {number} movieId
 */
function bookMovie(movieId) {
  const movie = NOW_SHOWING.find((m) => m.id === movieId);
  if (!movie) return;

  window.location.href = `movie-details.html?id=${encodeURIComponent(movie.id)}`;
}

/**
 * Handles "Notify Me" button click on Coming Soon cards
 * Toggles between notified and not-notified state
 * @param {number} movieId
 * @param {HTMLButtonElement} btn
 */
function notifyMe(movieId, btn) {
  if (notifiedMovies.has(movieId)) {
    // Already notified — allow cancel
    notifiedMovies.delete(movieId);
    btn.textContent = "🔔 Notify Me";
    btn.classList.remove("notified");
  } else {
    // Set as notified
    notifiedMovies.add(movieId);
    btn.textContent = "✅ Notified!";
    btn.classList.add("notified");
  }
}


/* 
    MODULE 8: UTILITY HELPERS
    */

/**
 * Capitalises the first letter of a string
 * @param {string} str
 * @returns {string}
 */
function capitalise(str) {
  if (!str) return "";
  return str.charAt(0).toUpperCase() + str.slice(1);
}


/* 
   INIT — Run everything when DOM is ready
   */
document.addEventListener("DOMContentLoaded", () => {
  console.log("🎬 CineBook initialised");

  initNavbarScroll();   // Module 1: Navbar scroll shadow
  initHamburger();      // Module 2: Mobile hamburger menu
  initCityPopup();      // Module 3: City selector popup
  initHeroSlider();     // Module 4: Hero auto-slider
  initMovieGrids();     // Module 5: Render movie cards
  initNowShowingSeeAll();
  initGenreTabs();      // Module 6: Genre filter tabs
});
/* ===== AUTH MODAL ===== */
const AUTH = {
  overlay: document.getElementById("authOverlay"),
  close: document.getElementById("authClose"),
  tabLogin: document.getElementById("tabLogin"),
  tabSignup: document.getElementById("tabSignup"),
  tabsWrap: document.querySelector(".auth-tabs"),
  loginForm: document.getElementById("loginForm"),
  signupForm: document.getElementById("signupForm"),
  successScreen: document.getElementById("authSuccess"),
  successTitle: document.getElementById("successTitle"),
  successMsg: document.getElementById("successMsg"),
  loginEmail: document.getElementById("loginEmail"),
  loginPass: document.getElementById("loginPass"),
  loginEmailErr: document.getElementById("loginEmailErr"),
  loginPassErr: document.getElementById("loginPassErr"),
  loginSubmit: document.getElementById("loginSubmit"),
  signupName: document.getElementById("signupName"),
  signupEmail: document.getElementById("signupEmail"),
  signupPhone: document.getElementById("signupPhone"),
  signupPass: document.getElementById("signupPass"),
  signupConfirm: document.getElementById("signupConfirm"),
  signupTerms: document.getElementById("signupTerms"),
  signupNameErr: document.getElementById("signupNameErr"),
  signupEmailErr: document.getElementById("signupEmailErr"),
  signupPhoneErr: document.getElementById("signupPhoneErr"),
  signupPassErr: document.getElementById("signupPassErr"),
  signupConfirmErr: document.getElementById("signupConfirmErr"),
  signupTermsErr: document.getElementById("signupTermsErr"),
  signupSubmit: document.getElementById("signupSubmit"),
  passStrength: document.getElementById("passStrength"),
  passStrengthLabel: document.getElementById("passStrengthLabel"),
};

function openAuthModal(tab = "login") {
  AUTH.overlay.classList.add("active");
  document.body.style.overflow = "hidden";
  switchTab(tab);
  AUTH.successScreen.classList.remove("show");
}
function closeAuthModal() {
  AUTH.overlay.classList.remove("active");
  document.body.style.overflow = "";
  setTimeout(() => {
    [AUTH.loginForm, AUTH.signupForm].forEach(f => f.reset());
    clearErrors();
    updateStrength("");
  }, 300);
}
function switchTab(tab) {
  AUTH.tabLogin.classList.toggle("active", tab === "login");
  AUTH.tabSignup.classList.toggle("active", tab === "signup");
  AUTH.tabsWrap.classList.toggle("signup-active", tab === "signup");
  AUTH.loginForm.classList.toggle("active", tab === "login");
  AUTH.signupForm.classList.toggle("active", tab === "signup");
  AUTH.successScreen.classList.remove("show");
  clearErrors();
}
function clearErrors() {
  document.querySelectorAll(".auth-error").forEach(e => e.textContent = "");
  document.querySelectorAll(".auth-field").forEach(f => f.classList.remove("invalid", "valid"));
}
function setField(fieldId, errEl, msg) {
  const field = document.getElementById(fieldId);
  if (!field || !errEl) return;
  if (msg) {
    errEl.textContent = msg;
    field.classList.add("invalid"); field.classList.remove("valid");
  } else {
    errEl.textContent = "";
    field.classList.remove("invalid"); field.classList.add("valid");
  }
}
const isEmail = v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim());
const isPhone = v => /^[6-9]\d{9}$/.test(v.trim());

function validateLogin() {
  let ok = true;
  const e = AUTH.loginEmail.value, p = AUTH.loginPass.value;
  if (!e.trim()) { setField("loginEmailField", AUTH.loginEmailErr, "Email is required."); ok = false; }
  else if (!isEmail(e)) { setField("loginEmailField", AUTH.loginEmailErr, "Enter a valid email."); ok = false; }
  else setField("loginEmailField", AUTH.loginEmailErr, "");

  if (!p) { setField("loginPassField", AUTH.loginPassErr, "Password is required."); ok = false; }
  else if (p.length < 6) { setField("loginPassField", AUTH.loginPassErr, "Min. 6 characters."); ok = false; }
  else setField("loginPassField", AUTH.loginPassErr, "");
  return ok;
}
function validateSignup() {
  let ok = true;
  const n = AUTH.signupName.value, e = AUTH.signupEmail.value,
    ph = AUTH.signupPhone.value, p = AUTH.signupPass.value, c = AUTH.signupConfirm.value;

  if (!n.trim()) { setField("signupNameField", AUTH.signupNameErr, "Name is required."); ok = false; }
  else setField("signupNameField", AUTH.signupNameErr, "");
  if (!e.trim()) { setField("signupEmailField", AUTH.signupEmailErr, "Email is required."); ok = false; }
  else if (!isEmail(e)) { setField("signupEmailField", AUTH.signupEmailErr, "Enter a valid email."); ok = false; }
  else setField("signupEmailField", AUTH.signupEmailErr, "");
  if (!ph.trim()) { setField("signupPhoneField", AUTH.signupPhoneErr, "Mobile number required."); ok = false; }
  else if (!isPhone(ph)) { setField("signupPhoneField", AUTH.signupPhoneErr, "Enter valid 10-digit no."); ok = false; }
  else setField("signupPhoneField", AUTH.signupPhoneErr, "");
  if (!p) { setField("signupPassField", AUTH.signupPassErr, "Password is required."); ok = false; }
  else if (p.length < 8) { setField("signupPassField", AUTH.signupPassErr, "Min. 8 characters."); ok = false; }
  else setField("signupPassField", AUTH.signupPassErr, "");
  if (!c) { setField("signupConfirmField", AUTH.signupConfirmErr, "Please confirm password."); ok = false; }
  else if (c !== p) { setField("signupConfirmField", AUTH.signupConfirmErr, "Passwords do not match."); ok = false; }
  else setField("signupConfirmField", AUTH.signupConfirmErr, "");
  if (!AUTH.signupTerms.checked) { document.getElementById("signupTermsErr").textContent = "You must agree to terms."; ok = false; }
  else document.getElementById("signupTermsErr").textContent = "";
  return ok;
}
function updateStrength(pass) {
  if (!pass) { AUTH.passStrength.className = "pass-strength"; AUTH.passStrengthLabel.textContent = ""; return; }
  let s = 0;
  if (pass.length >= 8) s++;
  if (/[A-Z]/.test(pass)) s++;
  if (/[0-9]/.test(pass)) s++;
  if (/[^A-Za-z0-9]/.test(pass)) s++;
  const levels = ["", "strength-weak", "strength-fair", "strength-fair", "strength-strong"];
  const labels = ["", "Weak", "Fair", "Fair", "Strong 💪"];
  AUTH.passStrength.className = "pass-strength " + levels[s];
  AUTH.passStrengthLabel.textContent = labels[s];
}
function fakeSubmit(btn, cb) {
  btn.classList.add("loading"); btn.disabled = true;
  setTimeout(() => { btn.classList.remove("loading"); btn.disabled = false; cb(); }, 1500);
}
function showSuccess(title, msg) {
  AUTH.loginForm.classList.remove("active");
  AUTH.signupForm.classList.remove("active");
  AUTH.successTitle.textContent = title;
  AUTH.successMsg.textContent = msg;
  AUTH.successScreen.classList.add("show");
  setTimeout(closeAuthModal, 2500);
}

function initAuthModal() {
  // Open modal from navbar buttons
  document.querySelectorAll("[data-open='login']").forEach(b => b.addEventListener("click", () => openAuthModal("login")));
  document.querySelectorAll("[data-open='signup']").forEach(b => b.addEventListener("click", () => openAuthModal("signup")));

  // Close
  AUTH.close.addEventListener("click", closeAuthModal);
  AUTH.overlay.addEventListener("click", e => { if (e.target === AUTH.overlay) closeAuthModal(); });
  document.addEventListener("keydown", e => { if (e.key === "Escape") closeAuthModal(); });

  // Tab switch
  AUTH.tabLogin.addEventListener("click", () => switchTab("login"));
  AUTH.tabSignup.addEventListener("click", () => switchTab("signup"));
  document.querySelectorAll(".auth-switch-btn").forEach(b => b.addEventListener("click", () => switchTab(b.dataset.switch)));

  // Password strength
  AUTH.signupPass.addEventListener("input", () => updateStrength(AUTH.signupPass.value));

  // Phone — digits only
  AUTH.signupPhone.addEventListener("input", () => {
    AUTH.signupPhone.value = AUTH.signupPhone.value.replace(/\D/g, "").slice(0, 10);
  });

  // Show/hide password
  document.querySelectorAll(".toggle-pass").forEach(btn => {
    btn.addEventListener("click", () => {
      const inp = document.getElementById(btn.dataset.target);
      inp.type = inp.type === "password" ? "text" : "password";
      btn.textContent = inp.type === "password" ? "👁" : "🙈";
    });
  });

  // Login submit
  AUTH.loginForm.addEventListener("submit", e => {
    e.preventDefault();
    if (!validateLogin()) return;
    fakeSubmit(AUTH.loginSubmit, () =>
      showSuccess("Welcome back! 🎬", `Logged in as ${AUTH.loginEmail.value}`)
    );
  });

  // Signup submit
  AUTH.signupForm.addEventListener("submit", e => {
    e.preventDefault();
    if (!validateSignup()) return;
    fakeSubmit(AUTH.signupSubmit, () =>
      showSuccess("Account Created! 🎉", `Welcome, ${AUTH.signupName.value.split(" ")[0]}! You're all set.`)
    );
  });
}

document.addEventListener("DOMContentLoaded", initAuthModal);