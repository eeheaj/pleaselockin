import { NavLink, useNavigate } from "react-router-dom";
import CuteButton from "./CuteButton.jsx";
import { useAuth } from "../context/AuthContext.jsx";

const links = [
  { to: "/dashboard", label: "Dashboard" },
  { to: "/habits", label: "Habits" },
  { to: "/calendar", label: "Calendar" },
  { to: "/weekly", label: "Weekly" }
];

export default function Navbar() {
  const { currentUser, logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate("/login", { replace: true });
  }

  return (
    <header className="relative border-b border-ink/10 bg-white/75 backdrop-blur">
      <nav className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-4 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
        <div className="flex min-w-0 items-center justify-between gap-3">
          <NavLink to="/dashboard" className="min-w-0 text-xl font-black text-berry">
            Cute Habit Tracker
          </NavLink>
          <span className="hidden truncate rounded-lg bg-[#f7f3ed] px-3 py-1 text-sm font-bold text-ink/60 sm:inline">
            {currentUser?.unique_login_id}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `rounded-lg px-3 py-2 text-sm font-black transition ${
                  isActive ? "bg-ink text-white" : "text-ink/70 hover:bg-[#fff1e6]"
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
          <CuteButton variant="ghost" onClick={handleLogout}>
            Sign out
          </CuteButton>
        </div>
      </nav>
    </header>
  );
}

