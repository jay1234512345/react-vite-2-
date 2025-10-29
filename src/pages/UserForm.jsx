import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { users } from "../mockData";

export default function UserForm() {
  const { id } = useParams();
  const nav = useNavigate();
  const existing = users.find((u) => u.id === Number(id));

  const [form, setForm] = useState(
    existing || {
      user_id: "",
      name: "",
      lastname: "",
      email: "",
      phone: "",
      password: "",
    }
  );

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = (e) => {
    e.preventDefault();
    if (existing) {
      Object.assign(existing, form);
    } else {
      users.push({ id: Date.now(), ...form });
    }
    nav("/users");
  };

  return (
    <form onSubmit={submit} className="max-w-md mx-auto mt-8 bg-white p-6 rounded-xl shadow-md">
      <h2 className="text-xl font-bold mb-4">{existing ? "Edit User" : "Add User"}</h2>
      {["user_id", "name", "lastname", "email", "phone", "password"].map((f) => (
        <div key={f} className="mb-3">
          <label className="block mb-1 capitalize">{f.replace("_", " ")}</label>
          <input
            name={f}
            value={form[f]}
            onChange={change}
            className="border p-2 w-full rounded"
            required
          />
        </div>
      ))}
      <div className="flex gap-2">
        <button className="bg-blue-500 text-white px-4 py-2 rounded">Save</button>
        <button type="button" onClick={() => nav("/users")} className="bg-gray-400 text-white px-4 py-2 rounded">
          Cancel
        </button>
      </div>
    </form>
  );
}
