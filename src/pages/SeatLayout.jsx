// src/pages/SeatLayout.jsx

import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ClockIcon, ArrowRightIcon } from "lucide-react";
import { dummyShowsData, dummyDateTimeData, assets } from "../assets/assets";
import BlurCircle from "../components/BlurCircle";
import isoTimeFormat from "../lib/isoTimeFormat";
import toast from "react-hot-toast";

const SeatLayout = () => {
  const groupRows = [["A", "B"], ["C", "D"], ["E", "F"], ["G", "H"], ["I", "J"]];
  const { id, date } = useParams(); // 👍 Correct now
  const [selectedSeats, setSelectedSeats] = useState([]);
  const [selectedTime, setSelectedTime] = useState(null);
  const [show, setShow] = useState(null);
  const navigate = useNavigate();

  const getShow = () => {
    const showData = dummyShowsData.find((item) => item._id === id);
    if (showData) {
      setShow({
        movie: showData,
        dateTime: dummyDateTimeData,
      });
    }
  };

  // 🔥 Corrected execution of getShow()
  useEffect(() => {
    getShow();
  }, [id]);

  const handleSeatClick = (seatId) => {
    if (!selectedTime) return toast("Please select time first");
    if (!selectedSeats.includes(seatId) && selectedSeats.length >= 5)
      return toast("You can only select 5 seats");

    setSelectedSeats((prev) =>
      prev.includes(seatId)
        ? prev.filter((seat) => seat !== seatId)
        : [...prev, seatId]
    );
  };

  const renderSeats = (row) => (
    <div key={row} className="flex gap-3 justify-center items-center">
      {Array.from({ length: 9 }, (_, i) => {
        const seatId = `${row}${i + 1}`;
        const isSelected = selectedSeats.includes(seatId);

        return (
          <button
            key={seatId}
            className={`h-8 w-8 flex items-center justify-center rounded-md border
              transition cursor-pointer
              ${isSelected ? "bg-primary border-primary text-white" : "border-gray-500 text-gray-200"}
            `}
            onClick={() => handleSeatClick(seatId)}
          >
            {seatId}
          </button>
        );
      })}
    </div>
  );

  if (!show) {
    return (
      <div className="flex justify-center items-center min-h-screen text-white text-lg">
        Loading...
      </div>
    );
  }

  return (
    <div className="flex flex-col md:flex-row px-6 md:px-16 lg:px-32 py-10 text-white">

      <div className="w-60 bg-primary/10 border border-primary/30 rounded-lg p-6 h-max md:sticky md:top-20 shadow-md">
        <p className="text-lg font-semibold mb-4">Available Timings</p>

        <div className="space-y-2">
          {show.dateTime[date]?.map((item) => (
            <button
              key={item.time}
              onClick={() => setSelectedTime(item.time)}
              className={`flex items-center gap-2 px-4 py-2 rounded-md w-full
                transition font-medium text-sm
                ${selectedTime === item.time ? "bg-primary text-white" : "hover:bg-primary/30"}
              `}
            >
              <ClockIcon className="w-4 h-4" />
              {isoTimeFormat(item.time)}
            </button>
          ))}
        </div>
      </div>

      {/* Seats Section */}
      <div className="flex-1 flex flex-col items-center md:mt-0 mt-12 relative">

        <BlurCircle top="-100px" left="-100px" />
        <BlurCircle bottom="0" right="0" />

        <h1 className="text-2xl font-semibold mb-6">Select your seat</h1>

        <img src={assets.screenImage} alt="screen" className="w-72" />
        <p className="text-gray-400 text-sm mt-2 mb-12">SCREEN THIS SIDE</p>

        <div className="flex flex-col gap-8 text-xs text-gray-300">
          {groupRows.slice(0, 1)[0].map((r) => renderSeats(r))}
          {groupRows.slice(1).map((pair, index) => (
            <div key={index} className="flex flex-col gap-3">
              {pair.map((r) => renderSeats(r))}
            </div>
          ))}
        </div>

        <button
          disabled={!selectedSeats.length || !selectedTime}
          onClick={() => navigate("/my-bookings")}
          className="flex items-center gap-2 mt-16 px-10 py-3 bg-primary rounded-full 
          hover:bg-primary-dull transition text-sm font-medium disabled:bg-gray-500"
        >
          Proceed to Checkout
          <ArrowRightIcon strokeWidth={3} className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};

export default SeatLayout;
