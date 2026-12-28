
import { useState, useEffect } from "react";
import axios from "axios";
import { Search, Plus, Pencil, Trash2 } from "lucide-react";
import { useNavigate } from "react-router-dom";

const categories = [
  "All Categories",
  "Highlight",
  "Cat",
  "Inspiration",
  "General",
];

function AdminPage() {
  // Articles
  const [posts, setPosts] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  // Search and Filter
  const [searchInput, setSearchInput] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("All");
  const [selectedCategory, setSelectedCategory] =
    useState("All Categories");

  // Fetch Articles
  useEffect(() => {
    async function fetchPosts() {
      setIsLoading(true);
      setError("");

      try {
        const response = await axios.get(
          "https://blog-post-project-api.vercel.app/posts",
          {
            params: {
              page: 1,
              limit: 100,
            },
          }
        );

        setPosts(response.data.posts);
      } catch (error) {
        console.error("Failed to fetch articles:", error);
        setError("Failed to load articles.");
      } finally {
        setIsLoading(false);
      }
    }

    fetchPosts();
  }, []);

  // Filter Articles
  const navigate = useNavigate();
  const filteredPosts = posts.filter((post) => {
    const matchSearch = post.title
      .toLowerCase()
      .includes(searchInput.toLowerCase());

    const matchCategory =
      selectedCategory === "All Categories" ||
      post.category === selectedCategory;

    const matchStatus =
      selectedStatus === "All" ||
      selectedStatus === "Published";

    return matchSearch && matchCategory && matchStatus;
  });

  return (
    <div className="max-w-7xl mx-auto">

      {/* Heading */}
      <div className="flex flex-wrap justify-between items-center gap-4 mb-8">

        <div>
          <h1 className="text-3xl font-bold">
            Article Management
          </h1>

          <p className="text-gray-400 mt-2">
            Manage all your articles here.
          </p>
        </div>

        <button
          onClick={() => navigate("/admin/articles/new")}
          className="bg-[#D69BBD] text-[#101525] px-5 py-3 rounded-lg font-semibold"
         >
           + Create Article
         </button>

      </div>

      {/* Search and Filter */}
      <div className="bg-[#21151B] rounded-xl p-5 mb-6">

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

          {/* Search */}
          <div className="relative">

            <Search
              size={20}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            />

            <input
              type="text"
              placeholder="Search articles..."
              value={searchInput}
              onChange={(event) =>
                setSearchInput(event.target.value)
              }
              className="w-full bg-[#101525] border border-[#58303D] rounded-lg py-3 pl-10 pr-4 outline-none focus:border-[#D69BBD]"
            />

          </div>

          {/* Status Filter */}
          <select
            value={selectedStatus}
            onChange={(event) =>
              setSelectedStatus(event.target.value)
            }
            className="bg-[#101525] border border-[#58303D] rounded-lg px-4 py-3 text-white outline-none"
          >
            <option value="All">All Status</option>
            <option value="Published">Published</option>
            <option value="Draft">Draft</option>
          </select>

          {/* Category Filter */}
          <select
            value={selectedCategory}
            onChange={(event) =>
              setSelectedCategory(event.target.value)
            }
            className="bg-[#101525] border border-[#58303D] rounded-lg px-4 py-3 text-white outline-none"
          >
            {categories.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>

        </div>

      </div>

      {/* Article Table */}
      <div className="bg-[#21151B] rounded-xl overflow-hidden">

        <div className="p-5 border-b border-[#58303D]">
          <h2 className="text-xl font-semibold">
            All Articles ({filteredPosts.length})
          </h2>
        </div>

        {isLoading ? (
          <p className="text-center text-gray-400 p-10">
            Loading articles...
          </p>
        ) : error ? (
          <p className="text-center text-red-400 p-10">
            {error}
          </p>
        ) : filteredPosts.length === 0 ? (
          <p className="text-center text-gray-400 p-10">
            No articles found.
          </p>
        ) : (

          <div className="overflow-x-auto">

            <table className="w-full text-left">

              <thead className="bg-[#25202A] text-gray-400 text-sm">
                <tr>
                  <th className="p-4">Article</th>
                  <th className="p-4">Category</th>
                  <th className="p-4">Author</th>
                  <th className="p-4">Date</th>
                  <th className="p-4">Status</th>
                  <th className="p-4">Actions</th>
                </tr>
              </thead>

              <tbody>

                {filteredPosts.map((post) => (
                  <tr
                    key={post.id}
                    className="border-t border-[#58303D] hover:bg-[#30202A] transition"
                  >

                    {/* Article */}
                    <td className="p-4 min-w-64">
                      <div className="flex items-center gap-3">

                        <img
                          src={post.image}
                          alt={post.title}
                          className="w-16 h-12 object-cover rounded-lg"
                        />

                        <span className="font-medium">
                          {post.title}
                        </span>

                      </div>
                    </td>

                    {/* Category */}
                    <td className="p-4 text-gray-300">
                      {post.category}
                    </td>

                    {/* Author */}
                    <td className="p-4 text-gray-300">
                      {post.author}
                    </td>

                    {/* Date */}
                    <td className="p-4 text-gray-400 whitespace-nowrap">
                      {post.date}
                    </td>

                    {/* Status */}
                    <td className="p-4">
                      <span className="bg-green-900/40 text-green-400 px-3 py-1 rounded-full text-xs">
                        Published
                      </span>
                    </td>

                    {/* Actions */}
                    <td className="p-4">
                      <div className="flex items-center gap-3">

                        <button className="text-blue-400 hover:text-blue-300">
                          <Pencil size={18} />
                        </button>

                        <button className="text-red-400 hover:text-red-300">
                          <Trash2 size={18} />
                        </button>

                      </div>
                    </td>

                  </tr>
                ))}

              </tbody>

            </table>

          </div>

        )}

      </div>

    </div>
  );
}

export default AdminPage;
