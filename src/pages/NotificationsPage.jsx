
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Bell, FileText, Folder, ChevronDown, ChevronUp } from "lucide-react";

const initialNotifications = [
  {
    id: 1,
    title: "New article published",
    message: "Your article has been successfully published.",
    detail: "The article is now available on the website. You can visit Article Management to view and manage your articles.",
    date: "Just now",
    type: "article",
    path: "/admin/articles",
  },
  {
    id: 2,
    title: "Draft article saved",
    message: "Your article has been saved as a draft.",
    detail: "Your draft has been saved successfully. You can return to Article Management to continue editing it.",
    date: "1 hour ago",
    type: "article",
    path: "/admin/articles",
  },
  {
    id: 3,
    title: "Category created",
    message: "A new category has been created successfully.",
    detail: "Your new category is ready to use. Visit Category Management to view or edit your categories.",
    date: "Yesterday",
    type: "category",
    path: "/admin/categories",
  },
];

function NotificationsPage() {
  const navigate = useNavigate();
  const [notifications, setNotifications] = useState(initialNotifications);
  const [expandedId, setExpandedId] = useState(null);

  const handleToggle = (id) => {
    setExpandedId((prev) => (prev === id ? null : id));

    setNotifications((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, isRead: true } : item
      )
    );
  };

  const unreadCount = notifications.filter(
    (item) => !item.isRead
  ).length;

  return (
    <div className="max-w-4xl">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold mb-2">
            Notifications
          </h1>
          <p className="text-gray-400">
            Stay updated with your latest activities.
          </p>
        </div>

        <div className="flex items-center gap-2 text-[#FFCC99]">
          <Bell size={22} />
          <span>{unreadCount} unread</span>
        </div>
      </div>

      {/* Notification List */}
      <div className="flex flex-col gap-4">
        {notifications.map((item) => {
          const isExpanded = expandedId === item.id;
          const Icon = item.type === "article" ? FileText : Folder;

          return (
            <div
              key={item.id}
              className={`rounded-xl border p-5 transition ${
                item.isRead
                  ? "bg-[#21151B] border-[#58303D]"
                  : "bg-[#30202A] border-[#FFCC99]/40"
              }`}
            >
              <button
                type="button"
                onClick={() => handleToggle(item.id)}
                className="w-full flex items-start gap-4 text-left"
              >
                <div className="p-3 rounded-lg bg-[#58303D]">
                  <Icon size={22} />
                </div>

                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <h2 className="font-semibold">
                      {item.title}
                    </h2>

                    {!item.isRead && (
                      <span className="w-2 h-2 rounded-full bg-[#FFCC99]" />
                    )}
                  </div>

                  <p className="text-sm text-gray-400">
                    {item.message}
                  </p>

                  <p className="text-xs text-gray-500 mt-2">
                    {item.date}
                  </p>
                </div>

                {isExpanded ? (
                  <ChevronUp size={20} />
                ) : (
                  <ChevronDown size={20} />
                )}
              </button>

              {isExpanded && (
                <div className="mt-5 pt-4 border-t border-[#58303D]">
                  <p className="text-sm text-gray-300 mb-4">
                    {item.detail}
                  </p>

                  <button
                    type="button"
                    onClick={() => navigate(item.path)}
                    className="px-4 py-2 rounded-lg bg-[#FFCC99] text-[#21151B] font-medium hover:bg-[#EFA3A3] transition"
                  >
                    Go to related page
                  </button>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default NotificationsPage;
