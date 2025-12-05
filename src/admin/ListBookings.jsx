import React from "react";

const ListBookings = () => {
  const rows = [
    ["Aditya", "Avatar 2", "2025-05-12 7:00PM", "A1, A2", "$30"],
  ];

  return (
    <div>
      <h1 className="text-3xl font-bold mb-10">
        List <span className="text-primary">Bookings</span>
      </h1>

      <table className="w-full text-left border-separate border-spacing-y-2">
        <thead>
          <tr className="bg-primary/30">
            <th className="p-3">User Name</th>
            <th>Movie Name</th>
            <th>Show Time</th>
            <th>Seats</th>
            <th>Amount</th>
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

export default ListBookings;
