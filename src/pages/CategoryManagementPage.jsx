
import { useState } from "react";
import { useOutletContext } from "react-router-dom";
import {
  Search,
  Folder,
  Plus,
  X,
  Pencil,
  Trash2,
} from "lucide-react";
import { toast } from "sonner";

function CategoryManagementPage() {
  const { categories, setCategories } = useOutletContext();

  const [keyword, setKeyword] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [categoryName, setCategoryName] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [deleteId, setDeleteId] = useState(null);

  const filteredCategories = categories.filter((category) =>
    category.name.toLowerCase().includes(keyword.toLowerCase())
  );

  const resetForm = () => {
    setCategoryName("");
    setEditingId(null);
    setIsModalOpen(false);
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const trimmedName = categoryName.trim();

    if (!trimmedName) {
      toast.error("Please enter a category name.");
      return;
    }

    const isDuplicate = categories.some(
      (category) =>
        category.name.toLowerCase() === trimmedName.toLowerCase() &&
        category.id !== editingId
    );

    if (isDuplicate) {
      toast.error("This category already exists.");
      return;
    }

    if (editingId !== null) {
      setCategories((prev) =>
        prev.map((category) =>
          category.id === editingId
            ? { ...category, name: trimmedName }
            : category
        )
      );

      toast.success("Category updated successfully!");
    } else {
      const newCategory = {
        id: Date.now(),
        name: trimmedName,
      };

      setCategories((prev) => [...prev, newCategory]);

      toast.success("Category created successfully!");
    }

    resetForm();
  };

  const handleEdit = (category) => {
    setEditingId(category.id);
    setCategoryName(category.name);
    setIsModalOpen(true);
  };

  const handleDelete = () => {
    setCategories((prev) =>
      prev.filter((category) => category.id !== deleteId)
    );

    setDeleteId(null);
    toast.success("Category deleted successfully!");
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold">Category Management</h1>
          <p className="mt-2 text-gray-400">
            Manage all categories in your blog.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setIsModalOpen(true)}
          className="flex items-center justify-center gap-2 rounded-lg bg-[#EFA3A3] px-5 py-3 font-semibold text-[#21151B] hover:opacity-90"
        >
          <Plus size={18} />
          Add Category
        </button>
      </div>

      <div className="relative max-w-md">
        <Search
          size={18}
          className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
        />

        <input
          type="text"
          value={keyword}
          onChange={(event) => setKeyword(event.target.value)}
          placeholder="Search categories..."
          className="w-full rounded-lg border border-[#58303D] bg-[#21151B] py-3 pl-10 pr-4 text-white outline-none focus:border-[#EFA3A3]"
        />
      </div>

      <div className="overflow-hidden rounded-xl border border-[#58303D] bg-[#21151B]">
        <div className="border-b border-[#58303D] p-5">
          <h2 className="text-lg font-semibold">
            All Categories ({filteredCategories.length})
          </h2>
        </div>

        {filteredCategories.length > 0 ? (
          <div className="divide-y divide-[#58303D]">
            {filteredCategories.map((category) => (
              <div
                key={category.id}
                className="flex items-center justify-between gap-4 p-5"
              >
                <div className="flex items-center gap-3">
                  <div className="rounded-lg bg-[#58303D] p-3">
                    <Folder size={20} className="text-[#FFCC99]" />
                  </div>

                  <span className="font-medium">{category.name}</span>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => handleEdit(category)}
                    className="rounded-lg p-2 text-[#FFCC99] hover:bg-[#58303D]"
                    title="Edit category"
                  >
                    <Pencil size={18} />
                  </button>

                  <button
                    type="button"
                    onClick={() => setDeleteId(category.id)}
                    className="rounded-lg p-2 text-red-400 hover:bg-[#58303D]"
                    title="Delete category"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="p-10 text-center text-gray-400">
            No categories found.
          </div>
        )}
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
          <div className="w-full max-w-md rounded-xl border border-[#58303D] bg-[#21151B] p-6">
            <div className="mb-6 flex items-center justify-between">
              <h2 className="text-xl font-bold">
                {editingId !== null ? "Edit Category" : "Add New Category"}
              </h2>

              <button
                type="button"
                onClick={resetForm}
                className="text-gray-400 hover:text-white"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="mb-2 block text-sm text-gray-300">
                  Category Name
                </label>

                <input
                  type="text"
                  value={categoryName}
                  onChange={(event) => setCategoryName(event.target.value)}
                  placeholder="Enter category name"
                  className="w-full rounded-lg border border-[#58303D] bg-[#101525] px-4 py-3 text-white outline-none focus:border-[#EFA3A3]"
                />
              </div>

              <div className="flex justify-end gap-3">
                <button
                  type="button"
                  onClick={resetForm}
                  className="rounded-lg border border-[#58303D] px-4 py-2 text-gray-300 hover:bg-[#58303D]"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="rounded-lg bg-[#EFA3A3] px-5 py-2 font-semibold text-[#21151B] hover:opacity-90"
                >
                  {editingId !== null ? "Save Changes" : "Create Category"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {deleteId !== null && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
          <div className="w-full max-w-sm rounded-xl border border-[#58303D] bg-[#21151B] p-6">
            <h2 className="text-xl font-bold">Delete Category?</h2>

            <p className="my-4 text-gray-400">
              Are you sure you want to delete this category? This action cannot
              be undone.
            </p>

            <div className="flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setDeleteId(null)}
                className="rounded-lg border border-[#58303D] px-4 py-2 text-gray-300 hover:bg-[#58303D]"
              >
                Cancel
              </button>

              <button
                type="button"
                onClick={handleDelete}
                className="rounded-lg bg-red-500 px-4 py-2 font-semibold text-white hover:bg-red-600"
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

export default CategoryManagementPage;
