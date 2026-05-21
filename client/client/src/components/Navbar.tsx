import { Link } from "react-router-dom";

function Navbar() {

  return (

    <nav className="navbar navbar-expand-lg navbar-dark bg-dark px-4">

      <Link
        to="/"
        className="navbar-brand fw-bold"
      >
        Solar CRM
      </Link>

      <div className="ms-auto d-flex gap-2">

        <Link
          to="/"
          className="btn btn-outline-light"
        >
          Dashboard
        </Link>

        <Link
          to="/leads"
          className="btn btn-outline-light"
        >
          Leads
        </Link>

        <Link
          to="/add"
          className="btn btn-success"
        >
          Add Lead
        </Link>

      </div>

    </nav>
  );
}

export default Navbar;