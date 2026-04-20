import {
    LineChart,
    Line,
    XAxis,
    YAxis,
    Tooltip,
    ResponsiveContainer
  } from "recharts";
  
  export default function StatsChart({ sessions }) {
    const map = {};
  
    sessions.forEach((s) => {
      const date = new Date(s.createdAt.seconds * 1000).toLocaleDateString();
      map[date] = (map[date] || 0) + s.duration;
    });
  
    const data = Object.keys(map).map((d) => ({
      date: d,
      minutes: map[d]
    }));
  
    return (
      <div className="bg-white dark:bg-gray-800 p-5 rounded-xl shadow">
        <h2 className="mb-4 font-semibold">Study Trend</h2>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={data}>
            <XAxis dataKey="date" />
            <YAxis />
            <Tooltip />
            <Line dataKey="minutes" />
          </LineChart>
        </ResponsiveContainer>
      </div>
    );
  }