const FilterBar = () => {
  return (
    <div className="flex justify-between items-center p-4 bg-gray-50 border-b">
      <div className="flex gap-4">
        <button className="px-4 py-2 bg-gray-200 rounded-lg">Filter</button>
        <select className="border px-3 py-2 rounded-lg">
          <option>Status</option>
          <option>Upcoming</option>
          <option>Pending</option>
          <option>Closed</option>
        </select>
        <input type="date" className="border px-3 py-2 rounded-lg" />
      </div>
    </div>
  );
};

export default FilterBar;
