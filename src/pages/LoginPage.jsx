
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { NavBar } from "../components/ui/NavBar";

function LoginPage() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [error, setError] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);

  // รับค่าจาก Input
  function handleChange(event) {
    const { name, value } = event.target;

    setFormData({
      ...formData,
      [name]: value,
    });

    setError("");
  }

  // ตรวจสอบข้อมูล Login
  function handleSubmit(event) {
    event.preventDefault();

    if (!formData.email.trim() || !formData.password) {
      setError("Please enter your email and password.");
      return;
    }

    // ดึงข้อมูลบัญชีจาก localStorage
    const users = JSON.parse(localStorage.getItem("users") || "[]");

    // ค้นหาบัญชีด้วย Email
    const user = users.find(
      (user) =>
        user.email.toLowerCase() === formData.email.trim().toLowerCase()
    );

    if (!user) {
      setError("Account not found. Please sign up first.");
      return;
    }

    // ตรวจสอบ Password
    if (user.password !== formData.password) {
      setError("Incorrect password. Please try again.");
      return;
    }

    // Login สำเร็จ
    localStorage.setItem("currentUser", JSON.stringify({
      name: user.name,
      username: user.username,
      email: user.email,
    }));

    setError("");
    setIsSuccess(true);
  }

  return (
    <div className="min-h-screen text-white">
      <NavBar />

      <main className="flex min-h-[calc(100vh-72px)] items-center justify-center px-4 py-12">
        <div className="w-full max-w-md rounded-2xl border border-[#58303D] bg-[#21151B]/95 px-6 py-8 shadow-2xl sm:px-10 sm:py-10">

          {isSuccess ? (
            // Login Success
            <div className="text-center">
              <h1 className="mb-5 text-3xl font-bold text-[#FFCC99]">
                Welcome back!
              </h1>

              <p className="mb-8 text-[#EDEBE8]">
                You have successfully logged in.
              </p>

              <button
                onClick={() => navigate("/")}
                className="rounded-full bg-[#FFCC99] px-9 py-3 text-sm font-semibold text-[#21151B] transition hover:bg-[#EFA3A3]"
              >
                Continue
              </button>
            </div>
          ) : (
            <>
              <h1 className="mb-8 text-center text-3xl font-bold text-[#EDEBE8]">
                Log in
              </h1>

              <form onSubmit={handleSubmit} className="flex flex-col gap-5">

                {/* Email */}
                <div>
                  <label className="mb-2 block text-sm text-[#EDEBE8]">
                    Email
                  </label>

                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Email"
                    className="w-full rounded-lg border border-[#58303D] bg-[#EDEBE8] px-3 py-3 text-sm text-[#21151B] outline-none focus:border-[#FFCC99] focus:ring-2 focus:ring-[#FFCC99]/40"
                  />
                </div>

                {/* Password */}
                <div>
                  <label className="mb-2 block text-sm text-[#EDEBE8]">
                    Password
                  </label>

                  <input
                    type="password"
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="Password"
                    className="w-full rounded-lg border border-[#58303D] bg-[#EDEBE8] px-3 py-3 text-sm text-[#21151B] outline-none focus:border-[#FFCC99] focus:ring-2 focus:ring-[#FFCC99]/40"
                  />
                </div>

                {/* Error */}
                {error && (
                  <p className="text-center text-sm text-red-400">
                    {error}
                  </p>
                )}

                {/* Submit */}
                <button
                  type="submit"
                  className="mx-auto mt-2 rounded-full bg-[#FFCC99] px-9 py-3 text-sm font-semibold text-[#21151B] transition hover:bg-[#EFA3A3]"
                >
                  Log in
                </button>
              </form>

              <p className="mt-7 text-center text-sm text-[#C9B8BE]">
                Don't have an account?{" "}
                <Link
                  to="/signup"
                  className="font-semibold text-[#FFCC99] underline underline-offset-4 hover:text-[#EFA3A3]"
                >
                  Sign up
                </Link>
              </p>
            </>
          )}
        </div>
      </main>
    </div>
  );
}

export default LoginPage;
