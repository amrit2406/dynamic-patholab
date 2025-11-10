import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, MapPin, FlaskConical } from 'lucide-react';

// Sample data for location/pincode dropdown
const locations = [
  { value: 'all', label: 'All Cities' },
  { value: 'mumbai', label: 'Mumbai' },
  { value: 'delhi', label: 'Delhi' },
  { value: 'bangalore', label: 'Bangalore' },
  { value: 'pune', label: 'Pune' },
];

const TestSearchSection = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [location, setLocation] = useState('all');

  // Framer Motion variants for section reveal
  const sectionVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { 
        duration: 0.7, 
        ease: "easeOut",
        staggerChildren: 0.2 // Stagger content elements
      } 
    },
  };

  // Framer Motion variants for individual elements
  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Searching for:', searchTerm, 'in', location);
    // Add your actual search logic here (e.g., API call)
    alert(`Searching for '${searchTerm}' in ${location}!`);
  };

  return (
    <motion.section
      className="py-12 md:py-16 bg-gradient-to-br from-blue-50 to-white border-t border-b border-blue-100"
      initial="hidden"
      whileInView="visible" // Animate when scrolled into view
      viewport={{ once: true, amount: 0.1 }}
      variants={sectionVariants}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Heading */}
        <motion.div 
          className="text-center mb-10"
          variants={itemVariants}
        >
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-2">
            Find the Right Test for You 🔬
          </h2>
          <p className="text-lg text-gray-600">
            Quickly locate diagnostic tests and packages available near your location.
          </p>
        </motion.div>

        {/* Search Form Container */}
        <motion.form
          onSubmit={handleSubmit}
          className="bg-white p-6 sm:p-8 rounded-xl shadow-2xl border border-gray-100 max-w-4xl mx-auto"
          variants={itemVariants}
        >
          <div className="flex flex-col lg:flex-row gap-4 items-stretch">
            
            {/* 1. Test Search Input */}
            <div className="relative flex-grow">
              <FlaskConical className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search for a test or package…"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500 transition duration-150 shadow-inner text-gray-700"
                aria-label="Search Test Name"
              />
            </div>

            {/* 2. Location Dropdown */}
            <div className="relative lg:w-1/4 min-w-[150px]">
              <MapPin className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400 pointer-events-none" />
              <select
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="w-full appearance-none pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500 transition duration-150 shadow-inner text-gray-700 bg-white"
                aria-label="Select Location"
              >
                {locations.map((loc) => (
                  <option key={loc.value} value={loc.value}>
                    {loc.label}
                  </option>
                ))}
              </select>
            </div>

            {/* 3. Search Button */}
            <motion.button
              type="submit"
              className="px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg shadow-md transition duration-300 
                         flex items-center justify-center space-x-2 text-lg lg:w-auto lg:flex-none"
              whileHover={{ scale: 1.05, backgroundColor: '#1d4ed8', boxShadow: '0 10px 15px -3px rgba(37, 99, 235, 0.5)' }} // Tailwind blue-700 color and enhanced shadow
              whileTap={{ scale: 0.98 }}
            >
              <Search className="h-5 w-5" />
              <span>Search</span>
            </motion.button>
          </div>
        </motion.form>
      </div>
    </motion.section>
  );
};

export default TestSearchSection;