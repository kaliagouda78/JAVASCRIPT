const movies = [
  {
    title: "The Avengers",
    genres: ["Action", "Adventure"],
    description: "Earth's mightiest heroes must come together to save the world.",
    poster: "https://m.media-amazon.com/images/I/71niXI3lxlL._AC_SY679_.jpg"
  },
  {
    title: "Dumb and Dumber",
    genres: ["Comedy"],
    description: "Two good-hearted but incredibly stupid friends go on a cross-country road trip.",
    poster: "https://m.media-amazon.com/images/I/51XhwwlN3eL._AC_.jpg"
  },
  {
    title: "Jumanji: Welcome to the Jungle",
    genres: ["Adventure", "Comedy"],
    description: "Four teenagers are sucked into a magical video game.",
    poster: "https://m.media-amazon.com/images/I/91KkWf50SoL._AC_SY679_.jpg"
  },
  {
    title: "Mad Max: Fury Road",
    genres: ["Action", "Adventure"],
    description: "In a post-apocalyptic world, Max tries to survive with a group of rebels.",
    poster: "https://m.media-amazon.com/images/I/81FhFIKP3-L._AC_SL1500_.jpg"
  },
  {
    title: "The Hangover",
    genres: ["Comedy"],
    description: "Three buddies wake up from a bachelor party in Las Vegas, with no memory of the previous night.",
    poster: "https://m.media-amazon.com/images/I/81fLZxiB9zL._AC_SY679_.jpg"
  }
];

const filters = document.querySelectorAll('#genre-filters input[type="checkbox"]');
const movieList = document.getElementById('movies-list');

function filterMovies(selectedGenres) {
  return movies.filter(movie =>
    selectedGenres.some(genre => movie.genres.includes(genre))
  );
}

function displayMovies(moviesToShow) {
  if (moviesToShow.length === 0) {
    movieList.innerHTML = "<p>No movies found for selected genres.</p>";
    return;
  }
  movieList.innerHTML = moviesToShow.map(movie =>
    `<div class="movie-card">
      <img src="${movie.poster}" alt="${movie.title} poster">
      <h2>${movie.title}</h2>
      <p>${movie.description}</p>
      <small>${movie.genres.join(', ')}</small>
    </div>`
  ).join('');
}

function getSelectedGenres() {
  return Array.from(filters)
    .filter(cb => cb.checked)
    .map(cb => cb.value);
}

filters.forEach(cb =>
  cb.addEventListener('change', () => {
    const selectedGenres = getSelectedGenres();
    const filtered = selectedGenres.length ? filterMovies(selectedGenres) : movies;
    displayMovies(filtered);
  })
);

// On initial load, display all movies
displayMovies(movies);
