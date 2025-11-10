import { motion } from 'framer-motion';
import { 
  Home, 
  Clock, 
  Shield, 
  FileText, 
  CheckCircle, 
  Microscope,
  Award,
  Phone,
  CreditCard,
  Bell
} from 'lucide-react';

const Features = () => {
  const features = [
    {
      icon: Home,
      title: 'Home Sample Collection',
      description: 'Trained professionals collect samples from the comfort of your home at your preferred time.',
      color: 'from-cyan-500 to-blue-600',
      bgColor: 'from-cyan-50 to-blue-50',
    },
    {
      icon: Clock,
      title: 'Quick Results',
      description: 'Get your test reports within 24-48 hours directly in your dashboard and via email.',
      color: 'from-blue-500 to-indigo-600',
      bgColor: 'from-blue-50 to-indigo-50',
    },
    {
      icon: Shield,
      title: 'NABL Certified Lab',
      description: 'All tests conducted in our NABL and ISO certified laboratory with highest accuracy standards.',
      color: 'from-green-500 to-emerald-600',
      bgColor: 'from-green-50 to-emerald-50',
    },
    {
      icon: FileText,
      title: 'Digital Reports',
      description: 'Access and download your reports anytime, anywhere through our secure online platform.',
      color: 'from-purple-500 to-pink-600',
      bgColor: 'from-purple-50 to-pink-50',
    },
    {
      icon: Microscope,
      title: 'Advanced Technology',
      description: 'State-of-the-art equipment and latest diagnostic technology for precise results.',
      color: 'from-orange-500 to-red-600',
      bgColor: 'from-orange-50 to-red-50',
    },
    {
      icon: Award,
      title: 'Expert Team',
      description: 'Highly qualified pathologists and lab technicians with years of experience.',
      color: 'from-teal-500 to-cyan-600',
      bgColor: 'from-teal-50 to-cyan-50',
    },
    {
      icon: Phone,
      title: '24/7 Support',
      description: 'Round-the-clock customer support for all your queries and concerns.',
      color: 'from-blue-600 to-cyan-600',
      bgColor: 'from-blue-50 to-cyan-50',
    },
    {
      icon: CreditCard,
      title: 'Easy Payment',
      description: 'Multiple payment options including cash, card, UPI, and online banking.',
      color: 'from-indigo-500 to-purple-600',
      bgColor: 'from-indigo-50 to-purple-50',
    },
    {
      icon: Bell,
      title: 'Timely Notifications',
      description: 'Get instant updates via SMS and email for every step of your test journey.',
      color: 'from-rose-500 to-pink-600',
      bgColor: 'from-rose-50 to-pink-50',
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
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
      },
    },
  };

  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-cyan-100 to-blue-100 px-4 py-2 rounded-full mb-4">
            <CheckCircle className="w-5 h-5 text-cyan-600" />
            <span className="text-sm font-semibold text-cyan-800">Why Choose Us</span>
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Experience Healthcare{' '}
            <span className="bg-gradient-to-r from-cyan-600 to-blue-600 bg-clip-text text-transparent">
              Excellence
            </span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Trusted by thousands for accurate diagnostics, convenient service, and reliable results
          </p>
        </motion.div>

        {/* Features Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
        >
          {features.map((feature, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ y: -8, transition: { duration: 0.3 } }}
              className="group relative"
            >
              <div className="h-full bg-white rounded-2xl border border-gray-200 p-8 shadow-sm hover:shadow-xl transition-all duration-300">
                
                {/* Icon */}
                <div className={`inline-flex items-center justify-center w-16 h-16 rounded-xl bg-gradient-to-br ${feature.bgColor} mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${feature.color} flex items-center justify-center`}>
                    <feature.icon className="w-7 h-7 text-white" strokeWidth={2} />
                  </div>
                </div>

                {/* Content */}
                <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-cyan-600 transition-colors">
                  {feature.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {feature.description}
                </p>

                {/* Hover Border Effect */}
                <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${feature.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300`}></div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="text-center mt-16"
        >
          <div className="inline-flex flex-col sm:flex-row items-center gap-4 bg-gradient-to-r from-cyan-50 to-blue-50 px-8 py-6 rounded-2xl border border-cyan-100">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 flex items-center justify-center">
                <Phone className="w-6 h-6 text-white" />
              </div>
              <div className="text-left">
                <p className="text-sm text-gray-600">Need Help? Call Us</p>
                <p className="text-lg font-bold text-gray-900">+91 88001 12233</p>
              </div>
            </div>
            <div className="hidden sm:block w-px h-12 bg-gray-300"></div>
            <p className="text-gray-600">Available Mon-Sat, 8AM-8PM</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Features;
