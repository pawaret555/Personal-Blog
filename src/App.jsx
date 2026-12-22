import { NavBar } from "./components/ui/NavBar"
import { HeroSection } from "./components/ui/HeroSection"
import { Footer } from "./components/ui/Footer"
import ArticleSection from "./components/ui/ArticleSection"
import { Routes, Route } from "react-router-dom";
import ViewPostPage from "./pages/ViewPostPage";

function App() {
  return (
    <Routes>
      <Route
        path="/"
        element={
    <div className="min-h-screen flex flex-col text-white">
    <header>
      <NavBar/>
    </header>

    <main className="flex-1">
       <HeroSection/>
       <ArticleSection/>
    </main>

    <Footer/>

    </div>
      }
    />

     <Route
      path="/post/view/:id"
      element={<ViewPostPage />}
     />
    </Routes>
           )
     }

export default App