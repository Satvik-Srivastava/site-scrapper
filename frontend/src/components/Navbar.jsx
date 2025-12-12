import React, { useState } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="w-full bg-white shadow-md border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-2 py-4 flex items-center justify-between">
        
        {/* Logo */}
        <div className="text-2xl font-bold text-gray-800">Site Scraper</div>

        {/* Desktop Buttons */}
        <div className="hidden md:flex items-center gap-3">
          <a
            href="https://github.com/Satvik-Srivastava/site-scrapper"
            className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg font-medium shadow-sm transition"
          >
            GitHub
          </a>

          <a
            href="https://x.com/unknownrtiist"
            className="bg-black  hover:bg-gray-800 text-white px-5 py-2 rounded-lg font-medium shadow-sm transition"
          >
            Twitter
          </a>
        </div>

        {/* Mobile Menu Icon */}
        <div
          className="md:hidden text-gray-700 text-3xl cursor-pointer"
          onClick={() => setOpen(!open)}
        >
          ☰
        </div>
      </div>

      {/* Mobile Dropdown */}
      {open && (
        <div className="md:hidden bg-white border-t border-gray-200 shadow-md">
          <ul className="flex flex-col p-4 gap-4 font-medium text-gray-700">

            <a
              href="https://github.com/Satvik-Srivastava/site-scrapper"
              className="bg-blue-600 hover:bg-blue-700 text-white text-center px-5 py-2 rounded-lg shadow-sm transition"
            >
              GitHub
            </a>

            <a
              href="https://x.com/unknownrtiist"
              className="bg-black hover:bg-gray-800 text-white text-center px-5 py-2 rounded-lg shadow-sm transition"
            >
              Twitter
            </a>

          </ul>
        </div>
      )}
    </nav>
  );
}
