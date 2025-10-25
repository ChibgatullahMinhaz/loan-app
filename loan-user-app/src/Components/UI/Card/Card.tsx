import React from "react";

interface CardProps {
    icon: React.ReactNode;
    title: string;
    description: string;
    buttonText: string;
    onButtonClick?: () => void;
    bgColor: string;
    textColor: string
}

const Card: React.FC<CardProps> = ({ icon, title, description, buttonText, bgColor, textColor, onButtonClick }) => {
    
    return (
        <div className={`flex items-center justify-between ${bgColor}  shadow-md rounded-lg p-3 hover:shadow-lg transition-shadow duration-200`}>
            {/* Left: Icon */}
            <div className={`text-3xl ${textColor} shrink-0`}>
                {icon}
            </div>

            {/* Middle: Title + Description */}
            <div className={`flex-1 mx-1 ${textColor}`}>
                <h3 className="text-[12px] font-semibold ">{title}</h3>
                <p className="">{description}</p>
            </div>

            {/* Right: Button */}
            <div>
                <button
                    onClick={onButtonClick}
                    className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-md font-medium transition-colors cursor-pointer duration-200"
                >
                    {buttonText}
                </button>
            </div>
        </div>
    );
};

export default Card;
