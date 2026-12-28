
import { useState, useEffect } from "react";
import {
  Menu,
  Bell,
  UserRound,
  LockKeyhole,
  ShieldCheck,
  LogOut,
} from "lucide-react";

import { Link, useNavigate } from "react-router-dom";
import { toast } from "sonner";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

function NavBar() {
  const navigate = useNavigate();

  const [profile, setProfile] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("profile")) || {
        name: "Pawaret",
        avatar: null,
      };
    } catch {
      return { name: "Pawaret", avatar: null };
    }
  });

  useEffect(() => {
    const updateProfile = () => {
      try {
        const savedProfile = localStorage.getItem("profile");

        if (savedProfile) {
          setProfile(JSON.parse(savedProfile));
        }
      } catch (error) {
        console.error("Failed to load profile:", error);
      }
    };

    // อัปเดตเมื่อกลับมาจากหน้า Profile
    window.addEventListener("focus", updateProfile);

    // อัปเดตเมื่อ localStorage เปลี่ยนจากแท็บอื่น
    window.addEventListener("storage", updateProfile);

    return () => {
      window.removeEventListener("focus", updateProfile);
      window.removeEventListener("storage", updateProfile);
    };
  }, []);

  const notifications = [
    { id: 1, message: "Welcome to AFTER HOURS!" },
    { id: 2, message: "Your profile is ready." },
    { id: 3, message: "New articles are waiting for you." },
  ];

  const handleLogout = () => {
    toast.success("Logged out successfully!");
    navigate("/login");
  };

  return (
    <nav className="max-w-7xl mx-auto flex justify-between items-center px-4 py-3 md:px-8 md:py-4 bg-[#FFCC99] border-b border-gray-600">

      <Link
        to="/"
        className="text-xl md:text-2xl font-bold text-gray-900"
      >
        AFTER HOURS.
      </Link>

      <div className="flex items-center gap-3">

        {/* Notification */}
        <DropdownMenu>
          <DropdownMenuTrigger className="relative p-2 rounded-full text-black hover:bg-[#EFA3A3] transition">
            <Bell size={22} />

            <span className="absolute top-0 right-0 w-4 h-4 rounded-full bg-red-600 text-white text-[10px] flex items-center justify-center">
              {notifications.length}
            </span>
          </DropdownMenuTrigger>

          <DropdownMenuContent
            align="end"
            sideOffset={10}
            className="w-72 p-2 rounded-xl border border-black bg-[#FFCC99] shadow-lg"
          >
            <div className="px-3 py-2 font-bold text-black">
              Notifications
            </div>

            {notifications.map((notification) => (
              <DropdownMenuItem
                key={notification.id}
                className="px-3 py-3 rounded-lg text-sm text-black cursor-pointer focus:bg-[#EFA3A3]"
              >
                {notification.message}
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>

        {/* Desktop User Menu */}
        <div className="hidden md:block">
          <DropdownMenu>
            <DropdownMenuTrigger className="flex items-center gap-2 px-3 py-2 rounded-full border border-black text-black hover:bg-[#EFA3A3] transition">

              {profile.avatar ? (
                <img
                  src={profile.avatar}
                  alt="Profile"
                  className="w-6 h-6 rounded-full object-cover"
                />
              ) : (
                <UserRound size={20} />
              )}

              <span className="font-medium">
                {profile.name}
              </span>
            </DropdownMenuTrigger>

            <DropdownMenuContent
              align="end"
              sideOffset={10}
              className="w-56 p-2 rounded-xl border border-black bg-[#FFCC99] shadow-lg"
            >
              <DropdownMenuItem
                onClick={() => navigate("/profile")}
                className="px-4 py-3 rounded-lg cursor-pointer focus:bg-black focus:text-white"
              >
                <UserRound size={18} />
                Profile
              </DropdownMenuItem>

              <DropdownMenuItem
                onClick={() => navigate("/reset-password")}
                className="px-4 py-3 rounded-lg cursor-pointer focus:bg-black focus:text-white"
              >
                <LockKeyhole size={18} />
                Reset Password
              </DropdownMenuItem>

              <DropdownMenuItem
                onClick={() => navigate("/admin")}
                className="px-4 py-3 rounded-lg cursor-pointer focus:bg-black focus:text-white"
              >
                <ShieldCheck size={18} />
                Admin Panel
              </DropdownMenuItem>

              <DropdownMenuItem
                onClick={handleLogout}
                className="px-4 py-3 rounded-lg cursor-pointer text-red-700 focus:bg-red-600 focus:text-white"
              >
                <LogOut size={18} />
                Log out
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        {/* Mobile User Menu */}
        <div className="md:hidden">
          <DropdownMenu>
            <DropdownMenuTrigger className="p-2 rounded-lg border border-black text-black hover:bg-[#EFA3A3] transition">
              <Menu size={24} />
            </DropdownMenuTrigger>

            <DropdownMenuContent
              align="end"
              sideOffset={10}
              className="w-56 p-2 rounded-xl border border-black bg-[#FFCC99] shadow-lg"
            >
              <DropdownMenuItem
                onClick={() => navigate("/profile")}
                className="px-4 py-3 rounded-lg cursor-pointer focus:bg-black focus:text-white"
              >
                <UserRound size={18} />
                Profile
              </DropdownMenuItem>

              <DropdownMenuItem
                onClick={() => navigate("/reset-password")}
                className="px-4 py-3 rounded-lg cursor-pointer focus:bg-black focus:text-white"
              >
                <LockKeyhole size={18} />
                Reset Password
              </DropdownMenuItem>

              <DropdownMenuItem
                onClick={() => navigate("/admin")}
                className="px-4 py-3 rounded-lg cursor-pointer focus:bg-black focus:text-white"
              >
                <ShieldCheck size={18} />
                Admin Panel
              </DropdownMenuItem>

              <DropdownMenuItem
                onClick={handleLogout}
                className="px-4 py-3 rounded-lg cursor-pointer text-red-700 focus:bg-red-600 focus:text-white"
              >
                <LogOut size={18} />
                Log out
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

      </div>
    </nav>
  );
}

export { NavBar };
