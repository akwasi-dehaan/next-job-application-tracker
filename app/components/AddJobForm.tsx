"use client";
import React, { useState } from "react";

interface AddJobFormProps {
  onAddJob: (job: {
    company: string;
    position: string;
    status: string;
  }) => void;
}

export default function AddJobForm({ onAddJob }: AddJobFormProps) {
  const [company, setCompany] = useState("");
  const [position, setPosition] = useState("");
  const [status, setStatus] = useState("Applied");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!company || !position) {
      alert("Please fill in all fields.");
      return;
    }

    onAddJob({ company, position, status });

    // Clear form fields after submission
    setCompany("");
    setPosition("");
    setStatus("Applied");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white pg-6 rounded-lg shadow-md mb-8 px-8 py-6"
    >
      <h2 className="text-2xl font-bold mb-4 mt-8 text-gray-800">
        Add New Application
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap 4 mt-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Company
          </label>
          <input
            type="text"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            placeholder="e.g., Apple"
            className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Position
          </label>
          <input
            type="text"
            value={position}
            onChange={(e) => setPosition(e.target.value)}
            placeholder="e.g., Software Engineer"
            className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Status
          </label>
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="Applied">Applied</option>
            <option value="Interview">Interview</option>
            <option value="Offer">Offer</option>
            <option value="Rejected">Rejected</option>
          </select>
        </div>
      </div>
      <button
        type="submit"
        className="w-1/2 bg-blue-600 text-white py-2 px-4 rounded-lg mt-6 hover:bg-blue-700 transition-colors "
      >
        Add Application
      </button>
    </form>
  );
}
