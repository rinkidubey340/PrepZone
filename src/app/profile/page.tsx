
"use client";

import { useState } from "react";
import { updateProfile } from "firebase/auth";
import { useAuth } from "@/context/AuthContext";

export default function Profile() {
  const { user } = useAuth();

  const [name, setName] = useState(user?.displayName || "");
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");

  async function saveProfile() {
    if (!user) {
      setMessage("Please login first.");
      return;
    }

    if (!name.trim()) {
      setMessage("Please enter your name.");
      return;
    }

    setSaving(true);
    setMessage("");

    try {
      await updateProfile(user, {
        displayName: name.trim(),
      });

      setMessage("Profile updated successfully!");
    } catch (error) {
      console.error(error);
      setMessage("Unable to update profile.");
    } finally {
      setSaving(false);
    }
  }

  if (!user) {
    return (
      <main className="min-h-screen bg-slate-950 p-8 text-center text-white">
        Please login to view your profile.
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-slate-950 p-6 text-white">
      <div className="mx-auto max-w-xl rounded-2xl bg-slate-900 p-8">
        <h1 className="mb-2 text-3xl font-bold text-blue-400">
          My Profile
        </h1>

        <p className="mb-8 text-slate-400">
          Manage your PrepZone account.
        </p>

        <label className="mb-2 block">Full Name</label>
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="mb-6 w-full rounded-lg bg-slate-800 p-3 outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="Enter your name"
        />

        <label className="mb-2 block">Email Address</label>
        <input
          value={user.email || ""}
          readOnly
          className="mb-6 w-full rounded-lg bg-slate-800 p-3 text-slate-400"
        />

        <button
          onClick={saveProfile}
          disabled={saving}
          className="w-full rounded-lg bg-blue-600 p-3 font-bold disabled:opacity-50"
        >
          {saving ? "Saving..." : "Save Profile"}
        </button>

        {message && (
          <p className="mt-5 text-center text-green-400">{message}</p>
        )}
      </div>
    </main>
  );
}
