import React, { useState } from "react";
import BlurCircle from "./BlurCircle";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

const DateSelect = ({ dateTime, id }) => {
  const navigate = useNavigate();
  const [selected, setSelected] = useState(null);

  const onBookHandler = () => {
    if (!selected) {
      return toast("Please select a date");
    }
    navigate(`/movies/${id}/${selected}`);
    scrollTo(0, 0);
  };

  return (
    <div id="dateSelect" className="pt-10">
      <div className="relative max-w-5xl mx-auto p-8 rounded-2xl border border-[#ff4b6b]/40 bg-gradient-to-r from-[#4a171e] via-[#361018] to-[#241018]">
        <BlurCircle top="-120px" left="-120px" />
        <BlurCircle top="120px" right="-40px" />

        <div className="flex items-center justify-between gap-10">
          <div>
            <p className="text-xl font-semibold text-white">Choose Date</p>

            <div className="flex items-center gap-6 text-sm mt-8 text-white">
              <button className="w-8 h-8 flex items-center justify-center rounded-full bg-white/20 hover:bg-white/30">
                <ChevronLeft size={20} />
              </button>

              <span className="flex flex-wrap gap-6">
                {Object.keys(dateTime).map((date) => (
                  <button
                    key={date}
                    onClick={() => setSelected(date)}
                    className={`flex flex-col items-center justify-center h-14 w-14 rounded-full transition ${
                      selected === date
                        ? "bg-primary text-white"
                        : "bg-white/10 border border-primary/70 hover:bg-[#ff4b6b] hover:text-white"
                    }`}
                  >
                    <span className="text-base font-semibold">
                      {new Date(date).getDate()}
                    </span>
                    <span className="text-xs opacity-80">
                      {new Date(date).toLocaleDateString("en-US", {
                        month: "short",
                      })}
                    </span>
                  </button>
                ))}
              </span>

              <button className="w-8 h-8 flex items-center justify-center rounded-full bg-white/20 hover:bg-white/30">
                <ChevronRight size={20} />
              </button>
            </div>
          </div>

          <button
            onClick={onBookHandler}
            className="bg-[#ff4b6b] text-white px-10 py-3 rounded-md font-semibold hover:bg-[#ff647f] transition-all"
          >
            Book Now
          </button>
        </div>
      </div>
    </div>
  );
};

export default DateSelect;
