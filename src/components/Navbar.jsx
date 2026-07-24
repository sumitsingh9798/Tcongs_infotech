import { useState } from "react";
import "./Navbar.css";
import logo from "../assets/logo.png";
import { menuData } from "./data";
import { FaChevronDown, FaRocket } from "react-icons/fa";

function Navbar() {
  const [megaOpen, setMegaOpen] = useState(false);
  const [activeMenu, setActiveMenu] = useState(0);

  return (
    <header className="navbar" onMouseLeave={() => setMegaOpen(false)}>
      {/* Logo */}
      <div className="logo">
        <img src={logo} alt="Logo" />
      </div>

      {/* Navigation */}
      <nav className="nav-links">
        <a href="/" className="active">
          Home
        </a>

        <a href="/">Company</a>

        {/* Solution */}
        <div className="solution-menu" onMouseEnter={() => setMegaOpen(true)}>
          <button className="solution-btn">
            Solution
            <FaChevronDown className={`arrow ${megaOpen ? "rotate" : ""}`} />
          </button>

          <div className={`mega-menu ${megaOpen ? "show" : ""}`}>
            {/* Left Menu */}
            <div className="mega-left">
              {menuData.map((item, index) => {
                const Icon = item.icon;

                return (
                  <div
                    key={index}
                    className={`left-item ${
                      activeMenu === index ? "active" : ""
                    }`}
                    onMouseEnter={() => setActiveMenu(index)}
                  >
                    <span className="icon">
                      <Icon />
                    </span>

                    <span>{item.title}</span>
                  </div>
                );
              })}
            </div>

            {/* Right Cards */}
            <div className="mega-right">
              {menuData[activeMenu].cards.map((card, index) => {
                const CardIcon = card.icon;

                return (
                  <div className="service-card" key={index}>
                    <div className="card-icon">
                      <CardIcon />
                    </div>

                    <h3>{card.title}</h3>

                    <p>{card.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <a href="/">Connect</a>
      </nav>

      {/* CTA */}
      <button className="launch-btn">
        Launch Your Idea
        <FaRocket />
      </button>
    </header>
  );
}

export default Navbar;
