"use client";

import { useState } from "react";

const fields = [
  { key: "topic", label: "Topic / Subject", type: "text", placeholder: "e.g., The Water Cycle, Quadratic Equations" },
  { key: "gradeLevel", label: "Grade Level", type: "select", options: ["K","1st","2nd","3rd","4th","5th","6th","7th","8th","9th","10th","11th","12th","College"] },
  { key: "questionTypes", label: "Question Types Needed", type: "select", options: ["Multiple Choice","Short Answer","True/False","Essay","Mixed"] },
  { key: "difficultyDistribution", label: "Difficulty Distribution", type: "select", options: ["Easy 50% / Medium 30% / Hard 20%","Equal distribution","More challenging","Balanced with extra easy"] },
  { key: "numQuestions", label: "Number of Questions", type: "text", placeholder: "e.g., 20" },
  { key: "bloomsLevel", label: "Bloom's Taxonomy Focus", type: "select", options: ["Knowledge & Comprehension","Application & Analysis","Synthesis & Evaluation","All levels"] },
  { key: "misconceptions", label: "Common Misconceptions to Address", type: "textarea", placeholder: "e.g., Students often confuse weather vs. climate..." },
];

export default function Home() {
  const [formData, setFormData] = useState<Record<string, string>>({});
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setOutput("");
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ formData }),
      });
      const data = await res.json();
      if (data.error) throw new Error(data.error);
      setOutput(data.output);
    } catch (err: any) {
      setError(err.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 p-6 md:p-12">
      <div className="max-w-5xl mx-auto">
        <header className="mb-10 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-amber-400 mb-3">📝 Quiz & Test Question Bank Generator</h1>
          <p className="text-slate-400 text-lg">AI-powered organized question banks with multiple difficulty levels</p>
        </header>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {fields.map((field) => (
              <div key={field.key} className="space-y-2">
                <label className="text-sm font-medium text-slate-300">{field.label}</label>
                {field.type === "select" ? (
                  <select
                    className="w-full px-4 py-3 rounded-lg bg-slate-900 border border-slate-700 text-slate-100 focus:outline-none focus:ring-2 focus:ring-amber-500"
                    value={formData[field.key] || ""}
                    onChange={(e) => setFormData({ ...formData, [field.key]: e.target.value })}
                  >
                    <option value="">Select...</option>
                    {field.options?.map((opt) => <option key={opt} value={opt}>{opt}</option>)}
                  </select>
                ) : field.type === "textarea" ? (
                  <textarea
                    className="w-full px-4 py-3 rounded-lg bg-slate-900 border border-slate-700 text-slate-100 focus:outline-none focus:ring-2 focus:ring-amber-500 min-h-[100px] resize-y"
                    placeholder={field.placeholder}
                    value={formData[field.key] || ""}
                    onChange={(e) => setFormData({ ...formData, [field.key]: e.target.value })}
                  />
                ) : (
                  <input
                    type={field.type}
                    placeholder={field.placeholder}
                    className="w-full px-4 py-3 rounded-lg bg-slate-900 border border-slate-700 text-slate-100 focus:outline-none focus:ring-2 focus:ring-amber-500"
                    value={formData[field.key] || ""}
                    onChange={(e) => setFormData({ ...formData, [field.key]: e.target.value })}
                  />
                )}
              </div>
            ))}
          </div>
          <button
            type="submit"
            disabled={loading}
            className="w-full py-4 rounded-xl font-semibold text-white transition-all bg-amber-600 hover:bg-amber-500 disabled:opacity-50"
          >
            {loading ? "Generating..." : "✨ Generate Question Bank"}
          </button>
        </form>

        {error && (
          <div className="mt-6 p-4 bg-red-900/40 border border-red-700 rounded-lg text-red-300">{error}</div>
        )}

        {output && (
          <div className="mt-8">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-2xl font-bold text-amber-300">📋 Question Bank</h2>
              <button
                onClick={() => navigator.clipboard.writeText(output)}
                className="px-4 py-2 rounded-lg bg-slate-700 hover:bg-slate-600 text-slate-300 text-sm transition-colors"
              >
                📋 Copy
              </button>
            </div>
            <div className="bg-slate-800 rounded-xl p-6 md:p-8 border border-slate-700" style={{ whiteSpace: "pre-wrap", fontFamily: "inherit" }}>
              {output}
            </div>
          </div>
        )}
      </div>
    </main>
  );
}