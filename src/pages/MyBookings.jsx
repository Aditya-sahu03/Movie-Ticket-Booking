import React, { useEffect, useState } from "react";
import axios from "axios";

import { useUser } from "@clerk/clerk-react";
import { dateFormat } from "../lib/dateFormat";



const MyBookings = () => {
  const { user, isSignedIn } = useUser();
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  const getMyBookings = async () => {
    if (!isSignedIn) {
      setLoading(false);
      return;
    }

    try {
      setLoading(true);

      // If your backend does not need JWT, you can remove headers.
      const response = await axios.get("/api/bookings/my-bookings", {
        headers: {
          Authorization: `Bearer ${user?.jwt || ""}`,
        },
      });

      setBookings(response.data.bookings || []);
    } catch (err) {
      console.log("Error fetching bookings:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getMyBookings();
  }, [isSignedIn, user?.jwt]);

  if (!isSignedIn) {
    return (
      <div className="text-white px-6 md:px-16 lg:px-40 py-10 text-center">
        <h1 className="text-2xl font-bold mb-6">My Bookings</h1>
        <p className="text-gray-400">Please sign in to view your bookings.</p>
      </div>
    );
  }

  return (
    <div className="text-white px-6 md:px-16 lg:px-40 py-10">
      <h1 className="text-2xl font-bold mb-6">My Bookings</h1>

      {loading ? (
        <p>Loading your bookings...</p>
      ) : bookings.length === 0 ? (
        <p>No bookings found.</p>
      ) : (
        <div className="space-y-4">
          {bookings.map((item, index) => (
            <div
              key={index}
              className="bg-primary/10 border border-primary/20 rounded-lg p-4 flex flex-col md:flex-row justify-between"
            >
              <div className="flex flex-col md:flex-row gap-4">
                <img
                  src={item.show.movie.poster_path}
                  alt={item.show.movie.title}
                  className="w-28 rounded-lg object-cover"
                />

                <div>
                  <p className="font-semibold text-lg">
                    {item.show.movie.title}
                  </p>
                  <p className="text-gray-400 text-sm">
                    Seats: {item.bookedSeats.join(", ")}
                  </p>
                  <p className="text-gray-400 text-sm">
                    {dateFormat(item.show.showDateTime)}
                  </p>
                </div>
              </div>

              <div className="text-sm md:text-right mt-3 md:mt-0">
                <p className="font-semibold">
                  ₹{item.amount} / Ticket: {item.bookedSeats.length}
                </p>
                <p className={item.isPaid ? "text-green-400" : "text-red-400"}>
                  {item.isPaid ? "Paid" : "Not Paid"}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyBookings;
