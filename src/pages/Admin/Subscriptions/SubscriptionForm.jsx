import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../../../api/axios";

export default function SubscriptionForm() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    member: "",
    subscription_id: "",
    subscription_amount: "",
  });

  const [members, setMembers] = useState([]);
  const [yearFields, setYearFields] = useState([2020, 2021, 2022, 2023, 2024, 2025]);

  useEffect(() => {
    api.get("/members/").then((r) => setMembers(r.data));

    if (id) {
      api.get(`/subscriptions/${id}/`).then((r) => {
        setForm(r.data);

        // Expand year fields if backend contains more
        const backendYears = Object.keys(r.data)
          .filter((k) => k.startsWith("year_"))
          .map((k) => Number(k.replace("year_", "")));

        setYearFields([...new Set([...yearFields, ...backendYears])]);
      });
    }
  }, []);


  // async function submit(e){
  //   e.preventDefault()
  //   try{
  //     if (id) await api.put(`/members/${id}/`, form)
  //     else await api.post('/members/', form)
  //     nav('/admin/members')
  //   }catch(e){console.error(e)}
  // }

  const handleSubmit = async (e) => {
    e.preventDefault();
    try{
      if (id) await api.put(`/subscriptions/${id}/`, form);
      else await api.post("/subscriptions/", form);
      navigate("/admin/subscriptions");
    }catch(e){console.error(e)}
  };

  return (
    <div className="max-w-xl mx-auto p-4">
      <h2 className="text-xl mb-4">{id ? "Edit" : "Add"} Subscription</h2>

      <form onSubmit={handleSubmit} className="space-y-3">
        <select
          className="border p-2 w-full"
          value={form.member}
          onChange={(e) => setForm({ ...form, member: e.target.value })}
        >
          <option value="">Select Member</option>
          {members.map((m) => (
            <option key={m.no} value={m.no}>
              {m.name}
            </option>
          ))}
        </select>

        <input
          type="text"
          className="border p-2 w-full"
          placeholder="Subscription ID"
          value={form.subscription_id}
          onChange={(e) => setForm({ ...form, subscription_id: e.target.value })}
        />

        <input
          type="number"
          className="border p-2 w-full"
          placeholder="Subscription Amount"
          value={form.subscription_amount}
          onChange={(e) =>
            setForm({ ...form, subscription_amount: e.target.value })
          }
        />

        <h3 className="font-semibold mt-4">Year Payments</h3>

        {yearFields.map((y) => {
          const field = "year_" + y;
          return (
            <div key={y} className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={form[field] || false}
                onChange={(e) =>
                  setForm({ ...form, [field]: e.target.checked })
                }
              />
              <label>{y}</label>
            </div>
          );
        })}

        <button
          type="button"
          onClick={() => {
            const nextYear = Math.max(...yearFields) + 1;
            setYearFields([...yearFields, nextYear]);
          }}
          className="bg-gray-600 text-white px-3 py-1 rounded"
        >
          + Add Year
        </button>

        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 rounded"
        >
          Save
        </button>
      </form>
    </div>
  );
}

