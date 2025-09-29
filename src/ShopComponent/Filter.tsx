import { IoFilter } from "react-icons/io5";
import Category from "./Category";
import Product from "./Product";


const Filter = () => {
  return (
    <section className="max-w-[1320px] w-full mt-8 mx-auto px-4">
      <div className="w-full flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <button className="bg-[#00B207] py-[14px] px-[32px] flex items-center gap-[0.75rem] rounded-full text-sm font-semibold text-[#FFFFFF]">
          Filter <IoFilter />
        </button>

        <div className="flex justify-center items-center gap-2">
          <h1 className="font-normal text-sm text-[#808080]">Sort by :</h1>
          <select
            name="Latest"
            className="w-[10.375rem] h-[2.5625rem] px-4 border rounded py-2.5"
          >
            <option value="Latest">Latest</option>
          </select>
        </div>

        <h1 className="font-semibold text-base">
          52<span className="text-[#808080] font-normal"> Results Found</span>
        </h1>
      </div>

      <section className="flex flex-col lg:flex-row mt-6 gap-8">
        <Category />
        <Product />
      </section>
    </section>
  );
};

export default Filter;
