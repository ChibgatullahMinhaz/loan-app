import React from "react";

const Navbar: React.FC = () => {
    return (
        <nav className="w-full bg-white border-b-2 border-b-slate-50 shadow-blue-100 shadow-2xl text-gray-800 px-6 py-3  flex justify-between items-center">
            {/* Left: Site Name */}
            <div className="text-2xl font-bold text-gray-800">
                Loan App
            </div>

            {/* Right: Profile */}
            <div className="flex items-center gap-3">
                {/* User Name */}
                <span className="font-medium">Name</span>

                {/* Profile Icon */}
                <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-gray-300">
                    <img
                        src={
                            "https://static.vecteezy.com/system/resources/thumbnails/002/318/271/small_2x/user-profile-icon-free-vector.jpg"
                        }
                        alt="Profile"
                        className="w-full h-full object-cover"
                    />
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
