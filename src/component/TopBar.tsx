import { CiLocationOn } from "react-icons/ci";
import { preHeaderData } from "../Utils/Data";


const TopBar = () => {
  return (
    <>
      <section className="border-b border-[#E5E5E5] max-w-full">
        <div className="h-[42px] px-4 lg:px-6 py-2 font-normal text-sm flex justify-center items-center gap-6 md:gap-40 lg:gap-[44.375rem] flex-wrap">
          {/* pre-header section */}
          <div className="flex items-center gap-2 ml-12">
            <CiLocationOn className="h-4 w-4" />
            <span>{preHeaderData?.title}</span>
          </div>
          {/* language selection */}
          <div className="flex items-center gap-5 text-[#666666] font-normal text-xs flex-wrap md:flex-nowrap">
            <div className="hidden md:flex items-center gap-2 cursor-pointer">
              <select className="bg-transparent border-none outline-none cursor-pointer">
                <option value="language">Eng</option>
                <option value="language">Nep</option>
                <option value="language">Hin</option>
              </select>
            </div>

            <div className="hidden md:flex items-center gap-2 cursor-pointer">
              <select className="bg-transparent border-none outline-none cursor-pointer">
                <option value="usd">USD</option>
                <option value="eur">EUR</option>
                <option value="gbp">GBP</option>
              </select>
            </div>

            {/* divider */}
            <div className="hidden md:block border-1 border-gray-400 h-6"></div>

            {/* sign-in/ sign-up */}
            <button className="cursor-pointer hover:text-gray-800">Sign In / Sign Up</button>
          </div>
        </div>
      </section>
    </>
  );
};

export default TopBar;
