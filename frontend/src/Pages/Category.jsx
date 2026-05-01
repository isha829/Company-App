import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Category.css";

function Category() {

  const navigate = useNavigate(); // 🔥 IMPORTANT

  const subCategories = [
    "Fanuc Drives",
    "Fanuc Motors",
    "Fanuc Controllers",
    "Fanuc PCBs",
    "Fanuc Power Supply",
    "Fanuc Modules",
    "Fanuc Sensors",
    "Fanuc Cables",
    "Fanuc Panels",
    "Fanuc Boards"
  ];

  const [search, setSearch] = useState("");

  const filtered = subCategories.filter(item =>
    item.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="category-page">

      {/* HEADER */}
      <div className="category-header">
        <h1>Fanuc</h1>
        <p>Explore all Fanuc components</p>
      </div>

      {/* SEARCH */}
      <input
        className="search-box"
        placeholder="Search..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* GRID */}
      <div className="sub-grid">
        {filtered.map((item, i) => (
          <div
            key={i}
            className="sub-card"
            onClick={() => navigate(`/category/${item}`)} // 🔥 CLICK WORK
          >
            {item}
          </div>
        ))}
      </div>

    </div>
  );
}

export default Category;