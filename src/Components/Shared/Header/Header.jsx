import { useState } from "react";
import logo from "../../../assets/log.jpg";
import { PiTelegramLogoLight } from "react-icons/pi";
import { GoSearch } from "react-icons/go";
import { CiMenuBurger } from "react-icons/ci";
import { IoCartOutline } from "react-icons/io5";

const Header = () => {
  const [open, setOpen] = useState(false);

  return (
    <div className="shadow-xl sticky top-0 bg-white z-50">
      <div className="flex items-center justify-between container mx-auto py-3 px-6 md:px-24">
        {/* logo */}
        <img className="w-32 md:w-36" src={logo} alt="logo" />

        {/* desktop menu */}
        <div className="hidden md:flex items-center gap-12">
          <div className="flex gap-8 text-gray-700 font-medium">
            <p className="cursor-pointer hover:text-[#FB5875]">Home</p>
            <p className="cursor-pointer hover:text-[#FB5875]">Success Story</p>
            <p className="cursor-pointer hover:text-[#FB5875]">About</p>
            <p className="cursor-pointer hover:text-[#FB5875]">Blog</p>
            <p className="cursor-pointer hover:text-[#FB5875]">Contact</p>
          </div>

          <div className="flex items-center gap-8">
            <div className="flex items-center gap-1 bg-[#FB5875] text-white justify-center py-1 rounded-md px-3 cursor-pointer">
              <PiTelegramLogoLight />
              <p>Join Now</p>
            </div>
            <div className="flex gap-3 text-xl">
              <GoSearch />
              <IoCartOutline />
            </div>
          </div>
        </div>

        {/* mobile menu icon */}
        <div className="md:hidden text-2xl" onClick={() => setOpen(!open)}>
          <CiMenuBurger />
        </div>
      </div>

      {/* mobile dropdown menu */}
      {open && (
        <div className="md:hidden bg-white border-t border-gray-200">
          <div className="flex flex-col items-center py-3 gap-4 text-gray-700 font-medium">
            <p className="cursor-pointer hover:text-[#FB5875]">Home</p>
            <p className="cursor-pointer hover:text-[#FB5875]">Success Story</p>
            <p className="cursor-pointer hover:text-[#FB5875]">About</p>
            <p className="cursor-pointer hover:text-[#FB5875]">Blog</p>
            <p className="cursor-pointer hover:text-[#FB5875]">Contact</p>
            <div className="flex items-center gap-1 bg-[#FB5875] text-white justify-center py-1 rounded-md px-3 cursor-pointer">
              <PiTelegramLogoLight />
              <p>Join Now</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Header;
