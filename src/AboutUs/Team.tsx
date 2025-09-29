import { FaFacebookF, FaTwitter, FaInstagram, FaPinterestP } from "react-icons/fa";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa6";

import person1 from "../assets/images/Person1.jpg";
import person2 from "../assets/images/Person2.png";
import person3 from "../assets/images/Person3.png";
import person4 from "../assets/images/Person4.png";

const teamMembers = [
  { id: 1, name: "Jenny Wilson", role: "Ceo & Founder", image: person1 },
  { id: 2, name: "Jane Cooper", role: "Worker", image: person2 },
  { id: 3, name: "Cody Fisher", role: "Security Guard", image: person3 },
  { id: 4, name: "Robert Fox", role: "Senior Farmer Manager", image: person4 },
];

const Team = () => {
  return (
    <section className="py-16 bg-gray-50">
      {/* Title */}
      <div className="text-center mb-12 px-4">
        <h2 className="text-4xl font-bold">Our Awesome Team</h2>
        <p className="mt-4 text-gray-600 max-w-2xl mx-auto leading-relaxed">
          Pellentesque a ante vulputate leo porttitor luctus sed eget eros. Nulla et
          rhoncus neque. Duis non diam eget est luctus tincidunt a a mi.
        </p>
      </div>

      {/* Team Section with Arrows */}
      <div className="relative max-w-[82.5rem] mx-auto flex items-center">
        {/* Left Arrow */}
        <button className="absolute -left-12 bg-white p-3 rounded-full shadow hover:bg-green-100 transition">
          <FaArrowLeft className="w-5 h-5 text-gray-900" />
        </button>

        {/* Team Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 w-full justify-items-center">
          {teamMembers.map((member) => (
            <div
              key={member.id}
              className="bg-white rounded-2xl shadow hover:shadow-lg overflow-hidden group transition w-[312px]"
            >
              {/* Image */}
              <div className="relative">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-[312px] h-[280px] object-cover"
                />
                {/* Overlay */}
                <div className="absolute inset-0 bg-black/40 flex items-center justify-center gap-3 opacity-0 group-hover:opacity-100 transition">
                  <a
                    href="#"
                    className="bg-white text-gray-800 p-2 rounded-full hover:bg-green-500 hover:text-white transition"
                  >
                    <FaFacebookF className="w-5 h-5" />
                  </a>
                  <a
                    href="#"
                    className="bg-white text-gray-800 p-2 rounded-full hover:bg-green-500 hover:text-white transition"
                  >
                    <FaTwitter className="w-5 h-5" />
                  </a>
                  <a
                    href="#"
                    className="bg-white text-gray-800 p-2 rounded-full hover:bg-green-500 hover:text-white transition"
                  >
                    <FaPinterestP className="w-5 h-5" />
                  </a>
                  <a
                    href="#"
                    className="bg-white text-gray-800 p-2 rounded-full hover:bg-green-500 hover:text-white transition"
                  >
                    <FaInstagram className="w-5 h-5" />
                  </a>
                </div>
              </div>

              {/* Info */}
              <div className="p-6 text-center">
                <h3 className="text-xl font-semibold text-gray-900">{member.name}</h3>
                <p className="text-gray-600">{member.role}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Right Arrow */}
        <button className="absolute -right-12 bg-white p-3 rounded-full shadow hover:bg-green-100 transition">
          <FaArrowRight className="w-5 h-5 text-gray-700" />
        </button>
      </div>
    </section>
  );
};

export default Team;



