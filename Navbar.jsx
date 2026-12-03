
import { ArrowUpRight, Menu } from "lucide-react";
import "../styles/Navbar.css";

function Navbar() {
  return (
    <nav className="navbar">

      <a href="#" className="logo">
        NEXORA<span>.</span>
      </a>

      <div className="nav-links">
        <a href="#overview">Overview</a>
        <a href="#design">Design</a>
        <a href="#features">Features</a>
        <a href="#specs">Specs</a>
      </div>

      <a href="#features" className="nav-button">
        Explore <ArrowUpRight size={16} />
      </a>

      <button className="mobile-menu" aria-label="Menu">
        <Menu size={24} />
      </button>

    </nav>
  );
}

export default Navbar;
