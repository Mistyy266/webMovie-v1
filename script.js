const searchButton = document.querySelector(".search-button");
const inputKeyword = document.querySelector(".input-keyword");
const movieContainer = document.querySelector(".movie-container");

function renderEmpty(message = "Film tidak tersedia!") {
    movieContainer.innerHTML = `
    <div class="col mt-5 text-center fs-3">
    <p>${message}</p>
    </div>
    `;
}

searchButton.addEventListener("click", async function () {
    const keyword = inputKeyword.value.trim();

    if (!keyword) {
        renderEmpty("anda tidak memasukan nama film!");
        return;
    }
    const movies = await getMovies(keyword);
    updateUI(movies);
});

inputKeyword.addEventListener("keydown", function (e) {
    if (e.key === "Enter") {
        e.preventDefault();
        searchButton.click();
    }
});

document.addEventListener("click", async function (e) {
    if (e.target.classList.contains("modal-detail-button")) {
        const imdbid = e.target.dataset.imdbid;
        const movieDetails = await getMovieDetails(imdbid);
        updateUIDetail(movieDetails);
    }
});

function getMovieDetails(imdbid) {
    return fetch("http://www.omdbapi.com/?apikey=d4e904b6&i=" + imdbid)
        .then((results) => results.json())
        .then((results) => results);
}

function updateUIDetail(details) {
    const modalBody = document.querySelector(".modal-body");
    modalBody.innerHTML = showMovieDetail(details);
}

function getMovies(keyword) {
    return fetch("http://www.omdbapi.com/?apikey=d4e904b6&s=" + keyword)
        .then((results) => results.json())
        .then((results) => results.Search);
}

function updateUI(movies) {
    if (!movies || movies.Response === "False" || !Array.isArray(movies)) {
        renderEmpty("Film tidak tersedia!");
        return;
    }
    let cards = "";
    movies.forEach((movie) => (cards += showCards(movie)));
    movieContainer.innerHTML = cards;
}

function renderError(message = "Databases film tidak tersedia!") {
    movieContainer.innerHTML = `
    <div class="col mt-5 text-center fs-3">
        <p>${message}</p>
    </div>`;
}

function showCards(movie) {
    return `<div class="col-md-4 my-3">
                <div class="card h-100">
                    <img src="${movie.Poster}" class="card-img-top" />
                    <div class="card-body">
                        <h5 class="card-title title-ellipsis">${movie.Title}</h5>
                        <h6 class="card-subtitle mb-2 text-muted">${movie.Year}</h6>
                        <a href="#" class="btn btn-primary mt-auto modal-detail-button" data-bs-toggle="modal" 
                        data-bs-target="#movieDetailModal" data-imdbid='${movie.imdbID}'>Show Details</a>
                    </div>
                </div>
            </div>`;
}

function showMovieDetail(details) {
    return `<div class="container-fluid">
                <div class="row">
                    <div class="col-md-3">
                        <img src="${details.Poster}" class="img-fluid" />
                    </div>
                    <div class="col-md">
                        <ul class="list-group">
                            <li class="list-group-item"><h4>${details.Title} (${details.Year})</h4></li>
                            <li class="list-group-item"><strong>Director : </strong>${details.Director}</li>
                            <li class="list-group-item"><strong>Actors : </strong>${details.Actors}</li>
                            <li class="list-group-item"><strong>Writer : </strong>${details.Writer}</li>
                            <li class="list-group-item"><strong>Plot : </strong> <br />${details.Plot}</li>
                        </ul>
                    </div>
                </div>
            </div>`;
}
