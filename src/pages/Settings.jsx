import { useState, useEffect } from "react";
import Layout from "../components/Layout";
import { useAuth } from "../context/AuthContext";
import { useUserSettings } from "../context/UserSettingsContext";
import { showToast } from "../components/Toast";
import { auth } from "../services/firebase";
import { updateProfile, updatePassword, EmailAuthProvider, reauthenticateWithCredential } from "firebase/auth";
import { FiUser, FiTarget, FiClock, FiSave, FiBell, FiLock, FiBook } from "react-icons/fi";

export default function Settings() {
  const { user } = useAuth();
  const { settings, updateSettings, loading: settingsLoading } = useUserSettings();

  const [displayName, setDisplayName] = useState("");
  const [dailyGoal, setDailyGoal] = useState(120);
  const [weeklyGoal, setWeeklyGoal] = useState(600);
  const [preferredSessionLength, setPreferredSessionLength] = useState(45);
  const [reminderEnabled, setReminderEnabled] = useState(false);
  const [reminderTime, setReminderTime] = useState("09:00");
  const [subjects, setSubjects] = useState([]);
  const [newSubject, setNewSubject] = useState("");

  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [saving, setSaving] = useState(false);
  const [changingPassword, setChangingPassword] = useState(false);

  // Load current settings into form
  useEffect(() => {
    if (!settingsLoading) {
      setDisplayName(settings.displayName || "");
      setDailyGoal(settings.dailyGoal || 120);
      setWeeklyGoal(settings.weeklyGoal || 600);
      setPreferredSessionLength(settings.preferredSessionLength || 45);
      setReminderEnabled(settings.reminderEnabled || false);
      setReminderTime(settings.reminderTime || "09:00");
      setSubjects(settings.subjects || []);
    }
  }, [settings, settingsLoading]);

  const handleSaveProfile = async () => {
    if (!displayName.trim()) {
      showToast.error("Display name cannot be empty");
      return;
    }

    try {
      setSaving(true);
      // Update Firebase Auth profile
      await updateProfile(auth.currentUser, { displayName: displayName.trim() });
      // Update Firestore settings
      await updateSettings({ displayName: displayName.trim() });
      showToast.success("Profile updated successfully!");
    } catch (error) {
      showToast.error("Failed to update profile");
    } finally {
      setSaving(false);
    }
  };

  const handleSaveGoals = async () => {
    if (dailyGoal < 1 || dailyGoal > 1440) {
      showToast.error("Daily goal must be between 1 and 1440 minutes");
      return;
    }
    if (weeklyGoal < 1) {
      showToast.error("Weekly goal must be at least 1 minute");
      return;
    }

    try {
      setSaving(true);
      await updateSettings({
        dailyGoal: Number(dailyGoal),
        weeklyGoal: Number(weeklyGoal),
        preferredSessionLength: Number(preferredSessionLength),
      });
      showToast.success("Goals updated successfully!");
    } catch (error) {
      showToast.error("Failed to update goals");
    } finally {
      setSaving(false);
    }
  };

  const handleSaveReminder = async () => {
    try {
      setSaving(true);
      await updateSettings({ reminderEnabled, reminderTime });
      showToast.success("Reminder settings saved!");
    } catch (error) {
      showToast.error("Failed to save reminder settings");
    } finally {
      setSaving(false);
    }
  };

  const handleAddSubject = () => {
    const trimmed = newSubject.trim();
    if (!trimmed) return;
    if (subjects.includes(trimmed)) {
      showToast.error("Subject already exists");
      return;
    }
    setSubjects([...subjects, trimmed]);
    setNewSubject("");
  };

  const handleRemoveSubject = (subject) => {
    setSubjects(subjects.filter(s => s !== subject));
  };

  const handleSaveSubjects = async () => {
    try {
      setSaving(true);
      await updateSettings({ subjects });
      showToast.success("Subjects saved successfully!");
    } catch (error) {
      showToast.error("Failed to save subjects");
    } finally {
      setSaving(false);
    }
  };

  const handleChangePassword = async () => {
    if (!currentPassword || !newPassword || !confirmPassword) {
      showToast.error("Please fill in all password fields");
      return;
    }
    if (newPassword.length < 6) {
      showToast.error("New password must be at least 6 characters");
      return;
    }
    if (newPassword !== confirmPassword) {
      showToast.error("New passwords don't match");
      return;
    }

    try {
      setChangingPassword(true);
      const credential = EmailAuthProvider.credential(user.email, currentPassword);
      await reauthenticateWithCredential(auth.currentUser, credential);
      await updatePassword(auth.currentUser, newPassword);
      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");
      showToast.success("Password changed successfully!");
    } catch (error) {
      if (error.code === "auth/wrong-password" || error.code === "auth/invalid-credential") {
        showToast.error("Current password is incorrect");
      } else {
        showToast.error(error.message || "Failed to change password");
      }
    } finally {
      setChangingPassword(false);
    }
  };

  const handleSubjectKeyPress = (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      handleAddSubject();
    }
  };

  return (
    <Layout>
      <div className="max-w-3xl space-y-6 animate-fade-in">
        {/* Header */}
        <div className="slide-in-up">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent mb-2">
            Settings
          </h1>
          <p className="text-gray-600 dark:text-gray-400">Customize your study experience</p>
        </div>

        {/* Profile Section */}
        <div className="card slide-in-up" style={{ animationDelay: "100ms" }}>
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 bg-purple-100 dark:bg-purple-900 rounded-lg">
              <FiUser size={20} className="text-purple-600 dark:text-purple-400" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Profile</h3>
              <p className="text-sm text-gray-500 dark:text-gray-400">Manage your account information</p>
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Display Name
              </label>
              <input
                type="text"
                value={displayName}
                onChange={(e) => setDisplayName(e.target.value)}
                placeholder="Your name"
                className="w-full"
                disabled={saving}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Email
              </label>
              <input
                type="email"
                value={user?.email || ""}
                disabled
                className="w-full opacity-60 cursor-not-allowed"
              />
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">Email cannot be changed</p>
            </div>

            <button
              onClick={handleSaveProfile}
              disabled={saving}
              className="btn-primary flex items-center gap-2"
            >
              <FiSave size={16} />
              {saving ? "Saving..." : "Save Profile"}
            </button>
          </div>
        </div>

        {/* Study Goals Section */}
        <div className="card slide-in-up" style={{ animationDelay: "200ms" }}>
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 bg-blue-100 dark:bg-blue-900 rounded-lg">
              <FiTarget size={20} className="text-blue-600 dark:text-blue-400" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Study Goals</h3>
              <p className="text-sm text-gray-500 dark:text-gray-400">Set your daily and weekly targets</p>
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Daily Goal (minutes)
              </label>
              <div className="grid grid-cols-5 gap-2 mb-2">
                {[60, 90, 120, 150, 180].map((mins) => (
                  <button
                    key={mins}
                    onClick={() => setDailyGoal(mins)}
                    className={`p-2 rounded-lg font-semibold transition-all text-sm ${
                      dailyGoal === mins
                        ? "bg-purple-500 text-white shadow-lg"
                        : "bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600"
                    }`}
                  >
                    {mins}m
                  </button>
                ))}
              </div>
              <input
                type="number"
                value={dailyGoal}
                onChange={(e) => setDailyGoal(Number(e.target.value))}
                min="1"
                max="1440"
                placeholder="Custom daily goal"
                className="w-full"
                disabled={saving}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Weekly Goal (minutes)
              </label>
              <input
                type="number"
                value={weeklyGoal}
                onChange={(e) => setWeeklyGoal(Number(e.target.value))}
                min="1"
                placeholder="Weekly study goal"
                className="w-full"
                disabled={saving}
              />
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                That's about {Math.round(weeklyGoal / 7)} minutes per day
              </p>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                <FiClock className="inline mr-1" size={14} />
                Preferred Session Length (minutes)
              </label>
              <div className="grid grid-cols-4 gap-2 mb-2">
                {[25, 30, 45, 60].map((mins) => (
                  <button
                    key={mins}
                    onClick={() => setPreferredSessionLength(mins)}
                    className={`p-2 rounded-lg font-semibold transition-all text-sm ${
                      preferredSessionLength === mins
                        ? "bg-purple-500 text-white shadow-lg"
                        : "bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600"
                    }`}
                  >
                    {mins}m
                  </button>
                ))}
              </div>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                {preferredSessionLength === 25 ? "Pomodoro technique ⏰" : `${preferredSessionLength} minute focused sessions`}
              </p>
            </div>

            <button
              onClick={handleSaveGoals}
              disabled={saving}
              className="btn-primary flex items-center gap-2"
            >
              <FiSave size={16} />
              {saving ? "Saving..." : "Save Goals"}
            </button>
          </div>
        </div>

        {/* Subjects Section */}
        <div className="card slide-in-up" style={{ animationDelay: "300ms" }}>
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 bg-green-100 dark:bg-green-900 rounded-lg">
              <FiBook size={20} className="text-green-600 dark:text-green-400" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Saved Subjects</h3>
              <p className="text-sm text-gray-500 dark:text-gray-400">Quick-select subjects when adding sessions</p>
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex gap-2">
              <input
                type="text"
                value={newSubject}
                onChange={(e) => setNewSubject(e.target.value)}
                onKeyDown={handleSubjectKeyPress}
                placeholder="Add a subject (e.g., Mathematics)"
                className="flex-1"
                disabled={saving}
              />
              <button
                onClick={handleAddSubject}
                disabled={saving || !newSubject.trim()}
                className="btn-primary px-4"
              >
                Add
              </button>
            </div>

            {subjects.length > 0 ? (
              <div className="flex flex-wrap gap-2">
                {subjects.map((subject) => (
                  <span
                    key={subject}
                    className="inline-flex items-center gap-1 px-3 py-1.5 bg-purple-100 dark:bg-purple-900 text-purple-700 dark:text-purple-300 rounded-full text-sm font-medium"
                  >
                    {subject}
                    <button
                      onClick={() => handleRemoveSubject(subject)}
                      className="ml-1 hover:text-red-500 transition-colors p-0 bg-transparent"
                      title="Remove subject"
                    >
                      ×
                    </button>
                  </span>
                ))}
              </div>
            ) : (
              <p className="text-sm text-gray-500 dark:text-gray-400">
                No saved subjects yet. Add subjects for quick selection when logging sessions.
              </p>
            )}

            <button
              onClick={handleSaveSubjects}
              disabled={saving}
              className="btn-primary flex items-center gap-2"
            >
              <FiSave size={16} />
              {saving ? "Saving..." : "Save Subjects"}
            </button>
          </div>
        </div>

        {/* Study Reminder Section */}
        <div className="card slide-in-up" style={{ animationDelay: "400ms" }}>
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 bg-orange-100 dark:bg-orange-900 rounded-lg">
              <FiBell size={20} className="text-orange-600 dark:text-orange-400" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Study Reminder</h3>
              <p className="text-sm text-gray-500 dark:text-gray-400">Set a daily reminder to study</p>
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                Enable Daily Reminder
              </label>
              <button
                onClick={() => setReminderEnabled(!reminderEnabled)}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors p-0 ${
                  reminderEnabled ? "bg-purple-600" : "bg-gray-300 dark:bg-gray-600"
                }`}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                    reminderEnabled ? "translate-x-6" : "translate-x-1"
                  }`}
                />
              </button>
            </div>

            {reminderEnabled && (
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Reminder Time
                </label>
                <input
                  type="time"
                  value={reminderTime}
                  onChange={(e) => setReminderTime(e.target.value)}
                  className="w-full"
                  disabled={saving}
                />
              </div>
            )}

            <button
              onClick={handleSaveReminder}
              disabled={saving}
              className="btn-primary flex items-center gap-2"
            >
              <FiSave size={16} />
              {saving ? "Saving..." : "Save Reminder"}
            </button>
          </div>
        </div>

        {/* Change Password Section */}
        <div className="card slide-in-up" style={{ animationDelay: "500ms" }}>
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 bg-red-100 dark:bg-red-900 rounded-lg">
              <FiLock size={20} className="text-red-600 dark:text-red-400" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Change Password</h3>
              <p className="text-sm text-gray-500 dark:text-gray-400">Update your account password</p>
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Current Password
              </label>
              <input
                type="password"
                value={currentPassword}
                onChange={(e) => setCurrentPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full"
                disabled={changingPassword}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                New Password
              </label>
              <input
                type="password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full"
                disabled={changingPassword}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Confirm New Password
              </label>
              <input
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full"
                disabled={changingPassword}
              />
            </div>

            <button
              onClick={handleChangePassword}
              disabled={changingPassword}
              className="btn-primary flex items-center gap-2 bg-red-600 hover:bg-red-700"
            >
              <FiLock size={16} />
              {changingPassword ? "Changing..." : "Change Password"}
            </button>
          </div>
        </div>

        {/* Account Info */}
        <div className="card slide-in-up" style={{ animationDelay: "600ms" }}>
          <h3 className="text-sm font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-3">
            Account Information
          </h3>
          <div className="text-sm text-gray-600 dark:text-gray-400 space-y-1">
            <p>User ID: <span className="font-mono text-xs">{user?.uid}</span></p>
            <p>Email: <span className="font-medium">{user?.email}</span></p>
            <p>Account created: <span className="font-medium">{user?.metadata?.creationTime ? new Date(user.metadata.creationTime).toLocaleDateString() : "N/A"}</span></p>
          </div>
        </div>
      </div>
    </Layout>
  );
}
