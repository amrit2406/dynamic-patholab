import { motion } from 'framer-motion';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination, Navigation } from 'swiper/modules';
import { Star, Quote, ChevronLeft, ChevronRight } from 'lucide-react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';

const Testimonials = () => {
  const testimonials = [
    {
      id: 1,
      name: 'Priya Sharma',
      location: 'New Delhi',
      rating: 5,
      image: 'PS',
      text: 'Excellent service! The home collection was very convenient and the reports were delivered on time. The staff was professional and caring. Highly recommended!',
      test: 'Complete Blood Count',
      date: 'October 2025',
    },
    {
      id: 2,
      name: 'Rajesh Kumar',
      location: 'Mumbai',
      rating: 5,
      image: 'RK',
      text: 'Very impressed with the accuracy and speed of the service. The digital reports feature is fantastic. Made healthcare so much easier for my elderly parents.',
      test: 'Diabetes Screening',
      date: 'October 2025',
    },
    {
      id: 3,
      name: 'Anjali Verma',
      location: 'Bangalore',
      rating: 5,
      image: 'AV',
      text: 'Best diagnostic service I have used. The phlebotomist was gentle and professional. Got my thyroid test reports within 24 hours. Amazing experience!',
      test: 'Thyroid Profile',
      date: 'September 2025',
    },
    {
      id: 4,
      name: 'Vikram Singh',
      location: 'Pune',
      rating: 5,
      image: 'VS',
      text: 'Highly professional team and state-of-the-art facilities. The home sample collection service saved me so much time. Will definitely use again!',
      test: 'Lipid Profile',
      date: 'September 2025',
    },
    {
      id: 5,
      name: 'Neha Gupta',
      location: 'Hyderabad',
      rating: 5,
      image: 'NG',
      text: 'Seamless booking process and excellent customer support. The reports are detailed and easy to understand. Great job by the entire team!',
      test: 'Liver Function Test',
      date: 'August 2025',
    },
    {
      id: 6,
      name: 'Amit Patel',
      location: 'Ahmedabad',
      rating: 5,
      image: 'AP',
      text: 'Outstanding service from start to finish. Very reasonable prices and the quality of service is top-notch. Highly satisfied customer here!',
      test: 'Full Body Checkup',
      date: 'August 2025',
    },
  ];

  return (
    <section className="py-16 md:py-24 bg-gradient-to-br from-gray-50 to-white relative overflow-hidden">
      {/* Background Decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-0 w-96 h-96 bg-cyan-100/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-blue-100/20 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-yellow-100 to-orange-100 px-4 py-2 rounded-full mb-4">
            <Star className="w-5 h-5 text-yellow-600 fill-current" />
            <span className="text-sm font-semibold text-yellow-800">Patient Reviews</span>
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            What Our{' '}
            <span className="bg-gradient-to-r from-cyan-600 to-blue-600 bg-clip-text text-transparent">
              Patients Say
            </span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Trusted by thousands of satisfied patients across India
          </p>
        </motion.div>

        {/* Testimonials Slider */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="relative"
        >
          <Swiper
            modules={[Autoplay, Pagination, Navigation]}
            spaceBetween={30}
            slidesPerView={1}
            navigation={{
              prevEl: '.swiper-button-prev-custom',
              nextEl: '.swiper-button-next-custom',
            }}
            pagination={{
              clickable: true,
              dynamicBullets: true,
            }}
            autoplay={{
              delay: 5000,
              disableOnInteraction: false,
            }}
            breakpoints={{
              640: {
                slidesPerView: 1,
              },
              768: {
                slidesPerView: 2,
              },
              1024: {
                slidesPerView: 3,
              },
            }}
            className="!pb-16"
          >
            {testimonials.map((testimonial) => (
              <SwiperSlide key={testimonial.id}>
                <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100 hover:shadow-2xl transition-all duration-300 h-full">
                  {/* Quote Icon */}
                  <div className="mb-6">
                    <Quote className="w-12 h-12 text-cyan-500 opacity-20" fill="currentColor" />
                  </div>

                  {/* Rating */}
                  <div className="flex items-center space-x-1 mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                    ))}
                  </div>

                  {/* Review Text */}
                  <p className="text-gray-700 mb-6 leading-relaxed italic">
                    "{testimonial.text}"
                  </p>

                  {/* Test Info */}
                  <div className="mb-6 pb-6 border-b border-gray-100">
                    <p className="text-sm text-gray-500">Test Taken:</p>
                    <p className="text-sm font-semibold text-cyan-600">{testimonial.test}</p>
                  </div>

                  {/* User Info */}
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center text-white font-bold text-lg shadow-lg">
                      {testimonial.image}
                    </div>
                    <div className="flex-1">
                      <h4 className="font-bold text-gray-900">{testimonial.name}</h4>
                      <p className="text-sm text-gray-500">{testimonial.location}</p>
                      <p className="text-xs text-gray-400 mt-1">{testimonial.date}</p>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>

          {/* Custom Navigation Buttons */}
          <button className="swiper-button-prev-custom absolute top-1/2 -left-4 lg:-left-12 -translate-y-1/2 z-10 w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center text-gray-700 hover:bg-cyan-500 hover:text-white transition-all duration-300 group">
            <ChevronLeft className="w-6 h-6" />
          </button>
          <button className="swiper-button-next-custom absolute top-1/2 -right-4 lg:-right-12 -translate-y-1/2 z-10 w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center text-gray-700 hover:bg-cyan-500 hover:text-white transition-all duration-300 group">
            <ChevronRight className="w-6 h-6" />
          </button>
        </motion.div>

        {/* Stats Row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6"
        >
          <div className="text-center p-6 bg-white rounded-xl shadow-md border border-gray-100">
            <p className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-cyan-600 to-blue-600 bg-clip-text text-transparent mb-2">
              4.9/5
            </p>
            <p className="text-sm text-gray-600">Average Rating</p>
          </div>
          <div className="text-center p-6 bg-white rounded-xl shadow-md border border-gray-100">
            <p className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-cyan-600 to-blue-600 bg-clip-text text-transparent mb-2">
              50K+
            </p>
            <p className="text-sm text-gray-600">Happy Patients</p>
          </div>
          <div className="text-center p-6 bg-white rounded-xl shadow-md border border-gray-100">
            <p className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-cyan-600 to-blue-600 bg-clip-text text-transparent mb-2">
              5K+
            </p>
            <p className="text-sm text-gray-600">5-Star Reviews</p>
          </div>
          <div className="text-center p-6 bg-white rounded-xl shadow-md border border-gray-100">
            <p className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-cyan-600 to-blue-600 bg-clip-text text-transparent mb-2">
              99%
            </p>
            <p className="text-sm text-gray-600">Satisfaction Rate</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Testimonials;
