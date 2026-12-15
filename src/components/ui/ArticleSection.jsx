
import { useState } from "react";
import { Search } from "lucide-react";
import BlogCard from "./BlogCard";
import { blogPosts } from "@/data/blogPosts";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const categories = ["Highlight", "Cat", "Inspiration", "General"];

function ArticleSection() {
  const [selectedCategory, setSelectedCategory] = useState("Highlight");

  const filteredPosts =
  selectedCategory === "Highlight"
    ? blogPosts
    : blogPosts.filter((post) => post.category === selectedCategory);

  return (
    <section className="max-w-7xl mx-auto px-4 py-10 md:px-8 md:py-16">

      <h2 className="text-2xl font-bold text-gray-900 mb-6">
        Latest articles
      </h2>

      {/* Main Container */}
      <div className="rounded-2xl bg-[#252525] p-4 md:p-6">

        {/* Desktop Layout */}
        <div className="hidden md:flex flex-wrap items-center justify-between gap-4">

          {/* Category Tabs */}
          <div className="flex flex-wrap items-center gap-2">
            {categories.map((category) => {
              return (
                <button
                  key={category}
                  disabled={selectedCategory === category}
                  onClick={() => setSelectedCategory(category)}
                  className={`rounded-lg px-4 py-3 text-sm ${
                    selectedCategory === category
                      ? "bg-[#DCD9D5] text-gray-800 cursor-not-allowed"
                      : "text-white hover:bg-[#3A3A3A]"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          {/* Search Input */}
          <div className="flex w-full md:w-64 min-w-0 items-center rounded-lg border border-gray-300 bg-white px-3">
            <input
              type="text"
              placeholder="Search"
              className="w-full min-w-0 bg-transparent py-2 text-sm text-gray-800 outline-none"
            />
            <Search size={18} className="shrink-0 text-gray-500" />
          </div>
        </div>

        {/* Mobile Layout */}
        <div className="flex flex-col gap-5 md:hidden">

          {/* Search Input */}
          <div className="flex min-w-0 items-center rounded-xl border border-gray-300 bg-white px-4">
            <input
              type="text"
              placeholder="Search"
              className="w-full min-w-0 py-4 text-lg text-gray-800 outline-none"
            />
            <Search size={24} className="shrink-0 text-gray-800" />
          </div>

          {/* Category Select */}
          <div>
            <label className="mb-2 block text-lg text-white">
              Category
            </label>

            <Select
              value={selectedCategory}
              onValueChange={setSelectedCategory}
            >
              <SelectTrigger className="w-full py-3 rounded-sm text-muted-foreground">
                <SelectValue placeholder="Select category" />
              </SelectTrigger>

              <SelectContent>
                {categories.map((category) => {
                  return (
                    <SelectItem key={category} value={category}>
                      {category}
                    </SelectItem>
                  );
                })}
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>

      {/* Article Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
        {filteredPosts.map((post) => {
          return (
            <BlogCard
              key={post.id}
              image={post.image}
              category={post.category}
              title={post.title}
              description={post.description}
              author={post.author}
              date={post.date}
            />
          );
        })}
      </div>

    </section>
  );
}

export default ArticleSection;
