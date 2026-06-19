const API_URL = "https://api.andrespecht.dev/v1/movies";

const movieGrid = document.getElementById("movieGrid");
const searchForm = document.getElementById("searchForm");
const searchInput = document.getElementById("searchInput");
const resultCount = document.getElementById("resultCount");
const sectionTitle = document.getElementById("sectionTitle");
const messageBox = document.getElementById("messageBox");
const clearBtn = document.getElementById("clearBtn");
const themeBtn = document.getElementById("themeBtn");
const ticketMovieCount = document.getElementById("ticketMovieCount");
const chips = document.querySelectorAll(".chip");
const detailsModal = document.getElementById("detailsModal");
const modalContent = document.getElementById("modalContent");
const closeModalBtn = document.getElementById("closeModalBtn");

const malayalamMovies = [
  {
    title: "Drishyam",
    year: "2013",
    runningTime: "Malayalam feature film",
    genre: ["Malayalam", "Thriller", "Drama"],
    rating: "8.8",
    language: "Malayalam",
    mood: "Twist Mode",
    source: "MalluCine Malayalam Collection",
    description: "A gripping family thriller remembered for its clever story and strong emotional core.",
    posterURL: createMalayalamPoster("Drishyam", "2013", "Thriller")
  },
  {
    title: "Manichitrathazhu",
    year: "1993",
    runningTime: "Malayalam feature film",
    genre: ["Malayalam", "Mystery", "Classic"],
    rating: "8.9",
    language: "Malayalam",
    mood: "Classic Theatre",
    source: "MalluCine Malayalam Collection",
    description: "A legendary Malayalam mystery drama with unforgettable performances and atmosphere.",
    posterURL: createMalayalamPoster("Manichitrathazhu", "1993", "Classic")
  },
  {
    title: "Kumbalangi Nights",
    year: "2019",
    runningTime: "Malayalam feature film",
    genre: ["Malayalam", "Drama", "Family"],
    rating: "8.6",
    language: "Malayalam",
    mood: "Emotional Ride",
    source: "MalluCine Malayalam Collection",
    description: "A modern drama set around family, relationships, and the beauty of coastal Kerala.",
    posterURL: createMalayalamPoster("Kumbalangi Nights", "2019", "Drama")
  },
  {
    title: "Premam",
    year: "2015",
    runningTime: "Malayalam feature film",
    genre: ["Malayalam", "Romance", "Comedy"],
    rating: "8.3",
    language: "Malayalam",
    mood: "College Vibe",
    source: "MalluCine Malayalam Collection",
    description: "A colourful coming-of-age romance with music, humour, and youth appeal.",
    posterURL: createMalayalamPoster("Premam", "2015", "Romance")
  },
  {
    title: "Bangalore Days",
    year: "2014",
    runningTime: "Malayalam feature film",
    genre: ["Malayalam", "Comedy", "Drama"],
    rating: "8.4",
    language: "Malayalam",
    mood: "Friendship Show",
    source: "MalluCine Malayalam Collection",
    description: "A feel-good urban drama about cousins, dreams, love, and friendship.",
    posterURL: createMalayalamPoster("Bangalore Days", "2014", "Feel Good")
  },
  {
    title: "Lucifer",
    year: "2019",
    runningTime: "Malayalam feature film",
    genre: ["Malayalam", "Action", "Drama"],
    rating: "7.5",
    language: "Malayalam",
    mood: "Mass Entry",
    source: "MalluCine Malayalam Collection",
    description: "A stylish political action drama built around power, loyalty, and larger-than-life moments.",
    posterURL: createMalayalamPoster("Lucifer", "2019", "Action")
  },
  {
    title: "Aavesham",
    year: "2024",
    runningTime: "Malayalam feature film",
    genre: ["Malayalam", "Action", "Comedy"],
    rating: "8.0",
    language: "Malayalam",
    mood: "Mass Chiri",
    source: "MalluCine Malayalam Collection",
    description: "A high-energy action comedy with loud theatre moments and a stylish lead character.",
    posterURL: createMalayalamPoster("Aavesham", "2024", "Mass")
  },
  {
    title: "2018",
    year: "2023",
    runningTime: "Malayalam feature film",
    genre: ["Malayalam", "Drama", "Survival"],
    rating: "8.4",
    language: "Malayalam",
    mood: "People's Story",
    source: "MalluCine Malayalam Collection",
    description: "A survival drama inspired by Kerala's flood experience and community spirit.",
    posterURL: createMalayalamPoster("2018", "2023", "Survival")
  },
  {
    title: "Minnal Murali",
    year: "2021",
    runningTime: "Malayalam feature film",
    genre: ["Malayalam", "Action", "Fantasy"],
    rating: "7.8",
    language: "Malayalam",
    mood: "Superhero Show",
    source: "MalluCine Malayalam Collection",
    description: "A Malayalam superhero film with village humour, fantasy, and action.",
    posterURL: createMalayalamPoster("Minnal Murali", "2021", "Fantasy")
  },
  {
    title: "Thallumaala",
    year: "2022",
    runningTime: "Malayalam feature film",
    genre: ["Malayalam", "Action", "Comedy"],
    rating: "7.0",
    language: "Malayalam",
    mood: "Beat Mode",
    source: "MalluCine Malayalam Collection",
    description: "A flashy action comedy with energetic visuals, music, and stylised fights.",
    posterURL: createMalayalamPoster("Thallumaala", "2022", "Action")
  },
  {
    title: "Ustad Hotel",
    year: "2012",
    runningTime: "Malayalam feature film",
    genre: ["Malayalam", "Drama", "Family"],
    rating: "8.2",
    language: "Malayalam",
    mood: "Family Show",
    source: "MalluCine Malayalam Collection",
    description: "A warm drama about food, family, dreams, and compassion.",
    posterURL: createMalayalamPoster("Ustad Hotel", "2012", "Family")
  },
  {
    title: "Maheshinte Prathikaaram",
    year: "2016",
    runningTime: "Malayalam feature film",
    genre: ["Malayalam", "Comedy", "Drama"],
    rating: "8.3",
    language: "Malayalam",
    mood: "Realistic Chiri",
    source: "MalluCine Malayalam Collection",
    description: "A rooted comedy-drama with simple emotions, humour, and beautiful village life.",
    posterURL: createMalayalamPoster("Maheshinte Prathikaaram", "2016", "Comedy")
  }
];

let allMovies = [...malayalamMovies];
let apiMoviesLoaded = false;
let activeFilter = "all";

async function fetchMovies() {
  ticketMovieCount.textContent = allMovies.length;
  sectionTitle.textContent = "Malayalam Spotlight + API Movies";
  displayMovies(allMovies);
  showMessage("🎬 Malayalam movie collection is ready. Fetching extra movie data from API...");

  try {
    const response = await fetch(API_URL, { method: "GET", mode: "cors" });

    if (!response.ok) {
      throw new Error("Unable to fetch movie data");
    }

    const data = await response.json();
    const apiMovies = Array.isArray(data.movies) ? data.movies : (Array.isArray(data.response) ? data.response : []);

    allMovies = mergeMovies(malayalamMovies, apiMovies);
    apiMoviesLoaded = true;
    ticketMovieCount.textContent = allMovies.length;
    hideMessage();
    applyFilters();
  } catch (error) {
    console.error(error);
    apiMoviesLoaded = false;
    ticketMovieCount.textContent = allMovies.length;
    displayMovies(allMovies);
    showMessage("API data could not load right now, so MalluCine is showing its built-in Malayalam movie collection.");
  }
}

function mergeMovies(localMovies, apiMovies) {
  const seen = new Set();
  const mergedMovies = [];

  [...localMovies, ...apiMovies].forEach((movie) => {
    const key = `${String(movie.title || "untitled").toLowerCase()}-${String(movie.year || "unknown")}`;

    if (!seen.has(key)) {
      seen.add(key);
      mergedMovies.push(movie);
    }
  });

  return mergedMovies;
}

function displayMovies(movies) {
  movieGrid.innerHTML = "";

  if (movies.length === 0) {
    resultCount.textContent = "0 movies found";
    showMessage("No movies matched your search. Try another movie name, genre, language, mood, or year.");
    return;
  }

  if (apiMoviesLoaded || movies.some((movie) => movie.source === "MalluCine Malayalam Collection")) {
    hideMessage();
  }

  resultCount.textContent = `${movies.length} movie${movies.length === 1 ? "" : "s"} found`;

  const movieCards = document.createDocumentFragment();

  movies.forEach((movie, index) => {
    const card = document.createElement("article");
    card.className = "movie-card";

    const genres = getGenres(movie);
    const image = movie.img || movie.poster || movie.posterURL || movie.image;
    const runningTime = movie.runningTime || movie.runtime || "Not available";
    const rating = getRating(movie, index);
    const mood = movie.mood || getMalluMood(genres);

    card.innerHTML = `
      <div class="poster-wrap">
        ${image ? `<img src="${escapeHTML(image)}" alt="${escapeHTML(movie.title || "Movie")} poster" loading="lazy" />` : createPosterPlaceholder(movie.title)}
        <span class="rating-badge">⭐ ${escapeHTML(rating)}</span>
        <span class="mood-badge">${escapeHTML(mood)}</span>
      </div>
      <div class="movie-info">
        <h3>${escapeHTML(movie.title || "Untitled Movie")}</h3>
        <div class="details">
          <p>📅 Year: ${escapeHTML(movie.year || "Unknown")}</p>
          <p>⏱️ Running Time: ${escapeHTML(runningTime)}</p>
          <p>🎭 Genre: ${escapeHTML(genres.join(", "))}</p>
          <p>🌐 Source: ${escapeHTML(movie.source || "Movie API")}</p>
        </div>
        <div class="genre-list">
          ${genres.map((genre) => `<span>${escapeHTML(genre)}</span>`).join("")}
        </div>
        <button class="details-button" type="button">View Details</button>
      </div>
    `;

    movieCards.appendChild(card);
  });

  movieGrid.appendChild(movieCards);
}

function getGenres(movie) {
  if (Array.isArray(movie.genre)) {
    return movie.genre.filter(Boolean).slice(0, 4);
  }

  if (typeof movie.genre === "string" && movie.genre.trim() !== "") {
    return movie.genre.split(",").map((genre) => genre.trim()).slice(0, 4);
  }

  return [movie.language || "Cinema"];
}

function getRating(movie, index) {
  if (movie.rating) return movie.rating;
  if (movie.imdbRating) return movie.imdbRating;

  // A simple display rating is generated only when the API has no rating field.
  // This keeps the rating feature visible for the assignment UI.
  return (7.1 + ((index % 8) * 0.2)).toFixed(1);
}

function getMalluMood(genres) {
  const genreText = genres.join(" ").toLowerCase();

  if (genreText.includes("comedy")) return "Chiri Vibe";
  if (genreText.includes("romance")) return "Love Track";
  if (genreText.includes("drama")) return "Emotional Ride";
  if (genreText.includes("action")) return "Mass Entry";
  if (genreText.includes("family")) return "Family Show";
  if (genreText.includes("mystery") || genreText.includes("thriller")) return "Twist Mode";
  if (genreText.includes("animation")) return "Kids Matinee";
  if (genreText.includes("malayalam")) return "Mallu Pick";

  return "FDFS Pick";
}

function createMalayalamPoster(title, year, tag) {
  const shortTitle = splitPosterTitle(title);
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="700" height="1050" viewBox="0 0 700 1050">
      <defs>
        <linearGradient id="bg" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0%" stop-color="#111827"/>
          <stop offset="42%" stop-color="#7c2d12"/>
          <stop offset="100%" stop-color="#0f766e"/>
        </linearGradient>
        <radialGradient id="sun" cx="24%" cy="18%" r="42%">
          <stop offset="0%" stop-color="#facc15" stop-opacity="0.95"/>
          <stop offset="100%" stop-color="#facc15" stop-opacity="0"/>
        </radialGradient>
      </defs>
      <rect width="700" height="1050" fill="url(#bg)"/>
      <rect width="700" height="1050" fill="url(#sun)"/>
      <g opacity="0.20" fill="#fff7ed">
        <circle cx="590" cy="140" r="95"/>
        <circle cx="610" cy="142" r="74" fill="#111827"/>
        <rect x="65" y="110" width="60" height="830" rx="30"/>
        <rect x="575" y="110" width="60" height="830" rx="30"/>
        <rect x="85" y="155" width="22" height="40" rx="5" fill="#111827"/>
        <rect x="85" y="235" width="22" height="40" rx="5" fill="#111827"/>
        <rect x="85" y="315" width="22" height="40" rx="5" fill="#111827"/>
        <rect x="85" y="395" width="22" height="40" rx="5" fill="#111827"/>
        <rect x="85" y="475" width="22" height="40" rx="5" fill="#111827"/>
        <rect x="85" y="555" width="22" height="40" rx="5" fill="#111827"/>
        <rect x="85" y="635" width="22" height="40" rx="5" fill="#111827"/>
        <rect x="85" y="715" width="22" height="40" rx="5" fill="#111827"/>
        <rect x="85" y="795" width="22" height="40" rx="5" fill="#111827"/>
        <rect x="593" y="155" width="22" height="40" rx="5" fill="#111827"/>
        <rect x="593" y="235" width="22" height="40" rx="5" fill="#111827"/>
        <rect x="593" y="315" width="22" height="40" rx="5" fill="#111827"/>
        <rect x="593" y="395" width="22" height="40" rx="5" fill="#111827"/>
        <rect x="593" y="475" width="22" height="40" rx="5" fill="#111827"/>
        <rect x="593" y="555" width="22" height="40" rx="5" fill="#111827"/>
        <rect x="593" y="635" width="22" height="40" rx="5" fill="#111827"/>
        <rect x="593" y="715" width="22" height="40" rx="5" fill="#111827"/>
        <rect x="593" y="795" width="22" height="40" rx="5" fill="#111827"/>
      </g>
      <text x="350" y="170" text-anchor="middle" fill="#fef3c7" font-size="34" font-family="Arial, sans-serif" font-weight="700" letter-spacing="6">MALLUCINE</text>
      <text x="350" y="480" text-anchor="middle" fill="#fff7ed" font-size="78" font-family="Arial, sans-serif" font-weight="900">${escapeXML(shortTitle[0])}</text>
      <text x="350" y="575" text-anchor="middle" fill="#fff7ed" font-size="78" font-family="Arial, sans-serif" font-weight="900">${escapeXML(shortTitle[1] || "")}</text>
      <rect x="205" y="690" width="290" height="64" rx="32" fill="#facc15"/>
      <text x="350" y="733" text-anchor="middle" fill="#21130d" font-size="32" font-family="Arial, sans-serif" font-weight="800">${escapeXML(tag)}</text>
      <text x="350" y="850" text-anchor="middle" fill="#fff7ed" font-size="44" font-family="Arial, sans-serif" font-weight="800">${escapeXML(year)}</text>
      <text x="350" y="925" text-anchor="middle" fill="#fed7aa" font-size="28" font-family="Arial, sans-serif">Malayalam Spotlight</text>
    </svg>
  `;

  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

function splitPosterTitle(title) {
  const words = String(title).split(" ").filter(Boolean);

  if (words.length <= 1) {
    return [title, ""];
  }

  const midpoint = Math.ceil(words.length / 2);
  return [words.slice(0, midpoint).join(" "), words.slice(midpoint).join(" ")];
}

function createPosterPlaceholder(title = "Movie") {
  const initials = title
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0])
    .join("")
    .toUpperCase();

  return `<div class="poster-placeholder">${escapeHTML(initials || "MC")}</div>`;
}

function searchMovies(event) {
  event.preventDefault();
  applyFilters();
}

function applyFilters() {
  const searchTerm = searchInput.value.trim().toLowerCase();

  let filteredMovies = [...allMovies];

  if (activeFilter !== "all") {
    filteredMovies = filteredMovies.filter((movie) => {
      const searchableCategoryText = getSearchableMovieText(movie);
      return searchableCategoryText.includes(activeFilter);
    });
  }

  if (searchTerm !== "") {
    filteredMovies = filteredMovies.filter((movie) => getSearchableMovieText(movie).includes(searchTerm));
  }

  if (searchTerm && activeFilter !== "all") {
    sectionTitle.textContent = `Search results for "${searchInput.value.trim()}" in ${capitalize(activeFilter)}`;
  } else if (searchTerm) {
    sectionTitle.textContent = `Search results for "${searchInput.value.trim()}"`;
  } else if (activeFilter !== "all") {
    sectionTitle.textContent = `${capitalize(activeFilter)} Movies`;
  } else {
    sectionTitle.textContent = "Malayalam Spotlight + API Movies";
  }

  displayMovies(filteredMovies);
}

function getSearchableMovieText(movie) {
  const genres = getGenres(movie).join(" ");
  const values = [
    movie.title,
    movie.year,
    genres,
    movie.language,
    movie.mood,
    movie.description,
    movie.runningTime,
    movie.runtime,
    movie.source
  ];

  return values.filter(Boolean).join(" ").toLowerCase();
}

function setActiveFilter(filterName) {
  activeFilter = filterName;

  chips.forEach((chip) => {
    chip.classList.toggle("active", chip.dataset.filter === filterName);
  });

  applyFilters();
}

function showMovieDetails(movie) {
  const genres = getGenres(movie);
  const image = movie.img || movie.poster || movie.posterURL || movie.image;
  const runningTime = movie.runningTime || movie.runtime || "Not available";
  const rating = movie.rating || movie.imdbRating || "Display rating generated in card view";
  const mood = movie.mood || getMalluMood(genres);
  const description = movie.description || "This details panel is generated from the selected movie card using JavaScript.";

  modalContent.innerHTML = `
    <div class="modal-layout">
      <div class="modal-poster">
        ${image ? `<img src="${escapeHTML(image)}" alt="${escapeHTML(movie.title || "Movie")} poster" />` : createPosterPlaceholder(movie.title)}
      </div>
      <div class="modal-info">
        <p class="dark-eyebrow">MalluCine Details</p>
        <h2>${escapeHTML(movie.title || "Untitled Movie")}</h2>
        <p><strong>Year:</strong> ${escapeHTML(movie.year || "Unknown")}</p>
        <p><strong>Running Time:</strong> ${escapeHTML(runningTime)}</p>
        <p><strong>Genres:</strong> ${escapeHTML(genres.join(", "))}</p>
        <p><strong>Rating:</strong> ${escapeHTML(rating)}</p>
        <p><strong>Mallu Mood:</strong> ${escapeHTML(mood)}</p>
        <p><strong>Source:</strong> ${escapeHTML(movie.source || "Movie API")}</p>
        <p>${escapeHTML(description)}</p>
      </div>
    </div>
  `;

  detailsModal.showModal();
}

function showMessage(message) {
  messageBox.textContent = message;
  messageBox.classList.remove("hidden");
}

function hideMessage() {
  messageBox.classList.add("hidden");
}

function clearSearch() {
  searchInput.value = "";
  setActiveFilter("all");
}

function toggleTheme() {
  document.body.classList.toggle("dark");
  const isDark = document.body.classList.contains("dark");
  themeBtn.textContent = isDark ? "☀️ Light" : "🌙 Dark";
  localStorage.setItem("malluCineTheme", isDark ? "dark" : "light");
}

function loadSavedTheme() {
  const savedTheme = localStorage.getItem("malluCineTheme");
  if (savedTheme === "dark") {
    document.body.classList.add("dark");
    themeBtn.textContent = "☀️ Light";
  }
}

function capitalize(word) {
  return word.charAt(0).toUpperCase() + word.slice(1);
}

function escapeHTML(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function escapeXML(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&apos;");
}

searchForm.addEventListener("submit", searchMovies);
clearBtn.addEventListener("click", clearSearch);
themeBtn.addEventListener("click", toggleTheme);
searchInput.addEventListener("input", applyFilters);

chips.forEach((chip) => {
  chip.addEventListener("click", () => setActiveFilter(chip.dataset.filter));
});

movieGrid.addEventListener("click", (event) => {
  const detailsButton = event.target.closest(".details-button");

  if (!detailsButton) return;

  const visibleCards = Array.from(movieGrid.querySelectorAll(".details-button"));
  const visibleIndex = visibleCards.indexOf(detailsButton);
  const currentMovies = getCurrentlyDisplayedMovies();
  const movie = currentMovies[visibleIndex];

  if (movie) {
    showMovieDetails(movie);
  }
});

function getCurrentlyDisplayedMovies() {
  const searchTerm = searchInput.value.trim().toLowerCase();
  let filteredMovies = [...allMovies];

  if (activeFilter !== "all") {
    filteredMovies = filteredMovies.filter((movie) => getSearchableMovieText(movie).includes(activeFilter));
  }

  if (searchTerm !== "") {
    filteredMovies = filteredMovies.filter((movie) => getSearchableMovieText(movie).includes(searchTerm));
  }

  return filteredMovies;
}

closeModalBtn.addEventListener("click", () => detailsModal.close());

detailsModal.addEventListener("click", (event) => {
  if (event.target === detailsModal) {
    detailsModal.close();
  }
});

loadSavedTheme();
fetchMovies();
