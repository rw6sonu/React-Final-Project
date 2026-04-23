import { Link } from "react-router-dom";
import { useState } from "react";
import { useDispatch } from "react-redux";
import { fetchMovies } from "../features/movieSlice";


const Navbar = () => {
  const [query, setQuery] = useState("");
  const dispatch = useDispatch();

  const handleSearch = (e) => {
    e.preventDefault();

    if (query.trim()) {
      dispatch(fetchMovies(query)); 
    }
  };

      const handleLogout = () => {
    localStorage.removeItem("user");
    window.location.href = "/login";
  };

  return (
    <nav className="navbar navbar-expand-lg bg-body-tertiary shadow-sm">
      <div className="container-fluid">
        {/* LEFT */}
        <Link className="navbar-brand fw-bold" to="/">
          🎬 MovieApp
        </Link>

    
        <div className="mx-auto d-flex gap-3">
          <Link to="/" className="nav-link fw-semibold">
            Home
          </Link>
          <Link to="/login" className="nav-link fw-semibold">
            Login
          </Link>
          <button
            className="nav-link fw-semibold btn btn-link"
            onClick={handleLogout}
          >
            Logout
          </button>
        </div>

      
        <form className="d-flex" onSubmit={handleSearch}>
          <input
            className="form-control me-2"
            type="search"
            placeholder="Search movies..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <button className="btn btn-outline-success">Search</button>
        </form>
      </div>
    </nav>
  );
};

export default Navbar;
