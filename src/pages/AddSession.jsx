import { useState } from "react";
import Layout from "../components/Layout";
import { db } from "../services/firebase";
import { addDoc, collection } from "firebase/firestore";
import { useAuth } from "../context/AuthContext";
import { useUserSettings } from "../context/UserSettingsContext";
import { useNavigate } from "react-router-dom";
import { showToast } from "../components/Toast";
import { FiBook, FiClock, FiSave, FiX } from "react-icons/fi";

export default function AddSession() {
  const { user } = useAuth();
  const { settings } = useUserSettings();
  const navigate = useNavigate();

  const [subject, setSubject] = useState("");
  const [duration, setDuration] = useState("");
  const [loading, setLoading] = useState(false);

  // Build duration quick-picks: include preferred session length from settings
  const preferredLen = settings.preferredSessionLength || 45;
  const baseDurations = [15, 30, 45, 60, 90];
  const durationOptions = [...new Set([...baseDurations, preferredLen])].sort((a, b) => a - b);

  // Saved subjects from settings
  const savedSubjects = settings.subjects || [];

  const submit = async () => {
    if (!subject.trim() || !duration.trim()) {
      showToast.error("Please fill in all fields");
      return;
    }

    if (isNaN(duration) || Number(duration) <= 0) {
      showToast.error("Duration must be a positive number");
      return;
    }

    if (Number(duration) > 1440) {
      showToast.error("Duration cannot exceed 24 hours");
      return;
    }

    try {
      setLoading(true);
      await addDoc(collection(db, "sessions"), {
        userId: user.uid,
        subject: subject.trim(),
        duration: Number(duration),
        createdAt: new Date()
      });
      showToast.success("Session added successfully!");
      navigate("/dashboard");
    } catch (err) {
      showToast.error("Failed to add session");
      setLoading(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !loading) {
      submit();
    }
  };

  return (
    <Layout>
      <div className="max-w-2xl animate-slide-in-up">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent mb-2">
            Add Study Session
          </h1>
          <p className="text-gray-600 dark:text-gray-400">Log a new study session to track your progress</p>
        </div>

        {/* Form Card */}
        <div className="card">
          <div className="space-y-6">
            {/* Subject Field */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3">
                <FiBook className="inline mr-2" size={18} />
                Subject
              </label>

              {/* Saved Subjects Quick-Select */}
              {savedSubjects.length > 0 && (
                <div className="flex flex-wrap gap-2 mb-3">
                  {savedSubjects.map((s) => (
                    <button
                      key={s}
                      onClick={() => setSubject(s)}
                      className={`px-3 py-1.5 rounded-full text-sm font-medium transition-all ${
                        subject === s
                          ? "bg-purple-500 text-white shadow-lg"
                          : "bg-purple-100 dark:bg-purple-900 text-purple-700 dark:text-purple-300 hover:bg-purple-200 dark:hover:bg-purple-800"
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              )}

              <input
                type="text"
                placeholder="e.g., Mathematics, Physics, History, Programming..."
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                onKeyDown={handleKeyDown}
                className="w-full text-lg"
                disabled={loading}
              />
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-2">
                {savedSubjects.length > 0
                  ? "Pick a saved subject above or type a new one"
                  : "What subject did you study? Add saved subjects in Settings for quick access"}
              </p>
            </div>

            {/* Duration Field */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3">
                <FiClock className="inline mr-2" size={18} />
                Duration (minutes)
              </label>
              <div className="grid grid-cols-5 gap-2 mb-3">
                {durationOptions.map((mins) => (
                  <button
                    key={mins}
                    onClick={() => setDuration(mins.toString())}
                    className={`p-3 rounded-lg font-semibold transition-all text-sm ${
                      duration === mins.toString()
                        ? "bg-purple-500 text-white shadow-lg"
                        : "bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600"
                    } ${mins === preferredLen && duration !== mins.toString() ? "ring-2 ring-purple-300 dark:ring-purple-700" : ""}`}
                  >
                    {mins}m
                    {mins === preferredLen && <span className="block text-[10px] opacity-70">preferred</span>}
                  </button>
                ))}
              </div>
              <input
                type="number"
                placeholder="or enter custom duration"
                min="1"
                max="1440"
                value={duration}
                onChange={(e) => setDuration(e.target.value)}
                onKeyDown={handleKeyDown}
                className="w-full"
                disabled={loading}
              />
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-2">
                How many minutes did you study?
              </p>
            </div>

            {/* Action Buttons */}
            <div className="grid grid-cols-2 gap-3 pt-6 border-t border-gray-200 dark:border-gray-700">
              <button
                onClick={() => navigate("/dashboard")}
                disabled={loading}
                className="btn-secondary flex items-center justify-center gap-2"
              >
                <FiX size={18} />
                Cancel
              </button>
              <button
                onClick={submit}
                disabled={loading}
                className="btn-primary flex items-center justify-center gap-2"
              >
                <FiSave size={18} />
                {loading ? "Adding..." : "Add Session"}
              </button>
            </div>
          </div>

          {/* Info Box */}
          <div className="mt-6 p-4 bg-blue-50 dark:bg-blue-900 rounded-lg border border-blue-200 dark:border-blue-700">
            <p className="text-sm text-blue-900 dark:text-blue-100">
              <span className="font-semibold">💡 Tip:</span> Your preferred session length is set to {preferredLen} minutes. You can change this in Settings.
            </p>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="mt-8 p-6 bg-gradient-to-br from-purple-50 to-blue-50 dark:from-purple-900 dark:to-blue-900 rounded-lg border border-purple-200 dark:border-purple-700">
          <h3 className="font-semibold text-gray-900 dark:text-white mb-3">📊 Session Guidelines</h3>
          <ul className="text-sm text-gray-700 dark:text-gray-300 space-y-2">
            <li>• Your daily goal: <span className="font-semibold">{settings.dailyGoal || 120} minutes</span></li>
            <li>• Ideal session: {preferredLen} minutes for focused study</li>
            <li>• Break sessions: Use shorter durations (15 minutes) for review</li>
            <li>• Marathon sessions: You can log up to 24 hours (if needed!)</li>
          </ul>
        </div>
      </div>
    </Layout>
  );
}