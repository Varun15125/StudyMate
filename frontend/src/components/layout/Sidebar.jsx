
import {
  BookOpen,
  FileText,
  LayoutDashboard,
  Settings,
  Sparkles,
  CalendarDays,
  GraduationCap,
  ChevronRight,
  LogOut,
  UserRound,
  ListChecks,
} from "lucide-react";

import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext.jsx";

const navigation = [
  {
    label: "Dashboard",
    icon: LayoutDashboard,
    href: "/",
  },
  {
    label: "AI Assistant",
    icon: Sparkles,
    href: "/ai-assistant",
  },
  {
    label: "My Documents",
    icon: FileText,
    href: "/documents",
  },
  {
    label: "Study Plans",
    icon: CalendarDays,
    href: "/study-plans",
  },
  {
    label: "My Topics",
    icon: ListChecks,
    href: "/topics",
  },
];

function Sidebar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await logout();
      navigate("/login", { replace: true });
    } catch (error) {
      console.error("Logout failed:", error.message);
    }
  };

  const userName = user?.name || "Student Name";

  const initials = userName
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <aside className="sidebar">
      {/* Brand */}
      <NavLink
        to="/"
        className="brand"
        aria-label="StudyMate AI home"
      >
        <span className="brand-icon">
          <GraduationCap size={22} />
        </span>

        <span className="brand-name">
          StudyMate<span className="brand-accent"> AI</span>
        </span>
      </NavLink>

      {/* Main Navigation */}
      <div className="sidebar-label">WORKSPACE</div>

      <nav className="sidebar-nav" aria-label="Main navigation">
        {navigation.map(({ label, icon: Icon, href }) => (
          <NavLink
            key={label}
            to={href}
            end={href === "/"}
            className={({ isActive }) =>
              `nav-link${isActive ? " active" : ""}`
            }
          >
            <Icon size={19} strokeWidth={1.8} />
            <span>{label}</span>
          </NavLink>
        ))}
      </nav>


      {/* Bottom Section */}
      <div className="sidebar-bottom">
        <div className="sidebar-label">PREFERENCES</div>

        <NavLink
          to="/profile"
          className={({ isActive }) =>
            `nav-link${isActive ? " active" : ""}`
          }
        >
          <Settings size={19} strokeWidth={1.8} />
          <span>Profile & Settings</span>
        </NavLink>

        {/* Study Plan Card */}
        <div className="plan-card">
          <span className="plan-icon">
            <Sparkles size={17} />
          </span>

          <strong>Keep learning</strong>

          <span>
            Stay consistent and achieve your learning goals.
          </span>

          <NavLink to="/study-plans">
            Explore study plans
            <ChevronRight size={14} />
          </NavLink>
        </div>

        {/* User Profile
        <div className="sidebar-user">
          <span className="avatar">{initials}</span>

          <span className="user-copy">
            <strong>{userName}</strong>
            <small>{user?.email || "Student account"}</small>
          </span>

          <button
            type="button"
            className="user-menu"
            onClick={handleLogout}
            title="Log out"
            aria-label="Log out"
          >
            <LogOut size={18} />
          </button>
        </div> */}

        <div className="sidebar-developer-name">
          Developer Varun Londhe
        </div>

      </div>
    </aside>
  );
}

export default Sidebar;
