"use client";
import { useState } from "react";

export default function NewOrderForm() {
  const [form, setForm] = useState({
    customer_name: "",
    product_name: "",
    status: "pending",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await fetch(`${process.env.NEXT_PUBLIC_API_URL}/orders`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    setForm({ customer_name: "", product_name: "", status: "pending" });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 border p-4 rounded mt-4">
      <div>
        <input
          name="customer_name"
          placeholder="Customer Name"
          value={form.customer_name}
          onChange={handleChange}
          className="border p-2 w-full"
        />
      </div>
      <div>
        <input
          name="product_name"
          placeholder="Product Name"
          value={form.product_name}
          onChange={handleChange}
          className="border p-2 w-full"
        />
      </div>
      <div>
        <select name="status" value={form.status} onChange={handleChange} className="border p-2 w-full">
          <option value="pending">pending</option>
          <option value="shipped">shipped</option>
          <option value="delivered">delivered</option>
        </select>
      </div>
      <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded">
        Create Order
      </button>
    </form>
  );
}
