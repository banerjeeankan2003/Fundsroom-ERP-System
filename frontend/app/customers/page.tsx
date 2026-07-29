"use client";

import { useEffect, useState } from "react";
import Sidebar from "../components/sidebar";
import api from "../lib/api";

interface Customer {
  id: number;
  name: string;
  email: string;
  phone: string;
  address: string;
}

export default function CustomersPage() {
  const [customers, setCustomers] = useState<Customer[]>([]);

  useEffect(() => {
    fetchCustomers();
  }, []);

  async function fetchCustomers() {
    try {
      const token = localStorage.getItem("token");

      const res = await api.get("/customers", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setCustomers(res.data);
    } catch (error) {
      console.log(error);
    }
  }

  return (
    <div className="flex">
      <Sidebar />

      <div className="ml-64 p-10 bg-gray-100 min-h-screen w-full">

        <h1 className="text-4xl font-bold mb-8">
          Customers
        </h1>

        <div className="bg-white rounded-xl shadow p-6 overflow-x-auto">

          <table className="w-full">

            <thead>
              <tr className="border-b text-left">
                <th className="p-3">Name</th>
                <th className="p-3">Email</th>
                <th className="p-3">Phone</th>
                <th className="p-3">Address</th>
              </tr>
            </thead>

            <tbody>

              {customers.map((customer) => (

                <tr key={customer.id} className="border-b">

                  <td className="p-3">{customer.name}</td>
                  <td className="p-3">{customer.email}</td>
                  <td className="p-3">{customer.phone}</td>
                  <td className="p-3">{customer.address}</td>

                </tr>

              ))}

            </tbody>

          </table>

        </div>

      </div>
    </div>
  );
}