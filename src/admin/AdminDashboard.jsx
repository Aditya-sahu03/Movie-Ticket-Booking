import React from "react";

const AdminDashboard = () => {
  return (
    <div>
      <h1 className="text-3xl font-bold mb-8">
        Admin <span className="text-primary">Dashboard</span>
      </h1>

      {/* Stats Cards */}
      <div className="grid grid-cols-4 gap-6 mb-14">
        {[
          ["Total Bookings", "73"],
          ["Total Revenue", "$1,060"],
          ["Active Movies", "3"],
          ["Total Users", "43"],
        ].map(([label, value]) => (
          <div
            key={label}
            className="bg-primary/20 px-6 py-4 rounded-lg border border-primary/40 shadow-lg"
          >
            <p className="text-sm text-gray-300">{label}</p>
            <p className="text-2xl font-bold">{value}</p>
          </div>
        ))}
      </div>

      <p className="text-lg font-semibold mb-4">Active Movies</p>

      <div className="flex gap-6">
        {[1,2,3].map((i) => (
          <div
            key={i}
            className="bg-primary/10 p-3 rounded-xl border border-primary/30 w-48"
          >
            <img
              src="/backgroundImage.png"
              alt="movie"
              className="rounded-lg mb-3"
            />
            <p className="text-sm">Avengers</p>
            <p className="text-primary">$29</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AdminDashboard;
