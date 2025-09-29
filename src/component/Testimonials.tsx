import { BiRightArrowAlt, BiLeftArrowAlt } from "react-icons/bi";
import { SiComma } from "react-icons/si";
import { FaStar } from "react-icons/fa";
import {Testimonials as testimonialsData} from "../Utils/Data";

const Testimonials = () => {
  return (
    <section>
      <div className="w-full bg-[#F2F2F2] py-[60px]">
        <div className="max-w-[1320px] mx-auto px-4">
          {/* Header */}
          <div className="flex justify-between items-center">
            <h1 className="text-3xl font-semibold">Client Testimonials</h1>
            <div className="flex gap-3">
              <BiLeftArrowAlt className="w-11 h-11 border rounded-full bg-white hover:bg-[#00B207] transition-colors duration-300" />
              <BiRightArrowAlt className="w-11 h-11 border rounded-full bg-white hover:bg-[#00B207] transition-colors duration-300" />
            </div>
          </div>

          {/* Testimonials */}
          <div className="flex gap-8 mt-16 justify-center">
            {testimonialsData.map((value, index) => (
              <div
                key={index}
                className="w-[424px] h-[254px] bg-white rounded-lg px-6 py-6 shadow-sm"
              >
                <span className="flex text-[#00B207] opacity-30">
                  <SiComma className="w-8 h-8" />
                  <SiComma className="w-8 h-8" />
                </span>
                <p className="pt-4 text-sm text-[#4D4D4D]">{value.subtitle}</p>

                <div className="mt-4 flex items-center gap-3">
                  <img
                    src={value.img}
                    alt={value.name}
                    className="w-14 h-14 rounded-full object-cover"
                  />
                  <div>
                    <h1 className="font-medium text-base">{value.name}</h1>
                    <h3 className="text-sm text-[#999999]">{value.person}</h3>
                  </div>
                  <div className="ml-auto flex gap-1">
                    {[...Array(5)].map((_, i) => (
                      <FaStar key={i} className="text-[#FF8A00] w-4 h-4" />
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;

