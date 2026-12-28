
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
  const [formData, setFormData] = useState(() => {
    try {
      const savedProfile = localStorage.getItem("profile");

      return savedProfile
        ? { ...mockUser, ...JSON.parse(savedProfile) }
        : mockUser;
    } catch (error) {
      console.error("Failed to load profile:", error);
      return mockUser;
    }
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      toast.error("Please select an image file");
      return;
    }

    if (file.size > 2 * 1024 * 1024) {
      toast.error("Image size must be less than 2MB");
      e.target.value = "";
      return;
    }

    const reader = new FileReader();

    reader.onloadend = () => {
      setFormData((prev) => ({
        ...prev,
        avatar: reader.result,
      }));
    };

    reader.onerror = () => {
      toast.error("Failed to upload image");
    };

    reader.readAsDataURL(file);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.name.trim()) {
      toast.error("Please enter your name");
      return;
    }

    if (!formData.email.trim()) {
      toast.error("Please enter your email");
      return;
    }

    try {
      localStorage.setItem("profile", JSON.stringify(formData));

      toast.success("Profile updated successfully!");
    } catch (error) {
      console.error("Failed to save profile:", error);
      toast.error("Unable to save profile. Storage may be full.");
    }
  };

  return (
    <div className="min-h-screen bg-[#101525] text-white p-6">
      <div className="max-w-7xl mx-auto">

        <h1 className="text-3xl font-bold mb-6">
          Account Settings
        </h1>

        <div className="flex flex-col md:flex-row gap-6">

          <Sidebar />

          <main className="flex-1 bg-[#21151B] rounded-xl p-6">

            <h2 className="text-2xl font-bold mb-6">
              My Profile
            </h2>

            <form onSubmit={handleSubmit}>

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
