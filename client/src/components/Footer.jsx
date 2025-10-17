import React from "react";

const Footer = () => {
  return (
    <footer className="bg-white rounded-2xl shadow p-6 mt-10 md:mt-20 w-full">
      <div className="flex flex-col md:flex-row justify-between items-center text-gray-600 text-sm">
        {/* Email */}
        <div className="mb-2 md:mb-0 flex flex-col text-center md:text-start">
        Created by Vinod Mali. Get in touch
          <a
            href="mailto:snvinod09@gmail.com"
            className="text-xl"
          >
            snvinod09@gmail.com
          </a>
        </div>

        {/* Copyright */}
        <div className="mb-2 md:mb-0 text-gray-500">
          &copy; {new Date().getFullYear()} by Vinod Mali. All rights reserved.
        </div>

        {/* Release Version */}
        <div className="text-gray-500">Release v1.0.0</div>
      </div>
    </footer>
  );
};

export default Footer;