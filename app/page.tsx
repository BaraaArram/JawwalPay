"use client";

import { useSession, signOut } from "next-auth/react";
import Link from "next/link";
import { FaPlus, FaSignOutAlt, FaBell } from "react-icons/fa";

export default function Dashboard() {
  const { data: session } = useSession();

  return (
    <div className="min-h-screen bg-gradient-to-b from-primary to-teal-700 font-sans">
      {/* Header */}
      <header className="p-4 flex justify-between items-center text-white">
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-primary font-bold">
            {session?.user?.name?.[0] || "U"}
          </div>
          <div>
            <p className="text-sm opacity-80">مرحباً بك</p>
            <p className="font-bold">{session?.user?.name}</p>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <button className="p-2 hover:bg-white/10 rounded-full transition">
            <FaBell size={20} />
          </button>
          <button 
            onClick={() => signOut()} 
            className="flex items-center gap-2 bg-red-500/20 hover:bg-red-500/40 px-3 py-1 rounded-full transition text-sm"
          >
            <FaSignOutAlt />
            <span>خروج</span>
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8 flex flex-col items-center justify-center min-h-[60vh]">
        <Link 
          href="/register"
          className="bg-white text-primary hover:bg-gray-50 transition-all transform hover:scale-105 rounded-2xl p-12 shadow-2xl flex flex-col items-center gap-6 group border-4 border-transparent hover:border-primary/20"
        >
          <div className="bg-primary/10 p-8 rounded-full group-hover:bg-primary/20 transition">
            <FaPlus size={64} className="text-primary" />
          </div>
          <h2 className="text-3xl font-bold text-gray-800">إنشاء محفظة جديدة</h2>
          <p className="text-gray-500 text-lg">اضغط هنا لتسجيل عميل جديد وإنشاء محفظة</p>
        </Link>
      </main>
    </div>
  );
}