import React, { useState } from "react";
import { FaCalendarAlt, FaChevronDown, FaSearch } from "react-icons/fa";

const Topbar = ({ events, setFilteredEvents }) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [sortBy, setSortBy] = useState("Status");
  const [date, setDate] = useState("");

const handleFilter = () => {
  let filtered = [...events];

  if (searchTerm) {
    filtered = filtered.filter((event) =>
      event.name?.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }

  if (date) {
    const selectedDate = new Date(date);
    filtered = filtered.filter(
      (event) =>
        event.date &&
        new Date(event.date).toDateString() === selectedDate.toDateString()
    );
  }

  if (sortBy === "Status") {
    setFilteredEvents(filtered);
    return;
  }

  if (sortBy === "Popularity") {
  const order = {
    "High Popularity": 3,
    "Medium Popularity": 2,
    "Low Popularity": 1,
  };

  filtered.sort((a, b) => {
    const popA = order[a.popularity] || 0;
    const popB = order[b.popularity] || 0;
    return popB - popA; 
  });
}
  setFilteredEvents(filtered);
};

  React.useEffect(() => {
    handleFilter();
  }, [searchTerm, sortBy, date]);
  return (
    <div className="flex flex-col md:flex-row justify-between items-center p-2 md:p-4 border-b bg-white gap-4 max-w-[1000px] mx-auto">
      <div className="flex items-center gap-4">
        <h2 className="text-xl font-bold">Event Management Section</h2>
        <button className="px-4 py-2 border border-[#0122F5] text-[#0122F5] rounded-lg hover:bg-[#0122F5] hover:text-white transition flex items-center gap-1">
          <span>+ New Event</span>
        </button>
        <button className="px-4 py-2 border border-[#FA921B] text-[#FA921B] rounded-lg hover:bg-[#FA921B] hover:text-white transition flex items-center gap-1">
          <span>Attendee Insights</span>
          <FaChevronDown className="text-sm" />
        </button>
      </div>

      <div className="flex items-center gap-3">
        <div className="relative">
          <input
            type="text"
            placeholder="Search..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="border px-3 py-2 rounded-lg pl-8 focus:outline-none"
          />
          <FaSearch className="absolute left-2 top-1/2 transform -translate-y-1/2 text-gray-400" />
        </div>

        <div className="flex items-center border px-3 py-2 rounded-lg gap-2">
          <label htmlFor="sort">Sort By:</label>
          <select
            id="sort"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="outline-none"
          >
            <option value="Status">Status</option>
            <option value="Popularity">Popularity</option>
          </select>
        </div>

        <div className="flex items-center border px-3 py-2 rounded-lg gap-2">
          <FaCalendarAlt className="text-gray-400" />
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="outline-none"
          />
        </div>
      </div>
    </div>
  );
};

export default Topbar;
