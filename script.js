const movies = [
    {
        id: 1,
        title: 'Interstellar',
        year: 2014,
        rating: 8.7,
        genre: 'Sci-Fi',
        mood: 'Mind-Bending',
        time: '2+ hours',
        poster: 'https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?auto=format&fit=crop&w=600&q=80',
        overview: 'A team of explorers travel through a wormhole in space to save humanity.',
        summary: {
            'spoiler-free': 'A breathtaking space journey about hope, love, and survival through time and gravity.',
            detailed: 'The story follows a group of astronauts who leave Earth to find a new home for humanity, while the emotional core revolves around love, memory, and sacrifice.'
        }
    },
    {
        id: 2,
        title: 'Inception',
        year: 2010,
        rating: 8.8,
        genre: 'Action',
        mood: 'Exciting',
        time: '2+ hours',
        poster: 'https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?auto=format&fit=crop&w=600&q=80',
        overview: 'A skilled thief enters dreams to steal secrets and plant ideas.',
        summary: {
            'spoiler-free': 'A smart and stylish dream-heist thriller that keeps twisting your perception of reality.',
            detailed: 'Dom Cobb leads a team into layered dreams to perform an impossible mission, balancing action with deep questions about memory and guilt.'
        }
    },
    {
        id: 3,
        title: 'La La Land',
        year: 2016,
        rating: 8.0,
        genre: 'Romance',
        mood: 'Romantic',
        time: '1-2 hours',
        poster: 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=600&q=80',
        overview: 'A jazz pianist and an aspiring actress fall in love in Los Angeles.',
        summary: {
            'spoiler-free': 'A joyful and bittersweet musical about dreams, love, and the paths people choose.',
            detailed: 'The film blends music, romance, and ambition, showing how two talented people can inspire each other while still following different futures.'
        }
    },
    {
        id: 4,
        title: 'The Dark Knight',
        year: 2008,
        rating: 9.0,
        genre: 'Action',
        mood: 'Exciting',
        time: '2+ hours',
        poster: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?auto=format&fit=crop&w=600&q=80',
        overview: 'Batman faces the Joker in a battle for Gotham City.',
        summary: {
            'spoiler-free': 'A powerful crime epic about fear, justice, and whether heroes can survive a city falling apart.',
            detailed: 'The Joker pushes Gotham to its limits while Batman is forced to make difficult choices about how justice should work.'
        }
    },
    {
        id: 5,
        title: 'The Grand Budapest Hotel',
        year: 2014,
        rating: 8.1,
        genre: 'Comedy',
        mood: 'Happy',
        time: '1-2 hours',
        poster: 'https://images.unsplash.com/photo-1524985069026-dd778a71c7b4?auto=format&fit=crop&w=600&q=80',
        overview: 'A concierge and his lobby boy become involved in a jewel heist.',
        summary: {
            'spoiler-free': 'A stylish, funny, and surprisingly heartfelt adventure about friendship and artful living.',
            detailed: 'The film follows a concierge and his protege through a changing Europe, mixing comedy, elegance, and a surprisingly emotional look at memory.'
        }
    }
];

const modal = document.getElementById('movieModal');
const closeBtn = document.querySelector('.close');
const themeToggle = document.getElementById('themeToggle');
const searchInput = document.getElementById('searchInput');
const searchBtn = document.getElementById('searchBtn');
const voiceSearchBtn = document.getElementById('voiceSearchBtn');
const moviesGrid = document.getElementById('moviesGrid');
const recommendationResults = document.getElementById('recommendationResults');
const summaryMovieSelect = document.getElementById('summaryMovieSelect');
const reviewMovieSelect = document.getElementById('reviewMovieSelect');
const summaryText = document.getElementById('summaryText');
const sentimentScore = document.getElementById('sentimentScore');
const sentimentFill = document.getElementById('sentimentFill');
const prosList = document.getElementById('prosList');
const consList = document.getElementById('consList');
const moodResults = document.getElementById('moodResults');
const hiddenGems = document.getElementById('hiddenGems');
const watchlistText = document.getElementById('watchlistText');
const roastText = document.getElementById('roastText');
const modalPoster = document.getElementById('modalPoster');
const modalTitle = document.getElementById('modalTitle');
const modalRating = document.getElementById('modalRating');
const modalYear = document.getElementById('modalYear');
const modalOverview = document.getElementById('modalOverview');

let selectedMode = 'spoiler-free';

function applyTheme(theme) {
    document.body.setAttribute('data-theme', theme);
    localStorage.setItem('movie-theme', theme);
    themeToggle.textContent = theme === 'light' ? '🌙 Dark' : '☀️ Light';
}

function openModal(movie) {
    modalPoster.src = movie.poster;
    modalTitle.textContent = movie.title;
    modalRating.innerHTML = `<strong>Rating:</strong> ⭐ ${movie.rating}`;
    modalYear.innerHTML = `<strong>Release Year:</strong> ${movie.year}`;
    modalOverview.textContent = movie.overview;
    modal.style.display = 'flex';
}

function closeModal() {
    modal.style.display = 'none';
}

function renderMovies(list) {
    moviesGrid.innerHTML = '';

    list.forEach((movie) => {
        const card = document.createElement('div');
        card.className = 'movie-card';
        card.innerHTML = `
            <img src="${movie.poster}" alt="${movie.title} Poster">
            <div class="movie-info">
                <h3 class="movie-title">${movie.title}</h3>
                <div class="movie-meta">
                    <span>⭐ ${movie.rating}</span>
                    <span>${movie.year}</span>
                </div>
                <div class="card-buttons">
                    <button class="details-btn" data-id="${movie.id}">Details</button>
                    <button class="fav-btn">❤️ Favorite</button>
                </div>
            </div>
        `;
        moviesGrid.appendChild(card);
    });
}

function populateSelects() {
    const options = movies.map((movie) => `<option value="${movie.id}" ${movie.id === 1 ? 'selected' : ''}>${movie.title}</option>`).join('');
    summaryMovieSelect.innerHTML = options;
    reviewMovieSelect.innerHTML = options;
}

function getMovieById(id) {
    return movies.find((movie) => movie.id === Number(id));
}

function updateSummary() {
    const movie = getMovieById(summaryMovieSelect.value);
    summaryText.textContent = movie.summary[selectedMode];
}

function updateReviewAnalysis() {
    const movie = getMovieById(reviewMovieSelect.value);
    const positive = movie.id === 1 ? 93 : movie.id === 2 ? 91 : 89;
    const pros = movie.id === 1
        ? ['Story', 'Acting', 'Visuals']
        : movie.id === 2
            ? ['Score', 'Pacing', 'Concept']
            : ['Music', 'Performance', 'Direction'];
    const cons = movie.id === 1
        ? ['Length', 'Complexity']
        : movie.id === 2
            ? ['Confusing at times', 'Heavy exposition']
            : ['Predictable ending', 'Slow start'];

    sentimentScore.textContent = `${positive}% Positive`;
    sentimentFill.style.width = `${positive}%`;
    prosList.innerHTML = pros.map((item) => `<li>✓ ${item}</li>`).join('');
    consList.innerHTML = cons.map((item) => `<li>✗ ${item}</li>`).join('');
}

function updateMoodResults(mood) {
    const filtered = movies.filter((movie) => movie.mood === mood || movie.genre === mood);
    moodResults.innerHTML = filtered.map((movie) => `
        <div class="mood-card">
            <strong>${movie.title}</strong>
            <p>${movie.genre} • ${movie.year}</p>
        </div>
    `).join('');
}

function updateRecommendations() {
    const genre = document.getElementById('genreSelect').value;
    const mood = document.getElementById('moodSelect').value;
    const time = document.getElementById('timeSelect').value;

    const filtered = movies.filter((movie) =>
        (movie.genre === genre || movie.mood === mood) &&
        (movie.time === time || time === '1-2 hours')
    );

    const list = filtered.length ? filtered : movies.slice(0, 3);
    recommendationResults.innerHTML = list.map((movie) => `
        <div class="recommendation-card">
            <strong>${movie.title}</strong>
            <p>${movie.genre} • ${movie.mood} • ${movie.rating} ⭐</p>
        </div>
    `).join('');
}

function updateWatchlist() {
    const predicted = movies.filter((movie) => movie.genre === 'Sci-Fi' || movie.mood === 'Exciting').slice(0, 2);
    watchlistText.textContent = `Based on your taste, you are most likely to watch ${predicted.map((movie) => movie.title).join(' and ')} next.`;
}

function updateHiddenGems() {
    const gems = [
        { title: 'Moon', rating: 7.9, genre: 'Sci-Fi' },
        { title: 'A Separation', rating: 8.4, genre: 'Drama' },
        { title: 'The Nice Guys', rating: 7.8, genre: 'Comedy' }
    ];

    hiddenGems.innerHTML = gems.map((movie) => `
        <div class="hidden-card">
            <strong>${movie.title}</strong>
            <p>${movie.genre} • ${movie.rating} ⭐</p>
        </div>
    `).join('');
}

function updateRoast() {
    roastText.textContent = 'You watched 43 sci-fi movies this month. Are you secretly planning a mission to Mars?';
}

const savedTheme = localStorage.getItem('movie-theme') || 'dark';
applyTheme(savedTheme);

renderMovies(movies);
populateSelects();
updateSummary();
updateReviewAnalysis();
updateMoodResults('Exciting');
updateRecommendations();
updateWatchlist();
updateHiddenGems();
updateRoast();

moviesGrid.addEventListener('click', (event) => {
    const target = event.target;
    if (target.classList.contains('details-btn')) {
        const movie = getMovieById(target.dataset.id);
        openModal(movie);
    }
});

closeBtn.addEventListener('click', closeModal);
window.addEventListener('click', (event) => {
    if (event.target === modal) {
        closeModal();
    }
});

themeToggle.addEventListener('click', () => {
    const currentTheme = document.body.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
    applyTheme(currentTheme);
});

searchBtn.addEventListener('click', () => {
    const query = searchInput.value.trim().toLowerCase();
    const filtered = movies.filter((movie) =>
        movie.title.toLowerCase().includes(query) ||
        movie.genre.toLowerCase().includes(query)
    );
    renderMovies(filtered.length ? filtered : movies);
});

voiceSearchBtn.addEventListener('click', () => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
        alert('Voice search is not supported in this browser.');
        return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = 'en-US';
    recognition.onresult = (event) => {
        const transcript = event.results[0][0].transcript;
        searchInput.value = transcript;
        const filtered = movies.filter((movie) =>
            movie.title.toLowerCase().includes(transcript.toLowerCase()) ||
            movie.genre.toLowerCase().includes(transcript.toLowerCase())
        );
        renderMovies(filtered.length ? filtered : movies);
    };
    recognition.start();
});

document.getElementById('recommendBtn').addEventListener('click', updateRecommendations);
document.getElementById('summaryBtn').addEventListener('click', updateSummary);
document.getElementById('analyzeBtn').addEventListener('click', updateReviewAnalysis);
document.getElementById('predictBtn').addEventListener('click', updateWatchlist);
document.getElementById('roastBtn').addEventListener('click', updateRoast);

document.querySelectorAll('.summary-mode').forEach((button) => {
    button.addEventListener('click', () => {
        document.querySelectorAll('.summary-mode').forEach((btn) => btn.classList.remove('active'));
        button.classList.add('active');
        selectedMode = button.dataset.mode;
        updateSummary();
    });
});

document.querySelectorAll('.mood-buttons button').forEach((button) => {
    button.addEventListener('click', () => {
        updateMoodResults(button.dataset.mood);
    });
});
