import { useState } from "react";
import { Link } from "react-router-dom";
import coffees from "../data/coffees";

function Menu() {
  const [category, setCategory] = useState("all");
  const [search, setSearch] = useState("");

  const filtered = coffees.filter((coffee) => {
    const matchCategory =
      category === "all" || coffee.category === category;

    const matchSearch = coffee.name
      .toLowerCase()
      .includes(search.toLowerCase());

    return matchCategory && matchSearch;
  });

  return (
    <div className="container">
      <h1>☕ Menu Coffee</h1>

      {/* FILTER & SEARCH */}
      <div style={{ marginBottom: "20px" }}>
        
        {/* FILTER */}
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          style={{
            padding: "10px",
            marginRight: "10px",
            borderRadius: "5px"
          }}
        >
          <option value="all">All Menu</option>
          <option value="hot">Hot Coffee</option>
          <option value="cold">Cold Coffee</option>
          <option value="heavy">Makanan Berat</option>
          <option value="snack">Makanan Ringan</option>
        </select>

        {/* SEARCH */}
        <input
          type="text"
          placeholder="Cari..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{
            padding: "10px",
            borderRadius: "5px",
            border: "1px solid gray"
          }}
        />
      </div>

      {/* GRID MENU */}
      <div className="grid">
        {filtered.map((coffee) => (
          <div className="card" key={coffee.id}>
            <img src={coffee.image} alt={coffee.name} />

            <div className="card-body">
              <h3>{coffee.name}</h3>

              <p>Rp {coffee.price}</p>

              <Link to={`/menu/${coffee.id}`}>
                <button>Lihat Detail</button>
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Menu;