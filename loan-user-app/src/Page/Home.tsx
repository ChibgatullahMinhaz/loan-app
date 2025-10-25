import { CiBank, CiGift } from 'react-icons/ci';
import Carousel from '../Components/Carousel/Carousel';
import Card from '../Components/UI/Card/Card';

import {
    AiOutlineUser, AiOutlineWallet,
    AiOutlineHistory,
} from "react-icons/ai";

import { MdDomainVerification } from 'react-icons/md';
import { SlCalender } from 'react-icons/sl';
import { FiUserPlus, FiUsers } from 'react-icons/fi';

const cardData = [
    {
        id: 1,
        icon: AiOutlineWallet,        // E-Wallet
        titleBn: "ই-ওয়ালেট",
        titleEn: "E-Wallet",
    },
    {
        id: 2,
        icon: CiBank,          // Take Loan
        titleBn: "কর্জে হাসানা নিন",
        titleEn: "Take Loan",
    },
    {
        id: 3,
        icon: SlCalender,      // Installment
        titleBn: "কিস্তি",
        titleEn: "Installment",
    },
    {
        id: 4,
        icon: MdDomainVerification,          // Verification
        titleBn: "ভেরিফিক্যাশন",
        titleEn: "Verification",
    },
    {
        id: 5,
        icon: AiOutlineHistory,       // Loan History
        titleBn: "লোন হিস্টরি",
        titleEn: "Loan History",
    },
    {
        id: 6,
        icon: FiUsers,        // Give Loan
        titleBn: "কর্জে হাসানা দিন",
        titleEn: "Give Loan",
    },
];


const images = [
    "https://www.idfcfirstbank.com/content/dam/idfcfirstbank/images/blog/finance/what-is-a-collateral-loan-717x404.jpg",
    "https://www.idfcfirstbank.com/content/dam/idfcfirstbank/images/blog/finance/what-is-a-collateral-loan-717x404.jpg",
    "https://www.idfcfirstbank.com/content/dam/idfcfirstbank/images/blog/finance/what-is-a-collateral-loan-717x404.jpg",
];
{/* <Landmark /> */ }

const Home = () => {
    return (
        <>
            <div className="">
                <Carousel images={images} />
            </div>
            <div className="grid grid-cols-3  md:grid-cols-3 lg:grid-cols-6 gap-3 space-y-3 md:max-w-5xl mx-auto">
                {cardData.map((item) => {
                    const Icon = item.icon;
                    return (
                        <div
                            key={item.id}
                            className="flex flex-col items-center justify-between bg-yellow-400 rounded-lg p-2 shadow-md hover:shadow-lg transition-shadow w-full  md:w-40 h-[100px] md:h-36 "
                        >
                            {/* Icon */}
                            <div className="bg-white w-8 h-8 p-2 md:w-14 md:h-14 flex items-center justify-center rounded-full text-yellow-500 text-3xl ">
                                <Icon />
                            </div>

                            {/* Title  */}
                            <div className="text-center">
                                <h3 className="md:font-bold text-[10px] font-semibold text-gray-800 md:text-xl">
                                    {item.titleBn}
                                </h3>
                                <p className="text-gray-500 text-sm">{item.titleEn}</p>
                            </div>


                        </div>
                    );
                })}
            </div>


            <div className='mb-16 md:mb-3 space-y-1.5'>
                <Card
                    icon={<CiGift />}
                    title="মিস্ট্রি বক্স"
                    textColor='text-white'
                    description="claim your daily reward !"
                    buttonText="Open"
                    bgColor='bg-linear-to-r from-green-500 to-green-800'
                    onButtonClick={() => alert("Clicked!")}
                />
                <Card
                    icon={<FiUserPlus />}
                    title="রেফার করুন এবং উপার্জন করুন "
                    textColor='text-black'
                    bgColor='bg-linear-to-r from-yellow-300 to-yellow-500'
                    description="Invite Friend and earn points."
                    buttonText="Refer"
                    onButtonClick={() => alert("Clicked!")}
                />
            </div>

        </>
    );
};

export default Home;