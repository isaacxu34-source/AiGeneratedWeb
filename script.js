// Mock Data
const moviesData = [
    {
        id: 1,
        title: "The Dark Knight",
        year: 2008,
        rating: 9.0,
        genre: "Action",
        poster: "https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg",
        plot: "When the menace known as the Joker wreaks havoc and chaos on the people of Gotham, Batman must accept one of the greatest psychological and physical tests of his ability to fight injustice.",
        director: "Christopher Nolan",
        cast: [
            { name: "Christian Bale", role: "Bruce Wayne", img: "https://image.tmdb.org/t/p/w200/b7fTC9WFkgqGOv77mLQtmD4Bwjx.jpg" },
            { name: "Heath Ledger", role: "Joker", img: "https://image.tmdb.org/t/p/w200/5Y9HnTPPOy46slxB9l3594Ah8b.jpg" }
        ]
    },
    {
        id: 2,
        title: "Inception",
        year: 2010,
        rating: 8.8,
        genre: "Sci-Fi",
        poster: "https://image.tmdb.org/t/p/w500/9gk7adHYeDvHkCSEqAvQNLV5Uge.jpg",
        plot: "A thief who steals corporate secrets through the use of dream-sharing technology is given the inverse task of planting an idea into the mind of a C.E.O.",
        director: "Christopher Nolan",
        cast: [
            { name: "Leonardo DiCaprio", role: "Cobb", img: "https://image.tmdb.org/t/p/w200/wo2hJpn04vbtmh0B9utCFdsQhxM.jpg" },
            { name: "Joseph Gordon-Levitt", role: "Arthur", img: "https://image.tmdb.org/t/p/w200/z2clXq8X1V0sW2E6hW4pPzFvB0.jpg" }
        ]
    },
    {
        id: 3,
        title: "The Godfather",
        year: 1972,
        rating: 9.2,
        genre: "Crime",
        poster: "https://image.tmdb.org/t/p/w500/3bhkrj58Vtu7enYsRolD1fZdja1.jpg",
        plot: "The aging patriarch of an organized crime dynasty transfers control of his clandestine empire to his reluctant son.",
        director: "Francis Ford Coppola",
        cast: [
            { name: "Marlon Brando", role: "Don Vito Corleone", img: "https://image.tmdb.org/t/p/w200/fuTEPMsBtV1zE98ujPONbKiYDc2.jpg" },
            { name: "Al Pacino", role: "Michael Corleone", img: "https://image.tmdb.org/t/p/w200/fMDFeVf0pjopTJbyRSLFadCN3a.jpg" }
        ]
    },
    {
        id: 4,
        title: "Pulp Fiction",
        year: 1994,
        rating: 8.9,
        genre: "Crime",
        poster: "https://image.tmdb.org/t/p/w500/d5iIlFn5s0ImszYzBPb8JPIfbXD.jpg",
        plot: "The lives of two mob hitmen, a boxer, a gangster and his wife, and a pair of diner bandits intertwine in four tales of violence and redemption.",
        director: "Quentin Tarantino",
        cast: [
            { name: "John Travolta", role: "Vincent Vega", img: "https://image.tmdb.org/t/p/w200/sHnrqsQjAGqJ0GO5A6QW8aZqFfS.jpg" },
            { name: "Samuel L. Jackson", role: "Jules Winnfield", img: "https://image.tmdb.org/t/p/w200/mXN4Gw9tZJVKrLJHde2IHUZe5ZJ.jpg" }
        ]
    },
    {
        id: 5,
        title: "Interstellar",
        year: 2014,
        rating: 8.6,
        genre: "Sci-Fi",
        poster: "https://image.tmdb.org/t/p/w500/gEU2QniL6E8AHtMY4kRFWebh72W.jpg",
        plot: "A team of explorers travel through a wormhole in space in an attempt to ensure humanity's survival.",
        director: "Christopher Nolan",
        cast: [
            { name: "Matthew McConaughey", role: "Cooper", img: "https://image.tmdb.org/t/p/w200/sY2m2M37m6SvSAZ9qR5sB15hw0I.jpg" },
            { name: "Anne Hathaway", role: "Brand", img: "https://image.tmdb.org/t/p/w200/tLelKoPNiyJCSEtQTz1FGv4TLGc.jpg" }
        ]
    }
];

// DOM Elements
const movieGrid = document.getElementById('movieGrid');
const searchInput = document.getElementById('searchInput');
const genreFilter = document.getElementById('genreFilter');
const sortFilter = document.getElementById('sortFilter');
const browseView = document.getElementById('browse-view');
const movieView = document.getElementById('movie-view');
const movieDetailsContainer = document.getElementById('movieDetailsContainer');

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    renderMovies(moviesData);
});

// 1. Render Movies in Grid
function renderMovies(movies) {
    movieGrid.innerHTML = '';
    
    if(movies.length === 0) {
        movieGrid.innerHTML = '<p style="color: #fff; grid-column: 1/-1; text-align: center;">No movies found.</p>';
        return;
    }

    movies.forEach(movie => {
        const card = document.createElement('div');
        card.className = 'movie-card';
        card.onclick = () => openMoviePage(movie.id);
        
        card.innerHTML = `
            <div class="poster-wrapper">
                <img src="${movie.poster}" alt="${movie.title}">
            </div>
            <div class="card-info">
                <div class="rating-badge">
                    <i class="material-icons">star</i>
                    <span>${movie.rating}/10</span>
                </div>
                <h3 class="movie-title">${movie.title}</h3>
                <div class="movie-meta">
                    <span>${movie.year}</span> • <span>${movie.genre}</span>
                </div>
            </div>
        `;
        movieGrid.appendChild(card);
    });
}

// 2. Filtering and Sorting Logic
function updateView() {
    const searchTerm = searchInput.value.toLowerCase();
    const selectedGenre = genreFilter.value;
    const sortValue = sortFilter.value;

    // Filter
    let filtered = moviesData.filter(movie => {
        const matchesSearch = movie.title.toLowerCase().includes(searchTerm);
        const matchesGenre = selectedGenre === 'all' || movie.genre === selectedGenre;
        return matchesSearch && matchesGenre;
    });

    // Sort
    filtered.sort((a, b) => {
        if (sortValue === 'rating_desc') return b.rating - a.rating;
        if (sortValue === 'year_desc') return b.year - a.year;
        if (sortValue === 'year_asc') return a.year - b.year;
    });

    renderMovies(filtered);
}

// Event Listeners
searchInput.addEventListener('input', updateView);
genreFilter.addEventListener('change', updateView);
sortFilter.addEventListener('change', updateView);

// 3. Navigation Functions
function goHome() {
    browseView.classList.add('active');
    movieView.classList.remove('active');
    window.scrollTo(0, 0);
}

function openMoviePage(id) {
    const movie = moviesData.find(m => m.id === id);
    if (!movie) return;

    // Generate Cast HTML
    const castHTML = movie.cast.map(actor => `
        <div class="actor-card">
            <img src="${actor.img}" alt="${actor.name}" class="actor-img">
            <span class="actor-name">${actor.name}</span>
            <span class="character-name">${actor.role}</span>
        </div>
    `).join('');

    // Generate Detail HTML
    movieDetailsContainer.innerHTML = `
        <div class="hero-section">
            <div class="hero-poster">
                <img src="${movie.poster}" alt="${movie.title}">
            </div>
            <div class="hero-info">
                <h1>${movie.title}</h1>
                <div class="detail-meta">
                    <span>${movie.year}</span>
                    <span>${movie.rating}/10 <i class="material-icons" style="font-size:1rem; color:var(--accent)">star</i></span>
                    <span class="genre-tag">${movie.genre}</span>
                </div>
                <p class="plot">${movie.plot}</p>
                <div class="crew-info">
                    <p><strong>Director:</strong> ${movie.director}</p>
                </div>
            </div>
        </div>
        <div class="cast-section">
            <h3>Top Cast</h3>
            <div class="cast-grid">
                ${castHTML}
            </div>
        </div>
    `;

    browseView.classList.remove('active');
    movieView.classList.add('active');
    window.scrollTo(0, 0);
}
