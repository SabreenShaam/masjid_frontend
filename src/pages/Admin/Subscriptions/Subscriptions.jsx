import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../../../api/axios";

export default function Subscriptions() {
  const [items, setItems] = useState([]);
  const [yearFields, setYearFields] = useState([2020, 2021, 2022, 2023, 2024, 2025]);

  useEffect(() => {
    api.get("/subscriptions/").then((r) => setItems(r.data));
  }, []);

  const deleteItem = async (id) => {
    if (!confirm("Delete this subscription?")) return;
    await api.delete(`/subscriptions/${id}/`);
    setItems(items.filter((i) => i.id !== id));
  };

  const totalArrears = items.reduce((acc, i) => acc + (i.arrears || 0), 0);

  return (
    <div className="container mx-auto p-4">
      <div className="flex justify-between mb-4">
        <h2 className="text-xl font-semibold">Subscriptions</h2>
        <Link
          to="/admin/subscriptions/new"
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          + Add Subscription
        </Link>
      </div>

      <div className="mb-4">
        Total arrears: <strong>{totalArrears}</strong>
      </div>

      <table className="min-w-full table-auto border">
        <thead>
          <tr>
            <th className="border px-2 py-1">ID</th>
            <th className="border px-2 py-1">Member</th>
            <th className="border px-2 py-1">Amount</th>

            {yearFields.map((y) => (
              <th className="border px-2 py-1" key={y}>{y}</th>
            ))}

            <th className="border px-2 py-1">Arrears</th>
            <th className="border px-2 py-1">Actions</th>
          </tr>
        </thead>

        <tbody>
          {items.map((s) => (
            <tr key={s.id}>
              <td className="border px-2 py-1">{s.subscription_id}</td>
              <td className="border px-2 py-1">{s.member?.name}</td>
              <td className="border px-2 py-1">{s.subscription_amount}</td>

              {yearFields.map((y) => {
                const field = "year_" + y;
                return (
                  <td className="border px-2 py-1 text-center" key={field}>
                    {s[field] ? "✔️" : "❌"}
                  </td>
                );
              })}

              <td className="border px-2 py-1">{s.arrears}</td>

              <td className="border px-2 py-1 flex gap-2">
                <Link
                  to={`/admin/subscriptions/${s.id}`}
                  className="px-2 py-1 bg-yellow-500 text-white rounded"
                >
                  Edit
                </Link>

                <button
                  onClick={() => deleteItem(s.id)}
                  className="px-2 py-1 bg-red-600 text-white rounded"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Add year column */}
      <button
        onClick={() => {
          const nextYear = Math.max(...yearFields) + 1;
          setYearFields([...yearFields, nextYear]);
        }}
        className="mt-4 bg-gray-700 text-white px-4 py-2 rounded"
      >
        + Add Year Column
      </button>
    </div>
  );
}
