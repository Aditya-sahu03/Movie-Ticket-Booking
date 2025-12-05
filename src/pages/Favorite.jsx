import React from "react";
import { dummyShowsData } from "../assets/assets";
import MovieCard from "../components/MovieCard.jsx";
import BlurCircle from "../components/BlurCircle.jsx";

const Favorite = () => {
  return (
    <div className="min-h-screen bg-050509 text-white py-20">
      <main className="px-10 pt-10 pb-16 mt-20">
        <h1 className="text-4xl font-bold mb-12">Favorites</h1>
        {dummyShowsData.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {dummyShowsData.map((movie) => (
              <MovieCard key={movie._id} movie={movie} />
            ))}
          </div>
        ) : (
          <p className="text-gray-400 text-center">No favorites yet</p>
        )}
      </main>
    </div>
  );
};

export default Favorite;
