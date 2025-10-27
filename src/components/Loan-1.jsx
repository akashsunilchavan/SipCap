import React from 'react';
import { useRouter } from 'next/router'; // 1. Import router

const LoanOptions = () => {
  const router = useRouter(); // 2. Init router

  return (
    <div className="max-w-4xl p-6 mx-auto mt-32 bg-white">
      <div className="mb-8 text-center">
        <h1 className="mb-2 text-2xl font-bold">Instant online approval.</h1>
        <p className="text-gray-600">Completing this application will not affect your credit score.</p>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        <div className="p-6 border border-gray-200 rounded-lg">
          <h2 className="mb-2 text-xl font-bold">Fix and Flip</h2>
          <p className="mb-4 text-gray-600">
            Short term loans for purchase/refi and rehab. From 9.50%
          </p>
          <button
            onClick={() => router.push("/loan")} 
            className="w-full px-4 py-2 text-white bg-blue-600 rounded-md hover:bg-blue-700"
          >
            APPLY NOW
          </button>
        </div>

        <div className="flex flex-col p-6 border border-gray-200 rounded-lg">
          <h2 className="mb-2 text-xl font-bold">30 year loans</h2>
          <p className="mb-4 text-gray-600">
            for stabilized properties. Buy or refi. From 6.125%
          </p>
          <div className="mt-auto">
            <button className="w-full px-4 py-2 text-white bg-blue-600 rounded-md hover:bg-blue-700">
              APPLY NOW
            </button>
          </div>
        </div>

        {/* Ground Up Card */}
        <div className="p-6 border border-gray-200 rounded-lg">
          <h2 className="mb-2 text-xl font-bold">Ground Up</h2>
          <p className="mb-4 text-gray-600">
            Construction financing for real estate builders. Rates from 9.75%
          </p>
          <button className="w-full px-4 py-2 text-white bg-blue-600 rounded-md hover:bg-blue-700">
            APPLY NOW
          </button>
        </div>
      </div>

      <div className="mt-6 text-center">
        <span className="inline-block px-3 py-1 text-gray-600 bg-gray-100 rounded-full">
          FOR RENT
        </span>
      </div>
    </div>
  );
};

export default LoanOptions;
