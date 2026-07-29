"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  FaHome,
  FaUsers,
  FaBoxOpen,
  FaFileInvoice,
  FaSignOutAlt,
} from "react-icons/fa";

export default function Sidebar() {

  const router = useRouter();

  function handleLogout() {
    localStorage.removeItem("token");
    localStorage.removeItem("role");

    router.push("/login");
}
  return (
    <div className="w-64 h-screen bg-slate-900 text-white fixed">

      <h1 className="text-2xl font-bold text-center py-8 border-b border-slate-700">
        Fundsroom ERP
      </h1>

      <nav className="mt-8">

        <Link
          href="/dashboard"
          className="flex items-center gap-3 px-6 py-4 hover:bg-slate-800"
        >
          <FaHome />
          Dashboard
        </Link>

        <Link
          href="/customers"
          className="flex items-center gap-3 px-6 py-4 hover:bg-slate-800"
        >
          <FaUsers />
          Customers
        </Link>

        <Link
          href="/products"
          className="flex items-center gap-3 px-6 py-4 hover:bg-slate-800"
        >
          <FaBoxOpen />
          Products
        </Link>

        <Link
          href="/challans"
          className="flex items-center gap-3 px-6 py-4 hover:bg-slate-800"
        >
          <FaFileInvoice />
          Challans
        </Link>

        <button
         onClick={handleLogout}
         className="flex items-center gap-3 px-6 py-4 mt-10 hover:bg-red-600 w-full text-left"
        >
           <FaSignOutAlt />
           Logout
        </button>

      </nav>

    </div>
  );
}