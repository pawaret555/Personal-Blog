
import { useState } from "react";
import { NavLink } from "react-router-dom";
import {
  FileText,
  Folder,
  User,
  Bell,
  Lock,
  ArrowLeft,
  Menu,
  X,
} from "lucide-react";

const menuItems = [
  {
    name: "Article Management",
    path: "/admin/articles",
    icon: FileText,
  },
  {
    name: "Category Management",
    path: "/admin/categories",
    icon: Folder,
  },
  {
    name: "Profile",
    path: "/admin/profile",
    icon: User,
  },
  {
    name: "Notification",
    path: "/admin/notifications",
    icon: Bell,
  },
  {
    name: "Reset Password",
    path: "/admin/reset-password",
    icon: Lock,
  },
];

function AdminSidebar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const linkClass = ({ isActive }) =>
    `flex items-center gap-3 p-3 rounded-lg transition ${
      isActive
        ? "bg-[#58303D] text-white"
        : "text-gray-400 hover:bg-[#58303D] hover:text-white"
    }`;

  return (
    <>
      {/* Mobile Header */}
      <div className="md:hidden w-full bg-[#21151B] p-4">
        <div className="flex items-center justify-between">
          <NavLink
            to="/"
            className="text-xl font-bold hover:text-[#FFCC99] transition"
          >
            AFTER HOURS.
          </NavLink>

          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="p-2 rounded-lg hover:bg-[#58303D] transition"
            aria-label="Toggle navigation menu"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {isMenuOpen && (
          <nav className="flex flex-col gap-2 mt-5">
            {menuItems.map((item) => {
              const Icon = item.icon;

              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  onClick={() => setIsMenuOpen(false)}
                  className={linkClass}
                >
                  <Icon size={20} />
                  <span>{item.name}</span>
                </NavLink>
              );
            })}

            <NavLink
              to="/"
              onClick={() => setIsMenuOpen(false)}
              className="flex items-center gap-3 p-3 rounded-lg text-gray-400 hover:bg-[#58303D] hover:text-white transition"
            >
              <ArrowLeft size={20} />
              <span>Back to Website</span>
            </NavLink>
          </nav>
        )}
      </div>

      {/* Desktop Sidebar */}
      <aside className="hidden md:flex w-64 min-h-screen bg-[#21151B] p-6 flex-col shrink-0">
        <NavLink
          to="/"
          className="text-2xl font-bold mb-10 hover:text-[#FFCC99] transition"
        >
          AFTER HOURS.
        </NavLink>

        <nav className="flex flex-col gap-3 flex-1">
          {menuItems.map((item) => {
            const Icon = item.icon;

            return (
              <NavLink
                key={item.path}
                to={item.path}
                className={linkClass}
              >
                <Icon size={20} />
                <span>{item.name}</span>
              </NavLink>
            );
          })}
        </nav>

        <NavLink
          to="/"
          className="flex items-center gap-3 p-3 rounded-lg text-gray-400 hover:bg-[#58303D] hover:text-white transition"
        >
          <ArrowLeft size={20} />
          <span>Back to Website</span>
        </NavLink>
      </aside>
    </>
  );
}

export default AdminSidebar;
