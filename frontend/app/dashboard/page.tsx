"use client";

import { useEffect, useState } from "react";
import Sidebar from "../components/sidebar";
import api from "../lib/api";

export default function Dashboard() {
  const [customers, setCustomers] = useState(0);
  const [products, setProducts] = useState(0);
  const [challans, setChallans] = useState(0);

  useEffect(() => {
    fetchCounts();
  }, []);

  async function fetchCounts() {
    try {
      const token = localStorage.getItem("token");

      const config = {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      };

      const customerRes = await api.get("/customers", config);
      const productRes = await api.get("/products", config);
      const challanRes = await api.get("/challans", config);

      setCustomers(customerRes.data.length);
      setProducts(productRes.data.length);
      setChallans(challanRes.data.length);
    } catch (error) {
      console.log(error);
    }
  }

  return (
    <div className="flex">
      <Sidebar />

      <div className="ml-64 p-10 bg-gray-100 min-h-screen w-full">

        <h1 className="text-4xl font-bold mb-8">
          Dashboard
        </h1>

        <div className="grid grid-cols-3 gap-6">

          <div className="bg-white rounded-xl shadow p-6">
            <h2 className="text-gray-500">Customers</h2>
            <p className="text-4xl font-bold mt-2">{customers}</p>
          </div>

          <div className="bg-white rounded-xl shadow p-6">
            <h2 className="text-gray-500">Products</h2>
            <p className="text-4xl font-bold mt-2">{products}</p>
          </div>

          <div className="bg-white rounded-xl shadow p-6">
            <h2 className="text-gray-500">Challans</h2>
            <p className="text-4xl font-bold mt-2">{challans}</p>
          </div>

        </div>

      </div>
    </div>
  );
}