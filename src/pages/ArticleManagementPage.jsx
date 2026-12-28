
import { useState } from "react";
import { useOutletContext, useNavigate } from "react-router-dom";

function ArticleManagementPage() {
  const { articles, setArticles } = useOutletContext();
  const navigate = useNavigate();

  const [keyword, setKeyword] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [deleteId, setDeleteId] = useState(null);

  // Search and Filter
  const filteredArticles = articles.filter((article) => {
    const matchKeyword = (article.title || "")
      .toLowerCase()
      .includes(keyword.toLowerCase());

    const matchStatus =
      statusFilter === "all" || article.status === statusFilter;

    const matchCategory =
      categoryFilter === "all" ||
      article.category === categoryFilter;

    return matchKeyword && matchStatus && matchCategory;
  });

  // Delete Article
  const handleDelete = () => {
    setArticles((prevArticles) =>
      prevArticles.filter((article) => article.id !== deleteId)
    );

    setDeleteId(null);
  };

  // Edit Article
  const handleEdit = (article) => {
    navigate("/admin/articles/new", {
      state: { article },
    });
  };

  return (
    <div className="min-h-screen text-white">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold">
            Article Management
          </h1>
          <p className="text-gray-400 mt-2">
            Manage all your articles.
          </p>
        </div>

        <button
          onClick={() => navigate("/admin/articles/new")}
          className="bg-[#EFA3A3] text-black px-5 py-3 rounded-lg font-semibold"
        >
          + Create Article
        </button>
      </div>

      {/* Search and Filters */}
      <div className="flex flex-wrap gap-4 mb-6">
        <input
          type="text"
          value={keyword}
          onChange={(e) => setKeyword(e.target.value)}
          placeholder="Search articles..."
          className="flex-1 min-w-48 bg-[#21151B] border border-[#58303D] p-3 rounded-lg"
        />

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="bg-[#21151B] border border-[#58303D] p-3 rounded-lg"
        >
          <option value="all">All Status</option>
          <option value="draft">Draft</option>
          <option value="published">Published</option>
        </select>

        <select
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
          className="bg-[#21151B] border border-[#58303D] p-3 rounded-lg"
        >
          <option value="all">All Categories</option>
          <option value="Highlight">Highlight</option>
          <option value="Cat">Cat</option>
          <option value="Inspiration">Inspiration</option>
          <option value="General">General</option>
        </select>
      </div>

      {/* Article List */}
      <div className="space-y-4">
        {filteredArticles.length === 0 ? (
          <p className="text-gray-400">
            No articles found.
          </p>
        ) : (
          filteredArticles.map((article) => (
            <div
              key={article.id}
              className="flex flex-col md:flex-row gap-5 bg-[#21151B] border border-[#58303D] rounded-xl p-5"
            >
              {article.thumbnail && (
                <img
                  src={article.thumbnail}
                  alt={article.title}
                  className="w-full md:w-40 h-32 object-cover rounded-lg"
                />
              )}

              <div className="flex-1">
                <h2 className="text-xl font-bold">
                  {article.title}
                </h2>

                <p className="text-gray-400 mt-1">
                  Category: {article.category}
                </p>

                <span
                  className={`inline-block mt-3 px-3 py-1 rounded-full text-sm ${
                    article.status === "published"
                      ? "bg-green-900 text-green-300"
                      : "bg-yellow-900 text-yellow-300"
                  }`}
                >
                  {article.status}
                </span>
              </div>

              <div className="flex gap-3 items-center">
                <button
                  onClick={() => handleEdit(article)}
                  className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-lg"
                >
                  Edit
                </button>

                <button
                  onClick={() => setDeleteId(article.id)}
                  className="bg-red-600 hover:bg-red-700 px-4 py-2 rounded-lg"
                >
                  Delete
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Delete Confirmation Dialog */}
      {deleteId !== null && (
        <div className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center p-4">
          <div className="bg-[#21151B] border border-[#58303D] rounded-xl p-6 w-full max-w-md">
            <h2 className="text-xl font-bold">
              Delete Article?
            </h2>

            <p className="text-gray-400 mt-3">
              Are you sure you want to delete this article?
              This action cannot be undone.
            </p>

            <div className="flex justify-end gap-3 mt-6">
              <button
                onClick={() => setDeleteId(null)}
                className="bg-gray-600 px-5 py-2 rounded-lg"
              >
                Cancel
              </button>

              <button
                onClick={handleDelete}
                className="bg-red-600 hover:bg-red-700 px-5 py-2 rounded-lg"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default ArticleManagementPage;
