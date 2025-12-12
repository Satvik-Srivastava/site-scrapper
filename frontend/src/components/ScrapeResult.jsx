import React from "react";
import { useLocation, useNavigate } from "react-router-dom";

export default function ScrapeResult() {
  const location = useLocation();
  const navigate = useNavigate();

  // Get content or fallback
  const rawContent = location.state?.content || "No data to display";

  // Split content by new lines, trim lines, filter empty lines
  const lines = rawContent
    .split("\n")
    .map(line => line.trim())
    .filter(line => line.length > 0);

  return (
    <div className="min-h-screen p-6 bg-gray-50 flex flex-col items-center">
      <div className="max-w-4xl bg-white rounded-lg shadow-lg p-8 overflow-auto max-h-[80vh] w-full">
        <h2 className="text-2xl font-bold mb-6 text-center">Scraped Website Content</h2>

        <div className="text-gray-800 text-base leading-relaxed space-y-2">
          {lines.map((line, index) => (
            <p key={index} className="text-left">
              <span className="font-semibold text-blue-600 mr-2">{index + 1}.</span>
              {line}
            </p>
          ))}
        </div>

        <button
          onClick={() => navigate(-1)}
          className="mt-8 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition"
        >
          Back
        </button>
      </div>
    </div>
  );
}
 