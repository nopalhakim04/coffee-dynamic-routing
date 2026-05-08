import { useState } from "react";
import coffees from "../data/coffees";

function Home() {
  const [category, setCategory] = useState("hot");
  const [search, setSearch] = useState("");

  //  REKOMENDASI
const recommended = coffees.filter((coffee) => {
  const hotCoffee =
    category === "hot" &&
    (coffee.name === "Latte" || coffee.name === "Americano");

  const coldCoffee =
    category === "cold" &&
    (coffee.name === "Mocha Ice" || coffee.name === "Cold Brew");

  const heavyFood =
    category === "heavy" &&
    (coffee.name === "Beef Bowl" ||
      coffee.name === "Nasi Goreng");

  const snackFood =
    category === "snack" &&
    (coffee.name === "Cinnamon Roll" ||
      coffee.name === "Croissant");

  const matchSearch = coffee.name
    .toLowerCase()
    .includes(search.toLowerCase());

  return (
    (hotCoffee || coldCoffee || heavyFood || snackFood) &&
    matchSearch
  );
});

  return (
    <div className="container">
      <h1>☕ good coffee, good mood</h1>

      {/* FILTER & SEARCH */}
      <div style={{ marginBottom: "20px" }}>
        
        {/* FILTER */}
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          style={{
            padding: "10px",
            marginRight: "10px",
            borderRadius: "5px",
          }}
        >
          <option value="hot">Hot Coffee</option>
          <option value="cold">Cold Coffee</option>
          <option value="heavy">Makanan Berat</option>
          <option value="snack">Makanan Ringan</option>
        </select>

        {/* SEARCH
        <input
          type="text"
          placeholder="Cari coffee..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{
            padding: "10px",
            borderRadius: "5px",
            border: "1px solid gray",
          }}
        /> */}
      </div>

      <h2>Rekomendasi:</h2>

      {/* GRID */}
      <div className="grid">
        {recommended.map((coffee) => (
          <div className="card" key={coffee.id}>
            <img src={coffee.image} alt={coffee.name} />

            <div className="card-body">
              <h3>{coffee.name}</h3>
              <p>Rp {coffee.price}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Home;