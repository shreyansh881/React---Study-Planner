import { useEffect, useRef } from "react";
import { useUserSettings } from "../context/UserSettingsContext";
import { useAuth } from "../context/AuthContext";

export default function StudyReminder() {
  const { settings } = useUserSettings();
  const { user } = useAuth();
  const intervalRef = useRef(null);
  const lastNotifiedRef = useRef(null);

  useEffect(() => {
    // Clean up on unmount or when settings change
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }

    if (!user || !settings.reminderEnabled || !settings.reminderTime) {
      return;
    }

    // Request notification permission
    if ("Notification" in window && Notification.permission === "default") {
      Notification.requestPermission();
    }

    const checkTime = () => {
      const now = new Date();
      const [hours, minutes] = settings.reminderTime.split(":").map(Number);
      const currentHours = now.getHours();
      const currentMinutes = now.getMinutes();

      // Check if it's the right time (within a 1-minute window)
      if (currentHours === hours && currentMinutes === minutes) {
        const todayKey = now.toDateString();

        // Don't notify twice on the same day
        if (lastNotifiedRef.current === todayKey) return;
        lastNotifiedRef.current = todayKey;

        // Send browser notification
        if ("Notification" in window && Notification.permission === "granted") {
          new Notification("📚 Study Reminder", {
            body: `Time to study! Your daily goal is ${settings.dailyGoal || 120} minutes. Let's get started!`,
            icon: "/vite.svg",
            tag: "study-reminder",
          });
        }
      }
    };

    // Check every 30 seconds
    checkTime();
    intervalRef.current = setInterval(checkTime, 30000);

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [user, settings.reminderEnabled, settings.reminderTime, settings.dailyGoal]);

  // This component doesn't render anything visible
  return null;
}
