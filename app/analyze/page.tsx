"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { AnalysisInput } from "@/lib/types";

const defaultJson = `{
  "nutrients": [
    { "name": "Sodium", "amount": 640, "unit": "mg" },
    { "name": "Sugar", "amount": 14, "unit": "g" }
  ],
  "ingredients": ["Enriched flour", "Sugar", "Palm oil", "Salt"]
}`;

export default function AnalyzePage() {
  const router = useRouter();
  const [json, setJson] = useState(defaultJson);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    setError("");
    setLoading(true);

    try {
      const payload = JSON.parse(json) as AnalysisInput;
      if (!Array.isArray(payload.nutrients) || !Array.isArray(payload.ingredients)) {
        throw new Error("Input must include nutrients[] and ingredients[] arrays.");
      }

      const response = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        throw new Error("Analysis request failed.");
      }

      const result = await response.json();
      const encoded = encodeURIComponent(JSON.stringify(result));
      router.push(`/results?data=${encoded}`);
    } catch (submitError) {
      const message = submitError instanceof Error ? submitError.message : "Invalid input.";
      setError(message);
      setLoading(false);
      return;
    }

    setLoading(false);
  }

  return (
    <section className="form-card">
      <h1>Analyze Product</h1>
      <p className="muted">Paste the JSON payload from your nutrition extraction workflow.</p>
      <form onSubmit={onSubmit} className="stack">
        <label htmlFor="analysis-json">Nutrition + ingredients JSON</label>
        <textarea id="analysis-json" value={json} onChange={(event) => setJson(event.target.value)} />
        {error ? <p className="muted">{error}</p> : null}
        <button className="button button-primary" type="submit" disabled={loading}>
          {loading ? "Analyzing..." : "Generate Analysis"}
        </button>
      </form>
    </section>
  );
}
