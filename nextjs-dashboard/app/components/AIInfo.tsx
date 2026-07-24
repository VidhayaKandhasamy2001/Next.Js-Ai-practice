"use client";

import { useState } from "react";

export default function AIAssistant() {
  const [prompt, setPrompt] = useState("");
  const [answer, setAnswer] = useState("");
  const [loading, setLoading] = useState(false);

  const askAI = async () => {
    if (!prompt.trim()) return;

    setLoading(true);

    try {
      const res = await fetch("/api/ai", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ prompt }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Something went wrong.");
      }

      setAnswer(data.answer || "No response was returned.");
    } catch (err: any) {
      setAnswer(err.message || "Something went wrong.");
    }

    setLoading(false);
  };

  return (
    <div className="ai-card">
      <h2>🤖 AI Assistant</h2>

      <textarea
        placeholder="Ask anything..."
        value={prompt}
        onChange={(e) => setPrompt(e.target.value)}
      />

      <button onClick={askAI}>
        {loading ? "Thinking..." : "Ask AI"}
      </button>

      {answer && (
        <div className="response">
          <h3>Answer</h3>
          <p>{answer}</p>
        </div>
      )}
    </div>
  );
}