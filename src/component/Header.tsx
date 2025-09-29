
import logo from "/src/assets/icons/logo.png";
import { CiHeart } from "react-icons/ci";
import { IoSearch } from "react-icons/io5";
import { NavLink } from "react-router";
import CartIcon from "./CartIcon";
import { useCartStore } from "../Store/useCartStore";


const Header: React.FC = () => {
  const totalPrice = useCartStore((state) => state.totalPrice);
  return (
    <>

      {/* main navbar */}
      <header className="py-4 w-full">
        <div className="grid grid-cols-1 md:grid-cols-3 items-center lg:justify-center gap-6 lg:gap-[19.0625rem] px-4 lg:px-6 py-2 text-sm container mx-auto max-w-[80.4375rem]">
          {/* Logo */}
          <div className="flex items-center gap-2 w-full lg:w-auto justify-start">
            <img src={logo} alt="logo" className="h-10" />
            <h1 className="text-2xl lg:text-3xl font-bold text-GreenGray9">Ecobazar</h1>
          </div>

          {/* Search Bar */}
          <div className="relative flex border border-gray-300 rounded-md overflow-hidden w-[25rem]">
            <input type="text" placeholder="Search" className="px-10 py-3 w-full focus:outline-none" />
            <IoSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500" />
            <button className="bg-Primary text-white px-4 py-2 font-semibold">
              Search
            </button>
          </div>

          {/* Icons */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 lg:gap-2 w-full lg:w-auto">
            <CiHeart className="cursor-pointer text-3xl sm:text-4xl" />
            <div className="hidden md:block border-l border-gray-400 h-6 mx-2" />
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-1 sm:gap-2">
              <NavLink to="/cart#cart-total-display">
                <CartIcon />
              </NavLink>
              <NavLink to="/cart#cart-total-display">
                <h1 className="text-sm text-[#4D4D4D]">Shopping cart:</h1>
                <h1 className="font-bold text-sm">
                  ${typeof totalPrice === "number" ? totalPrice.toFixed(2) : "0.00"}
                </h1>
              </NavLink>
            </div>
          </div>
        </div>
      </header>



    </>
  )
}


export default Header;