import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { useAuthStore } from "../store/useAuthAtore.js";
import { useThemeStore } from "../store/useThemeStore.js";
import { THEMES } from "../constants/index.js";
import { LogOut, MessageSquare, Palette, Settings, User } from "lucide-react";

const Navbar = () => {
  const { logout, authUser } = useAuthStore();
  const { theme, setTheme } = useThemeStore();
  const [isThemeOpen, setIsThemeOpen] = useState(false);
  const themeMenuRef = useRef(null);

  useEffect(() => {
    if (!isThemeOpen) return;

    const handleClickOutside = (event) => {
      if (
        themeMenuRef.current &&
        !themeMenuRef.current.contains(event.target)
      ) {
        setIsThemeOpen(false);
      }
    };

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setIsThemeOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isThemeOpen]);

  return (
    <header
      className="border-b border-base-300 fixed w-full top-0 z-40
      backdrop-blur-lg bg-base-100/80"
    >
      <div className="container mx-auto px-4 h-16">
        <div className="flex items-center justify-between h-full">
          <div className="flex items-center gap-8">
            <Link
              to="/"
              className="flex items-center gap-2.5 hover:opacity-80 transition-all"
            >
              <div className="size-9 rounded-lg bg-primary/10 flex items-center justify-center">
                <MessageSquare className="w-5 h-5 text-primary" />
              </div>
              <h1 className="text-lg font-bold">Talkative🦜</h1>
            </Link>
          </div>

          <div className="flex items-center gap-2">
            {/* Theme Dropdown */}
            <div className="relative" ref={themeMenuRef}>
              <button
                type="button"
                className="btn btn-sm gap-2"
                onClick={() => setIsThemeOpen((prev) => !prev)}
                aria-expanded={isThemeOpen}
                aria-haspopup="menu"
              >
                <Palette className="w-4 h-4" />
                <span className="hidden sm:inline capitalize">{theme}</span>
              </button>

              {isThemeOpen && (
                <div
                  role="menu"
                  className="absolute right-0 mt-2 w-60 max-h-80 overflow-y-auto rounded-xl border border-base-300 bg-base-100 shadow-xl p-2 grid grid-cols-2 gap-1 z-50"
                >
                  {THEMES.map((t) => (
                    <button
                      key={t}
                      type="button"
                      role="menuitem"
                      onClick={() => {
                        setTheme(t);
                        setIsThemeOpen(false);
                      }}
                      className={`flex items-center gap-2 px-2 py-1.5 rounded-lg text-xs transition-colors ${
                        theme === t
                          ? "bg-base-200 ring-1 ring-primary font-semibold"
                          : "hover:bg-base-200/70"
                      }`}
                    >
                      <span
                        className="w-4 h-4 rounded shrink-0 grid grid-cols-2 gap-px p-0.5 border border-base-300"
                        data-theme={t}
                      >
                        <span className="rounded-sm bg-primary" />
                        <span className="rounded-sm bg-secondary" />
                        <span className="rounded-sm bg-accent" />
                        <span className="rounded-sm bg-neutral" />
                      </span>
                      <span className="truncate capitalize">{t}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            <Link to={"/settings"} className="btn btn-sm gap-2 transition-colors">
              <Settings className="w-4 h-4" />
              <span className="hidden sm:inline">Settings</span>
            </Link>

            {authUser && (
              <>
                <Link to={"/profile"} className="btn btn-sm gap-2">
                  <User className="size-5" />
                  <span className="hidden sm:inline">Profile</span>
                </Link>

                <button className="btn btn-sm gap-2" onClick={logout}>
                  <LogOut className="size-5" />
                  <span className="hidden sm:inline">Logout</span>
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
