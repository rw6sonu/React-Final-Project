import { Link, useNavigate } from "react-router-dom";

const Navbar = () => {
  const navigate = useNavigate();
  const user = localStorage.getItem("user");

  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <nav className="navbar navbar-expand-lg bg-body-tertiary shadow-sm">
      <div className="container-fluid">

        {/* LEFT */}
        <Link className="navbar-brand fw-bold" to="/">
          🎬 MovieApp
        </Link>

        {/* CENTER */}
        <div className="mx-auto d-flex gap-3">
          <Link to="/" className="nav-link">Home</Link>

          {/* Show Login OR Logout */}
          {!user ? (
            <Link to="/login" className="nav-link">Login</Link>
          ) : (
            <button className="btn btn-danger" onClick={handleLogout}>
              Logout
            </button>
          )}
        </div>

      </div>
    </nav>
  );
};

export default Navbar;