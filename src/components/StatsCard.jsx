export default function StatsCard({ icon, label, value, trend, color = "purple" }) {
  const colorClasses = {
    blue: "from-blue-500 to-blue-600",
    green: "from-green-500 to-green-600",
    purple: "from-purple-500 to-purple-600",
    pink: "from-pink-500 to-pink-600",
    orange: "from-orange-500 to-orange-600",
  };

  return (
    <div className={`stat-card bg-gradient-to-br ${colorClasses[color] || colorClasses.purple} transform transition-all duration-300 hover:shadow-xl hover:scale-105`}>
      <div className="flex items-center justify-between mb-4">
        <div className="text-4xl">{icon}</div>
        {trend && (
          <span className={`text-sm font-semibold ${trend > 0 ? 'text-green-200' : 'text-red-200'}`}>
            {trend > 0 ? '↑' : '↓'} {Math.abs(trend)}%
          </span>
        )}
      </div>
      <div className="stat-card-value">{value}</div>
      <div className="stat-card-label">{label}</div>
    </div>
  );
}
