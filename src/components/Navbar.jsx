import React, { useEffect, useState } from "react";
import { MENU_LINKS } from "../utils/data";
import { Link } from "react-scroll";
import LOGO from "../assets/images/logo-3.png";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(true);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setIsOpen(true); //always show on large screens
      } else {
        setIsOpen(false); //hide menu by default on small scrrens
      }
    };

    //set initial state based on screen size
    handleResize();

    //listen to resize events
    window.addEventListener("resize", handleResize);

    //cleanup listener on component unmount
    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <>
      <nav className="container mx-auto sticky top-5 z-10">
        
        <div className="flex items-center justify-between rounded-full bg-white/25 border border-[#fee6cc] backdrop-blur-[10px] m-5 p-3 md:p-0">

         {/* logo */}
          <Link 
              to="hero" 
              smooth 
              spy 
              offset={-100}>
            <img className="h-20 ml-6 cursor-pointer" src={LOGO} alt="logo" />
          </Link>



          {/* Hamburger icon (visible only on small screens) */}
          <button
            className="block md:hidden text-[333] mr-6 focus:outline-none"
            onClick={toggleMenu}
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              {isOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h16m-7 6h7"
                />
              )}
            </svg>
          </button>




          {/* Navigation Links */}
          <ul className={`${isOpen ? "flex" : "hidden"} menu-wrapper`}>
            {MENU_LINKS.map((item) => (
              <li key={item.id}>
                <Link
                  activeClass="active"
                  to={item.to}
                  smooth
                  spy
                  offset={item.offset}
                  className="menu-item"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>




          {/* hire Me Button */}
          <button className="hidden md:block h-12 text-[15px] font-medium text-white bg-gradient-primary rounded-full px-9 transition-transform duration-300 ease-in-out hover:scale-105">
              <Link 
                    to="contact" 
                    smooth 
                    spy 
                    offset={-80}
              >
                Hire Me
              </Link>
          </button>
        </div>
      </nav>
    </>
  );
}
