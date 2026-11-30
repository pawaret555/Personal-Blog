function NavBar() {
  return (
    <nav className="max-w-7xl mx-auto flex justify-between items-center px-4 py-3 md:px-8 md:py-4 bg-white border-b border-gray-600">
      <h1 className="text-xl md:text-2xl font-bold text-gray-900">
        hh.
        </h1>

      <div className="flex items-center gap-3">
        <button className="px-3 py-2 md:px-4 md:py-2 rounded-full border text-sm">
          Log in
          </button>

        <button className="px-3 py-2 md:px-4 md:py-2 rounded-full border bg-black text-white text-sm ">
          Sign up
          </button>
      </div>
</nav>
  )
}

function HeroSection() {
  return (
    <section className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6 px-4 py-10 md:px-8 md:py-16">
      <div>
    <h2 className="text-4xl font-bold text-gray-900 md:text-6xl">
      Stay Informed, Stay Inspired
    </h2>
    <p className="mt-4 text-base text-gray-600">
       Discover stories, ideas, and inspiration to make your day more meaningful.
     </p>
    </div>

    <div className="flex item-center justify-center">
    <img
    src= "/src/assets/personal.jpg"
    alt = "Pawaret T."
    className="w-full h-80 object-cover rounded-2xl"
    />
    </div>

    
    {/* About Me */}
<div className="flex flex-col gap-4">
  <div className="h-40 rounded-2xl border border-gray-200 bg-gray-50 p-4">
    <h2 className="text-lg font-bold text-gray-900">
      About Me
    </h2>
    <p className="mt-2 text-sm text-gray-600">
      Hi, I'm Pawaret. Welcome to my personal blog!
    </p>
  </div>

  {/* Social Links */}
  <div className="h-24 rounded-2xl border border-gray-200 bg-gray-50 p-4">
    <h2 className="text-lg font-bold text-gray-900">
      Follow Me
    </h2>
    <p className="mt-2 text-sm text-gray-600">
      Connect with me on social media.
    </p>
  </div>
</div>
     


  </section>
  )
}

function App() {
  return (
    <>
    <header>
      <NavBar/>
    </header>

    <main>
       <HeroSection/>
    </main>


    </>

  )
}

export default App