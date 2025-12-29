"use client";

import { useState } from "react";
import axios from "axios";
import Link from "next/link";
import { FaArrowRight, FaSearch } from "react-icons/fa";
import toast from "react-hot-toast";

export default function CheckWalletPage() {
  const [userId, setUserId] = useState("");
  const [result, setResult] = useState<any>(null);
  const [searched, setSearched] = useState(false);

  const handleCheck = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await axios.get(`/api/wallets/check?id=${userId}`);
      setResult(res.data);
      setSearched(true);
    } catch (error) {
      toast.error("Error checking wallet");
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <div className="max-w-md mx-auto bg-white rounded-lg shadow p-6 mt-10">
        <div className="flex items-center mb-6">
          <Link href="/" className="text-gray-600 hover:text-primary ml-4">
            <FaArrowRight size={20} />
          </Link>
          <h1 className="text-2xl font-bold text-primary">بحث عن محفظة عميل</h1>
        </div>

        <form onSubmit={handleCheck} className="flex gap-2 mb-6">
          <input
            type="text"
            value={userId}
            onChange={(e) => setUserId(e.target.value)}
            placeholder="أدخل رقم هوية العميل"
            className="flex-1 p-2 border rounded"
            required
          />
          <button type="submit" className="bg-primary text-white p-2 rounded hover:bg-teal-600">
            <FaSearch />
          </button>
        </form>

        {searched && (
          <div className="border-t pt-4">
            {result?.exists ? (
              <div className="bg-green-50 p-4 rounded border border-green-200">
                <h3 className="font-bold text-green-800 mb-2">المحفظة موجودة</h3>
                <p><strong>الاسم:</strong> {result.wallet.fullName}</p>
                <p><strong>الرصيد:</strong> {result.wallet.balance}</p>
                <p><strong>الحالة:</strong> {result.wallet.status}</p>
              </div>
            ) : (
              <div className="bg-red-50 p-4 rounded border border-red-200 text-red-800">
                لا توجد محفظة بهذا الرقم
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}