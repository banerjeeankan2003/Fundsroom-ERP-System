"use client";

import { useEffect, useState } from "react";
import Sidebar from "../components/sidebar";
import api from "../lib/api";

interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
}

export default function ProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    fetchProducts();
  }, []);

  async function fetchProducts() {
    try {
      const token = localStorage.getItem("token");

      const res = await api.get("/products", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setProducts(res.data);
    } catch (error) {
      console.log(error);
    }
  }

  return (
    <div className="flex">
      <Sidebar />

      <div className="ml-64 p-10 bg-gray-100 min-h-screen w-full">

        <h1 className="text-4xl font-bold mb-8">
          Products
        </h1>

        <div className="bg-white rounded-xl shadow p-6 overflow-x-auto">

          <table className="w-full">

            <thead>
              <tr className="border-b text-left">
                <th className="p-3">Name</th>
                <th className="p-3">Description</th>
                <th className="p-3">Price</th>
              </tr>
            </thead>

            <tbody>

              {products.map((product) => (

                <tr key={product.id} className="border-b">

                  <td className="p-3">{product.name}</td>
                  <td className="p-3">{product.description}</td>
                  <td className="p-3">₹ {product.price}</td>

                </tr>

              ))}

            </tbody>

          </table>

        </div>

      </div>
    </div>
  );
}