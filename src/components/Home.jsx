import React, { useState, useEffect } from "react";
import "animate.css";

const HomePage = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [direction, setDirection] = useState("right");
  const [animating, setAnimating] = useState(false);
const countries = [
  "nz", "za", "ae", "se", "us", "hk"
];
  const slides = [
    {
      id: 1,
      backgroundImage: "about_1.jpg",
      title: "Global Trade, Simplified",
      description:
        "Your trusted trade finance partner for customized cash flow solutions that drive business success.",
      buttonText: "Apply Now",
      buttonLink: "/business-application",
    },
    {
      id: 2,
      backgroundImage: "about_2.jpg",
      title: "Unlock Your Business Potential",
      description:
        "Innovative financing solutions designed to help your business scale and thrive in competitive markets.",
      buttonText: "Learn More",
      buttonLink: "/services",
    },
    {
      id: 3,
      backgroundImage: "about_4.png",
      title: "Expert Financial Guidance",
      description:
        "Partner with industry experts to navigate complex financial challenges and achieve your goals.",
      buttonText: "Get Started",
      buttonLink: "/contact",
    },
  ];

  const products = [
    {
      title: "Dry fruits-Figs",
      image: "dry.jpg",
      description:
        "Figs are the fruit of the ficus tree, which is part of the mulberry family. Figs have a unique, sweet taste, soft and chewy texture.",
    },
    {
      title: "Handicrafts",
      image: "Handicrafts2.jpg",
      description:
        "We create quality products out of Bamboo tree, Palm tree and Coconut tree which are both functional and decorative in nature.",
    },
    {
      title: "Fresh fruits-Bananas",
      image: "veg-1.jpg",
      description:
        "Having a banana at breakfast every day adds a nutrient to your body to support normal heart function.",
    },
  ];

  const features = [
    {
      id: "01",
      title: "Get Buyers for Your Food Products",
      description:
        "No matter the type of food or spice you plan on exporting, we will ensure that you get genuine buyers for your products who meet your expectations.",
    },
    {
      id: "02",
      title: "Best quality food trading services",
      description:
        "Our stringent policies make sure that food handling and trading is in accordance with international quality standards.",
    },
    {
      id: "03",
      title: "Global Presence",
      description:
        "Even if you are planning to export across multiple continents, we’ve got you covered. Our global presence ensures smooth trade everywhere.",
    },
    {
      id: "04",
      title: "Market Analysis & Up-to-date Market Information",
      description:
        "Our thorough and regular analysis and research let us update our database with up-to-date information on the market and allows us to stay on top of every update.",
    },
    {
      id: "05",
      title: "Reliable & Trusted Services",
      description:
        "Trust is a pillar of our services. Our transparent and reliable operations ensure that you feel at ease with our services.",
    },
    {
      id: "06",
      title: "Save your time & cost for searching markets",
      description:
        "Understanding and researching the market by yourself can be expensive and time-consuming. We make it easier and faster for you.",
    },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      handleNextSlide(true);
    }, 9000);
    return () => clearInterval(interval);
  }, [currentSlide]);

  const handleNextSlide = (auto = false) => {
    if (animating) return;
    setAnimating(true);
    setDirection("right");
    setCurrentSlide((prev) => (prev + 1) % slides.length);
    setTimeout(() => setAnimating(false), 1000); // match animation duration
  };

  const handlePrevSlide = () => {
    if (animating) return;
    setAnimating(true);
    setDirection("left");
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
    setTimeout(() => setAnimating(false), 1000);
  };

  const goToSlide = (index) => {
    if (animating || index === currentSlide) return;
    setDirection(index > currentSlide ? "right" : "left");
    setAnimating(true);
    setCurrentSlide(index);
    setTimeout(() => setAnimating(false), 1000);
  };

  return (
    <>
      <div className="relative font-sans overflow-hidden">
        <div className="relative xl:h-[100vh] lg:h-[100vh] h-[60vh] overflow-hidden">
          {slides.map((slide, index) => (
            <div
              key={slide.id}
              className={`absolute inset-0 transition-all duration-[1200ms] ease-in-out bg-cover bg-center ${
                index === currentSlide ? "opacity-100 z-10" : "opacity-0 z-0"
              }`}
              style={{
                backgroundImage: `url(${slide.backgroundImage})`,
                transform:
                  index === currentSlide
                    ? "translateX(0)"
                    : direction === "right"
                    ? "translateX(20px)"
                    : "translateX(-20px)",
              }}
            >
              <div className="absolute inset-0 bg-[#0a0a0a]/70 flex flex-col items-center justify-center text-white text-center px-4">
                <div
                  className={`animate__animated ${
                    direction === "right"
                      ? "animate__fadeInRight"
                      : "animate__fadeInLeft"
                  }`}
                  style={{
                    animationDuration: "1.2s",
                    maxWidth: "850px",
                  }}
                >
                  <h1 className="mt-32 mb-4 text-2xl font-bold md:text-5xl font-Red-Hat-Display">
                    {slide.title}
                  </h1>
                  <p className="text-[#D4D2D8] text-xl font-medium">
                    {slide.description}
                  </p>
                  <div className="mt-8">
                    <button
                      onClick={() => (window.location.href = slide.buttonLink)}
                      className="group relative flex items-center ml-80 justify-between px-6 py-3 rounded-full 
               bg-gradient-to-b from-sky-400 to-blue-700 text-white font-semibold text-base 
               shadow-md border border-white transition-all duration-500 hover:shadow-lg
               hover:bg-gradient-to-t"
                    >
                      <span className="pr-4">Read More</span>
                      <span className="flex items-center justify-center w-6 h-6 bg-[#001A2E] rounded-full transition-all duration-300 group-hover:bg-[#002b4d]">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.5"
                          className="w-5 h-5 text-white"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M5 12h14M13 5l7 7-7 7"
                          />
                        </svg>
                      </span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="absolute bottom-6 left-0 right-0 flex justify-between items-center px-6 z-20">
          <div className="flex justify-center w-full">
            <div className="flex space-x-3">
              {slides.map((_, index) => (
                <button
                  key={index}
                  onClick={() => goToSlide(index)}
                  className={`w-3.5 h-3.5 rounded-full transition-all duration-300 ${
                    index === currentSlide ? "bg-white" : "bg-white/50"
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Arrows Right Side */}
          <div className="flex space-x-4 absolute right-6 bottom-0">
            <button
              onClick={handlePrevSlide}
              className="bg-white/30 hover:bg-blue-500 text-white p-4 rounded-full transition-all duration-300"
              aria-label="Previous slide"
            >
              <svg
                className="w-7 h-7"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2.8}
                  d="M15 19l-7-7 7-7"
                />
              </svg>
            </button>

            <button
              onClick={handleNextSlide}
              className="bg-white/30 hover:bg-blue-500 text-white p-4 rounded-full transition-all duration-300"
              aria-label="Next slide"
            >
              <svg
                className="w-7 h-7"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2.8}
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </button>
          </div>
        </div>
      </div>

      <section className="bg-white py-14 px-4 ">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-center text-center md:text-left gap-8">
          {/* Left-side Logo */}

          {/* Main Content */}
          <div className="flex flex-col items-center md:items-center ">
            {/* Leaf Icon */}
            <img src="leaf.png" alt="Leaf Icon" className="w-10 h-10 mb-4" />

            {/* Title */}
            <h2 className="text-3xl  md:text-4xl font-semibold text-gray-800 mb-3">
              Pisum - Global Food Importers & Exporters
            </h2>

            {/* Green underline */}
            <div className=" bg-green-500 mb-6"></div>

            {/* Paragraph */}
            <p className="text-gray-600 text-lg  py-6  ">
              As the ‘land of spices’, India exports tons of various kinds of
              food. In fact, food export from India is a major source of
              revenue. To help your products reach to even the farthest corners
              of the world, Pisum Foods offers you various types of food export
              as well as spices export from India. Being among the leading food
              export companies in India, we ensure our services conform to
              international quality standards.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-[#F3F9E8] py-20 px-6 md:px-16">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-[60px] md:text-[100px] font-bold text-gray-200 text-center mb-4 leading-none">
            WHY CHOOSE US ?
          </h2>

          <div className="grid md:grid-cols-2 gap-x-14 gap-y-10 mt-8">
            {features.map((feature) => (
              <div key={feature.id} className="flex items-start space-x-5">
                <div className="flex-shrink-0">
                  <div className="bg-[#D8F35E] text-[#6E7800] font-bold text-lg rounded-full w-14 h-14 flex items-center justify-center relative shadow-md">
                    {feature.id}
                  </div>
                </div>
                <div>
                  <h3 className="text-lg font-semibold mb-2 text-gray-800">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600 text-base leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section
        className="relative px-10 bg-cover bg-center bg-fixed py-14"
        style={{
          backgroundImage: "url('ship-container.png')",
        }}
      >
        {/* Dark overlay */}
        <div className="absolute inset-0  bg-black/50"></div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 text-center">
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-12">
            Our Product
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
            {products.map((product, index) => (
              <div
                key={index}
                className="bg-white rounded-lg shadow-lg overflow-hidden transform hover:scale-105 transition duration-500"
              >
                <div className="relative">
                  <img
                    src={product.image}
                    alt={product.title}
                    className="w-full h-56 object-cover"
                  />
                  <div className="absolute left-1/2 bottom-0 transform -translate-x-1/2 translate-y-1/2">
                    <button className="bg-green-600 hover:bg-green-700 text-white font-semibold rounded-full px-6 py-3 shadow-md text-sm">
                      More +
                    </button>
                  </div>
                </div>

                <div className="pt-10 pb-8 px-6">
                  <h3 className="text-2xl font-bold mb-3">{product.title}</h3>
                  <p className="text-gray-600 text-base">
                    {product.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative py-16  bg-center bg-no-repeat flex justify-center items-center">
        {/* Overlay */}
        <div className="absolute inset-0 "></div>

        {/* Content Box */}
        <div className="relative z-10 max-w-6xl mx-auto bg-gradient-to-r from-green-400 via-teal-500 to-blue-500 backdrop-blur-md rounded-3xl shadow-xl px-10 py-12 text-white text-center border border-white/20">
          <h2 className="text-4xl md:text-5xl font-extrabold mb-4">
            Ready to Elevate Your Business?
          </h2>
          <p className="text-lg md:text-xl mb-8 text-gray-100">
            Explore our extensive range of quality products today and discover
            how aaaensa global llp can meet your business needs. Contact us to
            place an order or learn more about our offerings.
          </p>

          {/* Button */}
          <div className="flex flex-col sm:flex-row justify-center items-center gap-8">
            <button className="bg-white text-blue-700 hover:bg-gray-100 font-semibold px-8 py-3 rounded-lg shadow-md transition-all duration-300">
              Join Us Now
            </button>
          </div>
        </div>
      </section>
        <div className="w-full flex flex-col items-center bg-white py-10">
      {/* Export Section */}
      <div className="w-full max-w-6xl px-4">
        {/* Heading + Flags Row */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-10">
          <h2 className="text-[32px] font-semibold text-[#3BA26B] leading-snug mb-6 md:mb-0">
            We have exported to  over 20+ <br></br> countries.
          </h2>

          {/* Flags Row */}
          <div className="flex flex-wrap gap-8   md:justify-end">
            {countries.map((code, index) => (
              <img
                key={index}
                src={`https://flagcdn.com/w80/${code}.png`}
                alt={code}
                className="w-14 h-9  border border-gray-200 shadow-sm object-cover ml-6"
              />
            ))}
          </div>
        </div>

        {/* View More Button */}
        <div className="flex justify-center">
          <button className="border border-gray-400 rounded-md px-8 py-2 text-gray-600 font-medium tracking-wide hover:bg-gray-100 transition">
            View More
          </button>
        </div>
      </div>

      {/* Product Quotation Section */}
      <div className="w-full bg-[#1f4b3f] mt-12 py-10 flex justify-center rounded-[12px]">
        <div className="w-full max-w-6xl flex flex-col md:flex-row justify-between items-center px-6">
          <div className="text-white mb-4 md:mb-0">
            <p className="text-[22px] font-medium mb-1">Need</p>
            <h3 className="text-[36px] font-bold leading-tight">
              Product Quotation?
            </h3>
          </div>
          <button className="bg-[#2d5bbf] hover:bg-[#22489a] text-white font-semibold tracking-widest px-10 py-4 rounded-md">
            CONTACT US
          </button>
        </div>
      </div>
    </div>
    </>
  );
};

export default HomePage;
