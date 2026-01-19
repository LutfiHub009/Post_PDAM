"use client";
import Link from "next/link";
import { useState } from "react";

export default function RegisterPage() {
  const [username, setUsername] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [name, setName] = useState<string>("");
  const [phone, setPhone] = useState<string>("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    try {
      // Prepare request data
      const request = {
        username,
        password,
        name,
        phone,
      };
      // prepare url address
      const url = `${process.env.NEXT_PUBLIC_BASE_URL}/admins`
      // send request to server
      const response = await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "App-Key": process.env.NEXT_PUBLIC_APP_KEY || "",
        },
        body: JSON.stringify(request),
      }); 
      if (!response.ok) {
        alert("gagal registrasi");
      }
      const responseData = await response.json();
      const message = responseData.message || "berhasil registrasi";
      alert(message);
    } catch (error) {
      console.error("Error during registration:", error);
    }
  }

  return (
    <div className="w-full h-dvh flex items-center justify-center bg-amber-200">
      <div className="bg-slate-100 w-full md:w-1/2 lg:w-1/3 p-5 shadow-lg">
        <h1 className="font-bold text-2xl text-center  mb-5">Register</h1>
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="masukkan nama"
            className="w-full p-2 border rounded-sm mb-3"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />

          <input
            type="text"
            placeholder="masukan username"
            className="w-full p-2 border rounded-sm mb-3"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
          />
          <input
            type="password"
            placeholder="masukan password"
            className="w-full p-2 border rounded-sm"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <input
            type="text"
            placeholder="masukan nomor telepon"
            className="w-full p-2 border rounded-sm mt-3"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            required
          />

          <button
            type="submit"
            className="w-full bg-green-500 text-white p-2 rounded-sm mt-5"
          >
            daftar
          </button>
        </form>
      </div>
    </div>
  );
}
