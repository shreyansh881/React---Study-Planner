import { createContext, useContext, useEffect, useState } from "react";
import { db } from "../services/firebase";
import { doc, getDoc, setDoc } from "firebase/firestore";
import { useAuth } from "./AuthContext";

const UserSettingsContext = createContext();

const DEFAULT_SETTINGS = {
  displayName: "",
  dailyGoal: 120,
  reminderEnabled: false,
  reminderTime: "09:00",
  weeklyGoal: 600,
  preferredSessionLength: 45,
  subjects: [],
};

export function UserSettingsProvider({ children }) {
  const { user } = useAuth();
  const [settings, setSettings] = useState(DEFAULT_SETTINGS);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadSettings = async () => {
      if (!user) {
        setSettings(DEFAULT_SETTINGS);
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        const ref = doc(db, "userSettings", user.uid);
        const snap = await getDoc(ref);

        if (snap.exists()) {
          setSettings({ ...DEFAULT_SETTINGS, ...snap.data() });
        } else {
          // Initialize with defaults + user email as display name
          const initial = {
            ...DEFAULT_SETTINGS,
            displayName: user.displayName || user.email?.split("@")[0] || "",
          };
          await setDoc(ref, initial);
          setSettings(initial);
        }
      } catch (error) {
        console.error("Failed to load settings:", error);
      } finally {
        setLoading(false);
      }
    };

    loadSettings();
  }, [user]);

  const updateSettings = async (updates) => {
    if (!user) return;

    const newSettings = { ...settings, ...updates };
    setSettings(newSettings);

    try {
      const ref = doc(db, "userSettings", user.uid);
      await setDoc(ref, newSettings, { merge: true });
    } catch (error) {
      console.error("Failed to save settings:", error);
      throw error;
    }
  };

  return (
    <UserSettingsContext.Provider value={{ settings, updateSettings, loading }}>
      {children}
    </UserSettingsContext.Provider>
  );
}

export const useUserSettings = () => useContext(UserSettingsContext);
