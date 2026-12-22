
import { Menu } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

function NavBar() {
  const navigate = useNavigate();

  return (
    <nav className="max-w-7xl mx-auto flex justify-between items-center px-4 py-3 md:px-8 md:py-4 bg-[#FFCC99] border-b border-gray-600">

      {/* Logo */}
      <Link to="/" className="text-xl md:text-2xl font-bold text-gray-900">
        AFTER HOURS.
      </Link>

      {/* Desktop Menu */}
      <div className="hidden md:flex items-center gap-3">
        <Link
          to="/login"
          className="px-4 py-2 rounded-full border border-black text-black text-sm hover:bg-[#DCDCDC] transition"
        >
          Log in
        </Link>

        <Link
          to="/signup"
          className="px-4 py-2 rounded-full border border-black bg-black text-white text-sm hover:bg-[#DCDCDC] hover:text-black transition"
        >
          Sign up
        </Link>
      </div>

      {/* Mobile Dropdown */}
      <div className="md:hidden">
        <DropdownMenu>
          <DropdownMenuTrigger className="p-2.5 rounded-lg border border-black text-black hover:bg-[#DCDCDC] transition">
            <Menu size={24} />
          </DropdownMenuTrigger>

          <DropdownMenuContent
            align="end"
            sideOffset={10}
            className="w-56 p-2 rounded-xl border border-black bg-[#FFCC99] shadow-lg"
          >
            <DropdownMenuItem
              onClick={() => navigate("/login")}
              className="px-4 py-3 text-base font-medium rounded-lg cursor-pointer focus:bg-black focus:text-white"
            >
              Log in
            </DropdownMenuItem>

            <DropdownMenuItem
              onClick={() => navigate("/signup")}
              className="px-4 py-3 text-base font-medium rounded-lg cursor-pointer focus:bg-black focus:text-white"
            >
              Sign up
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

    </nav>
  );
}

export { NavBar };
