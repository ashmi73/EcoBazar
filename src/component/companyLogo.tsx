import { CompanyLogo as CompanyLogoData } from "../Utils/Data";

const CompanyLogo = () => {
  return (
    <section className="py-6">
      <div className="max-w-[1200px] mx-auto">
        <div className="flex items-center justify-center gap-12">
          {CompanyLogoData.map((value, index) => (
            <div
              key={index}
              className="flex items-center after:ml-12 after:h-6 after:w-px after:bg-gray-200 last:after:hidden"
            >
              <img src={value.image} className="h-8 w-auto object-contain" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CompanyLogo;




