
import { useState } from "react";
import { NavBar } from "../components/ui/NavBar";
import { Link, useNavigate } from "react-router-dom";

function SignUpPage() {
  const navigate = useNavigate();

  // เก็บข้อมูลที่ผู้ใช้กรอก
  const [formData, setFormData] = useState({
    name: "",
    username: "",
    email: "",
    password: "",
  });

  // เก็บข้อความ Error
  const [errors, setErrors] = useState({});

  // เช็กว่าสมัครสำเร็จหรือยัง
  const [isSuccess, setIsSuccess] = useState(false);

  // รับค่าจาก Input
  function handleChange(event) {
    const { name, value } = event.target;

    setFormData({
      ...formData,
      [name]: value,
    });
  }

  // ตรวจสอบข้อมูลก่อนสมัคร
  function handleSubmit(event) {
    event.preventDefault();

    const newErrors = {};

    // ตรวจสอบช่องว่าง
    if (!formData.name.trim()) {
      newErrors.name = "Please enter your name.";
    }

    if (!formData.username.trim()) {
      newErrors.username = "Please enter your username.";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Please enter your email.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Please enter a valid email address.";
    }

    if (!formData.password) {
      newErrors.password = "Please enter your password.";
    } else if (formData.password.length < 8) {
      newErrors.password = "Password must be at least 8 characters.";
    }

    // ถ้าข้อมูลไม่ผ่าน ให้แสดง Error
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    // ดึงข้อมูลบัญชีที่เคยสมัครไว้
    const users = JSON.parse(localStorage.getItem("users") || "[]");

    // ตรวจสอบ Email ซ้ำ
    const emailExists = users.some(
      (user) => user.email.toLowerCase() === formData.email.trim().toLowerCase()
    );

    if (emailExists) {
      setErrors({
        email: "This email is already registered.",
      });
      return;
    }

    // บันทึกบัญชีใหม่
    const newUser = {
      name: formData.name.trim(),
      username: formData.username.trim(),
      email: formData.email.trim().toLowerCase(),
      password: formData.password,
    };

    localStorage.setItem("users", JSON.stringify([...users, newUser]));

    // แสดงหน้าสมัครสำเร็จ
    setErrors({});
    setIsSuccess(true);
  }

  return (
    <div className="min-h-screen text-white">
      <NavBar />

      <main className="flex min-h-[calc(100vh-72px)] items-center justify-center px-4 py-12">
        <div className="w-full max-w-md rounded-2xl border border-[#58303D] bg-[#21151B]/95 px-6 py-8 shadow-2xl sm:px-10 sm:py-10">

          {isSuccess ? (
            // Success Screen
            <div className="text-center">
              <h1 className="mb-5 text-3xl font-bold text-[#FFCC99]">
                Sign up successful!
              </h1>

              <p className="mb-8 text-[#EDEBE8]">
                Your account has been created successfully.
              </p>

              <button
                onClick={() => navigate("/login")}
                className="rounded-full bg-[#FFCC99] px-9 py-3 text-sm font-semibold text-[#21151B] transition hover:bg-[#EFA3A3]"
              >
                Continue
              </button>
            </div>
          ) : (
            <>
              <h1 className="mb-8 text-center text-3xl font-bold text-[#EDEBE8]">
                Sign up
              </h1>

              <form onSubmit={handleSubmit} className="flex flex-col gap-5">

                {/* Name */}
                <div>
                  <label className="mb-2 block text-sm text-[#EDEBE8]">
                    Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Full name"
                    className="w-full rounded-lg border border-[#58303D] bg-[#EDEBE8] px-3 py-3 text-sm text-[#21151B] outline-none focus:border-[#FFCC99] focus:ring-2 focus:ring-[#FFCC99]/40"
                  />
                  {errors.name && (
                    <p className="mt-1 text-sm text-red-400">{errors.name}</p>
                  )}
                </div>

                {/* Username */}
                <div>
                  <label className="mb-2 block text-sm text-[#EDEBE8]">
                    Username
                  </label>
                  <input
                    type="text"
                    name="username"
                    value={formData.username}
                    onChange={handleChange}
                    placeholder="Username"
                    className="w-full rounded-lg border border-[#58303D] bg-[#EDEBE8] px-3 py-3 text-sm text-[#21151B] outline-none focus:border-[#FFCC99] focus:ring-2 focus:ring-[#FFCC99]/40"
                  />
                  {errors.username && (
                    <p className="mt-1 text-sm text-red-400">{errors.username}</p>
                  )}
                </div>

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
                  {errors.email && (
                    <p className="mt-1 text-sm text-red-400">{errors.email}</p>
                  )}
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
                    placeholder="Password (at least 8 characters)"
                    className="w-full rounded-lg border border-[#58303D] bg-[#EDEBE8] px-3 py-3 text-sm text-[#21151B] outline-none focus:border-[#FFCC99] focus:ring-2 focus:ring-[#FFCC99]/40"
                  />
                  {errors.password && (
                    <p className="mt-1 text-sm text-red-400">{errors.password}</p>
                  )}
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  className="mx-auto mt-2 rounded-full bg-[#FFCC99] px-9 py-3 text-sm font-semibold text-[#21151B] transition hover:bg-[#EFA3A3]"
                >
                  Sign up
                </button>
              </form>

              <p className="mt-7 text-center text-sm text-[#C9B8BE]">
                Already have an account?{" "}
                <Link
                  to="/login"
                  className="font-semibold text-[#FFCC99] underline underline-offset-4 hover:text-[#EFA3A3]"
                >
                  Log in
                </Link>
              </p>
            </>
          )}
        </div>
      </main>
    </div>
  );
}

export default SignUpPage;
