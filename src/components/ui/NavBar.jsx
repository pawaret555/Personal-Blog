function NavBar() {
    return (
      <nav className="max-w-7xl mx-auto flex justify-between items-center px-4 py-3 md:px-8 md:py-4 bg-[#FFCC99] border-b border-gray-600">
        <h1 className="text-xl md:text-2xl font-bold text-gray-900">
        AFTER HOURS.
          </h1>
  
        <div className="flex items-center gap-3">
        <button className="px-3 py-2 md:px-4 md:py-2 rounded-full border border-[#000000] text-[#000000] text-sm hover:bg-[#DCDCDC] hover:text-black transition">
          Log in
        </button>
  
          <button className="px-3 py-2 md:px-4 md:py-2 rounded-full border border-[#000000] bg-black text-white text-sm hover:bg-[#DCDCDC] hover:text-black transition">
            Sign up
            </button>
        </div>
  </nav>
    )
  }
   export {NavBar}