import { PopularProducts } from "../Utils/Data";
import Card from "../UI/Card";
import ViewButton from "../UI/ViewButton";


const FeaturedProducts = () => {
  return (
    <>
      <section className="flex justify-center my-[3.75rem]">
        <div className="w-[82.5rem] h-[24.8125rem]">
          <div className="w-full h-[2.375rem] flex justify-between items-center">
            <h1 className="font-semibold text-3xl">Featured Products</h1>
            <ViewButton />
          </div>
          <div className=" grid  grid-cols-5 gap-4 mt-8">
            {
              PopularProducts.slice(0, 5).map((value, index) => (
                <Card title={value.title} index={index} image={value.image} price={value.price} />
              ))
            }
          </div>
        </div>
      </section>
    </>
  )
}

export default FeaturedProducts