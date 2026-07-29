"use client";

import { useEffect, useState } from "react";
import Sidebar from "../components/sidebar";
import api from "../lib/api";

interface Challan {
  id: number;
  challanNo: string;
  totalAmount: number;
  createdAt: string;
  customer: {
    name: string;
  };
}

export default function ChallansPage() {
  const [challans, setChallans] = useState<Challan[]>([]);

  async function fetchChallans() {
    try {
      const token = localStorage.getItem("token");
  
      const res = await api.get("/challans", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
  
      setChallans(res.data);
    } catch (error) {
      console.log(error);
    }
  }
  
  useEffect(() => {
    fetchChallans();
  }, []);

  return (
    <div className="flex">
      <Sidebar />

      <div className="ml-64 p-10 bg-gray-100 min-h-screen w-full">

        <h1 className="text-4xl font-bold mb-8">
          Challans
        </h1>

        <div className="bg-white rounded-xl shadow p-6 overflow-x-auto">

          <table className="w-full">

            <thead>
              <tr className="border-b text-left">
                <th className="p-3">Challan No</th>
                <th className="p-3">Customer</th>
                <th className="p-3">Total Amount</th>
                <th className="p-3">Date</th>
              </tr>
            </thead>

            <tbody>

              {challans.map((challan) => (

                <tr key={challan.id} className="border-b">

                  <td className="p-3">{challan.challanNo}</td>

                  <td className="p-3">
                    {challan.customer.name}
                  </td>

                  <td className="p-3">
                    ₹ {challan.totalAmount}
                  </td>

                  <td className="p-3">
                    {new Date(challan.createdAt).toLocaleDateString()}
                  </td>

                </tr>

              ))}

            </tbody>

          </table>

        </div>

      </div>
    </div>
  );
}