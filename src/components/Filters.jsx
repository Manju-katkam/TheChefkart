import React from "react";

function Filters({ filter, setFilter, search, setSearch }) {
  return (
    <div className="filters">
      <input
        type="text"
        placeholder="Search dishes..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <div>
        <button
          className={filter === "ALL" ? "active" : ""}
          onClick={() => setFilter("ALL")}
        >
          All
        </button>
        <button
          className={filter === "VEG" ? "active" : ""}
          onClick={() => setFilter("VEG")}
        >
          Veg
        </button>
        <button
          className={filter === "NON-VEG" ? "active" : ""}
          onClick={() => setFilter("NON-VEG")}
        >
          Non-Veg
        </button>
      </div>
    </div>
  );
}

export default Filters;
