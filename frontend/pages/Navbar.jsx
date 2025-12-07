import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import { Menu, X } from "lucide-react"; // For hamburger icons

const Navbar = () => {
  const [open, setOpen] = useState(false);

  const menuItems = [
    { name: "Home", path: "/" },
    { name: "Projects", path: "/Projects" },
    { name: "Publications", path: "/Publications" },
    { name: "Recognition", path: "/Recognition" },
    { name: "People", path: "/People" },
    { name: "Facility", path: "/Facility" },
    { name: "Teaching", path: "/Teaching" },
    { name: "Opportunity", path: "/Opportunity" },
    { name: "COVID", path: "/COVID" },
    { name: "Additional", path: "/Additional" },
  ];

  return (
    <div className="w-full">
      {/* Top Bar */}
      <div className="bg-[#40756f] py-2">
        <div className="w-[90%] lg:w-[65%] mx-auto text-white text-sm sm:text-base lg:text-lg tracking-wide text-center lg:text-left">
          Indian Institute of Technology Hyderabad
        </div>
      </div>

      {/* Main Header */}
      <div className="bg-[#2bbbad] py-4 sm:py-6 shadow-md">
        <div className="w-[92%] sm:w-[85%] lg:w-[80%] mx-auto flex items-center justify-between">
          {/* Left: Logo + Title */}
          <div className="flex items-center gap-4 sm:gap-6">
            <img
              src="https://people.iith.ac.in/mudrika/img/logo.JPG"
              alt="Cellulose Group Logo"
              className="h-14 sm:h-20 w-auto rounded-lg shadow-md bg-white p-2"
            />
            <h1 className="text-white text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-wide">
              The Cellulose Group
            </h1>
          </div>

          {/* Right: Mobile Menu Button */}
          <button
            className="text-white block lg:hidden"
            onClick={() => setOpen(!open)}
          >
            {open ? <X size={32} /> : <Menu size={32} />}
          </button>
        </div>

        {/* Navigation Menu */}
        <div
          className={`
            lg:w-[80%] mx-auto mt-4
            lg:block transition-all duration-300
            ${open ? "block" : "hidden lg:block"}
          `}
        >
          <nav
            className="
              flex flex-col lg:flex-row 
              items-center lg:justify-center 
              gap-4 lg:gap-10 
              text-white text-base sm:text-lg font-medium
              pb-4 lg:pb-0
            "
          >
            {menuItems.map((item, index) => (
              <NavLink
                key={index}
                to={item.path}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  isActive
                    ? "border-b-2 border-white pb-1"
                    : "hover:text-gray-200"
                }
              >
                {item.name}
              </NavLink>
            ))}
          </nav>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
