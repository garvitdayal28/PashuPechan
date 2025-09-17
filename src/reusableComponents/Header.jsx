import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  FaHome,
  FaHistory,
  FaChartBar,
  FaCog,
  FaSignOutAlt,
  FaBars,
  FaTachometerAlt,
} from "react-icons/fa";
import MobileMenu from "./MobileMenu";

const Header = () => {
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { path: "/", label: "Home", icon: FaHome },
    { path: "/dashboard", label: "Dashboard", icon: FaTachometerAlt },
    { path: "/history", label: "History", icon: FaHistory },
    { path: "/analysis", label: "Analysis", icon: FaChartBar },
    { path: "/settings", label: "Settings", icon: FaCog },
  ];

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  return (
    <>
      <header className="flex justify-between items-center px-4 sm:px-8 py-4 bg-white shadow-md">
        <Link to="/" className="flex items-center space-x-3">
          <img
            src="/src/assets/images/main_logo.png"
            alt="PashuMitra Logo"
            className="h-10 sm:h-12"
          />
          <span className="text-xl font-bold text-[#3A6A3B] hidden sm:inline">
            PashuPechan
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:block">
          <ul className="flex space-x-8">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path;

              return (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    className={`flex items-center space-x-2 font-bold py-2 border-b-3 transition-all duration-300 ${
                      isActive
                        ? "text-[#4A7C4B] border-[#4A7C4B]"
                        : "text-gray-800 border-transparent hover:text-[#3A6A3B]"
                    }`}
                  >
                    <Icon className="text-lg" />
                    <span>{item.label}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Desktop User Profile */}
        <div className="hidden md:flex items-center space-x-4">
          <div className="flex items-center space-x-2">
            <span className="text-gray-700">John Doe</span>
            <div className="w-8 h-8 bg-[#3A6A3B] text-white rounded-full flex items-center justify-center text-sm font-bold">
              JD
            </div>
          </div>
          <button
            className="p-2 text-[#3A6A3B] hover:bg-gray-100 rounded-full transition-colors duration-300"
            title="Sign Out"
          >
            <FaSignOutAlt />
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden p-2 text-[#3A6A3B] hover:bg-gray-100 rounded-full transition-colors duration-300"
          onClick={toggleMobileMenu}
        >
          <FaBars size={24} />
        </button>
      </header>

      {/* Mobile Menu */}
      <MobileMenu
        isOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
      />
    </>
  );
};

export default Header;
