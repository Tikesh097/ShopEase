import heroImg from "../../assets/rabbit-hero.webp";
import { Link } from "react-router-dom";

const Hero = () => {
  return (
    <section className="relative">
      <img
        src={heroImg}
        alt="Rabbit"
        className="w-full h-[400px] md:h-[600px] lg:h-[750px] object-cover"
      />
      <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
        <div className="text-center text-white px-6 py-10 md:py-20 animate-fade-slide-up">
          <h1 className="text-4xl md:text-9xl font-extrabold tracking-tight uppercase mb-6 drop-shadow-lg">
            Vacation <br /> Ready
          </h1>
          <p className="text-base md:text-xl tracking-wide mb-8 max-w-xl mx-auto text-white/90">
            Explore vacation-ready outfits with fast worldwide shipping.
          </p>
          <Link
            to="/collections/all" 
            className="bg-white text-gray-950 px-6 py-2 rounded-sm text-lg"
          >
            Shop Now
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Hero;
