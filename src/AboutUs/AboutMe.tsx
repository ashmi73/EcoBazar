import aboutMe from "../assets/images/AboutMe.jpg";

const AboutMe = () => {
 return (
    <section className="flex flex-col md:flex-row items-center justify-between rounded-xl p-6 max-w-6xl mx-auto">
      {/* Left Content */}
      <div className="md:w-1/2 space-y-4">
        <h2 className="text-3xl md:text-4xl font-poppins600">
          100% Trusted <br /> Organic Food Store
        </h2>
        <p className="text-gray-600 leading-relaxed font-poppins400">
          Morbi porttitor ligula in nunc varius sagittis. Proin dui nisi, laoreet ut
          tempor ac, cursus vitae eros. Cras quis ultricies elit. Proin ac lectus arcu.
          Maecenas aliquet vel tellus at accumsan. Donec a eros non massa vulputate
          ornare. Vivamus ornare commodo ante, at commodo felis congue vitae.
        </p>
      </div>

      {/* Right Image */}
      <div className="md:w-1/2 mt-6 md:mt-0 flex justify-center">
        <img
          src={aboutMe}
          alt="Farmer holding basket of vegetables"
          className="rounded-lg object-cover"
        />
      </div>
    </section>
  );
};

export default AboutMe