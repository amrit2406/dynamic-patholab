import { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { 
  Search, 
  Filter, 
  X,
  TestTube,
  Clock,
  Star,
  ArrowRight,
  SlidersHorizontal,
  Droplet,
  Heart,
  Activity,
  Zap,
  Brain,
  Eye,
  Bone,
  Stethoscope
} from 'lucide-react';

const Tests = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [priceRange, setPriceRange] = useState('all');
  const [sortBy, setSortBy] = useState('popular');
  const [showFilters, setShowFilters] = useState(false);

  const categories = [
    { id: 'all', name: 'All Tests', icon: TestTube },
    { id: 'blood', name: 'Blood Tests', icon: Droplet },
    { id: 'cardiac', name: 'Cardiac', icon: Heart },
    { id: 'diabetes', name: 'Diabetes', icon: Activity },
    { id: 'thyroid', name: 'Thyroid', icon: Zap },
    { id: 'liver', name: 'Liver', icon: Stethoscope },
    { id: 'kidney', name: 'Kidney', icon: Activity },
    { id: 'vitamin', name: 'Vitamins', icon: Brain },
  ];

  const tests = [
    {
      id: 1,
      name: 'Complete Blood Count (CBC)',
      category: 'blood',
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
      fasting: false,
    },
    {
      id: 2,
      name: 'Lipid Profile',
      category: 'cardiac',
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
      fasting: true,
    },
    {
      id: 3,
      name: 'Thyroid Profile (T3, T4, TSH)',
      category: 'thyroid',
      icon: Zap,
      price: 599,
      originalPrice: 899,
      duration: '24 hours',
      rating: 4.7,
      reviews: 850,
      parameters: 3,
      description: 'Complete thyroid function test to check T3, T4, and TSH levels.',
      popular: true,
      discount: 33,
      fasting: false,
    },
    {
      id: 4,
      name: 'Diabetes Screening (HbA1c)',
      category: 'diabetes',
      icon: Activity,
      price: 399,
      originalPrice: 599,
      duration: '24 hours',
      rating: 4.8,
      reviews: 1120,
      parameters: 2,
      description: 'Blood sugar testing including fasting and HbA1c for diabetes detection.',
      popular: false,
      discount: 33,
      fasting: true,
    },
    {
      id: 5,
      name: 'Liver Function Test (LFT)',
      category: 'liver',
      icon: Stethoscope,
      price: 499,
      originalPrice: 799,
      duration: '24 hours',
      rating: 4.6,
      reviews: 720,
      parameters: 12,
      description: 'Comprehensive liver health assessment with enzyme and protein levels.',
      popular: false,
      discount: 38,
      fasting: false,
    },
    {
      id: 6,
      name: 'Kidney Function Test (KFT)',
      category: 'kidney',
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
      fasting: false,
    },
    {
      id: 7,
      name: 'Vitamin D Test',
      category: 'vitamin',
      icon: Brain,
      price: 799,
      originalPrice: 1199,
      duration: '48 hours',
      rating: 4.8,
      reviews: 890,
      parameters: 1,
      description: 'Measures Vitamin D (25-OH) levels for bone health and immunity.',
      popular: false,
      discount: 33,
      fasting: false,
    },
    {
      id: 8,
      name: 'Vitamin B12 Test',
      category: 'vitamin',
      icon: Brain,
      price: 699,
      originalPrice: 999,
      duration: '48 hours',
      rating: 4.7,
      reviews: 560,
      parameters: 1,
      description: 'Checks Vitamin B12 levels for nerve and blood cell health.',
      popular: false,
      discount: 30,
      fasting: false,
    },
    {
      id: 9,
      name: 'Iron Studies',
      category: 'blood',
      icon: Droplet,
      price: 599,
      originalPrice: 899,
      duration: '24 hours',
      rating: 4.6,
      reviews: 420,
      parameters: 5,
      description: 'Complete iron profile including serum iron, TIBC, and ferritin.',
      popular: false,
      discount: 33,
      fasting: true,
    },
    {
      id: 10,
      name: 'Cardiac Risk Markers',
      category: 'cardiac',
      icon: Heart,
      price: 1299,
      originalPrice: 1999,
      duration: '24 hours',
      rating: 4.9,
      reviews: 340,
      parameters: 6,
      description: 'Advanced heart health screening with CRP, homocysteine, and lipoprotein.',
      popular: false,
      discount: 35,
      fasting: true,
    },
    {
      id: 11,
      name: 'Full Body Checkup',
      category: 'all',
      icon: TestTube,
      price: 1999,
      originalPrice: 3499,
      duration: '48 hours',
      rating: 4.9,
      reviews: 2150,
      parameters: 72,
      description: 'Comprehensive health screening covering all major organ systems.',
      popular: true,
      discount: 43,
      fasting: true,
    },
    {
      id: 12,
      name: 'Pregnancy Profile',
      category: 'blood',
      icon: Droplet,
      price: 899,
      originalPrice: 1299,
      duration: '24 hours',
      rating: 4.8,
      reviews: 670,
      parameters: 15,
      description: 'Essential tests for pregnant women including anemia, infections, and thyroid.',
      popular: false,
      discount: 31,
      fasting: false,
    },
  ];

  // Filter tests based on search, category, and price
  const filteredTests = tests.filter(test => {
    const matchesSearch = test.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         test.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || test.category === selectedCategory;
    const matchesPrice = 
      priceRange === 'all' ||
      (priceRange === 'under500' && test.price < 500) ||
      (priceRange === '500-1000' && test.price >= 500 && test.price <= 1000) ||
      (priceRange === 'above1000' && test.price > 1000);
    
    return matchesSearch && matchesCategory && matchesPrice;
  });

  // Sort tests
  const sortedTests = [...filteredTests].sort((a, b) => {
    if (sortBy === 'popular') return b.reviews - a.reviews;
    if (sortBy === 'price-low') return a.price - b.price;
    if (sortBy === 'price-high') return b.price - a.price;
    if (sortBy === 'rating') return b.rating - a.rating;
    return 0;
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-white">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-cyan-500 to-blue-600 text-white py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Browse Diagnostic Tests
            </h1>
            <p className="text-xl text-cyan-50 mb-8">
              Choose from 100+ certified tests with home sample collection
            </p>

            {/* Search Bar */}
            <div className="max-w-2xl mx-auto relative">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search for tests, health conditions, or parameters..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-12 pr-4 py-4 rounded-xl text-gray-900 focus:outline-none focus:ring-4 focus:ring-white/30 shadow-xl"
                />
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col lg:flex-row gap-8">
          
          {/* Sidebar Filters - Desktop */}
          <div className="hidden lg:block w-80 flex-shrink-0">
            <div className="sticky top-24 space-y-6">
              
              {/* Categories */}
              <div className="bg-white rounded-2xl p-6 shadow-md border border-gray-100">
                <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center space-x-2">
                  <Filter className="w-5 h-5 text-cyan-600" />
                  <span>Categories</span>
                </h3>
                <div className="space-y-2">
                  {categories.map((category) => (
                    <button
                      key={category.id}
                      onClick={() => setSelectedCategory(category.id)}
                      className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-all ${
                        selectedCategory === category.id
                          ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-lg'
                          : 'bg-gray-50 text-gray-700 hover:bg-gray-100'
                      }`}
                    >
                      <category.icon className="w-5 h-5" />
                      <span className="font-medium">{category.name}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Price Range */}
              <div className="bg-white rounded-2xl p-6 shadow-md border border-gray-100">
                <h3 className="text-lg font-bold text-gray-900 mb-4">Price Range</h3>
                <div className="space-y-2">
                  {[
                    { value: 'all', label: 'All Prices' },
                    { value: 'under500', label: 'Under ₹500' },
                    { value: '500-1000', label: '₹500 - ₹1000' },
                    { value: 'above1000', label: 'Above ₹1000' },
                  ].map((option) => (
                    <button
                      key={option.value}
                      onClick={() => setPriceRange(option.value)}
                      className={`w-full text-left px-4 py-3 rounded-lg transition-all ${
                        priceRange === option.value
                          ? 'bg-cyan-50 text-cyan-700 border-2 border-cyan-500'
                          : 'bg-gray-50 text-gray-700 hover:bg-gray-100'
                      }`}
                    >
                      {option.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Sort By */}
              <div className="bg-white rounded-2xl p-6 shadow-md border border-gray-100">
                <h3 className="text-lg font-bold text-gray-900 mb-4">Sort By</h3>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="w-full px-4 py-3 rounded-lg bg-gray-50 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-cyan-500"
                >
                  <option value="popular">Most Popular</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                  <option value="rating">Highest Rated</option>
                </select>
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="flex-1">
            
            {/* Mobile Filter Toggle */}
            <div className="lg:hidden mb-6">
              <button
                onClick={() => setShowFilters(!showFilters)}
                className="w-full flex items-center justify-center space-x-2 bg-white px-6 py-3 rounded-xl shadow-md border border-gray-200"
              >
                <SlidersHorizontal className="w-5 h-5 text-cyan-600" />
                <span className="font-semibold text-gray-900">Filters & Sort</span>
              </button>
            </div>

            {/* Results Count */}
            <div className="mb-6 flex items-center justify-between">
              <p className="text-gray-600">
                Showing <span className="font-semibold text-gray-900">{sortedTests.length}</span> tests
              </p>
              {(searchQuery || selectedCategory !== 'all' || priceRange !== 'all') && (
                <button
                  onClick={() => {
                    setSearchQuery('');
                    setSelectedCategory('all');
                    setPriceRange('all');
                  }}
                  className="flex items-center space-x-2 text-cyan-600 hover:text-cyan-700 font-medium"
                >
                  <X className="w-4 h-4" />
                  <span>Clear Filters</span>
                </button>
              )}
            </div>

            {/* Tests Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {sortedTests.map((test, index) => (
                <motion.div
                  key={test.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  whileHover={{ y: -8 }}
                  className="group"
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
                      <div className="relative flex items-center justify-between">
                        <div className="flex items-center space-x-4">
                          <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center shadow-lg">
                            <test.icon className="w-8 h-8 text-white" strokeWidth={2} />
                          </div>
                          <div>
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
                    </div>

                    {/* Content */}
                    <div className="p-6 space-y-4">
                      <div>
                        <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-cyan-600 transition-colors">
                          {test.name}
                        </h3>
                        <p className="text-sm text-gray-600 line-clamp-2">
                          {test.description}
                        </p>
                      </div>

                      {/* Tags */}
                      <div className="flex flex-wrap gap-2">
                        <div className="inline-flex items-center space-x-2 bg-gray-50 px-3 py-1.5 rounded-lg">
                          <TestTube className="w-4 h-4 text-cyan-600" />
                          <span className="text-sm font-medium text-gray-700">
                            {test.parameters} Parameters
                          </span>
                        </div>
                        {test.fasting && (
                          <div className="inline-flex items-center space-x-2 bg-orange-50 px-3 py-1.5 rounded-lg">
                            <span className="text-sm font-medium text-orange-700">
                              Fasting Required
                            </span>
                          </div>
                        )}
                      </div>

                      {/* Pricing */}
                      <div className="flex items-end justify-between pt-2">
                        <div>
                          <p className="text-3xl font-bold bg-gradient-to-r from-cyan-600 to-blue-600 bg-clip-text text-transparent">
                            ₹{test.price}
                          </p>
                          <div className="flex items-center space-x-2">
                            <p className="text-sm text-gray-400 line-through">₹{test.originalPrice}</p>
                            <p className="text-xs text-green-600 font-semibold">{test.discount}% OFF</p>
                          </div>
                        </div>
                        <Link
                          to={`/booking/${test.id}`}
                          className="flex items-center space-x-2 bg-gradient-to-r from-cyan-500 to-blue-600 text-white px-6 py-3 rounded-xl font-semibold hover:shadow-lg transition-all duration-300 group-hover:scale-105"
                        >
                          <span>Book</span>
                          <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                        </Link>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* No Results */}
            {sortedTests.length === 0 && (
              <div className="text-center py-16">
                <div className="w-24 h-24 mx-auto mb-6 bg-gray-100 rounded-full flex items-center justify-center">
                  <Search className="w-12 h-12 text-gray-400" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">No tests found</h3>
                <p className="text-gray-600 mb-6">Try adjusting your filters or search query</p>
                <button
                  onClick={() => {
                    setSearchQuery('');
                    setSelectedCategory('all');
                    setPriceRange('all');
                  }}
                  className="inline-flex items-center space-x-2 bg-gradient-to-r from-cyan-500 to-blue-600 text-white px-6 py-3 rounded-xl font-semibold hover:shadow-lg transition-all"
                >
                  <span>Clear All Filters</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Filters Modal */}
      {showFilters && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-black/50" onClick={() => setShowFilters(false)} />
          <motion.div
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            className="absolute bottom-0 left-0 right-0 bg-white rounded-t-3xl p-6 max-h-[80vh] overflow-y-auto"
          >
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold text-gray-900">Filters & Sort</h3>
              <button onClick={() => setShowFilters(false)} className="p-2 hover:bg-gray-100 rounded-lg">
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Categories */}
            <div className="mb-6">
              <h4 className="font-semibold text-gray-900 mb-3">Categories</h4>
              <div className="grid grid-cols-2 gap-2">
                {categories.map((category) => (
                  <button
                    key={category.id}
                    onClick={() => setSelectedCategory(category.id)}
                    className={`flex items-center space-x-2 px-4 py-3 rounded-lg transition-all ${
                      selectedCategory === category.id
                        ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white'
                        : 'bg-gray-50 text-gray-700'
                    }`}
                  >
                    <category.icon className="w-4 h-4" />
                    <span className="text-sm font-medium">{category.name}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Price Range */}
            <div className="mb-6">
              <h4 className="font-semibold text-gray-900 mb-3">Price Range</h4>
              <div className="space-y-2">
                {[
                  { value: 'all', label: 'All Prices' },
                  { value: 'under500', label: 'Under ₹500' },
                  { value: '500-1000', label: '₹500 - ₹1000' },
                  { value: 'above1000', label: 'Above ₹1000' },
                ].map((option) => (
                  <button
                    key={option.value}
                    onClick={() => setPriceRange(option.value)}
                    className={`w-full text-left px-4 py-3 rounded-lg transition-all ${
                      priceRange === option.value
                        ? 'bg-cyan-50 text-cyan-700 border-2 border-cyan-500'
                        : 'bg-gray-50 text-gray-700'
                    }`}
                  >
                    {option.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Sort By */}
            <div className="mb-6">
              <h4 className="font-semibold text-gray-900 mb-3">Sort By</h4>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="w-full px-4 py-3 rounded-lg bg-gray-50 border border-gray-200"
              >
                <option value="popular">Most Popular</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="rating">Highest Rated</option>
              </select>
            </div>

            <button
              onClick={() => setShowFilters(false)}
              className="w-full bg-gradient-to-r from-cyan-500 to-blue-600 text-white py-4 rounded-xl font-semibold"
            >
              Apply Filters
            </button>
          </motion.div>
        </div>
      )}
    </div>
  );
};

export default Tests;
