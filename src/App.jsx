import React, { useState } from "react";
import data from "../database/data.json"; // adjust the path if needed
import Card from "./Card"; // adjust path if needed

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState("");

  const categories = [...new Set(data.map(project => project.category))];

  return (
    <div className="p-4">
      <h1 className="text-3xl font-bold mb-4 text-center dark:text-white">Code Nexus Projects</h1>

      <div className="mb-6 text-center">
        <label htmlFor="category" className="text-lg font-semibold dark:text-white mr-2">
          Filter by Category:
        </label>
        <select
          id="category"
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
          className="p-2 rounded border dark:bg-[#1f1f1f] dark:text-white"
        >
          <option value="">All</option>
          {categories.map((category, idx) => (
            <option key={idx} value={category}>
              {category}
            </option>
          ))}
        </select>
      </div>

      <Card selectedCategory={selectedCategory} />
    </div>
  );
}
