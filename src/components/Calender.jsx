import { useState, useEffect, useRef } from "react";
import CalendarGrid from "./CalenderGrid";
import NotesPanel from "./NotesPanel";
import CalenderHeader from "./CalenderHeader";
import { monthImages } from "../Utils/monthImages";
import ColorThief from "color-thief-browser";

export default function Calendar() {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [startDate, setStartDate] = useState(null);
  const [endDate, setEndDate] = useState(null);
  const [themeColor, setThemeColor] = useState("rgb(0,0,0)");

  const imgRef = useRef(null);

  const imageUrl = monthImages[currentDate.getMonth()];

 useEffect(() => {
  const img = imgRef.current;
  if (!img) return;

  img.crossOrigin = "Anonymous";

  const handleLoad = () => {
    try {
      const colorThief = new ColorThief();
      const color = colorThief.getColor(img);
      setThemeColor(`rgb(${color[0]}, ${color[1]}, ${color[2]})`);
    } catch (error) {
      console.log("Color extraction failed:", error);
      setThemeColor("rgb(0,0,0)"); // fallback
    }
  };

  if (img.complete) {
    handleLoad();
  } else {
    img.addEventListener("load", handleLoad);
    return () => img.removeEventListener("load", handleLoad);
  }
}, [imageUrl]);

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col md:flex-row">

      {/* Hidden image for color extraction */}
      {/* <img ref={imgRef} src={imageUrl} alt="" style={{ display: "none" }} /> */}

      {/* IMAGE */}
      <div
        className="md:w-1/3 h-64 md:h-auto bg-cover bg-center relative"
        style={{ backgroundImage: `url(${imageUrl})` }}
      >
        <div className="absolute inset-0 bg-black/30" />
        <div className="absolute bottom-4 left-4 text-white text-xl font-bold">
          Calendar
        </div>
      </div>

      {/* CONTENT */}
      <div className="md:w-2/3 p-6">
        <div className="bg-white p-4 rounded-xl shadow">

          <CalenderHeader
            currentDate={currentDate}
            setCurrentDate={setCurrentDate}
            themeColor={themeColor}
          />

          <CalendarGrid
            currentDate={currentDate}
            startDate={startDate}
            endDate={endDate}
            setStartDate={setStartDate}
            setEndDate={setEndDate}
            themeColor={themeColor}
          />

          <NotesPanel
            startDate={startDate}
            endDate={endDate}
            themeColor={themeColor}
          />

        </div>
      </div>
    </div>
  );
}