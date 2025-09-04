export default function Notifications() {
  const notifications = [
    "Paycheck released for artists @Wayo Event",
    "Total revenue has been transferred to bank",
    "@Alan Walker Event in 3 days",
    "Paycheck released for artists @Cyndrex Event",
    "Paycheck released for artists @EDM Festival",
  ];

  return (
    <div>
      <h2 className="font-bold mb-2">Notifications</h2>
      <ul className="space-y-2">
        {notifications.map((note, i) => (
          <li key={i} className="p-2 border rounded hover:bg-gray-100">
            {note}
          </li>
        ))}
      </ul>
    </div>
  );
}
//placeholder