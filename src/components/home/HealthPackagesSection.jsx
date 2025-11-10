import React from 'react';
import { motion } from 'framer-motion';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Navigation, Autoplay } from 'swiper/modules';
import { CheckCircle } from 'lucide-react'; // Using CheckCircle for features

// Sample Health Packages Data
const healthPackagesData = [
  {
    name: 'Full Body Checkup',
    description: 'A comprehensive assessment covering vital organs, blood parameters, and general health markers.',
    price: '₹2499',
    originalPrice: '₹3499',
    discount: '28% OFF',
    features: ['Liver Function', 'Kidney Function', 'Blood Sugar', 'Thyroid Profile'],
  },
  {
    name: 'Cardiac Health Package',
    description: 'Focused tests to evaluate heart health, cholesterol levels, and risk factors for cardiovascular diseases.',
    price: '₹1999',
    originalPrice: '₹2499',
    discount: '20% OFF',
    features: ['Lipid Profile', 'ECG', 'Hs-CRP', 'Blood Pressure'],
  },
  {
    name: 'Diabetic Care Package',
    description: 'Essential tests for monitoring and managing diabetes, including HbA1c and glucose levels.',
    price: '₹1299',
    originalPrice: '₹1699',
    discount: '23% OFF',
    features: ['HbA1c', 'Fasting Glucose', 'Post-meal Glucose', 'Urine Microalbumin'],
  },
  {
    name: 'Thyroid Health Package',
    description: 'Complete assessment of thyroid gland function with TSH, T3, and T4 tests.',
    price: '₹999',
    originalPrice: '₹1199',
    discount: '17% OFF',
    features: ['TSH', 'Free T3', 'Free T4', 'Thyroid Antibodies'],
  },
  {
    name: 'Women’s Health Profile',
    description: 'Tailored tests addressing key health concerns for women, including hormonal and nutritional markers.',
    price: '₹2999',
    originalPrice: '₹3999',
    discount: '25% OFF',
    features: ['Hormone Profile', 'Iron Studies', 'Vitamin D', 'Calcium'],
  },
];

const HealthPackagesSection = () => {
  // Framer Motion variants for section reveal
  const sectionVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { 
        duration: 0.8, 
        ease: "easeOut"
      } 
    },
  };

  return (
    <motion.section
      className="py-16 md:py-24 bg-gradient-to-br from-white to-blue-50"
      initial="hidden"
      whileInView="visible" // Animate when scrolled into view
      viewport={{ once: true, amount: 0.2 }} // Trigger once when 20% visible
      variants={sectionVariants}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-extrabold text-gray-900 mb-2">
            Popular Health Checkup Packages 📦
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Comprehensive care made affordable for everyone.
          </p>
        </div>

        {/* Swiper Carousel Implementation */}
        <div className="relative">
          <Swiper
            modules={[Pagination, Navigation, Autoplay]}
            spaceBetween={30}
            slidesPerView={1}
            loop={true}
            // Responsive breakpoints
            breakpoints={{
              640: { // tablet
                slidesPerView: 2,
                spaceBetween: 20,
              },
              1024: { // desktop
                slidesPerView: 3,
                spaceBetween: 30,
              },
            }}
            pagination={{ clickable: true }}
            navigation={true}
            autoplay={{
                delay: 4000,
                disableOnInteraction: false,
            }}
            className="health-packages-swiper pb-16" // Add padding-bottom for pagination dots
          >
            {healthPackagesData.map((pkg, index) => (
              <SwiperSlide key={index}>
                {/* Package Card UI */}
                <motion.div
                  className="bg-white rounded-xl shadow-xl p-8 h-full flex flex-col justify-between 
                             border border-gray-100 transform transition-all duration-300 
                             hover:scale-[1.02] hover:shadow-2xl hover:border-blue-200"
                  // Using inline Framer Motion for individual slide animation
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.5 }}
                  transition={{ delay: 0.1 * index, duration: 0.5, ease: "easeOut" }}
                >
                  <div>
                    <h3 className="text-2xl font-bold text-gray-800 mb-3">{pkg.name}</h3>
                    <p className="text-gray-600 text-sm mb-4 line-clamp-3">{pkg.description}</p>
                    
                    <ul className="space-y-2 mb-6 text-sm text-gray-700">
                      {pkg.features.map((feature, idx) => (
                        <li key={idx} className="flex items-center">
                          <CheckCircle className="h-4 w-4 text-green-500 mr-2 flex-shrink-0" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-auto pt-4 border-t border-gray-100">
                    <div className="flex items-baseline mb-3">
                      <span className="text-3xl font-extrabold text-blue-600 mr-2">{pkg.price}</span>
                      <span className="text-lg text-gray-500 line-through mr-2">{pkg.originalPrice}</span>
                      <span className="text-sm font-bold text-green-600 bg-green-100 px-2 py-1 rounded-full">{pkg.discount}</span>
                    </div>
                    <button className="w-full py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition duration-300 shadow-md shadow-blue-300/50">
                      Book Now
                    </button>
                  </div>
                </motion.div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
      
      {/* Custom Swiper Styles (Optional, for better navigation buttons) */}
      <style global jsx>{`
        .health-packages-swiper .swiper-button-next,
        .health-packages-swiper .swiper-button-prev {
          color: #2563eb !important; /* Blue-600 */
          background-color: rgba(255, 255, 255, 0.8);
          border-radius: 50%;
          width: 40px;
          height: 40px;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
          transition: background-color 0.3s;
        }
        .health-packages-swiper .swiper-button-next::after,
        .health-packages-swiper .swiper-button-prev::after {
          font-size: 18px !important;
        }
        .health-packages-swiper .swiper-button-next:hover,
        .health-packages-swiper .swiper-button-prev:hover {
            background-color: #e0f2fe; /* Blue-50 */
        }
        .health-packages-swiper .swiper-pagination-bullet-active {
            background-color: #2563eb !important;
        }
      `}</style>
    </motion.section>
  );
};

export default HealthPackagesSection;