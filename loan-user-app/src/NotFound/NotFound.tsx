import React from "react";
import { Link } from "react-router";

const NotFound: React.FC = () => {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-r from-yellow-400 via-lime-400 to-green-500">
      <div className="text-center p-6 bg-white/20 backdrop-blur-md rounded-xl shadow-lg">
        <h1 className="text-9xl font-extrabold text-white mb-4">404</h1>
        <h2 className="text-3xl font-semibold text-white mb-2">Page Not Found</h2>
        <p className="text-white/90 mb-6">
          Oops! The page you are looking for does not exist.
        </p>
        <Link
          to="/"
          className="inline-block bg-white text-green-500 font-semibold px-6 py-3 rounded-lg hover:bg-green-500 hover:text-white transition-colors duration-300"
        >
          Go Home
        </Link>
      </div>
    </div>
  );
};

export default NotFound;
