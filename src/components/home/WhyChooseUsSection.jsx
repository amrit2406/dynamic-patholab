import React from 'react';
import { motion } from 'framer-motion';
import { 
  Activity,    // High Accuracy
  Users2,      // Expert Team/Community
  Wallet,      // Affordable Pricing
  Smartphone   // Easy Access/Mobile
} from 'lucide-react';

// Define the unique selling points (USPs) data
const uspData = [
  {
    icon: Activity,
    title: 'Highest Accuracy',
    description: 'We partner only with accredited labs to ensure every result is precise and reliable.',
    color: 'red',
  },
  {
    icon: Users2,
    title: 'Expert Support Team',
    description: 'Access a network of certified health professionals available 24/7 to guide you.',
    color: 'yellow',
  },
  {
    icon: Wallet,
    title: 'Affordable Pricing',
    description: 'Transparent, competitive pricing with no hidden fees, making health accessible to all.',
    color: 'green',
  },
  {
    icon: Smartphone,
    title: 'Seamless Mobile Access',
    description: 'Manage your appointments, reports, and history easily via our intuitive mobile platform.',
    color: 'indigo',
  },
];

const WhyChooseUsSection = () => {
  // Framer Motion variants for section reveal
  const sectionVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { 
        duration: 0.7, 
        ease: "easeOut", 
        staggerChildren: 0.15 
      } 
    },
  };

  // Framer Motion variants for individual cards
  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
  };

  // Utility function for color-based Tailwind classes
  const getColorClasses = (color) => {
    switch (color) {
      case 'red': return { bg: 'bg-red-500', text: 'text-red-600', hoverShadow: 'shadow-red-300/50', bgLight: 'bg-red-100' };
      case 'yellow': return { bg: 'bg-yellow-500', text: 'text-yellow-600', hoverShadow: 'shadow-yellow-300/50', bgLight: 'bg-yellow-100' };
      case 'green': return { bg: 'bg-green-500', text: 'text-green-600', hoverShadow: 'shadow-green-300/50', bgLight: 'bg-green-100' };
      case 'indigo': return { bg: 'bg-indigo-500', text: 'text-indigo-600', hoverShadow: 'shadow-indigo-300/50', bgLight: 'bg-indigo-100' };
      default: return { bg: 'bg-blue-500', text: 'text-blue-600', hoverShadow: 'shadow-blue-300/50', bgLight: 'bg-blue-100' };
    }
  };

  return (
    <motion.section
      className="py-16 md:py-24 bg-gradient-to-br from-white to-blue-50"
      initial="hidden"
      whileInView="visible" // Animate when scrolled into view
      viewport={{ once: true, amount: 0.3 }}
      variants={sectionVariants}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.h2 
            className="text-4xl font-extrabold text-gray-900 mb-4"
            variants={cardVariants} 
          >
            Why Choose Us 🤝
          </motion.h2>
          <motion.p 
            className="text-xl text-gray-600 max-w-3xl mx-auto"
            variants={cardVariants} 
          >
            Trusted by thousands for reliable and accurate diagnostics.
          </motion.p>
        </div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
          variants={sectionVariants}
        >
          {uspData.map((usp, index) => {
            const colors = getColorClasses(usp.color);
            return (
              <motion.div
                key={index}
                className={`bg-white rounded-xl shadow-lg p-8 flex flex-col items-center text-center border border-gray-100 
                            transform transition duration-300 ease-in-out cursor-pointer 
                            hover:scale-[1.03] hover:shadow-2xl hover:${colors.hoverShadow}`}
                variants={cardVariants}
                whileHover={{ scale: 1.03, transition: { duration: 0.3 } }} // Framer Motion hover override
              >
                <div className={`p-4 ${colors.bgLight} rounded-full mb-6`}>
                  <usp.icon size={36} className={colors.text} strokeWidth={2} />
                </div>
                <h3 className="text-2xl font-bold text-gray-800 mb-3">{usp.title}</h3>
                <p className="text-gray-600">{usp.description}</p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </motion.section>
  );
};

export default WhyChooseUsSection;