// components/WhatsAppButton.js

import { useState } from 'react';

const WhatsAppButton = () => {
  const [isOpen, setIsOpen] = useState(false);

  const contacts = [
    {
      
      image: '/',
      whatsappLink: ''
    },
    
  ];

  return (
    <div className="fixed z-50 bottom-4 right-4">
      {isOpen && (
        <div className="absolute right-0 p-4 mb-2 bg-white rounded-lg shadow-lg w-80 bottom-16">
          <div className="flex items-center justify-between pb-2 mb-2 border-b ">
            <div className="flex items-center align-middle">
              <img src="/logo.png" href='/' alt="OSG International" className="h-16 mt-2 mb-2 w-44 align-center " /> {/* Update with the actual path */}
            </div>
            <button onClick={() => setIsOpen(false)} className="text-gray-500" >
              &times;
            </button>
          </div>
          {contacts.map((contact, index) => (
            <div key={index} className="flex items-center p-2 cursor-pointer hover:bg-gray-100"
                 onClick={() => window.open(contact.whatsappLink, '_blank')}>
              <img src={contact.image} alt={contact.name} className="w-10 h-10 mr-3 rounded-full" />
              <div>
                <div className="font-bold">{contact.name}</div>
                <div className="text-green-500">Business Consultant</div>
                <div className="text-sm text-gray-400">online <span className="text-green-500">●</span></div>
              </div>
            </div>
          ))}
        </div>
      )}
      <button 
        onClick={() => setIsOpen(!isOpen)} 
        className="p-4 text-white bg-green-500 rounded-full shadow-lg focus:outline-none animate-pulsate"
      >
        <img src="/whatsapp-logo.png" alt="WhatsApp" className="w-12 h-12" /> 
      </button>
    </div>
  );
};

export default WhatsAppButton;
