import { Link } from 'react-router-dom';
import { 
  TestTube, 
  Mail, 
  Phone, 
  MapPin, 
  Facebook, 
  Twitter, 
  Instagram, 
  Linkedin,
  Send,
  Clock,
  Shield,
  Award
} from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { name: 'Home', path: '/' },
    { name: 'All Tests', path: '/tests' },
    { name: 'Health Packages', path: '/packages' },
    { name: 'About Us', path: '/about' },
    { name: 'Contact', path: '/contact' },
  ];

  const services = [
    { name: 'Home Sample Collection', path: '/services/home-collection' },
    { name: 'Lab Tests', path: '/tests' },
    { name: 'Health Checkups', path: '/tests?category=checkup' },
    { name: 'Online Reports', path: '/dashboard/reports' },
    { name: 'Book Appointment', path: '/booking' },
  ];

  const popularTests = [
    { name: 'Complete Blood Count (CBC)', path: '/tests/cbc' },
    { name: 'Lipid Profile', path: '/tests/lipid-profile' },
    { name: 'Thyroid Profile', path: '/tests/thyroid' },
    { name: 'Diabetes Screening', path: '/tests/diabetes' },
    { name: 'Liver Function Test', path: '/tests/liver' },
  ];

  const features = [
    { icon: Clock, text: 'Sample Collection within 2 hours' },
    { icon: Shield, text: 'NABL & ISO Certified Lab' },
    { icon: Award, text: 'Accurate & Reliable Results' },
  ];

  return (
    <footer className="bg-gradient-to-br from-gray-900 via-slate-900 to-gray-900 text-gray-300">
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          
          {/* Company Info */}
          <div className="space-y-6">
            <Link to="/" className="flex items-center space-x-2 group">
              <div className="bg-gradient-to-br from-cyan-500 to-blue-600 p-2.5 rounded-lg group-hover:scale-110 transition-transform duration-300">
                <TestTube className="w-7 h-7 text-white" strokeWidth={2.5} />
              </div>
              <div className="flex flex-col">
                <span className="text-2xl font-bold text-white">
                  DiagnoHealth
                </span>
                <span className="text-xs text-gray-400">Digital Diagnostics</span>
              </div>
            </Link>
            
            <p className="text-gray-400 text-sm leading-relaxed">
              Your trusted partner in healthcare diagnostics. We provide accurate, reliable, and timely diagnostic services with convenience at your doorstep.
            </p>

            {/* Features */}
            <div className="space-y-3">
              {features.map((feature, index) => (
                <div key={index} className="flex items-center space-x-3">
                  <div className="bg-cyan-500/10 p-2 rounded-lg">
                    <feature.icon className="w-4 h-4 text-cyan-400" />
                  </div>
                  <span className="text-sm text-gray-400">{feature.text}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-6 relative inline-block">
              Quick Links
              <span className="absolute -bottom-2 left-0 w-12 h-1 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-full"></span>
            </h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-gray-400 hover:text-cyan-400 transition-colors duration-300 flex items-center space-x-2 group"
                  >
                    <span className="w-1.5 h-1.5 bg-cyan-500 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></span>
                    <span className="text-sm">{link.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-6 relative inline-block">
              Our Services
              <span className="absolute -bottom-2 left-0 w-12 h-1 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-full"></span>
            </h3>
            <ul className="space-y-3">
              {services.map((service) => (
                <li key={service.path}>
                  <Link
                    to={service.path}
                    className="text-gray-400 hover:text-cyan-400 transition-colors duration-300 flex items-center space-x-2 group"
                  >
                    <span className="w-1.5 h-1.5 bg-cyan-500 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></span>
                    <span className="text-sm">{service.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Newsletter */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-6 relative inline-block">
              Get In Touch
              <span className="absolute -bottom-2 left-0 w-12 h-1 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-full"></span>
            </h3>
            
            {/* Contact Info */}
            <div className="space-y-4 mb-6">
              <a href="tel:+918800112233" className="flex items-start space-x-3 text-gray-400 hover:text-cyan-400 transition-colors group">
                <Phone className="w-5 h-5 mt-0.5 text-cyan-500 group-hover:scale-110 transition-transform" />
                <div>
                  <p className="text-sm font-medium">+91 88001 12233</p>
                  <p className="text-xs text-gray-500">Mon-Sat, 8AM-8PM</p>
                </div>
              </a>
              
              <a href="mailto:info@diagnohealth.com" className="flex items-start space-x-3 text-gray-400 hover:text-cyan-400 transition-colors group">
                <Mail className="w-5 h-5 mt-0.5 text-cyan-500 group-hover:scale-110 transition-transform" />
                <div>
                  <p className="text-sm font-medium">info@diagnohealth.com</p>
                  <p className="text-xs text-gray-500">24/7 Support</p>
                </div>
              </a>
              
              <div className="flex items-start space-x-3 text-gray-400">
                <MapPin className="w-5 h-5 mt-0.5 text-cyan-500" />
                <div>
                  <p className="text-sm">123 Medical Plaza, MG Road</p>
                  <p className="text-sm">New Delhi - 110001</p>
                </div>
              </div>
            </div>

            {/* Newsletter */}
            <div className="space-y-3">
              <p className="text-sm text-gray-400">Subscribe to our newsletter</p>
              <div className="flex">
                <input
                  type="email"
                  placeholder="Your email"
                  className="flex-1 px-4 py-2.5 bg-gray-800 border border-gray-700 rounded-l-lg focus:outline-none focus:border-cyan-500 text-sm text-white placeholder-gray-500"
                />
                <button className="px-4 py-2.5 bg-gradient-to-r from-cyan-500 to-blue-600 text-white rounded-r-lg hover:shadow-lg transition-all duration-300">
                  <Send className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Popular Tests Section */}
        <div className="mt-12 pt-8 border-t border-gray-800">
          <h3 className="text-white font-semibold text-lg mb-4">Popular Tests</h3>
          <div className="flex flex-wrap gap-3">
            {popularTests.map((test) => (
              <Link
                key={test.path}
                to={test.path}
                className="px-4 py-2 bg-gray-800 hover:bg-gradient-to-r hover:from-cyan-500/20 hover:to-blue-600/20 border border-gray-700 hover:border-cyan-500/50 rounded-full text-sm text-gray-400 hover:text-cyan-400 transition-all duration-300"
              >
                {test.name}
              </Link>
            ))}
          </div>
        </div>

        {/* Social Media & Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-gray-800">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-6 md:space-y-0">
            
            {/* Social Links */}
            <div className="flex items-center space-x-4">
              <span className="text-sm text-gray-400">Follow Us:</span>
              <div className="flex space-x-3">
                <a
                  href="https://facebook.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 flex items-center justify-center rounded-full bg-gray-800 hover:bg-blue-600 text-gray-400 hover:text-white transition-all duration-300 hover:scale-110"
                >
                  <Facebook className="w-5 h-5" />
                </a>
                <a
                  href="https://twitter.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 flex items-center justify-center rounded-full bg-gray-800 hover:bg-sky-500 text-gray-400 hover:text-white transition-all duration-300 hover:scale-110"
                >
                  <Twitter className="w-5 h-5" />
                </a>
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 flex items-center justify-center rounded-full bg-gray-800 hover:bg-gradient-to-r hover:from-purple-500 hover:to-pink-500 text-gray-400 hover:text-white transition-all duration-300 hover:scale-110"
                >
                  <Instagram className="w-5 h-5" />
                </a>
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 flex items-center justify-center rounded-full bg-gray-800 hover:bg-blue-700 text-gray-400 hover:text-white transition-all duration-300 hover:scale-110"
                >
                  <Linkedin className="w-5 h-5" />
                </a>
              </div>
            </div>

            {/* Copyright & Links */}
            <div className="flex flex-col md:flex-row items-center space-y-3 md:space-y-0 md:space-x-6 text-sm text-gray-400">
              <p>© {currentYear} DiagnoHealth. All rights reserved.</p>
              <div className="flex space-x-4">
                <Link to="/privacy" className="hover:text-cyan-400 transition-colors">
                  Privacy Policy
                </Link>
                <span className="text-gray-700">|</span>
                <Link to="/terms" className="hover:text-cyan-400 transition-colors">
                  Terms & Conditions
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
