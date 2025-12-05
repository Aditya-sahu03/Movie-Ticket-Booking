// src/components/TrailersSection.jsx
import React, { useState } from "react";
import { dummyTrailers } from "../assets/assets";
import ReactPlayer from "react-player";
import BlurCircle from "./BlurCircle";
import { PlayCircleIcon } from "@heroicons/react/24/outline";

const TrailersSection = () => {
  const [currentTrailer, setCurrentTrailer] = useState(dummyTrailers[0]);
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <div className="px-6 md:px-16 lg:px-24 xl:px-44 py-20 overflow-hidden">
      <p className="text-gray-300 font-medium text-lg max-w-[960px] mx-auto">
        Trailers
      </p>

      <div className="relative mt-6">
        <BlurCircle top="-100px" right="-150px" />

        <ReactPlayer
          url={currentTrailer?.videoUrl}
          controls
          playing={isPlaying}
          onPlay={() => setIsPlaying(true)}
          className="mx-auto max-w-full rounded-lg overflow-hidden"
          width="960px"
          height="540px"
        />

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 md:gap-8 mt-8 max-w-3xl mx-auto">
          {dummyTrailers.map((trailer, index) => (
            <div
              key={index}
              className="relative hover:opacity-90 hover:-translate-y-1 transform transition duration-300 cursor-pointer"
              onClick={() => {
                setCurrentTrailer(trailer);
                setIsPlaying(true);
              }}
            >
              <img
                src={trailer.image}
                alt="Trailer Thumbnail"
                className="rounded-lg w-full h-full object-cover brightness-75"
              />

              <PlayCircleIcon
                strokeWidth={1.6}
                className="absolute top-1/2 left-1/2 w-8 h-8 md:w-12 md:h-12 transform -translate-x-1/2 -translate-y-1/2"
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TrailersSection;
