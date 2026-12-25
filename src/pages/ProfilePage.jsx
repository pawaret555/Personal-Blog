
import { useState } from "react";
import { UserRound, Camera } from "lucide-react";
import { toast } from "sonner";
import Sidebar from "@/components/ui/Sidebar";

const mockUser = {
  name: "Pawaret",
  email: "pawaret@example.com",
  bio: "Gaming & Entertainment enthusiast",
  avatar: null,
};

function ProfilePage() {
  const [formData, setFormData] = useState(mockUser);

  // จัดการเมื่อมีการเปลี่ยนแปลงข้อมูล
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // จัดการเมื่ออัปโหลดรูปภาพ
  const handleImageChange = (e) => {
    const file = e.target.files[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      toast.error("Please select an image file");
      return;
    }

    const reader = new FileReader();

    reader.onloadend = () => {
      setFormData((prev) => ({
        ...prev,
        avatar: reader.result,
      }));
    };

    reader.readAsDataURL(file);
  };

  // จัดการเมื่อกด Save
  const handleSubmit = (e) => {
    e.preventDefault();

    toast.success("Profile updated successfully!");
  };

  return (
    <div className="min-h-screen bg-[#101525] text-white p-6">
      <div className="max-w-7xl mx-auto">

        <h1 className="text-3xl font-bold mb-6">
          Account Settings
        </h1>

        <div className="flex flex-col md:flex-row gap-6">

          {/* Sidebar */}
          <Sidebar />

          {/* Profile Form */}
          <main className="flex-1 bg-[#21151B] rounded-xl p-6">

            <h2 className="text-2xl font-bold mb-6">
              My Profile
            </h2>

            <form onSubmit={handleSubmit}>

              {/* Profile Picture */}
              <div className="flex flex-col items-center mb-8">

                <div className="w-28 h-28 rounded-full bg-[#58303D] flex items-center justify-center overflow-hidden">

                  {formData.avatar ? (
                    <img
                      src={formData.avatar}
                      alt="Profile"
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <UserRound size={48} />
                  )}

                </div>

                <label className="mt-4 flex items-center gap-2 px-4 py-2 bg-[#58303D] rounded-lg cursor-pointer hover:bg-[#754353] transition">

                  <Camera size={18} />
                  Change Picture

                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageChange}
                    className="hidden"
                  />

                </label>
              </div>

              {/* Name */}
              <div className="mb-5">
                <label className="block mb-2">
                  Name
                </label>

                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full p-3 rounded-lg bg-[#35232B] border border-[#58303D] outline-none focus:border-[#FFCC99]"
                />
              </div>

              {/* Email */}
              <div className="mb-5">
                <label className="block mb-2">
                  Email
                </label>

                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full p-3 rounded-lg bg-[#35232B] border border-[#58303D] outline-none focus:border-[#FFCC99]"
                />
              </div>

              {/* Bio */}
              <div className="mb-6">
                <label className="block mb-2">
                  Bio
                </label>

                <textarea
                  name="bio"
                  value={formData.bio}
                  onChange={handleChange}
                  rows={4}
                  className="w-full p-3 rounded-lg bg-[#35232B] border border-[#58303D] outline-none focus:border-[#FFCC99]"
                />
              </div>

              {/* Save Button */}
              <button
                type="submit"
                className="px-6 py-3 bg-[#FFCC99] text-black font-semibold rounded-lg hover:bg-[#EFA3A3] transition"
              >
                Save Changes
              </button>

            </form>
          </main>
        </div>
      </div>
    </div>
  );
}

export default ProfilePage;
