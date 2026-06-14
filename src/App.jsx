import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/HOME";
import MovieDetails from "./pages/MovieDetails";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/movie" element={<MovieDetails />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;