import React from "react";
import { Link } from "react-router-dom";

export const Navbar = () => {
  return (
    <div>
      <nav class="navbar navbar-expand-lg navbar-dark bg-dark">
        <a class="navbar-brand" href="#">
          Navbar
        </a>
        <button
          class="navbar-toggler"
          type="button"
          data-toggle="collapse"
          data-target="#navbarSupportedContent"
          aria-controls="navbarSupportedContent"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span class="navbar-toggler-icon"></span>
        </button>

        <div class="collapse navbar-collapse" id="navbarSupportedContent">
          <ul class="navbar-nav mr-auto">
            <Link class="nav-item active">
              <Link class="nav-link" to="/netflixhome">
                NetflixHome
              </Link>
            </Link>
            <Link class="nav-item">
              <Link class="nav-link" to="/netflixshows">
                NetflixShows
              </Link>
            </Link>
            <Link class="nav-item">
              <Link class="nav-link" to="/netflixmovies">
                NetflixMovies
              </Link>
            </Link>
            <Link class="nav-item">
              <Link class="nav-link" to="/netflixseries">
                NetflixSeries
              </Link>
            </Link>
            <Link class="nav-item">
              <Link class="nav-link" to="/About">
                About
              </Link>
            </Link>
          </ul>
        </div>
      </nav>
    </div>
  );
};