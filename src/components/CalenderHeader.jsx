import { format, addMonths, subMonths } from "date-fns";

export default function CalenderHeader({ currentDate, setCurrentDate, themeColor }) {
  return (
    <div className="flex items-center justify-between mb-4">

      {/* LEFT BUTTON */}
      <button
        onClick={() => setCurrentDate(subMonths(currentDate, 1))}
        className="px-3 py-1 rounded text-white"
        style={{ backgroundColor: themeColor }}
      >
        ←
      </button>

      {/* MONTH TEXT */}
      <h2 className="text-xl font-semibold">
        {format(currentDate, "MMMM yyyy")}
      </h2>

      {/* RIGHT BUTTON */}
      <button
        onClick={() => setCurrentDate(addMonths(currentDate, 1))}
        className="px-3 py-1 rounded text-white"
        style={{ backgroundColor: themeColor }}
      >
        →
      </button>

    </div>
  );
}