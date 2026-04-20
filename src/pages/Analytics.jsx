import { useEffect, useState, useMemo } from "react";
import Layout from "../components/Layout";
import EnhancedChart from "../components/EnhancedChart";
import StatsCard from "../components/StatsCard";
import EmptyState from "../components/EmptyState";
import { SkeletonStats } from "../components/SkeletonLoader";
import { db } from "../services/firebase";
import { collection, getDocs, query, where } from "firebase/firestore";
import { useAuth } from "../context/AuthContext";
import { useUserSettings } from "../context/UserSettingsContext";
import { showToast } from "../components/Toast";

export default function Analytics() {
  const { user } = useAuth();
  const [sessions, setSessions] = useState([]);
  const [loading, setLoading] = useState(true);
  const { settings } = useUserSettings();

  useEffect(() => {
    const fetchSessions = async () => {
      try {
        setLoading(true);
        const q = query(collection(db, "sessions"), where("userId", "==", user.uid));
        const snap = await getDocs(q);
        setSessions(snap.docs.map(d => ({ id: d.id, ...d.data() })));
      } catch (error) {
        showToast.error("Failed to load analytics data");
      } finally {
        setLoading(false);
      }
    };

    if (user) fetchSessions();
  }, [user]);

  const total = useMemo(() => sessions.reduce((a, b) => a + b.duration, 0), [sessions]);

  const subjectMap = useMemo(() => {
    const map = {};
    sessions.forEach(s => map[s.subject] = (map[s.subject] || 0) + s.duration);
    return map;
  }, [sessions]);

  const dateMap = useMemo(() => {
    const map = {};
    sessions.forEach(s => {
      const date = new Date(s.createdAt.seconds * 1000).toLocaleDateString();
      map[date] = (map[date] || 0) + s.duration;
    });
    return map;
  }, [sessions]);

  const daysTracked = Object.keys(dateMap).length;
  const avgDaily = daysTracked > 0 ? Math.round(total / daysTracked) : 0;
  const subjectCount = Object.keys(subjectMap).length;

  const topSubject = useMemo(() => {
    const entries = Object.entries(subjectMap);
    if (!entries.length) return null;
    return entries.reduce((a, b) => a[1] > b[1] ? a : b);
  }, [subjectMap]);

  const insight = useMemo(() => {
    if (!sessions.length) return "Start tracking to get insights 🚀";

    const entries = Object.entries(subjectMap);
    const max = entries.reduce((a, b) => a[1] > b[1] ? a : b);
    const min = entries.reduce((a, b) => a[1] < b[1] ? a : b);

    if (entries.length === 1) return `All your study time is in ${max[0]}. Try diversifying! 📚`;

    return max[1] > min[1] * 2
      ? `Focus on balance: ${max[0]} (${max[1]}m) >> ${min[0]} (${min[1]}m)`
      : "Great balanced learning! 👍";
  }, [sessions, subjectMap]);

  const totalHours = (total / 60).toFixed(1);

  // Weekly goal progress
  const weeklyGoal = settings.weeklyGoal || 600;
  const dailyGoal = settings.dailyGoal || 120;

  const thisWeekMinutes = useMemo(() => {
    const now = new Date();
    const startOfWeek = new Date(now);
    startOfWeek.setDate(now.getDate() - now.getDay());
    startOfWeek.setHours(0, 0, 0, 0);

    return sessions
      .filter(s => {
        const sessionDate = new Date(s.createdAt.seconds * 1000);
        return sessionDate >= startOfWeek;
      })
      .reduce((a, b) => a + b.duration, 0);
  }, [sessions]);

  const weeklyPercent = Math.min((thisWeekMinutes / weeklyGoal) * 100, 100);

  // Today's progress
  const today = new Date().toDateString();
  const todayMinutes = useMemo(() => {
    return sessions
      .filter(s => new Date(s.createdAt.seconds * 1000).toDateString() === today)
      .reduce((a, b) => a + b.duration, 0);
  }, [sessions, today]);
  const dailyPercent = Math.min((todayMinutes / dailyGoal) * 100, 100);

  return (
    <Layout>
      <div className="space-y-6 animate-fade-in">
        {/* Header */}
        <div className="slide-in-up">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent mb-2">
            Analytics
          </h1>
          <p className="text-gray-600 dark:text-gray-400">Deep dive into your study patterns and performance</p>
        </div>

        {loading ? (
          <SkeletonStats />
        ) : sessions.length === 0 ? (
          <EmptyState
            icon="📊"
            title="No analytics yet"
            description="Start adding study sessions to unlock detailed analytics and insights"
          />
        ) : (
          <>
            {/* Overview Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 slide-in-up" style={{ animationDelay: "100ms" }}>
              <StatsCard
                icon="⏱️"
                label="Total Minutes"
                value={total}
                color="blue"
              />
              <StatsCard
                icon="🕐"
                label="Total Hours"
                value={totalHours}
                color="purple"
              />
              <StatsCard
                icon="📅"
                label="Days Tracked"
                value={daysTracked}
                color="green"
              />
              <StatsCard
                icon="📈"
                label="Avg Daily (min)"
                value={avgDaily}
                color="orange"
              />
            </div>

            {/* Insight Card */}
            <div className="alert alert-info slide-in-up" style={{ animationDelay: "200ms" }}>
              <span className="font-semibold">💡 Insight: </span>
              {insight}
            </div>

            {/* Charts */}
            <div className="slide-in-up" style={{ animationDelay: "300ms" }}>
              <EnhancedChart sessions={sessions} />
            </div>

            {/* Goal Progress */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 slide-in-up" style={{ animationDelay: "350ms" }}>
              <div className="card">
                <div className="flex justify-between items-center mb-3">
                  <h3 className="font-semibold text-gray-900 dark:text-white">🎯 Today's Goal</h3>
                  <span className="text-sm text-gray-600 dark:text-gray-400">{dailyPercent.toFixed(0)}%</span>
                </div>
                <div className="progress">
                  <div
                    className="progress-bar transition-all duration-500"
                    style={{ width: `${dailyPercent}%` }}
                  />
                </div>
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-2">
                  {todayMinutes}/{dailyGoal} minutes
                  {dailyPercent >= 100 ? " — Goal reached! 🎉" : ""}
                </p>
              </div>

              <div className="card">
                <div className="flex justify-between items-center mb-3">
                  <h3 className="font-semibold text-gray-900 dark:text-white">📅 Weekly Goal</h3>
                  <span className="text-sm text-gray-600 dark:text-gray-400">{weeklyPercent.toFixed(0)}%</span>
                </div>
                <div className="progress">
                  <div
                    className="progress-bar transition-all duration-500"
                    style={{ width: `${weeklyPercent}%` }}
                  />
                </div>
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-2">
                  {thisWeekMinutes}/{weeklyGoal} minutes this week
                  {weeklyPercent >= 100 ? " — Weekly goal crushed! 💪" : ""}
                </p>
              </div>
            </div>

            {/* Subject Breakdown */}
            <div className="card slide-in-up" style={{ animationDelay: "400ms" }}>
              <h3 className="text-lg font-semibold mb-4 text-gray-900 dark:text-white">
                📚 Subject Breakdown
              </h3>
              <div className="space-y-3">
                {Object.entries(subjectMap)
                  .sort((a, b) => b[1] - a[1])
                  .map(([subject, minutes], idx) => {
                    const percent = Math.round((minutes / total) * 100);
                    return (
                      <div key={subject}>
                        <div className="flex justify-between items-center mb-1">
                          <span className="font-medium text-gray-900 dark:text-white text-sm">{subject}</span>
                          <span className="text-sm text-gray-500 dark:text-gray-400">
                            {minutes}m ({percent}%)
                          </span>
                        </div>
                        <div className="progress">
                          <div
                            className="progress-bar transition-all duration-500"
                            style={{ width: `${percent}%` }}
                          />
                        </div>
                      </div>
                    );
                  })}
              </div>
            </div>

            {/* Quick Facts */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 slide-in-up" style={{ animationDelay: "500ms" }}>
              <div className="card">
                <h3 className="text-lg font-semibold mb-3 text-gray-900 dark:text-white">🏆 Top Subject</h3>
                {topSubject ? (
                  <div>
                    <div className="text-2xl font-bold text-purple-600 dark:text-purple-400">{topSubject[0]}</div>
                    <div className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                      {topSubject[1]} minutes · {Math.round((topSubject[1] / total) * 100)}% of total
                    </div>
                  </div>
                ) : (
                  <p className="text-gray-500">No data yet</p>
                )}
              </div>

              <div className="card">
                <h3 className="text-lg font-semibold mb-3 text-gray-900 dark:text-white">📊 Summary</h3>
                <ul className="text-sm text-gray-700 dark:text-gray-300 space-y-2">
                  <li>• <span className="font-medium">{sessions.length}</span> total sessions logged</li>
                  <li>• <span className="font-medium">{subjectCount}</span> subjects tracked</li>
                  <li>• <span className="font-medium">{avgDaily}</span> minutes per day on average</li>
                  <li>• <span className="font-medium">{totalHours}</span> hours of total study time</li>
                </ul>
              </div>
            </div>
          </>
        )}
      </div>
    </Layout>
  );
}
