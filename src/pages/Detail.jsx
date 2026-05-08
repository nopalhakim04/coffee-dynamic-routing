import { useParams, Link } from "react-router-dom";
import coffees from "../data/coffees";

function Detail() {
  const { id } = useParams();

  const coffee = coffees.find((c) => c.id === parseInt(id));

  if (!coffee) {
    return (
      <div className="container">
        <h2>Menu tidak ditemukan</h2>
        <Link to="/menu">
          <button>Kembali ke Menu</button>
        </Link>
      </div>
    );
  }

  return (
    <div className="container">
      <div className="card">
        
        {/* GAMBAR */}
        <img
          src={coffee.image}
          alt={coffee.name}
          style={{
            width: "100%",
            height: "250px",
            objectFit: "cover",
            borderRadius: "10px"
          }}
        />

        {/* ISI */}
        <div className="card-body">
          <h1>{coffee.name}</h1>

          <p style={{ margin: "10px 0" }}>
            {coffee.desc}
          </p>

          <h3>Rp {coffee.price}</h3>

          <p>
            <strong>Kategori:</strong> {coffee.category}
          </p>

          {/* BUTTON */}
          <Link to="/menu">
            <button>Kembali</button>
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Detail;