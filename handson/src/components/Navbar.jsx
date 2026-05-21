import { NavLink } from "react-router";
import "../styles/Navbar.css";

function Navbar() {
    return <div className="navbar">
        <div><h1>Logo</h1></div>
        <div className="navbar-links">
            <NavLink to="/" className="navbar-link">Home</NavLink>
            <NavLink to="/about" className="navbar-link">About</NavLink>
        </div>
    </div>
}
export default Navbar