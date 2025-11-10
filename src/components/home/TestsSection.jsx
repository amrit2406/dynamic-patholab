import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { 
  TestTube, 
  Clock, 
  Star,
  TrendingUp,
  ArrowRight,
  Droplet,
  Heart,
  Activity,
  Zap
} from 'lucide-react';

const PopularTests = () => {
  const tests = [
    {
      id: 1,
      name: 'Complete Blood Count (CBC)',
      icon: Droplet,
      price: 299,
      originalPrice: 499,
      duration: '24 hours',
      rating: 4.8,
      reviews: 1250,
      parameters: 28,
      description: 'Comprehensive blood analysis including RBC, WBC, platelets, and hemoglobin levels.',
      popular: true,
      discount: 40,
    },
    {
      id: 2,
      name: 'Lipid Profile',
      icon: Heart,
      price: 449,
      originalPrice: 699,
      duration: '24 hours',
      rating: 4.9,
      reviews: 980,
      parameters: 8,
      description: 'Measures cholesterol levels including HDL, LDL, and triglycerides.',
      popular: true,
      discount: 36,
    },
    {
      id: 3,
      name: 'Thyroid Profile (T3, T4, TSH)',
      icon: Activity,
      price: 599,
      originalPrice: 899,
      duration: '24 hours',
      rating: 4.7,
      reviews: 850,
      parameters: 3,
      description: 'Complete thyroid function test to check T3, T4, and TSH levels.',
      popular: true,
      discount: 33,
    },
    {
      id: 4,
      name: 'Diabetes Screening (HbA1c)',
      icon: Zap,
      price: 399,
      originalPrice: 599,
      duration: '24 hours',
      rating: 4.8,
      reviews: 1120,
      parameters: 2,
      description: 'Blood sugar testing including fasting and HbA1c for diabetes detection.',
      popular: false,
      discount: 33,
    },
    {
      id: 5,
      name: 'Liver Function Test (LFT)',
      icon: TestTube,
      price: 499,
      originalPrice: 799,
      duration: '24 hours',
      rating: 4.6,
      reviews: 720,
      parameters: 12,
      description: 'Comprehensive liver health assessment with enzyme and protein levels.',
      popular: false,
      discount: 38,
    },
    {
      id: 6,
      name: 'Kidney Function Test (KFT)',
      icon: Activity,
      price: 449,
      originalPrice: 699,
      duration: '24 hours',
      rating: 4.7,
      reviews: 650,
      parameters: 10,
      description: 'Complete kidney health check including creatinine and urea levels.',
      popular: false,
      discount: 36,
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.9 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.5,
      },
    },
  };

  return (
    <section className="py-16 md:py-24 bg-gradient-to-br from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-orange-100 to-red-100 px-4 py-2 rounded-full mb-4">
            <TrendingUp className="w-5 h-5 text-orange-600" />
            <span className="text-sm font-semibold text-orange-800">Most Booked</span>
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Popular{' '}
            <span className="bg-gradient-to-r from-cyan-600 to-blue-600 bg-clip-text text-transparent">
              Diagnostic Tests
            </span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Book the most trusted and frequently ordered tests with home sample collection
          </p>
        </motion.div>

        {/* Tests Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
        >
          {tests.map((test) => (
            <motion.div
              key={test.id}
              variants={itemVariants}
              whileHover={{ y: -8 }}
              className="group relative"
            >
              <div className="h-full bg-white rounded-2xl border border-gray-200 overflow-hidden hover:shadow-2xl transition-all duration-300">
                
                {/* Popular Badge */}
                {test.popular && (
                  <div className="absolute top-4 right-4 z-10 bg-gradient-to-r from-orange-500 to-red-500 text-white px-3 py-1 rounded-full text-xs font-bold shadow-lg">
                    POPULAR
                  </div>
                )}

                {/* Icon Header */}
                <div className="bg-gradient-to-br from-cyan-50 to-blue-50 p-6 relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-cyan-200/30 to-blue-300/30 rounded-full blur-2xl"></div>
                  <div className="relative flex items-center space-x-4">
                    <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center shadow-lg">
                      <test.icon className="w-8 h-8 text-white" strokeWidth={2} />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-1">
                        <Star className="w-4 h-4 text-yellow-400 fill-current" />
                        <span className="text-sm font-semibold text-gray-900">{test.rating}</span>
                        <span className="text-xs text-gray-500">({test.reviews})</span>
                      </div>
                      <div className="flex items-center space-x-2 text-sm text-gray-600">
                        <Clock className="w-4 h-4" />
                        <span>{test.duration}</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 space-y-4">
                  <div>
                    <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-cyan-600 transition-colors line-clamp-2">
                      {test.name}
                    </h3>
                    <p className="text-sm text-gray-600 line-clamp-2">
                      {test.description}
                    </p>
                  </div>

                  {/* Parameters */}
                  <div className="inline-flex items-center space-x-2 bg-gray-50 px-3 py-1.5 rounded-lg">
                    <TestTube className="w-4 h-4 text-cyan-600" />
                    <span className="text-sm font-medium text-gray-700">
                      {test.parameters} Parameters
                    </span>
                  </div>

                  {/* Pricing */}
                  <div className="flex items-end space-x-3 pt-2">
                    <div>
                      <p className="text-3xl font-bold bg-gradient-to-r from-cyan-600 to-blue-600 bg-clip-text text-transparent">
                        ₹{test.price}
                      </p>
                    </div>
                    <div className="flex-1">
                      <p className="text-sm text-gray-400 line-through">₹{test.originalPrice}</p>
                      <p className="text-xs text-green-600 font-semibold">{test.discount}% OFF</p>
                    </div>
                  </div>

                  {/* Book Button */}
                  <Link
                    to={`/booking/${test.id}`}
                    className="w-full flex items-center justify-center space-x-2 bg-gradient-to-r from-cyan-500 to-blue-600 text-white py-3 rounded-xl font-semibold hover:shadow-lg transition-all duration-300 group-hover:scale-105"
                  >
                    <span>Book Now</span>
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* View All Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="text-center mt-12"
        >
          <Link
            to="/tests"
            className="inline-flex items-center space-x-2 bg-white text-cyan-600 border-2 border-cyan-500 px-8 py-4 rounded-xl font-semibold text-lg hover:bg-cyan-500 hover:text-white transition-all duration-300 shadow-md hover:shadow-xl"
          >
            <span>View All Tests</span>
            <ArrowRight className="w-5 h-5" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default PopularTests;
