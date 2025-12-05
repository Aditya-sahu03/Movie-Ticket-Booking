// src/pages/MovieDetails.jsx

import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { dummyShowsData, dummyDateTimeData } from "../assets/assets";
import DateSelect from "../components/DateSelect";
import MovieCard from "../components/MovieCard"; // 👉 FIXED: Import added

const MovieDetails = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const [movie, setMovie] = useState(null);

  useEffect(() => {
    const selectedMovie = dummyShowsData.find((item) => item._id === id);
    setMovie(selectedMovie || null);
    window.scrollTo(0, 0);
  }, [id]);

  if (!movie) {
    return (
      <div className="flex flex-col items-center justify-center h-screen text-white bg-black">
        <h1 className="text-3xl font-bold">Movie Not Found</h1>
      </div>
    );
  }

  const language = movie.original_language?.toUpperCase() || "ENGLISH";
  const genres = movie.genres?.map((g) => g.name).join(", ");

  return (
    <div className="min-h-screen bg-[#050509] text-white">
      <main className="px-10 pt-10 pb-16 mt-[70px]">
        <div className="flex flex-col md:flex-row gap-12 max-w-6xl mx-auto items-start">
          {/* Poster */}
          <div className="relative">
            <div className="absolute -inset-10 bg-gradient-to-tr from-[#f72b58]/40 to-transparent blur-3xl opacity-80 -z-10" />
            <img
              src={movie.poster_path}
              alt={movie.title}
              className="rounded-3xl w-50 md:w-64 lg:w-80 object-cover shadow-[0_0_55px_rgba(0,0,0,0.9)]"
            />
          </div>

          {/* Text */}
          <div className="flex-1 flex flex-col gap-4 max-w-2xl mt-4 md:mt-0">
            <p className="text-primary font-semibold tracking-[0.25em] uppercase text-xs">
              {language}
            </p>

            <h1 className="text-4xl md:text-5xl font-bold leading-tight">
              {movie.title}
            </h1>

            <p className="text-sm flex items-center gap-2 text-pink-400">
              ⭐ <span className="text-white font-semibold">{movie.vote_average}</span>
              <span className="text-gray-300">User Rating</span>
            </p>

            <p className="text-sm md:text-base text-gray-300 leading-7">
              {movie.overview}
            </p>

            <p className="text-gray-400 font-medium text-sm md:text-base">
              {movie.runtime} mins • {genres} • {movie.release_date}
            </p>

            {/* Buttons */}
            <div className="flex flex-wrap items-center gap-4 mt-4">
              <button className="flex items-center gap-2 px-7 py-3 text-sm bg-[#1b2330] hover:bg-[#222e41] transition rounded-md font-semibold cursor-pointer active:scale-95">
                ▶ Watch Trailer
              </button>

              {/* Scroll to Choose Date */}
              <button
                onClick={() =>
                  document.getElementById("dateSelect").scrollIntoView({ behavior: "smooth" })
                }
                className="px-10 py-3 text-sm bg-primary hover:bg-[#ff4a6b] transition rounded-md font-semibold cursor-pointer active:scale-95"
              >
                Buy Tickets
              </button>
            </div>

            {/* Cast */}
            <div className="mt-10">
              <p className="text-lg font-medium">Your Favorite Cast</p>
              <div className="overflow-x-auto mt-6 pb-2 cast-scroll">
                <div className="flex items-center gap-4 w-max px-1">
                  {movie.casts?.slice(0, 12).map((cast, index) => (
                    <div key={index} className="flex flex-col items-center text-center">
                      <img
                        src={cast.profile_path}
                        alt={cast.name}
                        className="rounded-full h-20 w-20 aspect-square object-cover"
                      />
                      <p className="font-medium text-xs mt-3">{cast.name}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Date Selector */}
            <DateSelect dateTime={dummyDateTimeData} id={id} />
          </div>
        </div>

        {/* ⭐ You May Also Like (Moved out properly) */}
        <p className="text-lg font-medium mt-20 mb-8">You May Also Like</p>
        <div className="flex flex-wrap max-sm:justify-center gap-8">
          {dummyShowsData.slice(0, 4).map((movie, index) => (
            <MovieCard key={index} movie={movie} />
          ))}
        </div>

        <div className="flex justify-center mt-20">
          <button
            onClick={() => {
              navigate("/movies");
              scrollTo(0, 0);
            }}
            className="px-10 py-3 text-sm bg-primary hover:bg-primary-dull transition rounded-md font-medium cursor-pointer"
          >
            Show more
          </button>
        </div>
      </main>
    </div>
  );
};

export default MovieDetails;
