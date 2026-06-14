import { Link } from 
 "react-router-dom";
import kgf from "../assets/kgf.jpg";
function Home() {
  return (
    <div style={{ textAlign: "center", color: "white" }}>
      <h1>🎬 Movie Database</h1>

      <h2>Bahubali</h2>
      <img
        src="https://upload.wikimedia.org/wikipedia/en/5/5f/Baahubali_The_Beginning_poster.jpg"
        width="200"
      />
      <br /><br />
<Link to="/movie">
  <button>View Details</button>
</Link>
     <h2>KGF</h2>
<img
  src={kgf}
  width="200"
/>


 <Link to="/movie">
  <button>View Details</button>
</Link>
 <br /><br />

<h2>RRR</h2>
<img
  src="https://upload.wikimedia.org/wikipedia/en/d/d7/RRR_Poster.jpg"
  width="200"
/>  <Link to="/movie">
        <button>View Details</button>
      </Link>
    </div>
  );
}

export default Home;