import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function ScrapeForm() {
  const [url, setUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const handleScrape = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const res = await fetch("http://localhost:8080/scrape", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url }),
      });

      if (!res.ok) {
        const txt = await res.text();
        throw new Error(txt || `HTTP ${res.status}`);
      }

      const json = await res.json();
      if (json.error) {
        setError(json.error);
      } else {
        // Navigate to /result page with scraped content
        navigate("/result", { state: { content: json.content } });
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-64px)] flex items-center justify-center p-6">
      <div className="max-w-2xl w-full p-6 bg-white shadow-xl rounded-2xl border border-gray-100 -mt-6 sm:-mt-8 md:-mt-12">
        <h1 className="text-3xl font-bold text-gray-800 text-center mb-6">
          Website Scraper
        </h1>

        <form
          onSubmit={handleScrape}
          className="flex flex-col gap-4 sm:flex-row sm:items-center"
        >
          <input
            type="text"
            placeholder="https://example.com"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            className="flex-1 p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none text-gray-700"
          />

          <button
            type="submit"
            disabled={loading}
            className={`px-6 py-3 rounded-lg text-white font-semibold
            ${loading ? "bg-blue-400 cursor-not-allowed" : "bg-blue-600 hover:bg-blue-700"}
          `}
          >
            {loading ? "Scraping..." : "Scrape"}
          </button>
        </form>

        {error && (
          <div className="mt-4 p-3 bg-red-100 text-red-700 rounded-lg">
            ❌ Error: {error}
          </div>
        )}
      </div>
    </div>
  );
}
