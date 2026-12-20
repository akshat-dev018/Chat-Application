import React, { useEffect } from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import Homepage from "./pages/Homepage";
import SignupPage from "./pages/SignupPage";
import LoginPage from "./pages/LoginPage";
import SettingsPage from "./pages/SettingsPage";
import ProfilePage from "./pages/ProfilePage";
import { Toaster } from "react-hot-toast";
import { useAuthStore } from "./store/useAuthAtore";
import { useThemeStore } from "./store/useThemeStore";
import { useChatStore } from "./store/useChatStore";
import { Loader } from "lucide-react";
import Navbar from "./components/Navbar.jsx";

const App = () => {
  const { authUser, checkAuth, isCheckingAuth, sendHeartbeat } = useAuthStore();
  const { theme } = useThemeStore();
  const { getUsers } = useChatStore();

  useEffect(() => {
    checkAuth();
  }, [checkAuth]);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  useEffect(() => {
    if (!authUser) return;

    const intervalId = setInterval(() => {
      sendHeartbeat();
      getUsers({ silent: true });
    }, 30000);

    return () => clearInterval(intervalId);
  }, [authUser, sendHeartbeat, getUsers]);

  if (isCheckingAuth && !authUser) {
    return (
      <div
        data-theme={theme}
        className="flex items-center justify-center h-screen bg-base-100"
      >
        <Loader className="size-10 animate-spin" />
      </div>
    );
  }

  return (
    <div data-theme={theme} className="min-h-screen bg-base-100">
      <Navbar />
      <Routes>
        <Route path="/" element={authUser ? <Homepage /> : <Navigate to="/login" />} />
        <Route path="/signup" element={!authUser ? <SignupPage /> : <Navigate to="/" />} />
        <Route path="/login" element={!authUser ? <LoginPage /> : <Navigate to="/" />} />
        <Route path="/settings" element={<SettingsPage />} />
        <Route path="/profile" element={authUser ? <ProfilePage /> : <Navigate to="/login" />} />
      </Routes>

      <Toaster />
    </div>
  );
};

export default App;
