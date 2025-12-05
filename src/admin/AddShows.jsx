import React from "react";

const AddShows = () => {
  return (
    <div>
      <h1 className="text-3xl font-bold mb-10">
        Add <span className="text-primary">Shows</span>
      </h1>

      <input
        type="text"
        placeholder="Enter Show Price"
        className="bg-black/30 border border-primary/40 px-4 py-2 rounded mb-4 w-72"
      />

      <div className="flex gap-4 mb-10">
        <input
          type="date"
          className="bg-black/30 border border-primary/40 px-4 py-2 rounded"
        />
        <input
          type="time"
          className="bg-black/30 border border-primary/40 px-4 py-2 rounded"
        />
        <button className="bg-primary px-5 py-2 rounded">Add Time</button>
      </div>

      <button className="bg-primary px-7 py-3 rounded font-semibold">
        Add Show
      </button>
    </div>
  );
};

export default AddShows;
