import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip } from "recharts";

const data = [
  { name: "Week 1", sales: 35000 },
  { name: "Week 2", sales: 22000 },
  { name: "Week 3", sales: 46000 },
  { name: "Week 4", sales: 15000 },
  { name: "Week 5", sales: 28000 },
  { name: "Week 6", sales: 34000 },
  { name: "Week 7", sales: 22500 },
];

export default function SalesChart() {
  return (
    <div>
      <h2 className="font-bold mb-4">Net Sales</h2>
      <LineChart width={500} height={250} data={data}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="name" />
        <YAxis />
        <Tooltip />
        <Line type="monotone" dataKey="sales" stroke="#ef4444" strokeWidth={2} />
      </LineChart>
    </div>
  );
}
//placeholder