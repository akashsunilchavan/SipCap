import React, { useState, useEffect, useRef } from "react";

// Counter component to animate numbers
const Counter = ({ targetNumber }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let startCount = 0;
    const increment = targetNumber / 100;
    const interval = setInterval(() => {
      startCount += increment;
      setCount(Math.floor(startCount));

      if (startCount >= targetNumber) {
        clearInterval(interval);
        setCount(targetNumber);
      }
    }, 20);

    return () => clearInterval(interval);
  }, [targetNumber]);

  return <span>{count}</span>;
};

const AutoCountView = () => {
  const [startCounting, setStartCounting] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStartCounting(true);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  return (
    <div ref={sectionRef} className="px-4 py-12 font-sans text-center text-black xl:px-14 lg:px-14">
      <div className="flex-col items-center justify-around space-y-10 xl:flex lg:flex md:flex md:flex-row md:space-y-0 font-rajdhani">
        <div data-aos="fade-down" className="flex justify-center w-full md:w-1/3 font-urbanist">
          <div>
            <h1 className="text-5xl md:text-6xl font-bold text-[#01012F]">
              {startCounting && <Counter targetNumber={72} />}<span className="text-3xl">.5%</span>
            </h1>
            <h2 className="mt-2 text-xl font-semibold text-gray-700 md:text-2xl">
              of invoices are paid late
            </h2>
            <p className="max-w-xs mx-auto mt-1 text-gray-500 font-Schibsted-Grotesk">
              We advance up to 95% of your invoice value upfront, so you don’t have to wait.
            </p>
          </div>
        </div>

        <div data-aos="fade-up" className="flex justify-center w-full md:w-1/3 font-urbanist">
          <div>
            <h1 className="text-5xl md:text-6xl  font-bold text-[#01012F]">
              {startCounting && <Counter targetNumber={57} />}<span className="text-3xl"> days</span>
            </h1>
            <h2 className="mt-2 text-xl font-semibold text-gray-700 md:text-2xl font-Schibsted-Grotesk">
              Average days until receipt of payment.
            </h2>
            <p className="max-w-xs mx-auto mt-1 text-gray-500">
              Stay cash-flow positive while your customers take their time.
            </p>
          </div>
        </div>

        <div data-aos="fade-down" className="flex justify-center w-full md:w-1/3 font-urbanist">
          <div>
            <h1 className="text-5xl md:text-6xl font-bold text-[#01012F]">
              {startCounting && <Counter targetNumber={82} />}<span className="text-3xl">%</span>
            </h1>
            <h2 className="mt-2 text-xl font-semibold text-gray-700 font-Schibsted-Grotesk md:text-2xl">
              of SMEs fail due to poor cash flow
            </h2>
            <p className="max-w-xs mx-auto mt-1 text-gray-500">
              Our financing helps you pay suppliers on time and offer flexible terms to buyers.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AutoCountView;
