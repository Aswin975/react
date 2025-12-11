import React from "react";
import "./Navbar.css";
import { AiTwotoneShopping } from "react-icons/ai";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import { IoMdCart } from "react-icons/io";

export default function Navbar() {
    const cartCount = useSelector((state) => state.cart.items.length);
  return (
    <nav className="navbar">
      <img className="logo1" src="https://images.ctfassets.net/pmzhtobns06n/2lwDnQV5TUAx15z7Z2FYWw/63e169e6c0155db88194f2a506b260e8/Cadbury_GlobalNavigation_BrandLogo_Desktop.svg?q=80" alt="" />
      {/* <h2 className="logo">AMIZONE    <AiTwotoneShopping className="logo1" /> </h2> */}
    

      <ul className="nav-links">
        <li><Link className="link" to="/">Home</Link></li>
        <li><Link className="link" to="/product">Products</Link></li>
        <li><Link className="link" to="/cart"> <IoMdCart className="cart-icon" /><span className="badge">{cartCount}</span></Link></li>
      </ul>
    </nav>
  );
}
