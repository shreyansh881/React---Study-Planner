import { useState } from "react";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import { FiBarChart2, FiTrendingUp, FiPieChart } from "react-icons/fi";

const COLORS = ["#7c3aed", "#06b6d4", "#10b981", "#f59e0b", "#ef4444", "#ec4899"];

export default function StatsChart({ sessions }) {
  const [chartType, setChartType] = useState("line");

  // Prepare data by date
  const dateMap = {};
  sessions.forEach((s) => {
    const date = new Date(s.createdAt.seconds * 1000).toLocaleDateString();
    dateMap[date] = (dateMap[date] || 0) + s.duration;
  });

  const dateData = Object.keys(dateMap)
    .sort((a, b) => new Date(a) - new Date(b))
    .map((d) => ({
      date: d,
      minutes: dateMap[d],
    }));

  // Prepare data by subject
  const subjectMap = {};
  sessions.forEach((s) => {
    subjectMap[s.subject] = (subjectMap[s.subject] || 0) + s.duration;
  });

  const subjectData = Object.entries(subjectMap).map(([subject, minutes]) => ({
    name: subject,
    value: minutes,
    minutes,
  }));

  if (sessions.length === 0) {
    return (
      <div className="card text-center py-8 text-gray-500">
        No data available yet. Start adding sessions to see charts! 📈
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* Chart Type Toggle */}
      <div className="flex gap-2 flex-wrap">
        <button
          onClick={() => setChartType("line")}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all ${
            chartType === "line"
              ? "bg-purple-500 text-white"
              : "bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300"
          }`}
        >
          <FiTrendingUp /> Line Chart
        </button>
        <button
          onClick={() => setChartType("bar")}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all ${
            chartType === "bar"
              ? "bg-purple-500 text-white"
              : "bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300"
          }`}
        >
          <FiBarChart2 /> Bar Chart
        </button>
        <button
          onClick={() => setChartType("pie")}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all ${
            chartType === "pie"
              ? "bg-purple-500 text-white"
              : "bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300"
          }`}
        >
          <FiPieChart /> Pie Chart
        </button>
      </div>

      {/* Chart Container */}
      <div className="card">
        <h3 className="text-lg font-semibold mb-4 text-gray-900 dark:text-white">
          Study Analytics
        </h3>

        {chartType === "line" && (
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={dateData}>
              <XAxis dataKey="date" />
              <YAxis />
              <Tooltip
                contentStyle={{
                  backgroundColor: "rgba(31, 41, 55, 0.9)",
                  border: "1px solid rgba(124, 58, 237, 0.5)",
                  borderRadius: "8px",
                }}
              />
              <Line
                type="monotone"
                dataKey="minutes"
                stroke="#7c3aed"
                strokeWidth={3}
                dot={{ fill: "#7c3aed", r: 5 }}
                activeDot={{ r: 7 }}
              />
            </LineChart>
          </ResponsiveContainer>
        )}

        {chartType === "bar" && (
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={subjectData}>
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip
                contentStyle={{
                  backgroundColor: "rgba(31, 41, 55, 0.9)",
                  border: "1px solid rgba(124, 58, 237, 0.5)",
                  borderRadius: "8px",
                }}
              />
              <Bar dataKey="minutes" fill="#7c3aed" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        )}

        {chartType === "pie" && (
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={subjectData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, value }) => `${name}: ${value}m`}
                outerRadius={100}
                fill="#8884d8"
                dataKey="value"
              >
                {subjectData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  backgroundColor: "rgba(31, 41, 55, 0.9)",
                  border: "1px solid rgba(124, 58, 237, 0.5)",
                  borderRadius: "8px",
                }}
              />
            </PieChart>
          </ResponsiveContainer>
        )}
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
        <div className="card">
          <div className="text-2xl font-bold text-purple-600">
            {subjectData.length}
          </div>
          <div className="text-sm text-gray-600 dark:text-gray-400">
            Subjects Tracked
          </div>
        </div>
        <div className="card">
          <div className="text-2xl font-bold text-blue-600">
            {Math.round(dateData.reduce((a, b) => a + b.minutes, 0) / dateData.length)}
          </div>
          <div className="text-sm text-gray-600 dark:text-gray-400">
            Avg. Daily Minutes
          </div>
        </div>
        <div className="card">
          <div className="text-2xl font-bold text-green-600">
            {dateData.length}
          </div>
          <div className="text-sm text-gray-600 dark:text-gray-400">
            Days Tracked
          </div>
        </div>
      </div>
    </div>
  );
}
