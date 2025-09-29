import { FaInstagram } from "react-icons/fa6";
import { Instagram as InstagramData } from "../Utils/Data";

const Instagram = () => {
    return (
        <section>
            <div className="max-w-[82.5rem] mx-auto py-10 px-4">
                <h1 className="font-semibold text-3xl flex items-center justify-center ">Follow us on Instagram</h1>
                <div className="flex gap-[24px] mt-[2rem]">
                    {
                        InstagramData.map((value, index) => (
                            <div key={index} className="relative w-[12.5rem] h-[12.5rem] group">

                                <img
                                    src={value.image}
                                    className="w-full h-full object-cover hover:opacity-80 rounded-xl"
                                />

                                <FaInstagram
                                    className="absolute inset-0 m-auto text-white text-3xl opacity-0 group-hover:opacity-100 duration-300"
                                />
                            </div>

                        ))
                    }
                </div>
            </div>
        </section>
    )
}

export default Instagram