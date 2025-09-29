import ViewButton from '../UI/ViewButton';
import { CategoryData } from '../Utils/Data';

const Category = () => {
  return (
    <section>
      <div className="max-w-[82.5rem] mx-auto mt-8 px-4">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl sm:text-[32px] font-semibold">Popular Categories</h1>
          <ViewButton />
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4 sm:gap-6">
          {CategoryData.map((value, index) => (
            <div
              key={index}
              className="flex flex-col items-center border rounded-[0.3125rem] hover:border-SoftPrimary hover:shadow-md transition">
              <img src={value.image} alt={value.title} className="w-[90%] h-[8rem] object-contain mt-4" />
              <p className="mt-3 mb-4 font-medium text-sm sm:text-base">{value.title}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Category;
