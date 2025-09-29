import { BannerData } from "../Utils/Data";
import ShopButton from "../UI/ShopButton";
import { FaArrowRight } from "react-icons/fa";


const Banner = () => {
    return (
        <section>
            <div className="h-auto max-w-[82.5rem] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mx-auto my-[3.75rem]">
                {BannerData.filter((value) => [35, 36, 37].includes(value.id)).map((value) => (
                    <div key={value.id} className="relative">
                        <img src={value.image} className="w-[26.5rem] h-[33.5rem]" />
                        <div className="absolute top-0 left-0 w-full h-full flex flex-col mt-[2.1875rem] items-center gap-[16px]  text-white p-4">
                            <h2 className={`text-base font-medium uppercase ${value.id === 42 ? 'text-black' : ''}`}>{value.subtitle}</h2>
                            <h1 className={`text-4xl font-semibold ${value.id === 42 ? 'text-black' : ''}`}>{value.title}</h1>

                            {value.id === 35 && (
                                <div className="w-[18.125rem] h-[3.25rem] pt-[0.5rem] flex justify-center" id="ashmi">
                                    <div className="w-[3.5rem] h-[3.25rem] text-center">
                                        <p className="font-normal text-2xl">00</p>
                                        <h1 className="text-xs text-[#FFFFFFCC] uppercase">days</h1>
                                    </div>
                                    <div className="w-[3.5rem] h-[3.25rem] text-center">
                                        <p className="font-normal text-2xl">00</p>
                                        <h1 className="text-xs text-[#FFFFFFCC]  uppercase">hours</h1>
                                    </div>
                                    <div className="w-[3.5rem] h-[3.25rem] text-center">
                                        <p className="font-normal text-2xl">00</p>
                                        <h1 className="text-xs text-[#FFFFFFCC]  uppercase">mins</h1>
                                    </div>
                                    <div className="w-[3.5rem] h-[3.25rem] text-center">
                                        <p className="font-normal text-2xl">00</p>
                                        <h1 className="text-xs text-[#FFFFFFCC]  uppercase">secs</h1>
                                    </div>
                                </div>
                            )}
                            <p className="text-xl font-semibold ">
                                {value.id === 36 ? (
                                    <span className="text-white">Started at</span>
                                ) : value.id === 37 ? (
                                    <span className="text-black">Up to</span>
                                ) : (
                                    ""
                                )}

                                {/* Conditional Rendering for Price */}
                                {value.id === 37 ? (
                                    <span className="bg-black text-[#FCC900] px-2 py-1 rounded  ml-2">
                                        {value.price}
                                    </span>
                                ) : value.id === 36 ? (
                                    <span className="text-orange-500 ml-2">{value.price}</span>
                                ) : (
                                    ""
                                )}
                            </p>
                            <ShopButton
                                title="Shop Now"
                                icon={<FaArrowRight />}
                                bgcolor="bg-white"
                                textcolor="text-[#00B207]" 
                            />
                        </div>
                    </div>
                ))}
            </div>
        </section>
    )
}

export default Banner;