import ViewButton from "../UI/ViewButton";
import { PopularProducts } from "../Utils/Data";
import Card from "../UI/Card";

const Products = () => {
  return (
    <section>
      <div className="max-w-[82.5rem] mx-auto mt-8 px-4">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl sm:text-[32px] font-semibold">
            Popular Products
          </h1>
          <ViewButton />
        </div>
        {/* grid with NO gap */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-0">
          {PopularProducts.slice(0, 10).map((value, index) => (
            <Card
              key={index}
              image={value.image}
              price={value.price}
              title={value.title}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Products;

