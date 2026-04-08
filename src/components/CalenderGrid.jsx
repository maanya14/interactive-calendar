import {
  format,
  isSameDay,
  isWithinInterval,
  isToday
} from "date-fns";
import { useState } from "react";
import { generateCalendar } from "../Utils/DateUtils";

const holidays = {
  "2026-01-01": "New Year's Day",
  "2026-01-26": "Republic Day",
  "2026-02-11": "Maha Shivaratri",
  "2026-02-12": "Maha Shivaratri",
  "2026-03-17": "Holi",
  "2026-04-14": "Good Friday",
  "2026-05-01": "Labour Day",
  "2026-06-17": "Eid al-Fitr",
  "2026-07-20": "Eid al-Adha",
  "2026-08-15": "Independence Day",
  "2026-09-15": "Onam",
  "2026-10-02": "Gandhi Jayanti",
  "2026-11-26": "Diwali",
  "2026-12-25": "Christmas"
};

export default function CalenderGrid({
  currentDate,
  startDate,
  endDate,
  setStartDate,
  setEndDate,
  themeColor
}) {
  const days = generateCalendar(currentDate);
  const [hoverDate, setHoverDate] = useState(null);

  const handleClick = (day) => {
    if (!startDate || (startDate && endDate)) {
      setStartDate(day);
      setEndDate(null);
      return;
    }

    if (day < startDate) {
      setEndDate(startDate);
      setStartDate(day);
    } else {
      setEndDate(day);
    }
  };

  return (
  <div>
    <div className="grid grid-cols-7 mb-2 text-center text-sm font-semibold">
  {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((day, i) => (
    <div
      key={i}
      className={`
        py-2 rounded-md
        ${
          i === 0 || i === 6
            ? "bg-red-100 text-red-500"   // weekends
            : "bg-gray-100 text-gray-600" // weekdays
        }
      `}
    >
      {day}
    </div>
  ))}
</div>

    <div className="grid grid-cols-7 gap-1">
      {days.map((day, i) => {
        const isStart = startDate && isSameDay(day, startDate);
        const isEnd = endDate && isSameDay(day, endDate);

        const isPreviewRange =
          startDate &&
          !endDate &&
          hoverDate &&
          isWithinInterval(day, {
            start: startDate < hoverDate ? startDate : hoverDate,
            end: startDate < hoverDate ? hoverDate : startDate
          });

        const isSelectedRange =
          startDate &&
          endDate &&
          isWithinInterval(day, {
            start: startDate < endDate ? startDate : endDate,
            end: startDate < endDate ? endDate : startDate
          });

        const dateKey = format(day, "yyyy-MM-dd");
        const holiday = holidays[dateKey];

        return (
          <div
            key={i}
            onClick={() => handleClick(day)}
            onMouseEnter={() => setHoverDate(day)}
            className="relative p-3 text-center cursor-pointer rounded-md transition-all duration-200 group"
            style={{
              border: isToday(day) ? "1px solid black" : "none",
              backgroundColor: isStart
                ? themeColor
                : isEnd
                ? "#444"
                : isSelectedRange
                ? "#d1d5db"
                : isPreviewRange
                ? "#e5e7eb"
                : "transparent",
              color: isStart || isEnd ? "white" : "black"
            }}
          >
            {format(day, "d")}

            {/* Holiday dot */}
            {holiday && (
              <span className="absolute bottom-1 left-1/2 -translate-x-1/2 text-[10px] text-red-500">
                ●
              </span>
            )}

            {/* Tooltip */}
            {holiday && (
              <div className="absolute -top-6 left-1/2 -translate-x-1/2 
                              bg-black text-white text-xs px-2 py-1 rounded 
                              opacity-0 group-hover:opacity-100 transition whitespace-nowrap z-10">
                {holiday}
              </div>
            )}
          </div>
        );
      })}
    </div>
  </div>
);
}