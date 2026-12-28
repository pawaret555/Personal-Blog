
import { useState, useEffect } from "react";
import { Outlet } from "react-router-dom";
import AdminSidebar from "@/components/admin/AdminSidebar";

const defaultCategories = [
  { id: 1, name: "Highlight" },
  { id: 2, name: "Cat" },
  { id: 3, name: "Inspiration" },
  { id: 4, name: "General" },
];

function AdminLayout() {
  const [articles, setArticles] = useState(() => {
    try {
      const savedArticles = localStorage.getItem("articles");

      if (!savedArticles) return [];

      return JSON.parse(savedArticles).map((article, index) => ({
        ...article,
        id: article.id || Date.now() + index,
      }));
    } catch (error) {
      console.error("Failed to load articles:", error);
      return [];
    }
  });

  const [categories, setCategories] = useState(() => {
    try {
      const savedCategories = localStorage.getItem("categories");

      if (!savedCategories) return defaultCategories;

      return JSON.parse(savedCategories);
    } catch (error) {
      console.error("Failed to load categories:", error);
      return defaultCategories;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem("articles", JSON.stringify(articles));
    } catch (error) {
      console.error("Failed to save articles:", error);

      if (error.name === "QuotaExceededError") {
        alert("Storage is full! Please use smaller images or remove old images.");
      }
    }
  }, [articles]);

  useEffect(() => {
    try {
      localStorage.setItem("categories", JSON.stringify(categories));
    } catch (error) {
      console.error("Failed to save categories:", error);
      alert("Unable to save categories.");
    }
  }, [categories]);

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-[#101525] text-white">
      <AdminSidebar />

      <main className="flex-1 min-w-0 p-4 sm:p-6 md:p-8">
        <Outlet
          context={{
            articles,
            setArticles,
            categories,
            setCategories,
          }}
        />
      </main>
    </div>
  );
}

export default AdminLayout;
