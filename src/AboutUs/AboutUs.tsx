import Farmer from "../assets/images/AboutUs.png";
import Organic from "../assets/icons/Organic.png";
import Service from "../assets/icons/customer-service.png";
import Feedback from "../assets/icons/Feedback.png";
import Payment from "../assets/icons/payment.png";
import Shipping from "../assets/icons/free-shipping.png";
import Money from "../assets/icons/money-back.png";

const AboutUs = () => {
  return (
    <section
      className="relative flex items-center bg-cover bg-left bg-BG"
    >
      {/* LEFT Side - Farmer Image */}
      <div className="flex-shrink-0 ml-[80px]">
        <img
          src={Farmer}
          alt="Farmer"
          className="h-[685px] w-[745px] object-cover "
        />
      </div>

      {/* RIGHT Side Content */}
      <div className="w-full lg:w-1/2 pl-8 pr-12 space-y-6">
        <h2 className="text-5xl font-bold text-gray-900 leading-tight">
          100% Trusted <br /> Organic Food Store
        </h2>
        <p className="mt-4 text-gray-600 leading-relaxed">
          Pellentesque a ante vulputate leo porttitor luctus sed eget eros.
          Nulla et <br/> rhoncus neque. Duis non diam eget est luctus tincidunt a a
          mi. Nulla eu <br/>eros consequat tortor tincidunt feugiat.
        </p>

        {/* Features Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-6 gap-x-8 mt-6">
          <div className="flex items-center gap-4">
            <div className="w-[72px] h-[72px] rounded-full bg-green-100 flex items-center justify-center">
              <img src={Organic} alt="Organic" className="w-8 h-8" />
            </div>
            <span>
              <strong>100% Organic food</strong>
              <br /> Healthy & Fresh
            </span>
          </div>

          <div className="flex items-center gap-4">
            <div className="w-[72px] h-[72px] rounded-full bg-green-100 flex items-center justify-center">
              <img src={Service} alt="Service" className="w-8 h-8" />
            </div>
            <span>
              <strong>Great Support 24/7</strong>
              <br /> Instant Contact
            </span>
          </div>

          <div className="flex items-center gap-4">
            <div className="w-[72px] h-[72px] rounded-full bg-green-100 flex items-center justify-center">
              <img src={Feedback} alt="Feedback" className="w-8 h-8" />
            </div>
            <span>
              <strong>Customer Feedback</strong>
              <br /> Happy customers
            </span>
          </div>

          <div className="flex items-center gap-4">
            <div className="w-[72px] h-[72px] rounded-full bg-green-100 flex items-center justify-center">
              <img src={Payment} alt="Payment" className="w-8 h-8" />
            </div>
            <span>
              <strong>100% Secure Payment</strong>
              <br /> Money safe
            </span>
          </div>

          <div className="flex items-center gap-4">
            <div className="w-[72px] h-[72px] rounded-full bg-green-100 flex items-center justify-center">
              <img src={Shipping} alt="Shipping" className="w-8 h-8" />
            </div>
            <span>
              <strong>Free Shipping</strong>
              <br /> Discount included
            </span>
          </div>

          <div className="flex items-center gap-4">
            <div className="w-[72px] h-[72px] rounded-full bg-green-100 flex items-center justify-center">
              <img src={Money} alt="Money" className="w-8 h-8" />
            </div>
            <span>
              <strong>100% Organic Food</strong>
              <br /> Healthy & Fresh
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutUs;




