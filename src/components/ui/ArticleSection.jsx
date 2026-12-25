
import { useState, useEffect } from "react";
import axios from "axios";
import { Search } from "lucide-react";
import { Link } from "react-router-dom";
import BlogCard from "./BlogCard";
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

  const [posts, setPosts] = useState([]);
  const [nextPage, setNextPage] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const [searchInput, setSearchInput] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [searchedKeyword, setSearchedKeyword] = useState("");

  async function fetchPosts(category, page, loadMore = false, keyword = "") {
    setIsLoading(true);
  
    try {
      const response = await axios.get(
        "https://blog-post-project-api.vercel.app/posts",
        {
          params: {
            page: page,
            limit: 6,
            category: category === "Highlight" ? undefined : category,
            keyword: keyword || undefined,
          },
        }
      );
  
      setSearchedKeyword(keyword);
  
      if (loadMore) {
        setPosts((prevPosts) => [
          ...prevPosts,
          ...response.data.posts,
        ]);
      } else {
        setPosts(response.data.posts);
      }
  
      setNextPage(response.data.nextPage);
    } catch (error) {
      console.error("Failed to fetch posts:", error);
      setPosts([]);
      setNextPage(null);
    } finally {
      setIsLoading(false);
    }
  }

  // Debounce Search
useEffect(() => {
  const timeout = setTimeout(() => {
    setDebouncedSearch(searchInput.trim());
  }, 400);

  return () => clearTimeout(timeout);
}, [searchInput]);

// Fetch Posts
useEffect(() => {
  fetchPosts(
    selectedCategory,
    1,
    false,
    debouncedSearch
  );
}, [selectedCategory, debouncedSearch]);

  // Search Dropdown
  function SearchDropdown() {
    if (!searchInput.trim()) return null;
  
    const isSearching =
      searchInput.trim() !== debouncedSearch ||
      debouncedSearch !== searchedKeyword ||
      isLoading;
  
    return (
      <div className="absolute top-full left-0 z-50 mt-2 w-full max-h-80 overflow-y-auto rounded-xl border border-gray-200 bg-white p-2 shadow-xl">
  
        {isSearching ? (
          <p className="p-3 text-sm text-gray-500">
            Searching...
          </p>
        ) : posts.length > 0 ? (
          posts.map((post) => (
            <Link
              key={post.id}
              to={`/post/view/${post.id}`}
              className="block rounded-lg px-3 py-3 text-sm text-gray-900 hover:bg-gray-100 transition-colors"
            >
              {post.title}
            </Link>
          ))
        ) : (
          <p className="p-3 text-sm text-gray-500">
            No articles found.
          </p>
        )}
  
      </div>
    );
  }

  return (
    <section className="max-w-7xl mx-auto px-4 py-10 md:px-8 md:py-16">

      {/* Heading + Category Wrapper */}
      <div className="bg-[#21151B]/90 border border-[#58303D] rounded-xl p-4 mb-6">

        <h2 className="text-[#EDEBE8] text-2xl font-bold mb-4">
          Latest articles
        </h2>

        <div className="rounded-2xl bg-[#252525] p-4 md:p-6">

          {/* Desktop Layout */}
          <div className="hidden md:flex flex-wrap items-center justify-between gap-4">

            {/* Category Tabs */}
            <div className="flex flex-wrap items-center gap-2">
              {categories.map((category) => (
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
              ))}
            </div>

            {/* Desktop Search */}
            <div className="relative w-full md:w-64 min-w-0">

              <div className="flex items-center rounded-lg border border-gray-300 bg-white px-3">
                <input
                  type="text"
                  placeholder="Search"
                  className="w-full min-w-0 bg-transparent py-2 text-sm text-gray-800 outline-none"
                  value={searchInput}
                  onChange={(event) => setSearchInput(event.target.value)}
                />

                <Search size={18} className="shrink-0 text-gray-500" />
              </div>

              <SearchDropdown />

            </div>
          </div>

          {/* Mobile Layout */}
          <div className="flex flex-col gap-5 md:hidden">

            {/* Mobile Search */}
            <div className="relative min-w-0">

              <div className="flex items-center rounded-xl border border-gray-300 bg-white px-4">
                <input
                  type="text"
                  placeholder="Search"
                  className="w-full min-w-0 py-4 text-lg text-gray-800 outline-none"
                  value={searchInput}
                  onChange={(event) => setSearchInput(event.target.value)}
                />

                <Search size={24} className="shrink-0 text-gray-800" />
              </div>

              <SearchDropdown />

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
                  {categories.map((category) => (
                    <SelectItem key={category} value={category}>
                      {category}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

          </div>
        </div>
      </div>

      {/* Article Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 auto-rows-fr gap-6 mt-8 items-stretch">

        {posts.map((post) => (
          <BlogCard
            key={post.id}
            id={post.id}
            image={post.image}
            category={post.category}
            title={post.title}
            description={post.description}
            author={post.author}
            date={post.date}
          />
        ))}

      </div>

      {/* No Articles */}
      {!isLoading && posts.length === 0 && (
       <p className="text-center mt-6 text-white">
        No articles found.
       </p>
        )}

      {/* Loading */}
      {isLoading && (
        <p className="text-center mt-6 text-white">
          Loading...
        </p>
      )}

      {/* View More */}
      {nextPage && !isLoading && (
        <div className="flex justify-center mt-8">
          <button
            disabled={isLoading}
            onClick={() =>
              fetchPosts(
                selectedCategory,
                nextPage,
                true,
                searchInput.trim()
              )
            }
            className="rounded-lg bg-[#252525] text-white px-6 py-3 hover:bg-[#3A3A3A]"
          >
            View More
          </button>
        </div>
      )}

    </section>
  );
}

export default ArticleSection;
