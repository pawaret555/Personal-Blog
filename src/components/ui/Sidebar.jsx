
import { Link, useLocation } from "react-router-dom";
import { UserRound, LockKeyhole } from "lucide-react";

function Sidebar() {
  const location = useLocation();

  const menuItems = [
    {
      name: "Profile",
      path: "/profile",
      icon: UserRound,
    },
    {
      name: "Reset Password",
      path: "/reset-password",
      icon: LockKeyhole,
    },
  ];

  return (
    <aside className="w-full md:w-64 bg-[#21151B] rounded-xl p-4">
      <h2 className="text-[#FFCC99] font-bold text-lg mb-4">
        ACCOUNT SETTINGS
      </h2>

      <nav className="flex flex-col gap-2">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.path;

          return (
            <Link
              key={item.path}
              to={item.path}
              className={`flex items-center gap-3 p-3 rounded-lg transition ${
                isActive
                  ? "bg-[#58303D] text-[#FFCC99]"
                  : "text-white hover:bg-[#58303D]"
              }`}
            >
              <Icon size={20} />
              <span>{item.name}</span>
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}

export default Sidebar;
