import { BsHandbag } from "react-icons/bs";
import { FaStar } from "react-icons/fa";
import { IoEyeOutline } from "react-icons/io5";
import { CiHeart } from "react-icons/ci";
interface Props {
    image: string;
    price: string | number;
    title: string;
    index: number;
}
const Card = ({ image, price, index, title }: Props) => {
  return (
    <div
      key={index}
      className="border-2 w-full h-[20.5rem] group relative transition-all duration-300 hover:border-SoftPrimary md:shadow hover:shadow-SoftPrimary"
    >
      <div>
        <img
          src={image}
          alt=""
          className="w-full h-[14.5rem] object-cover"
        />
        <div
          className="absolute top-3 right-3 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity"
        >
          <button className="border rounded-full p-2 shadow-md">
            <CiHeart />
          </button>
          <button className="border rounded-full p-2">
            <IoEyeOutline />
          </button>
        </div>
      </div>

      <div className="px-3 mt-2">
        <h1 className="font-normal text-sm text-[#4D4D4D] group-hover:text-green-500 transition">
          {title}
        </h1>
        <div className="flex justify-between items-center">
          <p className="font-medium text-base">{price}</p>
          <button className="rounded-full bg-white h-10 w-10 flex items-center justify-center group-hover:bg-green-500 transition">
            <BsHandbag className="group-hover:text-white transition" />
          </button>
        </div>
        <div className="flex">
          {[...Array(5)].map((_, index) => (
            <FaStar
              key={index}
              className={index === 4 ? "text-[#CCCCCC]" : "text-[#FF8A00]"}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Card