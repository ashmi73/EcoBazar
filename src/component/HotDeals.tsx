import { PopularProducts } from "../Utils/Data";
import ViewButton from "../UI/ViewButton";
import Card from "../UI/Card";

const HotDeals = () => {
    const allowedIndices = [11,3,4,5,8,9,10,6,7,12,13,14];
    const filtered= PopularProducts.filter((value) => allowedIndices.includes(value.id));
  return (
      <section>
      <div className="bg-gray-50 max-w-[82.5rem] w-full mx-auto my-12 bg-cover">
        <div className="max-w-[82.5rem] mx-auto pt-[60px]">
          {/* Title and Button */}
          <div className="flex justify-between items-center mb-[60px] px-[0px]">
            <h1 className=" font-semibold text-[2rem] leading-[120%] text-black">
              Hot Deals
            </h1>
            <ViewButton />
          </div>
          
          {/* Product Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
            {filtered.length > 0 ? (
              filtered.map((value, index) => (
                <Card
                  key={value.id}
                  title={value.title}
                  index={index}
                  image={value.image}
                  price={value.price}
                />
              ))
            ) : (
              <p>No hot deals available.</p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HotDeals;