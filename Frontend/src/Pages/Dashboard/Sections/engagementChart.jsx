import { PieChart, Pie, Cell, Tooltip } from "recharts";

const data = [
  { name: "Event A", value: 450 },
  { name: "Event B", value: 250 },
  { name: "Event C", value: 170 },
  { name: "Event D", value: 370 },
  { name: "Event E", value: 290 },
];//placeholder

const COLORS = ["#8b5cf6", "#3b82f6", "#facc15", "#22c55e", "#ef4444"];

export default function EngagementChart() {
  return (
    <div>
      <h2 className="font-bold mb-4">Customer Engagement</h2>
      <PieChart width={250} height={250}>
        <Pie
          data={data}
          cx="50%"
          cy="50%"
          labelLine={false}
          outerRadius={90}
          dataKey="value"
        >
          {data.map((entry, index) => (
            <Cell key={index} fill={COLORS[index]} />
          ))}
        </Pie>
        <Tooltip />
      </PieChart>
    </div>
  );
}
