// ============================================
// VARIABLES + ARRAYS + OBJECTS
// ============================================

let favorites = [];

let movies = [
  { id: 1, title: "Neon Horizon", year: 2025, rating: 4.9, genre: "Sci-Fi", description: "A renegade pilot discovers a hidden dimension while chasing a cosmic signal.", poster: "https://images.unsplash.com/photo-1524985069026-dd778a71c7b4?auto=format&fit=crop&w=800&q=80" },
  { id: 2, title: "Moonlit Sonata", year: 2023, rating: 4.5, genre: "Drama", description: "Two strangers meet under a moonlit sky and rewrite their futures with music.", poster: "https://images.unsplash.com/photo-1517602302552-471fe67acf66?auto=format&fit=crop&w=800&q=80" },
  { id: 3, title: "Mystery of the Forgotten City", year: 2024, rating: 4.2, genre: "Adventure", description: "An archaeologist races to uncover secrets hidden beneath an ancient metropolis.", poster: "https://images.unsplash.com/photo-1500336624523-d727130c3328?auto=format&fit=crop&w=800&q=80" },
  { id: 4, title: "Beyond the Aurora", year: 2022, rating: 3.9, genre: "Fantasy", description: "A young dreamer journeys beyond the aurora to rescue a lost kingdom.", poster: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=800&q=80" },
  { id: 5, title: "Retro Drive", year: 2021, rating: 4.7, genre: "Action", description: "A vintage car chase across neon city streets tests loyalty and speed.", poster: "https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&w=800&q=80" },
  { id: 6, title: "Silent Harbor", year: 2020, rating: 3.5, genre: "Thriller", description: "A quiet coastal town hides a dangerous secret beneath its calm waters.", poster: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80" }
];

const movieGrid = document.getElementById("movieGrid");
const favoriteContainer = document.getElementById("favoriteContainer");
const searchInput = document.getElementById("searchInput");
const ratingFilter = document.getElementById("ratingFilter");
const genreFilter = document.getElementById("genreFilter");
const movieCount = document.getElementById("movieCount");
const favoriteCount = document.getElementById("favoriteCount");

const STORAGE_KEY = "movieExplorerFavorites";

// ============================================
// ASYNC (simulate API call)
// ============================================

function fetchMovies() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(movies);
    }, 1000);
  });
}

// ============================================
// LOCAL STORAGE (LOAD & SAVE FAVORITES)
// ============================================

function loadFavorites() {
  let saved = localStorage.getItem(STORAGE_KEY);
  favorites = saved ? JSON.parse(saved) : [];
}

function saveFavorites() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(favorites));
}

// ============================================
// RENDER MOVIES (LOOPS + DOM)
// ============================================

async function showMovies(data) {
  movieGrid.innerHTML = "";

  let items = data || await fetchMovies();

  if (items.length === 0) {
    movieGrid.innerHTML = '<div class="empty-state">No movies found. Try another search or filter.</div>';
    movieCount.textContent = "0 movies available.";
    return;
  }

  movieCount.textContent = items.length + " movie" + (items.length === 1 ? "" : "s") + " available.";

  for (let i = 0; i < items.length; i++) {
    let m = items[i];
    let isFav = favorites.includes(m.id);

    let article = document.createElement("article");
    article.classList.add("card");

    article.innerHTML = `
      <img src="${m.poster}" alt="${m.title} poster" />
      <div class="card-content">
        <h3>${m.title}</h3>
        <div class="card-meta">
          <span>${m.year}</span>
          <span>${m.genre}</span>
          <span class="rating">⭐ ${m.rating.toFixed(1)}</span>
        </div>
        <p class="description">${m.description}</p>
        <div class="card-actions">
          <button onclick="toggleFavorite(${m.id})" class="btn-favorite">
            ${isFav ? "Remove Favorite" : "Add Favorite"}
          </button>
        </div>
      </div>
      ${isFav ? '<span class="favorite-badge">★ Favorite</span>' : ""}
    `;

    movieGrid.appendChild(article);
  }
}

// ============================================
// RENDER FAVORITES (LOOPS + DOM)
// ============================================

function showFavorites() {
  favoriteContainer.innerHTML = "";

  let favMovies = [];

  for (let i = 0; i < movies.length; i++) {
    if (favorites.includes(movies[i].id)) {
      favMovies.push(movies[i]);
    }
  }

  if (favMovies.length === 0) {
    favoriteContainer.innerHTML = '<div class="empty-state">No favorites saved yet. Add a movie to your favorites list.</div>';
    favoriteCount.textContent = "0 favorites saved.";
    return;
  }

  favoriteCount.textContent = favMovies.length + " favorite" + (favMovies.length === 1 ? "" : "s") + " saved.";

  for (let i = 0; i < favMovies.length; i++) {
    let m = favMovies[i];

    let article = document.createElement("article");
    article.classList.add("card");

    article.innerHTML = `
      <img src="${m.poster}" alt="${m.title} poster" />
      <div class="card-content">
        <h3>${m.title}</h3>
        <div class="card-meta">
          <span>${m.year}</span>
          <span>${m.genre}</span>
          <span class="rating">⭐ ${m.rating.toFixed(1)}</span>
        </div>
        <p class="description">${m.description}</p>
        <div class="card-actions">
          <button onclick="toggleFavorite(${m.id})" class="btn-favorite">
            Remove Favorite
          </button>
        </div>
      </div>
      <span class="favorite-badge">★ Favorite</span>
    `;

    favoriteContainer.appendChild(article);
  }
}

// ============================================
// ADD TO FAVORITES (FUNCTION + CONDITIONAL)
// ============================================

function toggleFavorite(id) {
  let index = favorites.indexOf(id);

  if (index !== -1) {
    favorites.splice(index, 1);
  } else {
    favorites.push(id);
  }

  saveFavorites();
  applyFilters();
  showFavorites();
}

// ============================================
// APPLY FILTERS (SEARCH + RATING + GENRE)
// ============================================

function applyFilters() {
  let searchTerm = searchInput.value.toLowerCase();
  let minRating = Number(ratingFilter.value);
  let selectedGenre = genreFilter.value;

  let filtered = [];

  for (let i = 0; i < movies.length; i++) {
    let m = movies[i];

    let matchesSearch = m.title.toLowerCase().includes(searchTerm) || m.genre.toLowerCase().includes(searchTerm) || String(m.year).includes(searchTerm);

    let matchesRating = m.rating >= minRating;

    let matchesGenre = selectedGenre === "all" || m.genre === selectedGenre;

    if (matchesSearch && matchesRating && matchesGenre) {
      filtered.push(m);
    }
  }

  showMovies(filtered);
}

// ============================================
// SEARCH EVENT (EVENT + CONDITIONAL + FILTER)
// ============================================

searchInput.addEventListener("input", function () {
  applyFilters();
});

ratingFilter.addEventListener("change", function () {
  applyFilters();
});

genreFilter.addEventListener("change", function () {
  applyFilters();
});

// ============================================
// INITIAL LOAD
// ============================================

loadFavorites();
showMovies();
showFavorites();
