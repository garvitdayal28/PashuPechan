import React from "react";
import { Link, useLocation } from "react-router-dom";
import {
  FaHome,
  FaHistory,
  FaChartBar,
  FaCog,
  FaSignOutAlt,
  FaTimes,
} from "react-icons/fa";

const MobileMenu = ({ isOpen, onClose }) => {
  const location = useLocation();

  const navItems = [
    { path: "/dashboard", label: "Dashboard", icon: FaHome },
    { path: "/history", label: "History", icon: FaHistory },
    { path: "/analysis", label: "Analysis", icon: FaChartBar },
    { path: "/settings", label: "Settings", icon: FaCog },
  ];

  return (
    <>
      {/* Backdrop with click handler, blur and gradient effect */}
      <div
        className={`fixed inset-0 z-40 transition-all duration-300 ${
          isOpen
            ? "opacity-100 backdrop-blur-sm"
            : "opacity-0 backdrop-blur-none pointer-events-none"
        }`}
        onClick={onClose}
        style={{
          background:
            "linear-gradient(to bottom, rgba(0,0,0,0.5) 0%, rgba(0,0,0,0.4) 40%, rgba(0,0,0,0.2) 70%, transparent 100%)",
          pointerEvents: isOpen ? "auto" : "none",
          backdropFilter: isOpen ? "blur(4px)" : "none",
        }}
      />

      {/* Menu content with enhanced shadow */}
      <div
        className={`fixed top-0 left-0 right-0 bg-white transform transition-all duration-300 ease-in-out z-50 ${
          isOpen ? "translate-y-0 shadow-2xl" : "-translate-y-full shadow-none"
        }`}
        style={{
          boxShadow: isOpen ? "0 10px 25px rgba(0,0,0,0.3)" : "none",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-5 flex justify-between items-center border-b border-gray-200">
          <div className="flex items-center space-x-3">
            <div className="w-9 h-9 bg-[#3A6A3B] text-white rounded-full flex items-center justify-center text-sm font-bold shadow-sm">
              JD
            </div>
            <span className="text-gray-700 font-medium">John Doe</span>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full hover:bg-gray-100 active:bg-gray-200 transition-colors"
            aria-label="Close menu"
          >
            <FaTimes className="text-gray-700" size={20} />
          </button>
        </div>

        <nav className="px-4 py-3 max-h-[60vh] overflow-y-auto">
          <ul className="space-y-2">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path;

              return (
                <li
                  key={item.path}
                  className="transform transition-transform duration-150 active:scale-98"
                >
                  <Link
                    to={item.path}
                    onClick={onClose}
                    className={`flex items-center space-x-3 py-3.5 px-4 rounded-xl transition-all duration-200 overflow-hidden ${
                      isActive
                        ? "bg-[#4A7C4B] bg-opacity-100 text-gray-800 shadow-sm"
                        : "text-gray-700 hover:bg-gray-50 active:bg-gray-100"
                    }`}
                  >
                    <div
                      className={`flex-shrink-0 p-2 rounded-lg ${
                        isActive
                          ? "bg-gray-300/20 bg-opacity-15"
                          : "bg-gray-100"
                      }`}
                    >
                      <Icon
                        className={`text-xl ${
                          isActive ? "text-gray-800" : "text-gray-700"
                        }`}
                      />
                    </div>
                    <span className="font-medium truncate">{item.label}</span>
                  </Link>
                </li>
              );
            })}

            <li className="pt-3 border-t border-gray-200 mt-4 transform transition-transform duration-150 active:scale-98">
              <button className="flex items-center space-x-3 py-3.5 px-4 rounded-xl text-red-600 hover:bg-red-50 active:bg-red-100 w-full transition-all duration-200 overflow-hidden">
                <div className="flex-shrink-0 p-2 rounded-lg bg-red-100">
                  <FaSignOutAlt className="text-xl text-red-600" />
                </div>
                <span className="font-medium truncate">Sign Out</span>
              </button>
            </li>
          </ul>
        </nav>
      </div>
    </>
  );
};

export default MobileMenu;
