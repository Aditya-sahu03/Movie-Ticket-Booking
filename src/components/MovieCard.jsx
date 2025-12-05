import React from "react";
import { useNavigate } from "react-router-dom";
import { Star } from "lucide-react";
import TimeFormat from "../lib/TimeFormat"; // Fixed path

const MovieCard = ({ movie }) => {
  const navigate = useNavigate();

  return (
    <div 
      className="group relative bg-1b2330 rounded-3xl overflow-hidden cursor-pointer hover:scale-105 transition-all duration-300 shadow-2xl"
      onClick={() => navigate(`/movies/${movie._id}`)}
    >
      <div className="relative">
        <img 
          src={movie.backdrop_path || movie.poster_path} 
          alt={movie.title}
          className="w-full h-80 object-cover group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent"></div>
        <div className="absolute top-4 left-4 flex items-center gap-1 bg-black/50 px-3 py-1 rounded-full">
          <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
          <span className="font-semibold">{movie.vote_average}</span>
        </div>
      </div>
      <div className="p-6">
        <h3 className="font-bold text-xl mb-2 line-clamp-1">{movie.title}</h3>
        <p className="text-sm text-gray-400 mb-3">
          {new Date(movie.release_date).getFullYear()} •{" "}
          {movie.genres.slice(0, 2).map(g => g.name).join(" | ")}
        </p>
        <p className="text-sm text-gray-300">{TimeFormat(movie.runtime)}</p>
      </div>
    </div>
  );
};

export default MovieCard;
