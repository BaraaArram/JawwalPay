"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import Link from "next/link";
import { FaArrowRight } from "react-icons/fa";

export default function RegistrationsPage() {
  const [registrations, setRegistrations] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get("/api/wallets/registrations").then((res) => {
      setRegistrations(res.data);
      setLoading(false);
    });
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <div className="max-w-4xl mx-auto bg-white rounded-lg shadow p-6">
        <div className="flex items-center mb-6">
          <Link href="/" className="text-gray-600 hover:text-primary ml-4">
            <FaArrowRight size={20} />
          </Link>
          <h1 className="text-2xl font-bold text-primary">سجل التسجيلات السابقة</h1>
        </div>

        {loading ? (
          <p>جاري التحميل...</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-right border-collapse">
              <thead>
                <tr className="bg-gray-100">
                  <th className="p-3 border-b">ID</th>
                  <th className="p-3 border-b">الاسم</th>
                  <th className="p-3 border-b">التاريخ</th>
                  <th className="p-3 border-b">النوع</th>
                  <th className="p-3 border-b">الرصيد</th>
                  <th className="p-3 border-b">الحالة</th>
                </tr>
              </thead>
              <tbody>
                {registrations.map((reg) => (
                  <tr key={reg.id} className="hover:bg-gray-50">
                    <td className="p-3 border-b">{reg.userId}</td>
                    <td className="p-3 border-b">{reg.fullName}</td>
                    <td className="p-3 border-b">{reg.date}</td>
                    <td className="p-3 border-b">{reg.type}</td>
                    <td className="p-3 border-b">{reg.balance}</td>
                    <td className="p-3 border-b">
                      <span className={`px-2 py-1 rounded text-sm ${reg.status === 'Active' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}`}>
                        {reg.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}