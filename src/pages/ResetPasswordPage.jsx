
import { useState } from "react";
import { LockKeyhole } from "lucide-react";
import { toast } from "sonner";
import Sidebar from "@/components/ui/Sidebar";

function ResetPasswordPage() {
  const [mockPassword, setMockPassword] = useState(() => {
    return localStorage.getItem("mockPassword") || "12345678";
  });

  const [formData, setFormData] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (formData.currentPassword !== mockPassword) {
      toast.error("Current password is incorrect");
      return;
    }

    if (formData.newPassword.length < 8) {
      toast.error("New password must be at least 8 characters");
      return;
    }

    if (formData.newPassword !== formData.confirmPassword) {
      toast.error("New passwords do not match");
      return;
    }

    if (formData.currentPassword === formData.newPassword) {
      toast.error("New password must be different");
      return;
    }

    setIsDialogOpen(true);
  };

  const handleConfirm = () => {
    try {
      localStorage.setItem("mockPassword", formData.newPassword);

      setMockPassword(formData.newPassword);

      setFormData({
        currentPassword: "",
        newPassword: "",
        confirmPassword: "",
      });

      setIsDialogOpen(false);

      toast.success("Password changed successfully!");
    } catch (error) {
      toast.error("Unable to save new password");
    }
  };

  const handleCancel = () => {
    setIsDialogOpen(false);
  };

  return (
    <div className="min-h-screen bg-[#101525] text-white p-6">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold mb-6">Account Settings</h1>

        <div className="flex flex-col md:flex-row gap-6">
          <Sidebar />

          <main className="flex-1 bg-[#21151B] rounded-xl p-6">
            <div className="flex items-center gap-3 mb-6">
              <LockKeyhole className="text-[#FFCC99]" size={28} />
              <h2 className="text-2xl font-bold">Reset Password</h2>
            </div>

            <p className="text-gray-400 mb-6">
              Update your password to keep your account secure.
            </p>

            <form onSubmit={handleSubmit} className="max-w-xl">
              <div className="mb-5">
                <label className="block mb-2">
                  Current Password
                </label>
                <input
                  type="password"
                  name="currentPassword"
                  value={formData.currentPassword}
                  onChange={handleChange}
                  required
                  className="w-full p-3 rounded-lg bg-[#35232B] border border-[#58303D] outline-none focus:border-[#FFCC99]"
                  placeholder="Enter current password"
                />
              </div>

              <div className="mb-5">
                <label className="block mb-2">
                  New Password
                </label>
                <input
                  type="password"
                  name="newPassword"
                  value={formData.newPassword}
                  onChange={handleChange}
                  required
                  minLength={8}
                  className="w-full p-3 rounded-lg bg-[#35232B] border border-[#58303D] outline-none focus:border-[#FFCC99]"
                  placeholder="Enter new password"
                />
                <p className="text-gray-500 text-sm mt-2">
                  Password must be at least 8 characters.
                </p>
              </div>

              <div className="mb-6">
                <label className="block mb-2">
                  Confirm New Password
                </label>
                <input
                  type="password"
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  required
                  className="w-full p-3 rounded-lg bg-[#35232B] border border-[#58303D] outline-none focus:border-[#FFCC99]"
                  placeholder="Confirm new password"
                />
              </div>

              <button
                type="submit"
                className="px-6 py-3 bg-[#FFCC99] text-black font-semibold rounded-lg hover:bg-[#EFA3A3] transition"
              >
                Change Password
              </button>
            </form>
          </main>
        </div>
      </div>

      {/* Confirmation Dialog */}
      {isDialogOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
          <div className="w-full max-w-md rounded-xl bg-[#21151B] border border-[#58303D] p-6">
            <h2 className="text-xl font-bold mb-3">
              Confirm Password Change
            </h2>

            <p className="text-gray-300 mb-6">
              Are you sure you want to change your password?
            </p>

            <div className="flex justify-end gap-3">
              <button
                type="button"
                onClick={handleCancel}
                className="px-4 py-2 rounded-lg bg-gray-600 hover:bg-gray-500 transition"
              >
                Cancel
              </button>

              <button
                type="button"
                onClick={handleConfirm}
                className="px-4 py-2 rounded-lg bg-[#FFCC99] text-black font-semibold hover:bg-[#EFA3A3] transition"
              >
                Confirm
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default ResetPasswordPage;
