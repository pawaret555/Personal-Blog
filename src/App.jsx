import { NavBar } from "./components/ui/NavBar"
import { HeroSection } from "./components/ui/HeroSection"
import { Footer } from "./components/ui/Footer"
import ArticleSection from "./components/ui/ArticleSection"

function App() {
  return (
    <div className="min-h-screen flex flex-col bg-[#EFA3A3] text-white">
    <header>
      <NavBar/>
    </header>

    <main className="flex-1">
       <HeroSection/>
       <ArticleSection/>
    </main>

    <Footer/>


    </div>

  )
}

export default App