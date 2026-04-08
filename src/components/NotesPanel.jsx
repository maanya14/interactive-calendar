import { useEffect, useState } from "react";
import { format } from "date-fns";

export default function NotesPanel({ startDate, endDate, themeColor }) {
  const [note, setNote] = useState("");
  const [savedNote, setSavedNote] = useState("");

  const key =
    startDate && endDate
      ? `${format(startDate, "yyyy-MM-dd")}_${format(endDate, "yyyy-MM-dd")}`
      : null;

  useEffect(() => {
    if (!key) return;

    const stored = localStorage.getItem(key);
    if (stored) {
      setNote(stored);
      setSavedNote(stored);
    } else {
      setNote("");
      setSavedNote("");
    }
  }, [key]);

  const saveNote = () => {
    if (!key) return;

    localStorage.setItem(key, note);
    setSavedNote(note);
  };

  return (
    <div className="mt-6 bg-white p-4 rounded-xl shadow">
      
      <h2 className="text-lg font-semibold mb-2">Notes</h2>

      {startDate && endDate && (
        <p className="text-sm text-gray-500 mb-2">
          {format(startDate, "dd MMM")} → {format(endDate, "dd MMM")}
        </p>
      )}

      <textarea
        value={note}
        onChange={(e) => setNote(e.target.value)}
        className="w-full p-2 border rounded-lg mb-2"
      />

      <button
        onClick={saveNote}
        className="w-full py-2 text-white rounded-lg"
        style={{ backgroundColor: themeColor }}
      >
        Save Note
      </button>

      {savedNote && (
        <div className="mt-3 p-3 bg-gray-100 rounded-lg">
          {savedNote}
        </div>
      )}
    </div>
  );
}