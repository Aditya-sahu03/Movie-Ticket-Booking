import React from "react";

const ListShows = () => {
  const rows = [
    ["Avatar 2", "2025-05-12 7:00PM", "221", "$30"],
    ["Avatar 2", "2025-05-12 7:00PM", "343", "$30"],
  ];

  return (
    <div>
      <h1 className="text-3xl font-bold mb-10">
        List <span className="text-primary">Shows</span>
      </h1>

      <table className="w-full text-left border-separate border-spacing-y-2">
        <thead>
          <tr className="bg-primary/30">
            <th className="p-3 rounded-l-md">Movie Name</th>
            <th>Show Time</th>
            <th>Total Booking</th>
            <th className="rounded-r-md">Earning</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={i} className="bg-primary/10">
              {row.map((cell, x) => (
                <td key={x} className="p-3">{cell}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ListShows;
