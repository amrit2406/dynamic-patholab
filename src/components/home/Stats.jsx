import { motion } from 'framer-motion';
import { 
  Users, 
  TestTube, 
  Award, 
  Clock,
  MapPin,
  TrendingUp,
  Heart,
  Shield
} from 'lucide-react';
import { useEffect, useState } from 'react';

const Stats = () => {
  const stats = [
    {
      icon: Users,
      value: 50000,
      suffix: '+',
      label: 'Happy Patients',
      color: 'from-cyan-500 to-blue-600',
      bgColor: 'from-cyan-50 to-blue-50',
    },
    {
      icon: TestTube,
      value: 100,
      suffix: '+',
      label: 'Tests Available',
      color: 'from-blue-500 to-indigo-600',
      bgColor: 'from-blue-50 to-indigo-50',
    },
    {
      icon: Award,
      value: 15,
      suffix: '+',
      label: 'Years Experience',
      color: 'from-purple-500 to-pink-600',
      bgColor: 'from-purple-50 to-pink-50',
    },
    {
      icon: Clock,
      value: 24,
      suffix: 'hrs',
      label: 'Report Delivery',
      color: 'from-orange-500 to-red-600',
      bgColor: 'from-orange-50 to-red-50',
    },
    {
      icon: MapPin,
      value: 50,
      suffix: '+',
      label: 'Cities Covered',
      color: 'from-green-500 to-emerald-600',
      bgColor: 'from-green-50 to-emerald-50',
    },
    {
      icon: TrendingUp,
      value: 99,
      suffix: '%',
      label: 'Accuracy Rate',
      color: 'from-teal-500 to-cyan-600',
      bgColor: 'from-teal-50 to-cyan-50',
    },
    {
      icon: Heart,
      value: 1000,
      suffix: '+',
      label: 'Daily Tests',
      color: 'from-rose-500 to-pink-600',
      bgColor: 'from-rose-50 to-pink-50',
    },
    {
      icon: Shield,
      value: 100,
      suffix: '%',
      label: 'NABL Certified',
      color: 'from-indigo-500 to-purple-600',
      bgColor: 'from-indigo-50 to-purple-50',
    },
  ];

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
            <TrendingUp className="w-5 h-5 text-cyan-600" />
            <span className="text-sm font-semibold text-cyan-800">Our Achievements</span>
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Numbers That{' '}
            <span className="bg-gradient-to-r from-cyan-600 to-blue-600 bg-clip-text text-transparent">
              Speak For Us
            </span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Delivering excellence in healthcare diagnostics with proven results
          </p>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 lg:gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -8 }}
              className="group"
            >
              <div className={`relative bg-gradient-to-br ${stat.bgColor} rounded-2xl p-6 md:p-8 text-center hover:shadow-2xl transition-all duration-300 border border-gray-100 overflow-hidden`}>
                
                {/* Background Decoration */}
                <div className={`absolute inset-0 bg-gradient-to-br ${stat.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300`}></div>

                {/* Icon */}
                <div className="relative mb-4 flex justify-center">
                  <div className={`w-16 h-16 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                    <stat.icon className="w-8 h-8 text-white" strokeWidth={2} />
                  </div>
                </div>

                {/* Counter */}
                <div className="relative">
                  <CounterAnimation value={stat.value} suffix={stat.suffix} />
                </div>

                {/* Label */}
                <p className="relative text-sm md:text-base font-medium text-gray-700 mt-2">
                  {stat.label}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Counter Animation Component
const CounterAnimation = ({ value, suffix }) => {
  const [count, setCount] = useState(0);
  const [hasAnimated, setHasAnimated] = useState(false);

  useEffect(() => {
    if (hasAnimated) return;

    const duration = 2000; // 2 seconds
    const steps = 60;
    const increment = value / steps;
    let current = 0;

    const timer = setInterval(() => {
      current += increment;
      if (current >= value) {
        setCount(value);
        clearInterval(timer);
        setHasAnimated(true);
      } else {
        setCount(Math.floor(current));
      }
    }, duration / steps);

    return () => clearInterval(timer);
  }, [value, hasAnimated]);

  return (
    <p className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-cyan-600 to-blue-600 bg-clip-text text-transparent">
      {count.toLocaleString()}{suffix}
    </p>
  );
};

export default Stats;
