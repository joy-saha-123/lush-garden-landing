import { useState } from 'react';
import logo from '../assets/logo.png';

const Navbar = () => {
  const [imgError, setImgError] = useState(false);

  return (
    <nav className="sticky top-0 z-50 flex items-center justify-between px-6 md:px-10 py-4 bg-white border-b border-gray-100 shadow-sm">
      <div className="flex items-center gap-2 cursor-pointer">
        {!imgError ? (
          <img
            src={logo}
            alt="Lush Garden Logo"
            onError={() => setImgError(true)}
            className="h-9 w-auto object-contain"
          />
        ) : (
          <span className="w-9 h-9 rounded-lg bg-emerald-800 text-white flex items-center justify-center text-lg">
            🌿
          </span>
        )}
        <span className="font-bold text-xl text-emerald-900 tracking-tight">Lush</span>
      </div>

      <ul className="hidden md:flex gap-8 text-gray-600 text-sm font-medium">
        <li className="hover:text-emerald-800 transition cursor-pointer">Home</li>
        <li className="hover:text-emerald-800 transition cursor-pointer">About Us</li>
        <li className="hover:text-emerald-800 transition cursor-pointer">Products</li>
        <li className="hover:text-emerald-800 transition cursor-pointer">Contact</li>
      </ul>

      <button
        type="button"
        className="border border-emerald-800 text-emerald-800 text-sm font-semibold px-5 py-2 rounded-full hover:bg-emerald-800 hover:text-white transition-all cursor-pointer"
      >
        Cart (0)
      </button>
    </nav>
  );
};

export default Navbar;