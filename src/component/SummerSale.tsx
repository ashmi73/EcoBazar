import image from "../assets/images/Discout.jpg";
import ShopButton from "../UI/ShopButton";
import { FaArrowRight } from "react-icons/fa6";

const SummerSale = () => {
  return (
   <>
            <section className="flex justify-center my-[3.75rem]">
                <div className="relative w-[1320px] h-[358px] rounded-[10px] overflow-hidden">
                    <img src={image}
                        className="w-[1320px] h-[358px] rounded-[10px] object-cover"
                        alt="Discount Banner" />
                    <div className="absolute top-[60px] right-[60px] w-[441px] h-[159px] flex flex-col gap-4">
                        <h2 className="font-medium text-base uppercase text-white">summer sale</h2>
                        <h1 className="font-semibold text-6xl text-white"><span className="text-orange-500">37%</span >OFF</h1>
                        <p className="font-normal text-base text-[#FFFFFF] leading-tight">Free on all your order, Free Shipping and 30 days <br /> money-back guarantee</p>
                        <ShopButton title="Shop Now"
                            icon={<FaArrowRight />}
                            bgcolor="bg-[#00B207]"
                            textcolor="text-[#ffffff]" />
                    </div>
                </div>
            </section>
        </>
  )
}

export default SummerSale