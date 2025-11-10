import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react'; // For the button icon

const CallToActionSection = () => {
  // Framer Motion variants for section reveal
  const sectionVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { 
        duration: 0.8, 
        ease: "easeOut",
        staggerChildren: 0.2 // Stagger title, subtitle, buttons
      } 
    },
  };

  // Framer Motion variants for individual text/button elements
  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
  };

  return (
    <motion.section
      className="py-16 md:py-24 bg-gradient-to-r from-blue-600 to-indigo-700 text-white"
      initial="hidden"
      whileInView="visible" // Animate when scrolled into view
      viewport={{ once: true, amount: 0.3 }} // Trigger once when 30% visible
      variants={sectionVariants}
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Heading */}
        <motion.h2 
          className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight mb-6"
          variants={itemVariants}
        >
          Ready to Get Tested? 🚀
        </motion.h2>
        
        {/* Subheading */}
        <motion.p 
          className="text-lg sm:text-xl text-blue-100 mb-10 max-w-2xl mx-auto"
          variants={itemVariants}
        >
          Join thousands of users getting fast, accurate, and reliable results from our accredited labs.
        </motion.p>
        
        {/* CTA Buttons */}
        <motion.div 
          className="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-4"
          variants={itemVariants}
        >
          <button 
            className="px-8 py-4 bg-white text-blue-700 font-bold rounded-lg shadow-lg 
                       hover:bg-blue-50 hover:scale-105 transition duration-300 transform 
                       flex items-center justify-center space-x-2 text-lg"
          >
            <span>Book a Test Now</span>
            <ArrowRight className="h-5 w-5 ml-2" />
          </button>
          
          <button 
            className="px-8 py-4 border-2 border-white text-white font-semibold rounded-lg shadow-md 
                       hover:bg-white hover:text-blue-700 hover:scale-105 transition duration-300 transform 
                       flex items-center justify-center space-x-2 text-lg"
          >
            Learn More
          </button>
        </motion.div>
      </div>
    </motion.section>
  );
};

export default CallToActionSection;