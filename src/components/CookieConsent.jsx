import { useState, useEffect } from "react";
import Cookies from "js-cookie";

const CookieConsent = () => {
  const [showBanner, setShowBanner] = useState(false);

  useEffect(() => {
    const consent = Cookies.get("cookie-consent");
    if (!consent) {
      setShowBanner(true);
    }
  }, []);

  const handleAccept = () => {
    Cookies.set("cookie-consent", "accepted", { expires: 365 });
    setShowBanner(false);
  };

  const handleReject = () => {
    Cookies.set("cookie-consent", "rejected", { expires: 365 });
    setShowBanner(false);
  };

  if (!showBanner) {
    return null;
  }

  return (
    <div className="fixed bottom-0 w-full bg-white text-black p-4 shadow-2xl border-t">
      <div className="container mx-auto xl:flex lg:flex md:flex justify-between items-center text-[12px] font-inter">
        <p>
          We use cookies to personalise content and ads, to provide social media
          features and to analyse our traffic. In order to set out your
          preferences, please Click on "{" "}
          <a
            className="text-blue-500 cursor-pointer"
            onClick={() =>
              window.open(
                "https://support.google.com/accounts/answer/61416?hl=en&co=GENIE.Platform%3DAndroid",
                "_blank",
                "noopener,noreferrer"
              )
            }
          >
            Cookie Settings
          </a>
          ". <br></br> Otherwise, if you agree to our use of cookies, please click "Accept
          All Cookies". For more information, please refer to our Cookie{" "}
          <a href="/privacy-policy" className="text-blue-500">
            policy.
          </a>
        </p>
        <div>
          <button
            onClick={handleAccept}
            className="bg-[#3488fe]  hover:bg-[#67da3a] text-white border-2 hover:border-white  font-urbanist py-0.5 px-2 rounded "
          >
            Accept
          </button>
          <button
            onClick={handleReject}
            className=" bg-[#151554]  hover:bg-red-600  text-white  border-2 hover:border-white font-urbanist py-0.5 px-2 rounded"
          >
            Reject
          </button>
        </div>
      </div>
    </div>
  );
};

export default CookieConsent;
