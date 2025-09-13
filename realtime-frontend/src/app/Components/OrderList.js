"use client";
import { useEffect, useState } from "react";
import io from "socket.io-client";

const socket = io(process.env.NEXT_PUBLIC_SOCKET_URL);

export default function OrderList() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    const fetchOrders = async () => {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/orders`);
      const data = await res.json();
      setOrders(data);
    };
    fetchOrders();

    socket.on("orders_change", (change) => {
      setOrders((prev) => {
        if (change.operationType === "insert") {
          return [...prev, change.fullDocument];
        } else if (change.operationType === "update") {
          return prev.map((o) =>
            o._id === change.documentKey._id ? { ...o, ...change.updateDescription.updatedFields } : o
          );
        } else if (change.operationType === "delete") {
          return prev.filter((o) => o._id !== change.documentKey._id);
        }
        return prev;
      });
    });

    return () => {
      socket.off("orders_change");
    };
  }, []);

  return (
    <div>
      <h2 className="text-xl font-bold mb-2">Live Orders</h2>
      <ul className="space-y-2">
        {orders.map((o) => (
          <li key={o._id} className="border p-2 rounded">
            <strong>{o.customer_name}</strong> ordered <em>{o.product_name}</em> -{" "}
            <span className="italic">{o.status}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
