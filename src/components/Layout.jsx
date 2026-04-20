import { useNavigate } from "react-router-dom";
import { auth } from "../services/firebase";
import { useState } from "react";
import { useTheme } from "../context/ThemeContext";
import { useUserSettings } from "../context/UserSettingsContext";
import { useAuth } from "../context/AuthContext";
import { FiMenu, FiX, FiLogOut, FiSettings } from "react-icons/fi";
import { MdDashboard, MdAdd, MdBarChart, MdSettings } from "react-icons/md";

export default function Layout({ children }) {
  const navigate = useNavigate();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showThemeMenu, setShowThemeMenu] = useState(false);
  const { theme, setTheme, colors } = useTheme();
  const { settings } = useUserSettings();
  const { user } = useAuth();

  const displayName = settings.displayName || user?.email?.split("@")[0] || "Student";

  const handleLogout = () => {
    auth.signOut();
    navigate("/");
  };

  const navItems = [
    { label: "Dashboard", icon: MdDashboard, path: "/dashboard" },
    { label: "Add Session", icon: MdAdd, path: "/add" },
    { label: "Analytics", icon: MdBarChart, path: "/analytics" },
    { label: "Settings", icon: MdSettings, path: "/settings" },
  ];

  const themeOptions = Object.keys(colors);

  return (
      <div className="flex h-screen bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-white overflow-hidden">
        {/* Mobile Menu Overlay */}
        {mobileMenuOpen && (
          <div
            className="fixed inset-0 bg-black bg-opacity-50 lg:hidden z-30"
            onClick={() => setMobileMenuOpen(false)}
          />
        )}

        {/* Sidebar */}
        <aside
          className={`${
            mobileMenuOpen ? "translate-x-0" : "-translate-x-full"
          } lg:translate-x-0 fixed lg:static w-64 h-screen bg-white dark:bg-gray-800 shadow-lg border-r border-gray-200 dark:border-gray-700 flex flex-col transition-transform duration-300 z-40`}
        >
          {/* Header */}
          <div className="p-6 border-b border-gray-200 dark:border-gray-700">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                StudyTracker
              </h2>
              {mobileMenuOpen && (
                <button
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg"
                >
                  <FiX size={20} />
                </button>
              )}
            </div>
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
              👋 Hey, {displayName}
            </p>
          </div>

          {/* Navigation */}
          <nav className="flex-1 px-4 py-6 space-y-2 overflow-y-auto">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.path}
                  onClick={() => {
                    navigate(item.path);
                    setMobileMenuOpen(false);
                  }}
                  className="w-full text-left px-4 py-3 rounded-lg transition-all duration-200 hover:bg-purple-50 dark:hover:bg-gray-700 font-medium flex items-center gap-3 group"
                >
                  <Icon size={20} className="group-hover:scale-110 transition-transform" />
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Theme Customization */}
          <div className="p-4 border-t border-gray-200 dark:border-gray-700 space-y-3">
            <div className="relative">
              <button
                onClick={() => setShowThemeMenu(!showThemeMenu)}
                className="w-full px-4 py-2 rounded-lg transition-all duration-200 hover:bg-gray-100 dark:hover:bg-gray-700 text-sm font-medium flex items-center gap-2"
              >
                <FiSettings size={18} />
                Theme: <span className="capitalize font-bold">{theme}</span>
              </button>
              {showThemeMenu && (
                <div className="absolute bottom-12 left-0 right-0 bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg p-2 shadow-lg">
                  {themeOptions.map((t) => (
                    <button
                      key={t}
                      onClick={() => {
                        setTheme(t);
                        setShowThemeMenu(false);
                      }}
                      className={`w-full text-left px-3 py-2 rounded text-sm capitalize transition-all ${
                        theme === t
                          ? "bg-purple-500 text-white"
                          : "hover:bg-gray-100 dark:hover:bg-gray-600"
                      }`}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              )}
            </div>



            <button
              onClick={handleLogout}
              className="w-full px-4 py-2 rounded-lg bg-red-50 dark:bg-red-900 text-red-600 dark:text-red-400 hover:bg-red-100 dark:hover:bg-red-800 transition-all duration-200 text-sm font-medium flex items-center gap-2"
            >
              <FiLogOut size={18} />
              Logout
            </button>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 overflow-y-auto flex flex-col">
          {/* Mobile Header */}
          <div className="lg:hidden bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 p-4 flex items-center justify-between sticky top-0">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg"
            >
              <FiMenu size={24} />
            </button>
            <h1 className="text-xl font-bold">StudyTracker</h1>
            <div className="w-10"></div>
          </div>

          {/* Page Content */}
          <div className="flex-1 p-4 sm:p-6 md:p-8 max-w-7xl mx-auto w-full">
            {children}
          </div>
        </main>
      </div>
  );
}