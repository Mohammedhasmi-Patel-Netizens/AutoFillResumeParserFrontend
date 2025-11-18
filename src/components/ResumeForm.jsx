import { useState } from "react";
import ResumeUpload from "./ResumeUpload";

export default function ResumeForm() {
  const [form, setForm] = useState({
    first_name: "",
    last_name: "",
    email: "",
    phone_number: "",
    city: "",
    dob: "",
    gender: "",
    about_me: "",
  });

  const handleAutoFill = (data) => {
    setForm((prev) => ({
      ...prev,
      ...data,
    }));
  };

  const update = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  return (
    <div className="max-w-xl mx-auto p-5 border rounded-lg shadow-sm bg-white">

      <ResumeUpload onAutoFill={handleAutoFill} />

      <h2 className="text-xl font-bold mb-4">Candidate Details</h2>

      <div className="grid grid-cols-2 gap-4">
        <input
          className="border p-2 rounded"
          placeholder="First Name"
          value={form.first_name}
          onChange={(e) => update("first_name", e.target.value)}
        />

        <input
          className="border p-2 rounded"
          placeholder="Last Name"
          value={form.last_name}
          onChange={(e) => update("last_name", e.target.value)}
        />

        <input
          className="border p-2 rounded"
          placeholder="Email"
          value={form.email}
          onChange={(e) => update("email", e.target.value)}
        />

        <input
          className="border p-2 rounded"
          placeholder="Phone Number"
          value={form.phone_number}
          onChange={(e) => update("phone_number", e.target.value)}
        />

        <input
          className="border p-2 rounded"
          placeholder="City"
          value={form.city}
          onChange={(e) => update("city", e.target.value)}
        />

        <input
          type="date"
          className="border p-2 rounded"
          value={form.dob}
          onChange={(e) => update("dob", e.target.value)}
        />
      </div>

      <select
        className="border p-2 rounded w-full mt-4"
        value={form.gender}
        onChange={(e) => update("gender", e.target.value)}
      >
        <option value="">Select Gender</option>
        <option value="Male">Male</option>
        <option value="Female">Female</option>
      </select>

      <textarea
        className="border p-2 rounded w-full mt-4"
        rows={4}
        placeholder="About Me"
        value={form.about_me}
        onChange={(e) => update("about_me", e.target.value)}
      />

      <button className="bg-blue-600 px-4 py-2 text-white rounded mt-4">
        Submit
      </button>
    </div>
  );
}
