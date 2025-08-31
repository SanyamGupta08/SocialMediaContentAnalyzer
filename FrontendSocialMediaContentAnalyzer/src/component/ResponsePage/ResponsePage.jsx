import React, { useState, useEffect } from "react";
import "./ResponsePage.css";

export default function ResponsePage({ file, type }) {
  const [response, setResponse] = useState(null);
  const [selectedKey, setSelectedKey] = useState("");
  const [loading, setLoading] = useState(false);

  console.log("file uploaded ", file);

  useEffect(() => {
    if (!file) {
      setResponse(null);
      return;
    }

    const fetchAnalysis = async () => {
      setLoading(true);
      setResponse(null);

      const formData = new FormData();
      formData.append("file", file);

      try {
        const url =
          type === "pdf"
            ? "http://localhost:3000/api/v1/analyze-pdf"
            : "http://localhost:3000/api/v1/analyze-image";

        const res = await fetch(url, { method: "POST", body: formData });
        const data = await res.json();

        setResponse(data);

        const keys = Object.keys(data);
        if (keys.length > 0) setSelectedKey(keys[0]);
      } catch (err) {
        console.error("Error fetching analysis:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchAnalysis();
  }, [file, type]);

  // Capitalize all words in a string (camelCase or snake_case)
  const capitalizeWords = (str) => {
    return str
      .replace(/([A-Z])/g, " $1") // insert space before capital letters
      .replace(/_/g, " ") // replace underscores with space
      .split(" ")
      .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
      .join(" ")
      .trim();
  };

  // render
  if (!file) return <p>No file uploaded yet</p>;
  if (loading) return <p>Analyzing file...</p>;
  if (!response) return <p>No analysis available</p>;

  const keys = Object.keys(response);
  const value = response[selectedKey];

  return (
    <div className='response-page'>
      <div className='dropdowns'>
        <select
          value={selectedKey}
          onChange={(e) => setSelectedKey(e.target.value)}
        >
          {keys.map((key) => (
            <option key={key} value={key}>
              {capitalizeWords(key)}
            </option>
          ))}
        </select>
      </div>

      <div className='response-content'>
        <h3>{capitalizeWords(selectedKey)}</h3>
        <p>{Array.isArray(value) ? value.join(", ") : value.toString()}</p>
      </div>
    </div>
  );
}
