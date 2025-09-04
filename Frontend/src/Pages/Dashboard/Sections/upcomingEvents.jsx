export default function UpcomingEvents() {
  const events = [
    { name: "Cynosure Festival", date: "24 March 2025" },
    { name: "Nightor Festival", date: "30 March 2025" },
    { name: "Cyndrex Festival", date: "03 April 2025" },
    { name: "Hyper Festival", date: "10 April 2025" },
    { name: "EDM Festival", date: "15 April 2025" },
  ];

  return (
    <div>
      <h2 className="font-bold mb-2">Upcoming Events</h2>
      <ul className="space-y-2">
        {events.map((event, i) => (
          <li key={i} className="p-2 border rounded hover:bg-gray-100">
            <b>{event.name}</b> <br />
            <span className="text-sm text-gray-600">{event.date}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}//placeholder
