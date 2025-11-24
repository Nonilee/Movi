// const API_KEY = "replace here with your apikey in the quote then host website with github ";

 const API_KEY = "7e2fb13fe2d53bb5e6dd3195be602373";

 const IMG_BASE_URL = "https://image.tmdb.org/t/p/w500";

    async function fetchMovies(url, containerId) {
      try {
        const res = await fetch(url);
        const data = await res.json();
        displayMovies(data.results, containerId);
      } catch (error) {
        console.error(`Error fetching movies for ${containerId}:, error`);
      }
    }

    function displayMovies(movies, containerId) {
      const container = document.getElementById(containerId);
      if (!container) {
        console.error(`No element found with id "${containerId}"`);
        return;
      }
      container.innerHTML = "";

      movies.forEach(movie => {
        const movieDiv = document.createElement("div");
        movieDiv.classList.add("movie-card");

        const poster = movie.poster_path
          ? `${IMG_BASE_URL}${movie.poster_path}`
          : "https://via.placeholder.com/150x225?text=No+Image";

        movieDiv.innerHTML = `
          <img src="${poster}" alt="${movie.title}">
          <h3>${movie.title}</h3>
          <p>⭐ ${movie.vote_average || "N/A"}</p>
        `;

        container.appendChild(movieDiv);
      });
    }
    function loadAllMovies() {
      fetchMovies(`https://api.themoviedb.org/3/movie/popular?api_key=${API_KEY}&language=en-US&page=1`, "popular");
      fetchMovies(`https://api.themoviedb.org/3/movie/top_rated?api_key=${API_KEY}&language=en-US&page=1`, "topRated");
      fetchMovies(`https://api.themoviedb.org/3/trending/movie/week?api_key=${API_KEY}`, "trending");
      fetchMovies(`https://api.themoviedb.org/3/movie/upcoming?api_key=${API_KEY}&language=en-US&page=1`, "upcoming");
    }
    async function searchMovies() {
      const query = document.getElementById("searchInput").value.trim();
      const searchSection = document.getElementById("searchSection");

      if (query === "") {
        searchSection.style.display = "none";
        return;
      }

      const url = `https://api.themoviedb.org/3/search/movie?api_key=${API_KEY}&query=${encodeURIComponent(query)}`;
      const res = await fetch(url);
      const data = await res.json();

      searchSection.style.display = "block";
      displayMovies(data.results, "searchResults");
    }
    // Ensure DOM is ready before running
    document.addEventListener("DOMContentLoaded", loadAllMovies);