import React, { useEffect } from "react";
import { dummyShowsData } from "../assets/assets";
import MovieCard from "../components/MovieCard";
import BlurCircle from "../components/BlurCircle";

const Movies = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-[#050509] text-white pt-28 pb-20 relative">
      {/* Decorative Blur Effects */}
      <BlurCircle top="-120px" left="-120px" />
      <BlurCircle bottom="-50px" right="-100px" />

      <main className="px-6 md:px-16 lg:px-32">
        <h1 className="text-3xl md:text-4xl font-bold mb-12 text-center md:text-left">
          Now Showing
        </h1>

        {dummyShowsData.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
            {dummyShowsData.map((movie, index) => (
              <MovieCard key={index} movie={movie} />
            ))}
          </div>
        ) : (
          <p className="text-gray-400 text-center text-lg">
            No movies available
          </p>
        )}
      </main>
    </div>
  );
};

export default Movies;
