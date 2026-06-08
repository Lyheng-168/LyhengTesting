import { Menu } from "lucide-react"
import logo from "../assets/logoPNG.png"
import { Link } from "react-router-dom"
import { useState } from "react";
const links = [
  {
    label:"Home",
    path:"/"
  },{
    label:"Service",
    path:"service"
  },{
    label:"Accessories",
    path:"accessories"
  },{
    label:"About",
    path:"about"
  }
];
const Navbar = () => {
      const[isOpen,setIsOpen]=useState(false);
  return (
    <nav className="nav-bar">
      <img className="logo" src={logo} alt="reanmore logo" />
      <button className="nav-toggle" onClick={()=>setIsOpen(!isOpen)}>{isOpen?"X":<Menu/>}</button>
      <ul className={isOpen?"nav-lists active":"nav-lists"}>
        {links.map((link)=>(
          <li key={link.label} className="nav-link">
            <Link to={link.path} onClick={()=>setIsOpen(false)}>{link.label}</Link>
          </li>
        ))}
      </ul>
    </nav>
  )
}

export default Navbar