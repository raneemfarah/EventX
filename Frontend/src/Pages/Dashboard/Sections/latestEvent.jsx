export default function LatestEvent() {
  return (
    <div>
      <h2 className="font-bold mb-2">Latest Event</h2>
      <p><b>Event Name:</b> Alan Walker EDM Festival</p>
      <p><b>Date:</b> 28 March 2025</p>

      <div className="mt-4 grid grid-cols-6 gap-2">
        {Array.from({ length: 24 }).map((_, i) => (
          <div
            key={i}
            className={`h-6 rounded ${i % 3 === 0 ? "bg-purple-500" : "bg-gray-300"}`}
          ></div>
        ))}
      </div>
    </div>
  );
}//placeholder
