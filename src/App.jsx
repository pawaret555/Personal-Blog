import { NavBar } from "./components/ui/NavBar"
import { HeroSection } from "./components/ui/HeroSection"
import { Footer } from "./components/ui/Footer"
import ArticleSection from "./components/ui/ArticleSection"
import { Routes, Route } from "react-router-dom";
import ViewPostPage from "./pages/ViewPostPage";
import { Toaster } from "@/components/ui/sonner";
import SignUpPage from "./pages/SignUpPage";
import LoginPage from "./pages/LoginPage";
import ProfilePage from "./pages/ProfilePage";
import ResetPasswordPage from "./pages/ResetPasswordPage";
import AdminPage from "./pages/AdminPage";
import AdminLayout from "./layouts/AdminLayout";
import CreateArticlePage from "./pages/CreateArticlePage";
import ArticleManagementPage from "./pages/ArticleManagementPage";
import CategoryManagementPage from "@/pages/CategoryManagementPage";
import NotificationsPage from "@/pages/NotificationsPage";

function App() {
  return (
    <>
    <Toaster/>
    <Routes>
    <Route path="/signup" element={<SignUpPage />} />
    <Route path="/login" element={<LoginPage />} />

    <Route path="/profile" element={<ProfilePage />} />
    <Route path="/reset-password" element={<ResetPasswordPage />} />

    <Route path="/admin" element={<AdminLayout />}>
  <Route index element={<AdminPage />} />
  <Route path="articles" element={<ArticleManagementPage />} />
  <Route path="articles/new" element={<CreateArticlePage />} />
  <Route path="categories" element={<CategoryManagementPage />} />
  <Route path="notifications" element={<NotificationsPage />} />
  <Route path="profile" element={<ProfilePage />} />
  <Route path="reset-password" element={<ResetPasswordPage />} />
</Route>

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
    </>
           )
     }

export default App