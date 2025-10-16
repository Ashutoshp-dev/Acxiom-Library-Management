"use client";

export default function CategoryFilter({ selected, setSelected, categories }) {
  return (
    <div className="flex justify-center gap-3 mt-6 flex-wrap">
      <button
        onClick={() => setSelected("All")}
        className={`px-3 py-1 rounded-lg ${
          selected === "All" ? "bg-blue-600 text-white" : "bg-gray-200 text-black"
        }`}
      >
        All
      </button>
      {categories.map((cat) => (
        <button
          key={cat}
          onClick={() => setSelected(cat)}
          className={`px-3 py-1 rounded-lg ${
            selected === cat ? "bg-blue-600 text-white" : "bg-gray-200 text-black"
          }`}
        >
          {cat}
        </button>
      ))}
    </div>
  );
}
