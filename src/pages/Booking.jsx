import { useState } from 'react';
import { motion } from 'framer-motion';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { 
  Calendar,
  Clock,
  MapPin,
  User,
  Phone,
  Mail,
  Home,
  CheckCircle,
  ArrowLeft,
  ArrowRight,
  TestTube,
  IndianRupee,
  FileText,
  AlertCircle
} from 'lucide-react';

const Booking = () => {
  const { testId } = useParams();
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(1);
  const [isLoading, setIsLoading] = useState(false);

  // Mock test data - replace with actual API call
  const test = {
    id: testId,
    name: 'Complete Blood Count (CBC)',
    price: 299,
    originalPrice: 499,
    parameters: 28,
    duration: '24 hours',
    fasting: false,
  };

  const [bookingData, setBookingData] = useState({
    // Personal Details
    patientName: '',
    age: '',
    gender: '',
    phone: '',
    email: '',
    
    // Address Details
    address: '',
    landmark: '',
    city: '',
    pincode: '',
    
    // Schedule
    date: '',
    timeSlot: '',
    
    // Additional
    notes: '',
  });

  const [errors, setErrors] = useState({});

  const timeSlots = [
    { value: '06:00-08:00', label: '6:00 AM - 8:00 AM' },
    { value: '08:00-10:00', label: '8:00 AM - 10:00 AM' },
    { value: '10:00-12:00', label: '10:00 AM - 12:00 PM' },
    { value: '12:00-14:00', label: '12:00 PM - 2:00 PM' },
    { value: '14:00-16:00', label: '2:00 PM - 4:00 PM' },
    { value: '16:00-18:00', label: '4:00 PM - 6:00 PM' },
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setBookingData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validateStep = (step) => {
    const newErrors = {};

    if (step === 1) {
      if (!bookingData.patientName) newErrors.patientName = 'Name is required';
      if (!bookingData.age) newErrors.age = 'Age is required';
      if (!bookingData.gender) newErrors.gender = 'Gender is required';
      if (!bookingData.phone) newErrors.phone = 'Phone is required';
      else if (!/^[0-9]{10}$/.test(bookingData.phone)) newErrors.phone = 'Invalid phone number';
      if (!bookingData.email) newErrors.email = 'Email is required';
      else if (!/\S+@\S+\.\S+/.test(bookingData.email)) newErrors.email = 'Invalid email';
    }

    if (step === 2) {
      if (!bookingData.address) newErrors.address = 'Address is required';
      if (!bookingData.city) newErrors.city = 'City is required';
      if (!bookingData.pincode) newErrors.pincode = 'Pincode is required';
      else if (!/^[0-9]{6}$/.test(bookingData.pincode)) newErrors.pincode = 'Invalid pincode';
    }

    if (step === 3) {
      if (!bookingData.date) newErrors.date = 'Date is required';
      if (!bookingData.timeSlot) newErrors.timeSlot = 'Time slot is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (validateStep(currentStep)) {
      setCurrentStep(prev => prev + 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleBack = () => {
    setCurrentStep(prev => prev - 1);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSubmit = async () => {
    if (!validateStep(3)) return;

    setIsLoading(true);

    // Simulate API call
    setTimeout(() => {
      setCurrentStep(4);
      setIsLoading(false);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 2000);
  };

  const steps = [
    { number: 1, title: 'Personal Details', icon: User },
    { number: 2, title: 'Address', icon: MapPin },
    { number: 3, title: 'Schedule', icon: Calendar },
    { number: 4, title: 'Confirmation', icon: CheckCircle },
  ];

  // Get minimum date (today)
  const today = new Date().toISOString().split('T')[0];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Back Button */}
        {currentStep !== 4 && (
          <Link
            to="/tests"
            className="inline-flex items-center space-x-2 text-gray-600 hover:text-gray-900 mb-8"
          >
            <ArrowLeft className="w-5 h-5" />
            <span className="font-medium">Back to Tests</span>
          </Link>
        )}

        {/* Progress Steps */}
        <div className="mb-12">
          <div className="flex items-center justify-between max-w-3xl mx-auto">
            {steps.map((step, index) => (
              <div key={step.number} className="flex items-center flex-1">
                <div className="flex flex-col items-center flex-1">
                  <div
                    className={`w-12 h-12 rounded-full flex items-center justify-center border-2 transition-all ${
                      currentStep > step.number
                        ? 'bg-green-500 border-green-500 text-white'
                        : currentStep === step.number
                        ? 'bg-gradient-to-r from-cyan-500 to-blue-600 border-cyan-500 text-white'
                        : 'bg-white border-gray-300 text-gray-400'
                    }`}
                  >
                    {currentStep > step.number ? (
                      <CheckCircle className="w-6 h-6" />
                    ) : (
                      <step.icon className="w-6 h-6" />
                    )}
                  </div>
                  <p
                    className={`mt-2 text-xs md:text-sm font-medium hidden sm:block ${
                      currentStep >= step.number ? 'text-gray-900' : 'text-gray-400'
                    }`}
                  >
                    {step.title}
                  </p>
                </div>
                {index < steps.length - 1 && (
                  <div
                    className={`h-0.5 flex-1 mx-2 transition-all ${
                      currentStep > step.number ? 'bg-green-500' : 'bg-gray-300'
                    }`}
                  />
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Main Form */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-8">
              
              {/* Step 1: Personal Details */}
              {currentStep === 1 && (
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="space-y-6"
                >
                  <div>
                    <h2 className="text-2xl font-bold text-gray-900 mb-2">Personal Details</h2>
                    <p className="text-gray-600">Enter patient information</p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Patient Name */}
                    <div className="md:col-span-2">
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Patient Name *
                      </label>
                      <div className="relative">
                        <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                        <input
                          type="text"
                          name="patientName"
                          value={bookingData.patientName}
                          onChange={handleChange}
                          className={`w-full pl-12 pr-4 py-3 border-2 rounded-xl focus:outline-none transition-all ${
                            errors.patientName ? 'border-red-500' : 'border-gray-200 focus:border-cyan-500'
                          }`}
                          placeholder="Enter full name"
                        />
                      </div>
                      {errors.patientName && (
                        <p className="mt-1 text-sm text-red-600">{errors.patientName}</p>
                      )}
                    </div>

                    {/* Age */}
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Age *
                      </label>
                      <input
                        type="number"
                        name="age"
                        value={bookingData.age}
                        onChange={handleChange}
                        className={`w-full px-4 py-3 border-2 rounded-xl focus:outline-none transition-all ${
                          errors.age ? 'border-red-500' : 'border-gray-200 focus:border-cyan-500'
                        }`}
                        placeholder="Age"
                        min="1"
                        max="120"
                      />
                      {errors.age && (
                        <p className="mt-1 text-sm text-red-600">{errors.age}</p>
                      )}
                    </div>

                    {/* Gender */}
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Gender *
                      </label>
                      <select
                        name="gender"
                        value={bookingData.gender}
                        onChange={handleChange}
                        className={`w-full px-4 py-3 border-2 rounded-xl focus:outline-none transition-all ${
                          errors.gender ? 'border-red-500' : 'border-gray-200 focus:border-cyan-500'
                        }`}
                      >
                        <option value="">Select Gender</option>
                        <option value="male">Male</option>
                        <option value="female">Female</option>
                        <option value="other">Other</option>
                      </select>
                      {errors.gender && (
                        <p className="mt-1 text-sm text-red-600">{errors.gender}</p>
                      )}
                    </div>

                    {/* Phone */}
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Phone Number *
                      </label>
                      <div className="relative">
                        <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                        <input
                          type="tel"
                          name="phone"
                          value={bookingData.phone}
                          onChange={handleChange}
                          className={`w-full pl-12 pr-4 py-3 border-2 rounded-xl focus:outline-none transition-all ${
                            errors.phone ? 'border-red-500' : 'border-gray-200 focus:border-cyan-500'
                          }`}
                          placeholder="9876543210"
                          maxLength="10"
                        />
                      </div>
                      {errors.phone && (
                        <p className="mt-1 text-sm text-red-600">{errors.phone}</p>
                      )}
                    </div>

                    {/* Email */}
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Email Address *
                      </label>
                      <div className="relative">
                        <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                        <input
                          type="email"
                          name="email"
                          value={bookingData.email}
                          onChange={handleChange}
                          className={`w-full pl-12 pr-4 py-3 border-2 rounded-xl focus:outline-none transition-all ${
                            errors.email ? 'border-red-500' : 'border-gray-200 focus:border-cyan-500'
                          }`}
                          placeholder="you@example.com"
                        />
                      </div>
                      {errors.email && (
                        <p className="mt-1 text-sm text-red-600">{errors.email}</p>
                      )}
                    </div>
                  </div>
                </motion.div>
              )}

              {/* Step 2: Address */}
              {currentStep === 2 && (
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="space-y-6"
                >
                  <div>
                    <h2 className="text-2xl font-bold text-gray-900 mb-2">Collection Address</h2>
                    <p className="text-gray-600">Where should we collect the sample?</p>
                  </div>

                  <div className="space-y-6">
                    {/* Address */}
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Full Address *
                      </label>
                      <div className="relative">
                        <Home className="absolute left-4 top-4 w-5 h-5 text-gray-400" />
                        <textarea
                          name="address"
                          value={bookingData.address}
                          onChange={handleChange}
                          rows="3"
                          className={`w-full pl-12 pr-4 py-3 border-2 rounded-xl focus:outline-none transition-all resize-none ${
                            errors.address ? 'border-red-500' : 'border-gray-200 focus:border-cyan-500'
                          }`}
                          placeholder="House/Flat No., Building Name, Street"
                        />
                      </div>
                      {errors.address && (
                        <p className="mt-1 text-sm text-red-600">{errors.address}</p>
                      )}
                    </div>

                    {/* Landmark */}
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Landmark (Optional)
                      </label>
                      <div className="relative">
                        <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                        <input
                          type="text"
                          name="landmark"
                          value={bookingData.landmark}
                          onChange={handleChange}
                          className="w-full pl-12 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-cyan-500 transition-all"
                          placeholder="Near hospital, school, etc."
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {/* City */}
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                          City *
                        </label>
                        <input
                          type="text"
                          name="city"
                          value={bookingData.city}
                          onChange={handleChange}
                          className={`w-full px-4 py-3 border-2 rounded-xl focus:outline-none transition-all ${
                            errors.city ? 'border-red-500' : 'border-gray-200 focus:border-cyan-500'
                          }`}
                          placeholder="City"
                        />
                        {errors.city && (
                          <p className="mt-1 text-sm text-red-600">{errors.city}</p>
                        )}
                      </div>

                      {/* Pincode */}
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                          Pincode *
                        </label>
                        <input
                          type="text"
                          name="pincode"
                          value={bookingData.pincode}
                          onChange={handleChange}
                          className={`w-full px-4 py-3 border-2 rounded-xl focus:outline-none transition-all ${
                            errors.pincode ? 'border-red-500' : 'border-gray-200 focus:border-cyan-500'
                          }`}
                          placeholder="110001"
                          maxLength="6"
                        />
                        {errors.pincode && (
                          <p className="mt-1 text-sm text-red-600">{errors.pincode}</p>
                        )}
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* Step 3: Schedule */}
              {currentStep === 3 && (
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="space-y-6"
                >
                  <div>
                    <h2 className="text-2xl font-bold text-gray-900 mb-2">Schedule Collection</h2>
                    <p className="text-gray-600">Choose your preferred date and time</p>
                  </div>

                  <div className="space-y-6">
                    {/* Date */}
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Collection Date *
                      </label>
                      <div className="relative">
                        <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                        <input
                          type="date"
                          name="date"
                          value={bookingData.date}
                          onChange={handleChange}
                          min={today}
                          className={`w-full pl-12 pr-4 py-3 border-2 rounded-xl focus:outline-none transition-all ${
                            errors.date ? 'border-red-500' : 'border-gray-200 focus:border-cyan-500'
                          }`}
                        />
                      </div>
                      {errors.date && (
                        <p className="mt-1 text-sm text-red-600">{errors.date}</p>
                      )}
                    </div>

                    {/* Time Slots */}
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-3">
                        Time Slot *
                      </label>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        {timeSlots.map((slot) => (
                          <button
                            key={slot.value}
                            type="button"
                            onClick={() => {
                              setBookingData(prev => ({ ...prev, timeSlot: slot.value }));
                              setErrors(prev => ({ ...prev, timeSlot: '' }));
                            }}
                            className={`flex items-center justify-center space-x-2 px-4 py-3 rounded-xl border-2 transition-all ${
                              bookingData.timeSlot === slot.value
                                ? 'bg-gradient-to-r from-cyan-500 to-blue-600 border-cyan-500 text-white'
                                : 'bg-white border-gray-200 text-gray-700 hover:border-cyan-300'
                            }`}
                          >
                            <Clock className="w-5 h-5" />
                            <span className="font-medium">{slot.label}</span>
                          </button>
                        ))}
                      </div>
                      {errors.timeSlot && (
                        <p className="mt-2 text-sm text-red-600">{errors.timeSlot}</p>
                      )}
                    </div>

                    {/* Additional Notes */}
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Additional Notes (Optional)
                      </label>
                      <div className="relative">
                        <FileText className="absolute left-4 top-4 w-5 h-5 text-gray-400" />
                        <textarea
                          name="notes"
                          value={bookingData.notes}
                          onChange={handleChange}
                          rows="3"
                          className="w-full pl-12 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-cyan-500 transition-all resize-none"
                          placeholder="Any special instructions or requirements..."
                        />
                      </div>
                    </div>

                    {/* Fasting Info */}
                    {test.fasting && (
                      <div className="bg-orange-50 border border-orange-200 rounded-xl p-4 flex items-start space-x-3">
                        <AlertCircle className="w-5 h-5 text-orange-600 flex-shrink-0 mt-0.5" />
                        <div>
                          <p className="font-semibold text-orange-900 mb-1">Fasting Required</p>
                          <p className="text-sm text-orange-700">
                            Please ensure 8-12 hours of fasting before sample collection. Water is allowed.
                          </p>
                        </div>
                      </div>
                    )}
                  </div>
                </motion.div>
              )}

              {/* Step 4: Confirmation */}
              {currentStep === 4 && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-8"
                >
                  <div className="w-20 h-20 bg-gradient-to-r from-green-500 to-emerald-600 rounded-full flex items-center justify-center mx-auto mb-6">
                    <CheckCircle className="w-12 h-12 text-white" />
                  </div>
                  <h2 className="text-3xl font-bold text-gray-900 mb-3">Booking Confirmed!</h2>
                  <p className="text-lg text-gray-600 mb-8">
                    Your test has been successfully booked. We'll send you a confirmation via email and SMS.
                  </p>

                  <div className="bg-gradient-to-br from-cyan-50 to-blue-50 rounded-2xl p-6 mb-8 border border-cyan-100">
                    <p className="text-sm font-semibold text-gray-700 mb-4">Booking ID: <span className="text-cyan-600">BK-{Date.now()}</span></p>
                    <div className="space-y-3 text-left">
                      <div className="flex items-center justify-between">
                        <span className="text-gray-600">Test:</span>
                        <span className="font-semibold text-gray-900">{test.name}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-gray-600">Date:</span>
                        <span className="font-semibold text-gray-900">{bookingData.date}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-gray-600">Time:</span>
                        <span className="font-semibold text-gray-900">
                          {timeSlots.find(s => s.value === bookingData.timeSlot)?.label}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <Link
                      to="/dashboard"
                      className="inline-flex items-center justify-center space-x-2 bg-gradient-to-r from-cyan-500 to-blue-600 text-white px-6 py-3 rounded-xl font-semibold hover:shadow-lg transition-all"
                    >
                      <span>Go to Dashboard</span>
                      <ArrowRight className="w-5 h-5" />
                    </Link>
                    <Link
                      to="/tests"
                      className="inline-flex items-center justify-center space-x-2 bg-white text-gray-700 border-2 border-gray-300 px-6 py-3 rounded-xl font-semibold hover:border-gray-400 transition-all"
                    >
                      <span>Book Another Test</span>
                    </Link>
                  </div>
                </motion.div>
              )}

              {/* Navigation Buttons */}
              {currentStep < 4 && (
                <div className="flex items-center justify-between mt-8 pt-6 border-t border-gray-200">
                  {currentStep > 1 ? (
                    <button
                      onClick={handleBack}
                      className="flex items-center space-x-2 px-6 py-3 text-gray-700 border-2 border-gray-300 rounded-xl font-semibold hover:border-gray-400 transition-all"
                    >
                      <ArrowLeft className="w-5 h-5" />
                      <span>Back</span>
                    </button>
                  ) : (
                    <div></div>
                  )}

                  {currentStep < 3 ? (
                    <button
                      onClick={handleNext}
                      className="flex items-center space-x-2 bg-gradient-to-r from-cyan-500 to-blue-600 text-white px-6 py-3 rounded-xl font-semibold hover:shadow-lg transition-all group"
                    >
                      <span>Next</span>
                      <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    </button>
                  ) : (
                    <button
                      onClick={handleSubmit}
                      disabled={isLoading}
                      className="flex items-center space-x-2 bg-gradient-to-r from-green-500 to-emerald-600 text-white px-8 py-3 rounded-xl font-semibold hover:shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed group"
                    >
                      {isLoading ? (
                        <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      ) : (
                        <>
                          <span>Confirm Booking</span>
                          <CheckCircle className="w-5 h-5 group-hover:scale-110 transition-transform" />
                        </>
                      )}
                    </button>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Order Summary Sidebar */}
          {currentStep < 4 && (
            <div className="lg:col-span-1">
              <div className="sticky top-24 bg-white rounded-2xl shadow-lg border border-gray-100 p-6 space-y-6">
                <h3 className="text-lg font-bold text-gray-900">Order Summary</h3>

                {/* Test Info */}
                <div className="flex items-start space-x-4 pb-6 border-b border-gray-200">
                  <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center flex-shrink-0">
                    <TestTube className="w-6 h-6 text-white" />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold text-gray-900 mb-1">{test.name}</h4>
                    <p className="text-sm text-gray-600">{test.parameters} parameters</p>
                    <p className="text-xs text-gray-500 mt-1">Report in {test.duration}</p>
                  </div>
                </div>

                {/* Price Breakdown */}
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-gray-700">
                    <span>Test Price</span>
                    <span className="font-semibold">₹{test.originalPrice}</span>
                  </div>
                  <div className="flex items-center justify-between text-green-600">
                    <span>Discount</span>
                    <span className="font-semibold">-₹{test.originalPrice - test.price}</span>
                  </div>
                  <div className="flex items-center justify-between text-gray-700">
                    <span>Home Collection</span>
                    <span className="font-semibold text-green-600">FREE</span>
                  </div>
                  <div className="pt-3 border-t border-gray-200">
                    <div className="flex items-center justify-between">
                      <span className="text-lg font-bold text-gray-900">Total</span>
                      <span className="text-2xl font-bold bg-gradient-to-r from-cyan-600 to-blue-600 bg-clip-text text-transparent">
                        ₹{test.price}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Benefits */}
                <div className="bg-gradient-to-br from-cyan-50 to-blue-50 rounded-xl p-4 space-y-2">
                  <p className="text-sm font-semibold text-gray-900 mb-3">What's Included:</p>
                  {[
                    'Free home sample collection',
                    'NABL certified lab testing',
                    'Digital report in 24-48 hours',
                    'Doctor consultation (if needed)',
                  ].map((benefit, index) => (
                    <div key={index} className="flex items-center space-x-2">
                      <CheckCircle className="w-4 h-4 text-cyan-600 flex-shrink-0" />
                      <span className="text-xs text-gray-700">{benefit}</span>
                    </div>
                  ))}
                </div>

                {/* Help */}
                <div className="text-center pt-4 border-t border-gray-200">
                  <p className="text-sm text-gray-600 mb-2">Need Help?</p>
                  <a
                    href="tel:+918800112233"
                    className="text-cyan-600 hover:text-cyan-700 font-semibold text-sm"
                  >
                    Call +91 88001 12233
                  </a>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Booking;
