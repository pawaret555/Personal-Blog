
import { Menu } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

function NavBar() {
  return (
    <nav className="max-w-7xl mx-auto flex justify-between items-center px-4 py-3 md:px-8 md:py-4 bg-[#FFCC99] border-b border-gray-600">
      {/* Logo */}
      <h1 className="text-xl md:text-2xl font-bold text-gray-900">
        AFTER HOURS.
      </h1>

      {/* Desktop Menu */}
      <div className="hidden md:flex items-center gap-3">
        <button className="px-4 py-2 rounded-full border border-[#000000] text-[#000000] text-sm hover:bg-[#DCDCDC] hover:text-black transition">
          Log in
        </button>

        <button className="px-4 py-2 rounded-full border border-[#000000] bg-black text-white text-sm hover:bg-[#DCDCDC] hover:text-black transition">
          Sign up
        </button>
      </div>

      {/* Mobile Dropdown */}
      <div className="md:hidden">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button className="p-2 rounded-md border border-black text-black hover:bg-[#DCDCDC] transition">
              <Menu size={22} />
            </button>
          </DropdownMenuTrigger>

          <DropdownMenuContent align="end" className="w-36">
            <DropdownMenuItem>
              Log in
            </DropdownMenuItem>

            <DropdownMenuItem>
              Sign up
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </nav>
  );
}

export { NavBar };
