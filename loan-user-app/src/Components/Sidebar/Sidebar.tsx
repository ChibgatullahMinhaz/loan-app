import React from "react";
import { Link, useLocation } from "react-router";
import { menuItems } from "../../javaScript/navigation";

const Sidebar: React.FC = () => {
  const location = useLocation();

  return (
    <div className="flex flex-col md:flex-row h-screen">
      {/* Sidebar / Bottom Navbar */}
      <div
        className="
          fixed md:top-0 bottom-0 left-0 
          md:h-screen h-16 mt-19 md:mt-0
          md:max-w-64 w-full 
          md:bg-green-800 bg-white md:text-white text-gray-800 
          flex md:flex-col flex-row 
          items-center md:items-start 
          justify-around md:justify-start
          p-2 md:p-5 z-50 
          transition-all duration-300
          shadow-2xl shadow-blue-200 border-t-2 md:border-0 border-gray-400
        "
      >
        <ul className="flex md:flex-col flex-row md:gap-2 gap-4 w-full md:w-auto justify-around md:justify-start">
          {menuItems.map((item, index) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;

            return (
              <li key={index} className="w-full md:w-auto">
                <Link
                  to={item.path}
                  className={`flex md:flex-row flex-col md:gap-3 gap-1 items-center justify-center md:justify-start text-sm md:text-base p-2 rounded-md transition-colors duration-200 ${
                    isActive
                      ? "md:bg-yellow-400 md:text-green-800 shadow-lg  text-red-700 font-semibold"
                      : "md:text-gray-300 hover:bg-blue-50 hover:shadow-lg hover:rounded-lg hover:text-gray-900 text-gray-600 font-semibold"
                  }`}
                >
                  <Icon className="text-xl" />
                  <span className="block">{item.name}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
};

export default Sidebar;
