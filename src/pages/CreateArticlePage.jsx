
import { useState, useEffect } from "react";
import {
  useOutletContext,
  useLocation,
  useNavigate,
} from "react-router-dom";

// Compress image before saving to localStorage
const compressImage = (file) => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();

    reader.onload = (event) => {
      const image = new Image();

      image.onload = () => {
        const canvas = document.createElement("canvas");

        const maxWidth = 800;
        const scale = Math.min(1, maxWidth / image.width);

        canvas.width = Math.round(image.width * scale);
        canvas.height = Math.round(image.height * scale);

        const ctx = canvas.getContext("2d");

        ctx.drawImage(
          image,
          0,
          0,
          canvas.width,
          canvas.height
        );

        let quality = 0.7;
        let result = canvas.toDataURL("image/jpeg", quality);

        while (result.length > 160000 && quality > 0.3) {
          quality -= 0.1;
          result = canvas.toDataURL("image/jpeg", quality);
        }

        if (result.length > 160000) {
          reject(new Error("Image is too large after compression."));
          return;
        }

        resolve(result);
      };

      image.onerror = () => reject(new Error("Invalid image file."));
      image.src = event.target.result;
    };

    reader.onerror = () => reject(new Error("Failed to read image."));
    reader.readAsDataURL(file);
  });
};

function CreateArticlePage() {
  const { articles, setArticles } = useOutletContext();
  const location = useLocation();
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("");
  const [thumbnail, setThumbnail] = useState(null);
  const [content, setContent] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [message, setMessage] = useState("");

  // Load article when navigating from Article Management
  useEffect(() => {
    const article = location.state?.article;

    if (article) {
      setEditingId(article.id);
      setTitle(article.title || "");
      setCategory(article.category || "");
      setContent(article.content || "");
      setThumbnail(null);
      setMessage("");

      window.history.replaceState({}, document.title);
    }
  }, [location.state]);

  // Get current article
  const currentArticle = articles.find(
    (article) => article.id === editingId
  );

  // Create or Update Article
  const handleSubmit = async (statusValue) => {
    if (!title.trim() || !category || !content.trim()) {
      setMessage("Please fill in all required fields.");
      return;
    }

    try {
      let thumbnailData = null;

      if (thumbnail) {
        if (!thumbnail.type.startsWith("image/")) {
          setMessage("Please select a valid image.");
          return;
        }

        thumbnailData = await compressImage(thumbnail);
      }

      if (editingId !== null) {
        setArticles((prevArticles) =>
          prevArticles.map((article) =>
            article.id === editingId
              ? {
                  ...article,
                  title: title.trim(),
                  category,
                  thumbnail: thumbnailData || article.thumbnail,
                  content,
                  status: statusValue,
                }
              : article
          )
        );
      } else {
        const newArticle = {
          id: Date.now(),
          title: title.trim(),
          category,
          thumbnail: thumbnailData,
          content,
          status: statusValue,
        };

        setArticles((prevArticles) => [
          ...prevArticles,
          newArticle,
        ]);
      }

      // Navigate back to Article Management
      navigate("/admin/articles");
    } catch (error) {
      console.error("Failed to save article:", error);
      setMessage(error.message || "Failed to save article.");
    }
  };

  // Reset Form
  const resetForm = () => {
    setTitle("");
    setCategory("");
    setThumbnail(null);
    setContent("");
  };

  // Cancel Edit
  const handleCancelEdit = () => {
    setEditingId(null);
    resetForm();
    setMessage("");
  };

  return (
    <div className="min-h-screen p-6 text-white">
      <h1 className="text-3xl font-bold mb-2">
        {editingId !== null ? "Edit Article" : "Create Article"}
      </h1>

      <p className="text-gray-400">
        Write a new article for AFTER HOURS.
      </p>

      {message && (
        <p className="mt-4 text-red-400">
          {message}
        </p>
      )}

      {/* Title */}
      <div className="mt-8 max-w-2xl">
        <label className="block mb-2 font-medium">
          Article Title
        </label>

        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Enter article title..."
          className="w-full rounded-lg bg-[#21151B] border border-[#58303D] p-3 text-white"
        />
      </div>

      {/* Category */}
      <div className="mt-6 max-w-2xl">
        <label className="block mb-2 font-medium">
          Category
        </label>

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="w-full rounded-lg bg-[#21151B] border border-[#58303D] p-3 text-white"
        >
          <option value="">Select category</option>
          <option value="Highlight">Highlight</option>
          <option value="Cat">Cat</option>
          <option value="Inspiration">Inspiration</option>
          <option value="General">General</option>
        </select>
      </div>

      {/* Thumbnail */}
      <div className="mt-6 max-w-2xl">
        <label className="block mb-2 font-medium">
          Thumbnail
        </label>

        <input
          type="file"
          accept="image/*"
          onChange={(e) =>
            setThumbnail(e.target.files[0] || null)
          }
          className="w-full rounded-lg bg-[#21151B] border border-[#58303D] p-3 text-white"
        />

        <p className="mt-2 text-sm text-gray-400">
          Selected image: {thumbnail?.name || "No new image selected"}
        </p>

        {(thumbnail || currentArticle?.thumbnail) && (
          <div className="mt-4">
            <p className="text-sm text-gray-400 mb-2">
              {thumbnail ? "New Thumbnail Preview" : "Current Thumbnail"}
            </p>

            {thumbnail ? (
              <ThumbnailPreview file={thumbnail} />
            ) : (
              <img
                src={currentArticle.thumbnail}
                alt="Current Thumbnail"
                className="w-48 h-32 object-cover rounded-lg border border-[#58303D]"
              />
            )}
          </div>
        )}
      </div>

      {/* Content */}
      <div className="mt-6 max-w-2xl">
        <label className="block mb-2 font-medium">
          Article Content
        </label>

        <textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="Write your article..."
          rows={8}
          className="w-full rounded-lg bg-[#21151B] border border-[#58303D] p-3 text-white outline-none resize-y"
        />

        <p className="mt-2 text-sm text-gray-400">
          Content length: {content.length} characters
        </p>

        {/* Actions */}
        <div className="flex flex-wrap gap-4 mt-6">
          <button
            type="button"
            onClick={() => handleSubmit("draft")}
            className="bg-gray-600 hover:bg-gray-700 px-6 py-3 rounded-lg"
          >
            {editingId !== null ? "Update Draft" : "Save as Draft"}
          </button>

          <button
            type="button"
            onClick={() => handleSubmit("published")}
            className="bg-[#EFA3A3] hover:opacity-80 text-black px-6 py-3 rounded-lg"
          >
            {editingId !== null ? "Update Article" : "Save and Publish"}
          </button>

          {editingId !== null && (
            <button
              type="button"
              onClick={handleCancelEdit}
              className="bg-gray-500 px-6 py-3 rounded-lg"
            >
              Cancel Edit
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

// Thumbnail Preview
function ThumbnailPreview({ file }) {
  const [preview, setPreview] = useState("");

  useEffect(() => {
    const url = URL.createObjectURL(file);
    setPreview(url);

    return () => URL.revokeObjectURL(url);
  }, [file]);

  if (!preview) return null;

  return (
    <img
      src={preview}
      alt="New Thumbnail Preview"
      className="w-48 h-32 object-cover rounded-lg border border-[#58303D]"
    />
  );
}

export default CreateArticlePage;
