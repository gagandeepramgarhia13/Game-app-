'use client'
import Link from 'next/link';
import { useState, useEffect } from 'react';
import { menu } from '../utility/data.js';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            if (window.pageYOffset > 70) {
                setIsScrolled(true);
            } else {
                setIsScrolled(false);
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <nav className={`fixed top-0 rounded-[0px_0px_25px_25px] w-full z-10 transition-all duration-300 ${isScrolled ? 'bg-[#0171F8] shadow-navShadow ' : 'bg-transparent'}`}>
            <div className="max-w-screen-xl flex flex-wrap items-center justify-between mx-auto p-4">
                <Link href="/" className="flex items-center">
                    <img
                        src="/navLogo/logo.png"
                        className="mr-3 w-[110px]"
                        alt="Logo"
                    />
                </Link>
                <button
                    onClick={() => setIsOpen(!isOpen)}
                    type="button"
                    className="inline-flex items-center p-2 ml-3 text-sm text-white rounded-lg md:hidden hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-gray-200"
                    aria-controls="navbar-default"
                    aria-expanded={isOpen}
                >
                    <span className="sr-only">Open main menu</span>
                    <svg
                        className="w-6 h-6"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                        xmlns="http://www.w3.org/2000/svg"
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="2"
                            d="M4 6h16M4 12h16M4 18h16"
                        ></path>
                    </svg>
                </button>
                <div
                    className={`${isOpen ? 'block' : 'hidden'} w-full md:block md:w-auto`}
                    id="navbar-default"
                >
                    <ul className="font-medium flex flex-col mt-4 border border-gray-100 rounded-lg bg-transparent md:flex-row md:mt-0 md:border-0">
                        {menu?.map((item, index) => (
                            <li
                                key={index}
                                onClick={() => handleNavigate(item?.path)}
                                className="py-2 pl-3 pr-4 text-white hover:bg-[#2D80FA] w-[160px] h-[40px] flex items-center justify-center rounded-[30px] font-extralight transition duration-[0.4s] cursor-pointer md:border-0 md:p-0">
                                {item?.menu}
                            </li>
                        ))}
                        <button className='rounded-[25px] ml-[20px] bg-orangeColor w-[98px] h-[40px] transition duration-[0.3s] hover:bg-[#2D80FA]'>
                            SIGN IN
                        </button>
                    </ul>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
