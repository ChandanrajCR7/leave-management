import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useTheme } from "../context/ThemeContext";
import {
  FiHome,
  FiCalendar,
  FiUsers,
  FiLogOut,
  FiUser,
  FiCheckSquare,
  FiBarChart2,
  FiMenu,
  FiX,
  FiChevronDown,
  FiSun,
  FiMoon,
} from "react-icons/fi";
import { useState, useRef, useEffect } from "react";

// ─── Nav configs per role ───────────────────────────────────────────────────
const navConfig = {
  employee: [
    { label: "Dashboard", path: "/employee", icon: FiHome },
    { label: "My Leaves", path: "/employee/my-leaves", icon: FiCalendar },
    { label: "Apply Leave", path: "/employee/apply", icon: FiCheckSquare },
    { label: "Profile", path: "/employee/profile", icon: FiUser },
  ],
  manager: [
    { label: "Dashboard", path: "/manager", icon: FiHome },
    { label: "Leave Requests", path: "/manager/requests", icon: FiCheckSquare },
    { label: "My Leaves", path: "/manager/my-leaves", icon: FiCalendar },
    { label: "Apply Leave", path: "/manager/apply", icon: FiCalendar },
    { label: "Profile", path: "/manager/profile", icon: FiUser },
  ],
  admin: [
    { label: "Dashboard", path: "/admin", icon: FiHome },
    { label: "Users", path: "/admin/users", icon: FiUsers },
    { label: "All Leaves", path: "/admin/leaves", icon: FiCalendar },
    { label: "Analytics", path: "/admin/analytics", icon: FiBarChart2 },
    { label: "Profile", path: "/admin/profile", icon: FiUser },
  ],
};

const roleBg = {
  employee: "bg-blue-700",
  manager: "bg-green-700",
  admin: "bg-blue-700",
};
const roleActive = {
  employee: "bg-blue-900/60",
  manager: "bg-green-900/60",
  admin: "bg-blue-900/60",
};

// ─── Component ───────────────────────────────────────────────────────────────
const Navbar = () => {
  const { user, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const location = useLocation();
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  const navItems = navConfig[user?.role] || [];
  const bgColor = roleBg[user?.role] || "bg-blue-700";
  const activeColor = roleActive[user?.role] || "bg-blue-900/60";

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  useEffect(() => {
    const close = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target))
        setDropdownOpen(false);
    };
    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, []);

  return (
    <header
      className={`${bgColor} text-white shadow-lg fixed top-0 left-0 right-0 z-30`}
    >
      {/* ── Main bar ── */}
      <div className="max-w-screen-xl mx-auto px-4 flex items-center justify-between h-16">
        {/* Logo */}
        <div className="flex items-center gap-2.5 shrink-0">
          <div className="w-8 h-8 rounded-lg bg-white/20 flex items-center justify-center font-bold text-sm">
            L
          </div>
          <div>
            <p className="font-bold text-base leading-tight">LeaveMS</p>
            <p className="hidden sm:block text-[10px] text-white/60 capitalize leading-none">
              {user?.role} Portal
            </p>
          </div>
        </div>

        {/* Desktop nav links */}
        <nav className="hidden md:flex items-center gap-1">
          {navItems.map(({ label, path, icon: Icon }) => {
            const active = location.pathname === path;
            return (
              <Link
                key={path}
                to={path}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${active ? `${activeColor} shadow-inner` : "hover:bg-white/10"}`}
              >
                <Icon size={15} />
                {label}
              </Link>
            );
          })}
        </nav>

        {/* Right: theme toggle + user dropdown + mobile toggle */}
        <div className="flex items-center gap-2">
          {/* Theme toggle */}
          <button
            onClick={toggleTheme}
            className="p-2 rounded-lg hover:bg-white/10 transition"
            title={
              theme === "dark" ? "Switch to light mode" : "Switch to dark mode"
            }
          >
            {theme === "dark" ? <FiSun size={18} /> : <FiMoon size={18} />}
          </button>

          {/* User dropdown (desktop only) */}
          <div className="relative hidden md:block" ref={dropdownRef}>
            <button
              onClick={() => setDropdownOpen(!dropdownOpen)}
              className="flex items-center gap-2 px-3 py-1.5 rounded-lg hover:bg-white/10 transition"
            >
              <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center font-bold text-sm">
                {user?.name?.charAt(0).toUpperCase()}
              </div>
              <div className="text-left">
                <p className="text-sm font-medium leading-tight">
                  {user?.name}
                </p>
                <p className="text-xs text-white/60 leading-none mt-0.5">
                  {user?.department}
                </p>
              </div>
              <FiChevronDown
                size={14}
                className={`transition-transform duration-200 ${dropdownOpen ? "rotate-180" : ""}`}
              />
            </button>

            {dropdownOpen && (
              <div className="absolute right-0 top-12 w-44 bg-white dark:bg-gray-800 rounded-xl shadow-2xl border border-gray-100 dark:border-gray-700 py-1 z-50">
                <button
                  onClick={handleLogout}
                  className="flex items-center gap-2 w-full px-4 py-3 text-sm text-red-600 hover:bg-red-50 dark:hover:bg-red-900/30 transition rounded-xl"
                >
                  <FiLogOut size={15} />
                  Logout
                </button>
              </div>
            )}
          </div>

          {/* Mobile hamburger */}
          <button
            className="md:hidden p-2 rounded-lg hover:bg-white/10 transition"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <FiX size={20} /> : <FiMenu size={20} />}
          </button>
        </div>
      </div>

      {/* ── Mobile dropdown ── */}
      {mobileOpen && (
        <div className="md:hidden border-t border-white/20 px-4 py-3 space-y-1">
          <div className="flex items-center gap-3 px-4 py-2 mb-2">
            <div className="w-9 h-9 rounded-full bg-white/20 flex items-center justify-center font-bold text-sm">
              {user?.name?.charAt(0).toUpperCase()}
            </div>
            <div>
              <p className="text-sm font-semibold">{user?.name}</p>
              <p className="text-xs text-white/60">{user?.department}</p>
            </div>
          </div>

          {navItems.map(({ label, path, icon: Icon }) => {
            const active = location.pathname === path;
            return (
              <Link
                key={path}
                to={path}
                onClick={() => setMobileOpen(false)}
                className={`flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-medium transition-all ${active ? activeColor : "hover:bg-white/10"}`}
              >
                <Icon size={16} />
                {label}
              </Link>
            );
          })}

          <div className="border-t border-white/20 pt-2 mt-2">
            <button
              onClick={handleLogout}
              className="flex items-center gap-3 px-4 py-2.5 w-full rounded-lg text-sm font-medium hover:bg-white/10 transition"
            >
              <FiLogOut size={16} />
              Logout
            </button>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
