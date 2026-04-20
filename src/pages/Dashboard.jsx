import { useEffect, useState, useMemo } from "react";
import Layout from "../components/Layout";
import StatsCard from "../components/StatsCard";
import EmptyState from "../components/EmptyState";
import { SkeletonStats, SkeletonList } from "../components/SkeletonLoader";
import { db } from "../services/firebase";
import { collection, getDocs, query, where, deleteDoc, doc } from "firebase/firestore";
import { useAuth } from "../context/AuthContext";
import { showToast } from "../components/Toast";
import { useUserSettings } from "../context/UserSettingsContext";
import { FiTrash2, FiSearch } from "react-icons/fi";

export default function Dashboard() {
  const { user } = useAuth();
  const [sessions, setSessions] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  const fetch = async () => {
    try {
      setLoading(true);
      const q = query(collection(db, "sessions"), where("userId", "==", user.uid));
      const snap = await getDocs(q);
      setSessions(snap.docs.map(d => ({ id: d.id, ...d.data() })));
    } catch (error) {
      showToast.error("Failed to load sessions");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (user) fetch();
  }, [user]);

  const filtered = sessions.filter(s =>
    s.subject.toLowerCase().includes(search.toLowerCase())
  );

  const total = useMemo(() => sessions.reduce((a, b) => a + b.duration, 0), [sessions]);

  const { settings } = useUserSettings();
  const goal = settings.dailyGoal || 120;
  const today = new Date().toDateString();
  const todayTime = sessions
    .filter(s => new Date(s.createdAt.seconds * 1000).toDateString() === today)
    .reduce((a, b) => a + b.duration, 0);



  const progressPercent = Math.min((todayTime / goal) * 100, 100);
  const avgDaily = sessions.length > 0 ? Math.round(total / sessions.length) : 0;

  const handleDelete = async (id) => {
    try {
      await deleteDoc(doc(db, "sessions", id));
      setSessions(sessions.filter(s => s.id !== id));
      showToast.success("Session deleted");
    } catch (error) {
      showToast.error("Failed to delete session");
    }
  };

  return (
    <Layout>
      <div className="space-y-6 animate-fade-in">
        {/* Header */}
        <div className="slide-in-up">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent mb-2">
            Dashboard
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            {settings.displayName ? `Welcome back, ${settings.displayName}! ` : ""}Track and manage your study sessions
          </p>
        </div>

        {/* Search Bar */}
        <div className="slide-in-up" style={{ animationDelay: "100ms" }}>
          <div className="relative">
            <FiSearch className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="🔍 Search subjects..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-10 w-full"
            />
          </div>
        </div>

        {/* Stats Grid */}
        {loading ? (
          <SkeletonStats />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 slide-in-up" style={{ animationDelay: "200ms" }}>
            <StatsCard
              icon="⏱️"
              label="Total Minutes"
              value={total}
              color="blue"
            />
            <StatsCard
              icon="🎯"
              label="Today's Goal"
              value={`${todayTime}/${goal}`}
              color="green"
            />
            <StatsCard
              icon="📊"
              label="Sessions"
              value={sessions.length}
              color="purple"
            />
          </div>
        )}

        {/* Progress Bar */}
        {!loading && (
          <div className="card slide-in-up" style={{ animationDelay: "300ms" }}>
            <div className="flex justify-between items-center mb-3">
              <h3 className="font-semibold text-gray-900 dark:text-white">Today's Progress</h3>
              <span className="text-sm text-gray-600 dark:text-gray-400">{progressPercent.toFixed(0)}%</span>
            </div>
            <div className="progress">
              <div 
                className="progress-bar transition-all duration-500" 
                style={{ width: `${progressPercent}%` }}
              />
            </div>
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-2">
              {goal - todayTime > 0 
                ? `${goal - todayTime} minutes to go` 
                : "Goal reached! 🎉"}
            </p>
          </div>
        )}



        {/* Sessions List */}
        {!loading ? (
          <div className="card slide-in-up" style={{ animationDelay: "600ms" }}>
            <h3 className="text-lg font-semibold mb-4 text-gray-900 dark:text-white">
              Recent Sessions {filtered.length > 0 && <span className="text-sm text-gray-500">({filtered.length})</span>}
            </h3>
            {filtered.length === 0 ? (
              <EmptyState 
                icon="📚"
                title={sessions.length === 0 ? "No sessions yet" : "No results found"}
                description={sessions.length === 0 ? "Start adding study sessions to track your progress" : "Try adjusting your search terms"}
              />
            ) : (
              <div className="space-y-2">
                {filtered.map((s, idx) => (
                  <div 
                    key={s.id} 
                    className="list-item border rounded-lg px-4 py-3 flex justify-between items-center hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                    style={{ animationDelay: `${700 + idx * 50}ms` }}
                  >
                    <div className="flex-1 min-w-0">
                      <div className="font-semibold text-gray-900 dark:text-white truncate">{s.subject}</div>
                      <div className="text-sm text-gray-500 dark:text-gray-400">
                        {s.duration} minutes · {new Date(s.createdAt.seconds * 1000).toLocaleDateString()}
                      </div>
                    </div>
                    <button 
                      onClick={() => handleDelete(s.id)}
                      className="ml-4 p-2 hover:bg-red-100 dark:hover:bg-red-900 rounded-lg text-red-600 dark:text-red-400 transition-colors"
                      title="Delete session"
                    >
                      <FiTrash2 size={18} />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        ) : (
          <SkeletonList />
        )}
      </div>
    </Layout>
  );
}