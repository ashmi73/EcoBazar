import { IoPersonOutline } from "react-icons/io5";
import { FaRegCommentAlt } from "react-icons/fa";
import { FaArrowRight } from "react-icons/fa6";
import { GoTag } from "react-icons/go";
import ShopButton from "../UI/ShopButton";
import { LatestNews as LatestNewsData } from "../Utils/Data"; // Assuming LatestNews is an array of news items


const LatestNews = () => {
  return (
  <>
      <section>
        <div className="max-w-[82.5rem] mx-auto px-4 my-[3.75rem]">
          <h1 className="text-3xl font-semibold text-center">Latest News</h1>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
            {LatestNewsData.filter((value) => [38, 39, 40]
                  .includes(value.id)).map((value) => (
                    <div key={value.id} className="relative w-[26.5rem]">
                      <img src={value.img}
                        className="w-full h-[324px] object-cover rounded-t-md"
                        alt="news" />
                      {/* Data Tag */}
                      <div className="absolute top-[242px] left-6 bg-white/85 rounded-md px-4 py-1.5 text-center w-14 h-24">
                        <p className="font-medium text-xl">29</p>
                        <h4 className="uppercase font-medium text-xs">jan</h4>
                      </div>
                      {/* News content */}
                      <div className="border rounded-b-lg shadow-md px-6 pt-6 pb-4 h-[170px] bg-white" >
                        <div className="flex gap-4 text-sm text-gray-700 font-normal">
                          <h2 className="flex items-center  gap-[1]"><GoTag />{value.titleA}</h2>
                          <h2 className="flex items-center  gap-[1]"><IoPersonOutline />{value.titleB}</h2>
                          <h2 className="flex items-center  gap-[1]"><FaRegCommentAlt />{value.titleC}</h2>
                        </div>
                        <p className="pt-[0.5rem] text-[#2C742F] font-medium text-lg">{value.subtitle}</p>
                        <ShopButton
                          title="Read More"
                          icon={<FaArrowRight />}
                          bgcolor="" 
                          textcolor="text-[#00B207]" />
                      </div>

                    </div>
                  ))
            }
          </div>
        </div>
      </section>
    </>
  )
}

export default LatestNews