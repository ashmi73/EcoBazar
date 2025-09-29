import ShopButton from "../UI/ShopButton";
import { FaInstagram } from "react-icons/fa6";
import { CiFacebook } from "react-icons/ci";
import { FaTwitter, FaPinterestP } from "react-icons/fa";

const Subscribe = () => {
  return (
    <section className="w-full bg-[#F7F7F7]">
      <div className="max-w-[1320px] mx-auto flex items-center justify-between h-[162px] px-4">
        {/* Text Section */}
        <div className="max-w-[28rem]">
          <h1 className="font-semibold text-2xl text-[#1A1A1A] leading-[32px]">
            Subscribe to our Newsletter
          </h1>
          <p className="font-normal text-sm text-[#999999] mt-[6px] leading-[20px]">
            Pellentesque eu nibh eget mauris congue mattis mattis nec tellus.
          </p>
        </div>

        {/* Email input and button */}
        <div className="relative w-[33.5rem] h-[3.25rem]">
          <input
            type="email"
            placeholder="Your Email Address"
            className="w-full h-full rounded-full border border-[#E5E5E5] bg-white px-6 pr-[7rem] text-sm focus:outline-none"
          />
          <div className="absolute right-2 top-1/2 -translate-y-1/2 w-[162px] h-[52px]">
            <ShopButton
              title="Subscribe"
              icon=""
              bgcolor="bg-[#00B207]"
              textcolor="text-white"
            />
          </div>
        </div>

        {/* Social Media Icons */}
        <div className="flex gap-6 pl-6">
          <a href="#">
            <CiFacebook className="w-8 h-8 hover:text-[#00B207]" />
          </a>
          <a href="#">
            <FaTwitter className="w-8 h-8 hover:text-[#00B207]" />
          </a>
          <a href="#">
            <FaPinterestP className="w-8 h-8 hover:text-[#00B207]" />
          </a>
          <a href="#">
            <FaInstagram className="w-8 h-8 hover:text-[#00B207]" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default Subscribe;
