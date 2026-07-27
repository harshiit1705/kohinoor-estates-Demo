import { Link, NavLink, Outlet, useNavigate } from "react-router-dom";
import {
  HiOutlineSquares2X2,
  HiOutlineBuildingOffice2,
  HiOutlineUserGroup,
  HiOutlineHomeModern,
  HiOutlineCalendarDays,
  HiOutlineArrowLeftOnRectangle,
  HiOutlineGlobeAlt,
} from "react-icons/hi2";
import { useAppStore } from "../../store/AppStore";

const navItems = [
  { label: "Dashboard", to: "/admin", icon: HiOutlineSquares2X2, end: true },
  { label: "Properties", to: "/admin/properties", icon: HiOutlineBuildingOffice2 },
  { label: "Leads", to: "/admin/leads", icon: HiOutlineUserGroup },
  { label: "Seller Enquiries", to: "/admin/sellers", icon: HiOutlineHomeModern },
  { label: "Appointments", to: "/admin/appointments", icon: HiOutlineCalendarDays },
];

export default function AdminLayout() {
  const { currentUser, logout } = useAppStore();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login", { replace: true });
  };

  return (
    <div className="min-h-screen flex bg-sand">
      <aside className="hidden md:flex w-64 shrink-0 bg-navy flex-col">
        <div className="px-6 py-7 border-b border-white/10">
          <Link to="/admin" className="font-display text-xl text-white tracking-tight">
            Kohinoor <span className="italic font-normal">Estates</span>
          </Link>
          <div className="text-white/30 text-[10px] font-mono tracking-widest uppercase mt-1">
            Admin Portal
          </div>
        </div>

        <nav className="flex-1 px-3 py-6 space-y-1">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm transition-colors ${
                  isActive
                    ? "bg-royal-600 text-white"
                    : "text-white/60 hover:bg-white/5 hover:text-white"
                }`
              }
            >
              <item.icon className="text-lg" />
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="px-3 py-4 border-t border-white/10">
          <div className="flex items-center gap-2.5 px-3.5 py-2 mb-2">
            <div className="w-8 h-8 rounded-full bg-royal-600 flex items-center justify-center text-white text-xs font-medium shrink-0">
              {(currentUser?.name || "A").slice(0, 1).toUpperCase()}
            </div>
            <div className="min-w-0">
              <div className="text-white text-xs font-medium truncate">{currentUser?.name || "Admin"}</div>
              <div className="text-white/30 text-[11px] truncate">{currentUser?.email}</div>
            </div>
          </div>
          <Link
            to="/"
            className="flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm text-white/60 hover:bg-white/5 hover:text-white transition-colors"
          >
            <HiOutlineGlobeAlt className="text-lg" />
            View Site
          </Link>
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm text-white/60 hover:bg-white/5 hover:text-white transition-colors"
          >
            <HiOutlineArrowLeftOnRectangle className="text-lg" />
            Logout
          </button>
        </div>
      </aside>

      <div className="flex-1 min-w-0">
        <div className="md:hidden flex items-center justify-between px-5 py-4 bg-navy">
          <Link to="/admin" className="font-display text-lg text-white">
            Kohinoor <span className="italic font-normal">Estates</span>
          </Link>
          <button onClick={handleLogout} className="text-white/60 text-xs">
            Logout
          </button>
        </div>
        <div className="md:hidden flex gap-1 overflow-x-auto px-3 py-2 bg-navy/95 border-t border-white/10">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                `whitespace-nowrap px-3 py-1.5 rounded-full text-xs transition-colors ${
                  isActive ? "bg-royal-600 text-white" : "text-white/50"
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </div>

        <main className="p-6 md:p-10">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
