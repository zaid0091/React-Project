import FashionModel from "../assets/FashionModel.png";
import { Link } from "react-router-dom";

function Hero() {
  return (
    <section className="relative pt-24 sm:pt-28 lg:pt-32 min-h-screen w-full">

      {/* background image */}
      <img
        src={FashionModel}
        alt="Fashion Model"
        className="absolute inset-0 w-full h-full object-cover object-top sm:object-center"
      />

      {/* content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 h-full flex items-center">
        <div className="max-w-xl text-black">

          <h1 className="text-3xl sm:text-4xl lg:text-6xl font-extrabold leading-tight">
            FIND CLOTHES <br />
            THAT MATCHES <br />
            YOUR STYLE
          </h1>

          <p className="mt-4 sm:mt-6 text-sm sm:text-base text-gray-800">
            Browse through our diverse range of meticulously crafted garments,
            designed to bring out your individuality and cater to your sense of style.
          </p>

          <Link to="/products" className="mt-16 sm:mt-8 bg-black text-white px-6 sm:px-8 py-2.5 sm:py-3 rounded-full font-medium hover:bg-transparent hover:text-black hover:border">
            Shop Now
          </Link>
          
          

          {/* stats */}
          <div className="mt-10 sm:mt-12 grid grid-cols-1 sm:grid-cols-3 gap-6 text-black">
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold">200+</h2>
              <p className="mt-2 text-sm">International Brands</p>
            </div>
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold">2,000+</h2>
              <p className="mt-2 text-sm">High-Quality Products</p>
            </div>
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold">30,000+</h2>
              <p className="mt-2 text-sm">Happy Customers</p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

export default Hero;
