import Delivered from "../assets/images/Delivered.png";
import { CheckCircle } from "lucide-react";
const Deliver = () => {
  return (
   <section className="flex flex-col-reverse md:flex-row items-center gap-8 py-12 bg-white max-w-7xl mx-auto px-6">
        {/* Left Content */}
        <div className="md:w-1/2 space-y-6">
          <h2 className="text-3xl md:text-4xl font-bold">
            We Delivered, You <br /> Enjoy Your Order.
          </h2>
          <p className="text-gray-600 leading-relaxed">
            Ut suscipit egestas suscipit. Sed posuere pellentesque nunc,
            ultrices consectetur velit dapibus eu. Mauris sollicitudin dignissim
            diam, ac mattis eros accumsan rhoncus.
          </p>

          <ul className="space-y-2 text-gray-700">
            <li className="flex items-center gap-2">
              <CheckCircle className="text-green-600" /> Sed in metus
              pellentesque.
            </li>
            <li className="flex items-center gap-2">
              <CheckCircle className="text-green-600" /> Fusce et ex commodo,
              aliquam nulla efficitur, tempus lorem.
            </li>
            <li className="flex items-center gap-2">
              <CheckCircle className="text-green-600" /> Maecenas ut nunc
              fringilla erat varius.
            </li>
          </ul>

          <button className="bg-green-600 text-white px-6 py-3 rounded-lg font-medium shadow-md hover:bg-green-700 transition">
            Shop Now →
          </button>
        </div>

        {/* Right Image */}
        <div className="md:w-1/2 flex justify-center">
          <img
            src={Delivered}
            alt="Delivery man with box"
            className="rounded-lg object-cover"
          />
        </div>
    </section>
  )
}

export default Deliver