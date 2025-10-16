"use client";
import { useRouter } from "next/navigation";

export default function Navbar({ role }) {
  const router = useRouter();

  const handleLogout = () => {
    localStorage.removeItem("user");
    router.push("/");
  };

  return (
    <nav className="flex justify-between items-center bg-blue-600 text-white px-6 py-3">
      <h1 className="text-xl font-semibold">Library Management</h1>
      <div className="flex items-center gap-6">
        <span className="capitalize">{role} Panel</span>
        <button
          onClick={handleLogout}
          className="bg-white text-blue-600 px-3 py-1 rounded-lg font-medium"
        >
          Logout
        </button>
      </div>
    </nav>
  );
}
