import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Home, Truck } from 'lucide-react';

const FindLabSection = () => {
  // Framer Motion variants for section reveal (fade-up)
  const sectionVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { 
        duration: 0.7, 
        ease: "easeOut",
        staggerChildren: 0.3
      } 
    },
  };

  // Framer Motion variants for individual cards (fade + scale)
  const cardVariants = {
    hidden: { opacity: 0, scale: 0.9, y: 30 },
    visible: { opacity: 1, scale: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
  };

  const Card = ({ title, description, icon: Icon, buttonText, buttonClass, children }) => (
    <motion.div
      className="bg-white rounded-xl shadow-2xl p-8 flex flex-col justify-between 
                 transform transition duration-300 hover:scale-[1.02] hover:shadow-blue-400/50 
                 border border-blue-100"
      variants={cardVariants}
    >
      <div>
        <div className="flex items-center space-x-4 mb-4">
          <Icon size={32} className="text-blue-600" />
          <h3 className="text-2xl font-bold text-gray-900">{title}</h3>
        </div>
        <p className="text-gray-600 mb-6">{description}</p>
        
        {children} {/* Placeholder for image or extra content */}
      </div>

      <button 
        className={`w-full py-3 mt-6 font-semibold rounded-lg transition duration-300 transform 
                    hover:scale-[1.02] hover:shadow-lg ${buttonClass}`}
      >
        {buttonText}
      </button>
    </motion.div>
  );

  return (
    <motion.section
      className="py-16 md:py-24 bg-gradient-to-br from-white to-blue-50"
      initial="hidden"
      whileInView="visible" // Trigger animation on scroll
      viewport={{ once: true, amount: 0.2 }}
      variants={sectionVariants}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        
        {/* Title and Subtitle */}
        <motion.h2 
          className="text-4xl font-extrabold text-gray-900 mb-4"
          variants={cardVariants}
        >
          Find a Lab Near You 📍
        </motion.h2>
        <motion.p 
          className="text-xl text-gray-600 max-w-3xl mx-auto mb-16"
          variants={cardVariants}
        >
          Visit our nearest center or book a home sample collection.
        </motion.p>

        {/* Two-Card Responsive Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          
          {/* 1. Visit a Lab Card */}
          <Card
            title="Visit a Lab"
            description="Locate and navigate to one of our accredited diagnostic centers for quick service."
            icon={MapPin}
            buttonText="Find Nearest Lab"
            buttonClass="bg-blue-600 text-white shadow-blue-500/50 hover:bg-blue-700"
          >
            <div className="w-full h-48 bg-gray-200 rounded-lg overflow-hidden border border-gray-300">
              {/* Simple Map Placeholder Image */}
              <div className="flex items-center justify-center w-full h-full text-gray-500 text-lg">
                
              </div>
            </div>
          </Card>

          {/* 2. Book Home Collection Card */}
          <Card
            title="Book Home Collection"
            description="Enjoy the comfort and convenience of having a phlebotomist collect your sample at home."
            icon={Truck} // Using Truck for delivery/service
            buttonText="Book Now"
            buttonClass="bg-green-500 text-white shadow-green-500/50 hover:bg-green-600"
          >
            <div className="w-full h-48 bg-gray-200 rounded-lg overflow-hidden border border-gray-300 flex items-center justify-center">
               <Home size={64} className="text-gray-500" />
            </div>
          </Card>
        </div>
      </div>
    </motion.section>
  );
};

export default FindLabSection;