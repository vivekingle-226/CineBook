/* ============================================================
   🎬 CineBook — Movie Detail Page JavaScript
   File: js/detail.js
   Description:
     - Reads movie ID from URL (?id=1)
     - Loads matching movie data
     - Renders all sections: hero, overview, showtimes, cast
     - Handles tabs, trailer modal, wishlist toggle, date chips
   ============================================================ */

"use strict";


/* ============================================================
   📦 MOVIE DATABASE
   Same data as home — in a real app this comes from an API
   ============================================================ */
const MOVIES_DB = [
  {
    id: 11, title: "Ramayana: Part 1", genre: "mythology", genres: ["Mythology", "Drama"],
    rating: "8.9", ratingCount: "1,200", duration: "2h 20m", year: "2026",
    language: "Hindi", languages: ["Hindi"], releaseDate: "2026",
    director: "Nitesh Tiwari", stars: "Ranbir Kapoor, Sai Pallavi",
    poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSAPErsbVhkL_HQqsCxViuhG7mAocyqBb5GlwIZdj1Rbg&s=10",
    banner: "https://media.assettype.com/freepressjournal/2026-09-28/mfa0u8vb/Ramayana-Part-1-Release-Date.jpg",
    desc: "An ancient epic follows a young prince and princess whose journey begins a legendary story.",
    story: "An ancient epic follows a young prince and princess through love, duty, exile, and destiny.",
    cast: [], crew: [],
  },
  {
    id: 12, title: "Drishyam: The Conclusion", genre: "crime", genres: ["Crime", "Thriller"],
    rating: "8.0", ratingCount: "1,200", duration: "3h 20m", year: "2026",
    language: "Telugu", languages: ["Telugu", "Hindi"], releaseDate: "2026",
    director: "Abhishek Pathak", stars: "Ajay Devgn",
    poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQrqdIR4VKTB-_acjujHN-AIaRGaM9NQjgLg2Ilurh7JJZytPw1dueupKk&s=10",
    banner: "https://www.bollywoodhungama.com/wp-content/uploads/2025/02/Drishyam-banner.jpeg",
    desc: "A family man faces the consequences of the secrets he has worked to protect.",
    story: "Drishyam: The Conclusion continues Vijay Salgaonkar's story as a new investigation threatens to uncover the truth.",
    cast: [], crew: [],
  },
  {
    id: 1,
    title: "Kalki 2898 AD",
    genre: "action",
    genres: ["Action", "Sci-Fi", "Mythology"],
    rating: "8.5",
    ratingCount: "21,400",
    duration: "3h 1m",
    year: "2024",
    language: "Telugu",
    languages: ["Telugu", "Hindi", "Tamil", "Malayalam"],
    releaseDate: "27 Jun 2024",
    director: "Nag Ashwin",
    stars: "Prabhas, Deepika Padukone, Amitabh Bachchan",
    poster: "https://image.tmdb.org/t/p/w500/1E5baAaEse26fej7uHcjOgEE2t2.jpg",
    banner: "https://image.tmdb.org/t/p/original/xOMo8BRK7PfcJv9JCnx7s5hj0PX.jpg",
    desc: "In a futuristic dystopia, an ancient warrior rises to protect the last hope of humanity against a tyrannical ruler.",
    story: "Set in the year 2898 AD, the world is on the brink of collapse. The mighty city of Kasi is the last bastion of humanity. A supreme leader known as Supreme Yaskin rules with an iron fist, draining life to stay immortal. When a prophecy foretells the rebirth of the supreme god Vishnu as Kalki to end evil, an unlikely protector — Bhairava, a street-smart bounty hunter — finds himself drawn into an epic clash of fate, mythology, and survival. The film blends the epic grandeur of the Mahabharat with the dark aesthetics of a cyberpunk dystopia.",
    cast: [
      { name: "Prabhas",          role: "Bhairava / Kalki",    photo: "https://randomuser.me/api/portraits/men/32.jpg" },
      { name: "Deepika Padukone", role: "Sumathi",             photo: "https://randomuser.me/api/portraits/women/44.jpg" },
      { name: "Amitabh Bachchan", role: "Ashwatthama",         photo: "https://randomuser.me/api/portraits/men/55.jpg" },
      { name: "Kamal Haasan",     role: "Supreme Yaskin",      photo: "https://randomuser.me/api/portraits/men/61.jpg" },
      { name: "Disha Patani",     role: "Roxo",                photo: "https://randomuser.me/api/portraits/women/22.jpg" },
      { name: "Anna Ben",         role: "Malli",               photo: "https://randomuser.me/api/portraits/women/33.jpg" },
    ],
    crew: [
      { name: "Nag Ashwin",       role: "Director",     avatar: "🎬" },
      { name: "Vyjayanthi Movies", role: "Producer",    avatar: "🎥" },
      { name: "Santhosh Narayanan",role: "Music",       avatar: "🎵" },
      { name: "Djordje Stojiljkovic",role:"Cinematography",avatar:"📷" },
    ],
  },
  {
    id: 2,
    title: "Stree 2",
    genre: "horror",
    genres: ["Horror", "Comedy", "Thriller"],
    rating: "8.9",
    ratingCount: "34,200",
    duration: "2h 20m",
    year: "2024",
    language: "Hindi",
    languages: ["Hindi", "Tamil", "Telugu"],
    releaseDate: "15 Aug 2024",
    director: "Amar Kaushik",
    stars: "Rajkummar Rao, Shraddha Kapoor, Aparshakti Khurana",
    poster: "https://image.tmdb.org/t/p/w500/vBZ0qvaRxqEfh3GuJhnEZerv2j7.jpg",
    banner: "https://image.tmdb.org/t/p/original/jBvwG4EYB4bKBfUNEo0V1EWVJQ5.jpg",
    desc: "The horror comedy legend returns. The town of Chanderi faces a new supernatural threat, and only the same unlikely gang can save it.",
    story: "Years after the events of Stree, Chanderi is haunted again — this time by a terrifying headless spirit that abducts men at night. Vicky, Bittu, Jana, and Atul must once again team up with the mysterious Stree to unravel the new supernatural mystery threatening their town. Packed with rib-tickling comedy, spine-chilling horror, and an unexpected twist that ties it all together, Stree 2 is bigger, bolder, and scarier than its predecessor.",
    cast: [
      { name: "Rajkummar Rao",   role: "Vicky",        photo: "https://randomuser.me/api/portraits/men/41.jpg" },
      { name: "Shraddha Kapoor", role: "Stree",         photo: "https://randomuser.me/api/portraits/women/41.jpg" },
      { name: "Aparshakti",      role: "Bittu",         photo: "https://randomuser.me/api/portraits/men/43.jpg" },
      { name: "Pankaj Tripathi", role: "Rudra",         photo: "https://randomuser.me/api/portraits/men/70.jpg" },
      { name: "Tamannaah Bhatia",role: "Special App.",  photo: "https://randomuser.me/api/portraits/women/50.jpg" },
    ],
    crew: [
      { name: "Amar Kaushik",   role: "Director",   avatar: "🎬" },
      { name: "Dinesh Vijan",   role: "Producer",   avatar: "🎥" },
      { name: "Sachin–Jigar",   role: "Music",      avatar: "🎵" },
    ],
  },
  {
    id: 3,
    title: "Pushpa 2",
    genre: "action",
    genres: ["Action", "Drama", "Thriller"],
    rating: "8.0",
    ratingCount: "18,900",
    duration: "3h 20m",
    year: "2024",
    language: "Telugu",
    languages: ["Telugu", "Hindi", "Tamil"],
    releaseDate: "5 Dec 2024",
    director: "Sukumar",
    stars: "Allu Arjun, Rashmika Mandanna, Fahadh Faasil",
    poster: "https://image.tmdb.org/t/p/w500/bJFSajkFVWGMAbNtDCMhUKkjfr5.jpg",
    banner: "https://image.tmdb.org/t/p/original/6KErczPBROKmZ1mHJGVxFfGMg0A.jpg",
    desc: "Pushpa Raj's smuggling empire grows, but so do the enemies who want to bring him down.",
    story: "Pushpa Raj has built a fearsome red sandalwood smuggling empire, commanding respect and terror across the region. But power breeds enemies. SP Bhanwar Singh Shekawat is back with a vengeance, more ruthless than before. As alliances crack and betrayal looms from unexpected quarters, Pushpa must fight to protect everything he has built — with his life on the line. The Rule is back, and it's absolute.",
    cast: [
      { name: "Allu Arjun",        role: "Pushpa Raj",     photo: "https://randomuser.me/api/portraits/men/36.jpg" },
      { name: "Rashmika Mandanna", role: "Srivalli",        photo: "https://randomuser.me/api/portraits/women/36.jpg" },
      { name: "Fahadh Faasil",     role: "Bhanwar Singh",  photo: "https://randomuser.me/api/portraits/men/48.jpg" },
    ],
    crew: [
      { name: "Sukumar",           role: "Director",  avatar: "🎬" },
      { name: "Mythri Movie Makers",role:"Producer",  avatar: "🎥" },
      { name: "Devi Sri Prasad",   role: "Music",     avatar: "🎵" },
    ],
  },
  {
    id: 4,  title:"The Batman",          genre:"thriller", genres:["Thriller","Action","Crime"], rating:"7.8", ratingCount:"15,200", duration:"2h 56m", year:"2022", language:"English", languages:["English","Hindi"],releaseDate:"4 Mar 2022", director:"Matt Reeves",stars:"Robert Pattinson, Zoë Kravitz, Paul Dano",poster:"https://image.tmdb.org/t/p/w500/74xTEgt7R36Fpooo50r9T25onhq.jpg",banner:"https://image.tmdb.org/t/p/original/5P8SmMzSNYikXpxil6BYzJ16611.jpg",desc:"Gotham City's descent into crime forces the Dark Knight to unravel the city's greatest corruption.",story:"In his second year of fighting crime, Batman uncovers corruption in Gotham City that connects to his own family. When a sadistic killer begins murdering key political figures, the Dark Knight must venture deep into the city's underbelly and form new alliances — including with Catwoman — to stop the Riddler and expose a web of lies that rocks Gotham to its core.", cast:[{name:"Robert Pattinson",role:"Bruce Wayne / Batman",photo:"https://randomuser.me/api/portraits/men/25.jpg"},{name:"Zoë Kravitz",role:"Selina Kyle",photo:"https://randomuser.me/api/portraits/women/25.jpg"},{name:"Paul Dano",role:"The Riddler",photo:"https://randomuser.me/api/portraits/men/30.jpg"}], crew:[{name:"Matt Reeves",role:"Director",avatar:"🎬"},{name:"Dylan Clark",role:"Producer",avatar:"🎥"},{name:"Michael Giacchino",role:"Music",avatar:"🎵"}]
  },
  {
    id: 5,  title:"Animal",              genre:"drama",   genres:["Drama","Action","Crime"],    rating:"7.2", ratingCount:"11,500", duration:"3h 21m", year:"2023", language:"Hindi",   languages:["Hindi","Telugu","Tamil"],releaseDate:"1 Dec 2023",  director:"Sandeep Vanga",stars:"Ranbir Kapoor, Anil Kapoor, Rashmika Mandanna",poster:"https://image.tmdb.org/t/p/w500/oaGvjB0DvdhXhOAuADfHb261ZHa.jpg",banner:"https://image.tmdb.org/t/p/original/t3nkRMuH2OtXAkmFPZFqEOtABDq.jpg",desc:"A son's obsessive love for his father turns into a path of violence and destruction.",story:"Ranvijay is a man consumed by an overwhelming love for his father Balbir, a powerful businessman. When an assassination attempt on Balbir's life sends Ranvijay into a spiral of rage, he transforms into a terrifying force of violence, stopping at nothing to protect and avenge. The film is a raw, brutal exploration of toxic masculinity, family bonds, and the fine line between love and obsession.", cast:[{name:"Ranbir Kapoor",role:"Ranvijay / Animal",photo:"https://randomuser.me/api/portraits/men/27.jpg"},{name:"Anil Kapoor",role:"Balbir Singh",photo:"https://randomuser.me/api/portraits/men/60.jpg"},{name:"Rashmika Mandanna",role:"Geetanjali",photo:"https://randomuser.me/api/portraits/women/36.jpg"}], crew:[{name:"Sandeep Vanga",role:"Director",avatar:"🎬"},{name:"Bhushan Kumar",role:"Producer",avatar:"🎥"},{name:"Harshvardhan Rameshwar",role:"Music",avatar:"🎵"}]
  },
  {
    id: 6,  title:"Jawan",              genre:"action",  genres:["Action","Thriller","Drama"],  rating:"7.0", ratingCount:"9,800",  duration:"2h 49m", year:"2023", language:"Hindi",   languages:["Hindi","Tamil","Telugu"],releaseDate:"7 Sep 2023",  director:"Atlee", stars:"Shah Rukh Khan, Nayanthara, Deepika Padukone",poster:"https://image.tmdb.org/t/p/w500/cIFVAdCdoiK40oc8gRfpjnrZ8Nk.jpg",banner:"https://image.tmdb.org/t/p/original/xM3bKNdgBekXfxnOaJTiNFQoiMa.jpg",desc:"A man is driven by personal vendetta to dismantle a vicious cycle of crime.", story:"A prison warden with a hidden past orchestrates a series of daring heists with his team of women convicts, targeting powerful corrupt men. Simultaneously, a veteran soldier with a score to settle closes in on the truth. As the two timelines converge, secrets buried for decades rise to the surface in a spectacular showdown.", cast:[{name:"Shah Rukh Khan",role:"Vikram / Azad",photo:"https://randomuser.me/api/portraits/men/50.jpg"},{name:"Nayanthara",role:"Narmada Rao",photo:"https://randomuser.me/api/portraits/women/60.jpg"},{name:"Vijay Sethupathi",role:"Kalee",photo:"https://randomuser.me/api/portraits/men/52.jpg"}], crew:[{name:"Atlee",role:"Director",avatar:"🎬"},{name:"Gauri Khan",role:"Producer",avatar:"🎥"},{name:"Anirudh Ravichander",role:"Music",avatar:"🎵"}]
  },
  { id:7,  title:"Leo",                genre:"thriller",genres:["Thriller","Action"],           rating:"7.4", ratingCount:"10,100", duration:"2h 44m", year:"2023", language:"Tamil",   languages:["Tamil","Hindi","Telugu"],  releaseDate:"19 Oct 2023", director:"Lokesh Kanagaraj",stars:"Vijay, Trisha, Sanjay Dutt",poster:"https://image.tmdb.org/t/p/w500/5tWhWdCz5G2f4mBPnhvRKqJUMnT.jpg",banner:"https://image.tmdb.org/t/p/original/t5zCBSB5xMDKcDqe91qahCOUYVV.jpg",desc:"A mild-mannered café owner's mysterious past catches up with him.",story:"Parthi, a kind café owner in a Himalayan village, lives a peaceful life with his family. His world is shattered when a group of gangsters arrives at his door, claiming he is someone else — a feared underworld figure named Leo Das. As the violence escalates, Parthi must confront the question: Is he really who he thinks he is?", cast:[{name:"Vijay",role:"Parthi / Leo Das",photo:"https://randomuser.me/api/portraits/men/35.jpg"},{name:"Trisha",role:"Sathya",photo:"https://randomuser.me/api/portraits/women/35.jpg"},{name:"Sanjay Dutt",role:"Harold Das",photo:"https://randomuser.me/api/portraits/men/65.jpg"}], crew:[{name:"Lokesh Kanagaraj",role:"Director",avatar:"🎬"},{name:"SS Lalit Kumar",role:"Producer",avatar:"🎥"},{name:"Anirudh Ravichander",role:"Music",avatar:"🎵"}] },
  { id:8,  title:"Article 370",        genre:"drama",   genres:["Drama","Political","Thriller"],rating:"8.3", ratingCount:"7,600",  duration:"2h 20m", year:"2024", language:"Hindi",   languages:["Hindi"],                   releaseDate:"23 Feb 2024", director:"Aditya Suhas Jambhale",stars:"Yami Gautam, Priya Mani",poster:"https://image.tmdb.org/t/p/w500/vBZ0qvaRxqEfh3GuJhnEZerv2j7.jpg",banner:"https://image.tmdb.org/t/p/original/jBvwG4EYB4bKBfUNEo0V1EWVJQ5.jpg",desc:"A gripping political drama about the abrogation of Article 370 in Jammu & Kashmir.",story:"Based on real events, the film follows a sharp intelligence officer tasked with laying the groundwork for one of independent India's most historic political decisions — the abrogation of Article 370 in Jammu & Kashmir. Combining political intrigue, ground-level tension, and powerful performances, it offers a thrilling dramatisation of a pivotal moment in Indian history.", cast:[{name:"Yami Gautam",role:"Zooni Haksar",photo:"https://randomuser.me/api/portraits/women/45.jpg"},{name:"Priya Mani",role:"PM",photo:"https://randomuser.me/api/portraits/women/55.jpg"}], crew:[{name:"Aditya Suhas Jambhale",role:"Director",avatar:"🎬"},{name:"Jyoti Deshpande",role:"Producer",avatar:"🎥"}] },
  { id:9,  title:"Mufasa",             genre:"comedy",  genres:["Animation","Adventure","Family"],rating:"7.1",ratingCount:"6,400", duration:"1h 58m", year:"2024", language:"English", languages:["English","Hindi"],          releaseDate:"20 Dec 2024", director:"Barry Jenkins",stars:"Aaron Pierre, Kelvin Harrison Jr.",poster:"https://image.tmdb.org/t/p/w500/1E5baAaEse26fej7uHcjOgEE2t2.jpg",banner:"https://image.tmdb.org/t/p/original/xOMo8BRK7PfcJv9JCnx7s5hj0PX.jpg",desc:"The untold story of an orphaned lion cub who would become the great king Mufasa.",story:"The prequel to The Lion King traces the remarkable journey of Mufasa from a lost and alone cub to the beloved king of the Pride Lands. Guided by an unexpected ally, Mufasa discovers his own strength, forms unbreakable bonds, and faces a formidable enemy who will shape his destiny — and that of his future son, Simba.", cast:[{name:"Aaron Pierre",role:"Young Mufasa",photo:"https://randomuser.me/api/portraits/men/22.jpg"},{name:"Kelvin Harrison Jr.",role:"Taka / Scar",photo:"https://randomuser.me/api/portraits/men/23.jpg"}], crew:[{name:"Barry Jenkins",role:"Director",avatar:"🎬"},{name:"Walt Disney Pictures",role:"Producer",avatar:"🎥"},{name:"Lin-Manuel Miranda",role:"Music",avatar:"🎵"}] },
  { id:10, title:"Fighter",            genre:"action",  genres:["Action","Drama"],              rating:"6.9", ratingCount:"8,300",  duration:"2h 46m", year:"2024", language:"Hindi",   languages:["Hindi","Tamil"],            releaseDate:"25 Jan 2024", director:"Siddharth Anand",stars:"Hrithik Roshan, Deepika Padukone, Anil Kapoor",poster:"https://image.tmdb.org/t/p/w500/bJFSajkFVWGMAbNtDCMhUKkjfr5.jpg",banner:"https://image.tmdb.org/t/p/original/6KErczPBROKmZ1mHJGVxFfGMg0A.jpg",desc:"India's top Air Force pilots take on a cross-border terrorist threat.",story:"India's most elite Air Force squadron — the Air Dragons — is assembled to take down a deadly terrorist threat that spans international borders. Squadron Leader Shamsher Pathania leads a team of fearless pilots into a war they never trained for, pushing the limits of human courage, sacrifice, and patriotism at 40,000 feet.", cast:[{name:"Hrithik Roshan",role:"Patty / Shamsher",photo:"https://randomuser.me/api/portraits/men/38.jpg"},{name:"Deepika Padukone",role:"Minal Rathore",photo:"https://randomuser.me/api/portraits/women/38.jpg"},{name:"Anil Kapoor",role:"Air Vice Marshal",photo:"https://randomuser.me/api/portraits/men/60.jpg"}], crew:[{name:"Siddharth Anand",role:"Director",avatar:"🎬"},{name:"Viacom18 Studios",role:"Producer",avatar:"🎥"},{name:"Vishal-Shekhar",role:"Music",avatar:"🎵"}] },
];


/* ============================================================
   🎯 FAKE THEATER DATA for Showtimes Tab
   ============================================================ */
const THEATERS = [
  {
    name: "PVR Cinemas — Juhu",
    location: "Juhu, Mumbai · 2.1 km",
    cancellation: "✓ Free Cancellation",
    shows: [
      { time: "10:00 AM", format: "2D", lang: "hindi",   avail: "Available" },
      { time: "01:30 PM", format: "IMAX", lang: "hindi", avail: "Fast Filling" },
      { time: "05:00 PM", format: "3D",  lang: "telugu", avail: "Available" },
      { time: "09:00 PM", format: "2D",  lang: "hindi",  avail: "Sold Out", soldOut: true },
    ],
  },
  {
    name: "INOX — Infinity Mall",
    location: "Andheri West, Mumbai · 4.3 km",
    cancellation: "✓ Free Cancellation",
    shows: [
      { time: "11:15 AM", format: "2D",   lang: "hindi",   avail: "Available" },
      { time: "02:45 PM", format: "4DX",  lang: "hindi",   avail: "Fast Filling" },
      { time: "06:30 PM", format: "IMAX", lang: "english", avail: "Available" },
    ],
  },
  {
    name: "Cinépolis — Thane",
    location: "Thane West, Mumbai · 9.8 km",
    cancellation: "✓ Free Cancellation",
    shows: [
      { time: "10:45 AM", format: "2D",  lang: "hindi",  avail: "Available" },
      { time: "04:15 PM", format: "3D",  lang: "hindi",  avail: "Available" },
      { time: "08:30 PM", format: "2D",  lang: "telugu", avail: "Sold Out", soldOut: true },
    ],
  },
  {
    name: "INOX — R-City Mall",
    location: "Ghatkopar, Mumbai · 7.2 km",
    cancellation: "✗ No Cancellation",
    shows: [
      { time: "12:00 PM", format: "2D",   lang: "hindi",   avail: "Available" },
      { time: "03:30 PM", format: "IMAX", lang: "hindi",   avail: "Fast Filling" },
      { time: "07:00 PM", format: "3D",   lang: "english", avail: "Available" },
      { time: "10:30 PM", format: "2D",   lang: "hindi",   avail: "Available" },
    ],
  },
];


/* ============================================================
   🔧 UTILITY HELPERS
   ============================================================ */

/** Reads a URL query parameter by name */
function getParam(name) {
  return new URLSearchParams(window.location.search).get(name);
}

/** Converts "8.5" to filled stars HTML string */
function buildStars(rating) {
  const r = parseFloat(rating);
  const full  = Math.floor(r / 2);
  const half  = (r / 2 - full) >= 0.5 ? 1 : 0;
  const empty = 5 - full - half;
  return "★".repeat(full) + (half ? "½" : "") + "☆".repeat(empty);
}

/** Generates 7 date chip objects starting from today */
function getDateChips() {
  const days  = ["Sun","Mon","Tue","Wed","Thu","Fri","Sat"];
  const months= ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
  const chips = [];
  for (let i = 0; i < 7; i++) {
    const d = new Date();
    d.setDate(d.getDate() + i);
    chips.push({
      day:   days[d.getDay()],
      date:  d.getDate(),
      month: months[d.getMonth()],
      label: i === 0 ? "Today" : i === 1 ? "Tmrw" : days[d.getDay()],
    });
  }
  return chips;
}


/* ============================================================
   🏗 RENDER FUNCTIONS — Inject HTML into the page
   ============================================================ */

/** Fills in the hero banner section */
function renderHero(movie) {
  // Set page title
  document.title = `${movie.title} — CineBook`;

  // Blurred backdrop
  document.getElementById("detailHeroBg").style.backgroundImage = `url('${movie.banner}')`;

  // Poster
  const poster = document.getElementById("detailPoster");
  poster.src = movie.poster;
  poster.alt = `${movie.title} poster`;
  poster.onerror = () => { poster.src = "https://via.placeholder.com/300x450/1a1a1a/666?text=No+Image"; };

  // Text fields
  document.getElementById("detailTitle").textContent    = movie.title;
  document.getElementById("detailGenreBadge").textContent = movie.genres[0] || movie.genre;
  document.getElementById("detailLangBadge").textContent  = movie.language;
  document.getElementById("detailRating").innerHTML =
    `<span class="star">⭐</span> ${movie.rating} <span class="rating-count">(${movie.ratingCount} votes)</span>`;
  document.getElementById("detailDuration").textContent = movie.duration;
  document.getElementById("detailYear").textContent     = movie.year;
  document.getElementById("detailDesc").textContent     = movie.desc;
  document.getElementById("detailDirector").textContent = movie.director;
  document.getElementById("detailStars").textContent    = movie.stars;
  document.getElementById("detailRelease").textContent  = movie.releaseDate;
}

/** Fills in the Overview tab */
function renderOverview(movie) {
  document.getElementById("overviewStory").textContent = movie.story;

  // Genre tags
  document.getElementById("overviewGenres").innerHTML =
    movie.genres.map(g => `<span class="overview-tag">${g}</span>`).join("");

  // Language tags
  document.getElementById("overviewLangs").innerHTML =
    movie.languages.map(l => `<span class="overview-tag">${l}</span>`).join("");

  // Rating card
  document.getElementById("ratingBig").textContent   = movie.rating;
  document.getElementById("ratingStars").textContent = buildStars(movie.rating);
  document.getElementById("ratingVotes").textContent = `${movie.ratingCount} votes`;

  // Rating bar fill = (rating / 10) * 100%
  setTimeout(() => {
    document.getElementById("ratingBar").style.width = `${(parseFloat(movie.rating) / 10) * 100}%`;
  }, 200);

  // Facts card
  document.getElementById("factDuration").textContent = movie.duration;
  document.getElementById("factLang").textContent     = movie.languages.join(", ");
  document.getElementById("factRelease").textContent  = movie.releaseDate;
}

/** Renders date chips for the Showtimes tab */
function renderDateChips() {
  const chips = getDateChips();
  document.getElementById("showtimeDates").innerHTML = chips
    .map((c, i) => `
      <button class="date-chip ${i === 0 ? "active" : ""}" data-index="${i}">
        <span class="chip-day">${i === 0 ? "Today" : i === 1 ? "Tmrw" : c.day}</span>
        <span class="chip-date">${c.date}</span>
        <span class="chip-mon">${c.month}</span>
      </button>
    `)
    .join("");

  // Date chip click — just switches active state (data can be extended)
  document.querySelectorAll(".date-chip").forEach(chip => {
    chip.addEventListener("click", () => {
      document.querySelectorAll(".date-chip").forEach(c => c.classList.remove("active"));
      chip.classList.add("active");
    });
  });
}

/** Renders theater + showtime cards */
function renderTheaters(theaters) {
  if (!theaters || theaters.length === 0) {
    document.getElementById("theaterList").innerHTML =
      `<div style="text-align:center;padding:40px;color:var(--text-muted)">No shows available for this date.</div>`;
    return;
  }

  document.getElementById("theaterList").innerHTML = theaters
    .map(t => `
      <div class="theater-card">
        <div class="theater-top">
          <div>
            <div class="theater-name">${t.name}</div>
            <div class="theater-loc">📍 ${t.location}</div>
          </div>
          <span class="theater-cancellation">${t.cancellation}</span>
        </div>
        <div class="show-slots">
          ${t.shows.map(s => `
            <button
              class="slot-btn ${s.soldOut ? "sold-out" : ""}"
              onclick="${s.soldOut ? "" : "goToSeatSelection()"}"
              ${s.soldOut ? "disabled" : ""}
              title="${s.soldOut ? "Sold Out" : "Click to select seats"}"
            >
              <span class="slot-time">${s.time}</span>
              <span class="slot-format">${s.format} · ${s.lang.charAt(0).toUpperCase() + s.lang.slice(1)}</span>
              <span class="slot-avail" style="color:${
                s.soldOut         ? "var(--text-muted)"  :
                s.avail==="Fast Filling" ? "#f39c12" : "var(--success)"
              }">${s.soldOut ? "Sold Out" : s.avail}</span>
            </button>
          `).join("")}
        </div>
      </div>
    `)
    .join("");
}

/** Renders Format + Language filter events */
function initShowtimeFilters() {
  const formatSel = document.getElementById("showFormatFilter");
  const langSel   = document.getElementById("showLangFilter");

  function applyFilters() {
    const fmt  = formatSel.value;
    const lang = langSel.value;

    const filtered = THEATERS.map(t => ({
      ...t,
      shows: t.shows.filter(s =>
        (fmt  === "all" || s.format.toLowerCase() === fmt) &&
        (lang === "all" || s.lang === lang)
      ),
    })).filter(t => t.shows.length > 0);

    renderTheaters(filtered);
  }

  formatSel.addEventListener("change", applyFilters);
  langSel.addEventListener("change", applyFilters);
}

/** Renders Cast grid */
function renderCast(cast) {
  document.getElementById("castGrid").innerHTML = cast
    .map(c => `
      <div class="cast-card">
        <img
          class="cast-photo"
          src="${c.photo}"
          alt="${c.name}"
          onerror="this.style.display='none'"
        />
        <div class="cast-card-info">
          <div class="cast-name">${c.name}</div>
          <div class="cast-role">${c.role}</div>
        </div>
      </div>
    `)
    .join("");
}

/** Renders Crew list */
function renderCrew(crew) {
  document.getElementById("crewList").innerHTML = crew
    .map(c => `
      <div class="crew-row">
        <div class="crew-avatar">${c.avatar}</div>
        <div>
          <div class="crew-name">${c.name}</div>
          <div class="crew-role">${c.role}</div>
        </div>
      </div>
    `)
    .join("");
}


/* ============================================================
   📌 TABS — Switch between Overview / Showtimes / Cast
   ============================================================ */
function initTabs() {
  const tabs   = document.querySelectorAll(".detail-tab");
  const panels = document.querySelectorAll(".tab-panel");

  tabs.forEach(tab => {
    tab.addEventListener("click", () => {
      // Remove active from all
      tabs.forEach(t   => t.classList.remove("active"));
      panels.forEach(p => p.classList.remove("active"));

      // Activate clicked
      tab.classList.add("active");
      document.getElementById(`tab-${tab.dataset.tab}`).classList.add("active");
    });
  });
}


/* ============================================================
   📌 TRAILER MODAL
   ============================================================ */
function initTrailerModal() {
  const overlay = document.getElementById("trailerOverlay");
  const closeBtn = document.getElementById("trailerClose");
  const openBtn  = document.getElementById("playTrailerBtn");

  openBtn.addEventListener("click", () => {
    overlay.classList.add("active");
    document.body.style.overflow = "hidden";
  });
  closeBtn.addEventListener("click", closeTrailer);
  overlay.addEventListener("click", e => { if (e.target === overlay) closeTrailer(); });
  document.addEventListener("keydown", e => { if (e.key === "Escape") closeTrailer(); });

  function closeTrailer() {
    overlay.classList.remove("active");
    document.body.style.overflow = "";
  }
}


/* ============================================================
   📌 WISHLIST TOGGLE
   ============================================================ */
function initWishlist() {
  const btn = document.getElementById("ctaWishlist");
  btn.addEventListener("click", () => {
    btn.classList.toggle("wishlisted");
    btn.textContent = btn.classList.contains("wishlisted") ? "♥️ Wishlisted" : "♡ Wishlist";
  });
}


/* ============================================================
   📌 SHARE BUTTON
   ============================================================ */
function initShare() {
  const btn = document.getElementById("ctaShare");
  if (!btn) return;

  btn.addEventListener("click", async () => {
    const shareData = {
      title: document.title,
      text: `Watch ${document.title.replace(" — CineBook", "")} on CineBook`,
      url: window.location.href,
    };

    if (navigator.share) {
      try {
        await navigator.share(shareData);
        return;
      } catch (error) {
        if (error.name === "AbortError") return;
      }
    }

    try {
      await navigator.clipboard.writeText(window.location.href);
      btn.textContent = "✓ Link Copied";
      setTimeout(() => { btn.textContent = "↗️ Share"; }, 1800);
    } catch {
      window.prompt("Copy this movie link:", window.location.href);
    }
  });
}


/* ============================================================
   📌 BOOK TICKETS CTA → scroll to Showtimes tab
   ============================================================ */
document.addEventListener("click", e => {
  if (e.target && e.target.id === "ctaBookBtn") {
    // Switch to showtimes tab
    document.querySelectorAll(".detail-tab").forEach(t  => t.classList.remove("active"));
    document.querySelectorAll(".tab-panel").forEach(p  => p.classList.remove("active"));
    document.querySelector('[data-tab="showtimes"]').classList.add("active");
    document.getElementById("tab-showtimes").classList.add("active");

    // Smooth scroll to tabs bar
    document.getElementById("detailTabsBar").scrollIntoView({ behavior: "smooth" });
  }
});

/** Navigates to seat selection for the current movie */
function goToSeatSelection() {
  const movieId = getParam("id");
  window.location.href = `seat.html?id=${encodeURIComponent(movieId || "")}`;
}


/* ============================================================
   📌 NAVBAR SCROLL SHADOW (same as home)
   ============================================================ */
function initNavbarScroll() {
  window.addEventListener("scroll", () => {
    document.getElementById("navbar").style.boxShadow =
      window.scrollY > 60
        ? "0 4px 30px rgba(0,0,0,0.8)"
        : "0 2px 20px rgba(0,0,0,0.5)";
  }, { passive: true });
}


/* ============================================================
   🚀 INIT — Run everything when DOM is ready
   ============================================================ */
document.addEventListener("DOMContentLoaded", () => {
  // 1. Read movie ID from URL e.g. movie-detail.html?id=1
  const id = parseInt(getParam("id"), 10);

  // 2. Find movie in DB
  const movie = MOVIES_DB.find(m => m.id === id);

  // 3. If no movie found — show error and go back
  if (!movie) {
    document.body.innerHTML = `
      <div style="display:flex;flex-direction:column;align-items:center;justify-content:center;
                  min-height:100vh;gap:16px;font-family:Poppins,sans-serif;background:#0f0f0f;color:#fff;">
        <div style="font-size:3rem">🎬</div>
        <h2 style="font-size:1.4rem">Movie not found!</h2>
        <a href="index.html"
           style="background:#e50914;color:#fff;padding:12px 28px;border-radius:50px;font-weight:700;text-decoration:none;">
          ← Back to Home
        </a>
      </div>`;
    return;
  }

  // 4. Render all sections
  renderHero(movie);
  renderOverview(movie);
  renderDateChips();
  renderTheaters(THEATERS);
  renderCast(movie.cast);
  renderCrew(movie.crew);

  // 5. Init interactions
  initTabs();
  initTrailerModal();
  initWishlist();
  initShare();
  initNavbarScroll();
  initShowtimeFilters();

  console.log(`🎬 Movie detail loaded: ${movie.title}`);
});
