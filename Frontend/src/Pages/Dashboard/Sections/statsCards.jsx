export default function StatsCards() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      <div className="bg-white p-4 rounded-lg shadow text-center">
        <p className="text-blue-500 font-bold">Events</p>
        <h2 className="text-2xl font-bold">28 Events</h2>
      </div>
      <div className="bg-white p-4 rounded-lg shadow text-center">
        <p className="text-yellow-500 font-bold">Bookings</p>
        <h2 className="text-2xl font-bold">2,7598</h2>
      </div>
      <div className="bg-white p-4 rounded-lg shadow text-center">
        <p className="text-green-500 font-bold">Revenue</p>
        <h2 className="text-2xl font-bold">623,500 LKR</h2>
      </div>
    </div>
  );
}//placeholder
