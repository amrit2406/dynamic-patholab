import { useState } from 'react';
import { motion } from 'framer-motion';
import { Routes, Route, Link, useLocation, Navigate } from 'react-router-dom';
import { 
  LayoutDashboard,
  Calendar,
  FileText,
  User,
  LogOut,
  Download,
  Eye,
  Clock,
  CheckCircle,
  XCircle,
  AlertCircle,
  TestTube,
  Home,
  Mail,
  Phone,
  MapPin,
  Edit,
  Save
} from 'lucide-react';

const UserDashboard = () => {
  const location = useLocation();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const navItems = [
    { path: '/dashboard', label: 'Overview', icon: LayoutDashboard },
    { path: '/dashboard/bookings', label: 'My Bookings', icon: Calendar },
    { path: '/dashboard/reports', label: 'My Reports', icon: FileText },
    { path: '/dashboard/profile', label: 'Profile', icon: User },
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          
          {/* Sidebar */}
          <div className="lg:w-64 flex-shrink-0">
            <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6 sticky top-24">
              
              {/* User Info */}
              <div className="text-center pb-6 border-b border-gray-200 mb-6">
                <div className="w-20 h-20 rounded-full bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center mx-auto mb-4">
                  <User className="w-10 h-10 text-white" />
                </div>
                <h3 className="font-bold text-gray-900 text-lg">John Doe</h3>
                <p className="text-sm text-gray-600">john.doe@example.com</p>
              </div>

              {/* Navigation */}
              <nav className="space-y-2">
                {navItems.map((item) => (
                  <Link
                    key={item.path}
                    to={item.path}
                    className={`flex items-center space-x-3 px-4 py-3 rounded-xl transition-all ${
                      isActive(item.path)
                        ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-lg'
                        : 'text-gray-700 hover:bg-gray-50'
                    }`}
                  >
                    <item.icon className="w-5 h-5" />
                    <span className="font-medium">{item.label}</span>
                  </Link>
                ))}
              </nav>

              {/* Logout */}
              <button className="w-full flex items-center space-x-3 px-4 py-3 mt-6 text-red-600 hover:bg-red-50 rounded-xl transition-all">
                <LogOut className="w-5 h-5" />
                <span className="font-medium">Logout</span>
              </button>
            </div>
          </div>

          {/* Main Content */}
          <div className="flex-1">
            <Routes>
              <Route index element={<Overview />} />
              <Route path="bookings" element={<MyBookings />} />
              <Route path="reports" element={<MyReports />} />
              <Route path="profile" element={<Profile />} />
            </Routes>
          </div>
        </div>
      </div>
    </div>
  );
};

// Overview Component
const Overview = () => {
  const stats = [
    { label: 'Total Bookings', value: '12', icon: Calendar, color: 'from-cyan-500 to-blue-600' },
    { label: 'Pending Tests', value: '2', icon: Clock, color: 'from-orange-500 to-red-600' },
    { label: 'Completed', value: '10', icon: CheckCircle, color: 'from-green-500 to-emerald-600' },
    { label: 'Reports', value: '10', icon: FileText, color: 'from-purple-500 to-pink-600' },
  ];

  const recentBookings = [
    {
      id: 'BK-1001',
      test: 'Complete Blood Count (CBC)',
      date: '2025-11-05',
      time: '10:00 AM - 12:00 PM',
      status: 'pending',
    },
    {
      id: 'BK-1002',
      test: 'Lipid Profile',
      date: '2025-11-03',
      time: '8:00 AM - 10:00 AM',
      status: 'completed',
    },
    {
      id: 'BK-1003',
      test: 'Thyroid Profile',
      date: '2025-10-28',
      time: '6:00 AM - 8:00 AM',
      status: 'completed',
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-8"
    >
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Dashboard Overview</h1>
        <p className="text-gray-600">Welcome back! Here's your health summary</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6"
          >
            <div className="flex items-center justify-between mb-4">
              <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center`}>
                <stat.icon className="w-6 h-6 text-white" />
              </div>
            </div>
            <p className="text-3xl font-bold text-gray-900 mb-1">{stat.value}</p>
            <p className="text-sm text-gray-600">{stat.label}</p>
          </motion.div>
        ))}
      </div>

      {/* Recent Bookings */}
      <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-gray-900">Recent Bookings</h2>
          <Link
            to="/dashboard/bookings"
            className="text-cyan-600 hover:text-cyan-700 font-medium text-sm"
          >
            View All
          </Link>
        </div>

        <div className="space-y-4">
          {recentBookings.map((booking) => (
            <div
              key={booking.id}
              className="flex items-center justify-between p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-all"
            >
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center">
                  <TestTube className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="font-semibold text-gray-900">{booking.test}</p>
                  <p className="text-sm text-gray-600">{booking.date} • {booking.time}</p>
                </div>
              </div>
              <div>
                {booking.status === 'pending' && (
                  <span className="inline-flex items-center space-x-2 bg-orange-100 text-orange-700 px-3 py-1 rounded-full text-xs font-semibold">
                    <Clock className="w-3 h-3" />
                    <span>Pending</span>
                  </span>
                )}
                {booking.status === 'completed' && (
                  <span className="inline-flex items-center space-x-2 bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-semibold">
                    <CheckCircle className="w-3 h-3" />
                    <span>Completed</span>
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Link
          to="/tests"
          className="bg-gradient-to-r from-cyan-500 to-blue-600 text-white rounded-2xl p-6 hover:shadow-xl transition-all group"
        >
          <TestTube className="w-10 h-10 mb-4 group-hover:scale-110 transition-transform" />
          <h3 className="text-xl font-bold mb-2">Book a New Test</h3>
          <p className="text-cyan-50">Browse and book from 100+ available tests</p>
        </Link>

        <Link
          to="/dashboard/reports"
          className="bg-white border-2 border-gray-200 rounded-2xl p-6 hover:border-cyan-500 hover:shadow-xl transition-all group"
        >
          <FileText className="w-10 h-10 text-cyan-600 mb-4 group-hover:scale-110 transition-transform" />
          <h3 className="text-xl font-bold text-gray-900 mb-2">View Reports</h3>
          <p className="text-gray-600">Access and download your test reports</p>
        </Link>
      </div>
    </motion.div>
  );
};

// My Bookings Component
const MyBookings = () => {
  const bookings = [
    {
      id: 'BK-1001',
      test: 'Complete Blood Count (CBC)',
      date: '2025-11-05',
      time: '10:00 AM - 12:00 PM',
      status: 'pending',
      address: '123 Main Street, New Delhi - 110001',
      price: 299,
    },
    {
      id: 'BK-1002',
      test: 'Lipid Profile',
      date: '2025-11-03',
      time: '8:00 AM - 10:00 AM',
      status: 'sample_collected',
      address: '123 Main Street, New Delhi - 110001',
      price: 449,
    },
    {
      id: 'BK-1003',
      test: 'Thyroid Profile',
      date: '2025-10-28',
      time: '6:00 AM - 8:00 AM',
      status: 'completed',
      address: '123 Main Street, New Delhi - 110001',
      price: 599,
    },
    {
      id: 'BK-1004',
      test: 'Diabetes Screening',
      date: '2025-10-20',
      time: '10:00 AM - 12:00 PM',
      status: 'completed',
      address: '123 Main Street, New Delhi - 110001',
      price: 399,
    },
  ];

  const getStatusBadge = (status) => {
    switch (status) {
      case 'pending':
        return (
          <span className="inline-flex items-center space-x-2 bg-orange-100 text-orange-700 px-3 py-1.5 rounded-full text-xs font-semibold">
            <Clock className="w-4 h-4" />
            <span>Pending Collection</span>
          </span>
        );
      case 'sample_collected':
        return (
          <span className="inline-flex items-center space-x-2 bg-blue-100 text-blue-700 px-3 py-1.5 rounded-full text-xs font-semibold">
            <AlertCircle className="w-4 h-4" />
            <span>Processing</span>
          </span>
        );
      case 'completed':
        return (
          <span className="inline-flex items-center space-x-2 bg-green-100 text-green-700 px-3 py-1.5 rounded-full text-xs font-semibold">
            <CheckCircle className="w-4 h-4" />
            <span>Completed</span>
          </span>
        );
      case 'cancelled':
        return (
          <span className="inline-flex items-center space-x-2 bg-red-100 text-red-700 px-3 py-1.5 rounded-full text-xs font-semibold">
            <XCircle className="w-4 h-4" />
            <span>Cancelled</span>
          </span>
        );
      default:
        return null;
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
    >
      <div>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">My Bookings</h1>
        <p className="text-gray-600">View and manage your test bookings</p>
      </div>

      <div className="space-y-4">
        {bookings.map((booking) => (
          <div
            key={booking.id}
            className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6 hover:shadow-xl transition-all"
          >
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
              <div className="flex items-start space-x-4 flex-1">
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center flex-shrink-0">
                  <TestTube className="w-7 h-7 text-white" />
                </div>
                <div className="flex-1">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <h3 className="text-lg font-bold text-gray-900 mb-1">{booking.test}</h3>
                      <p className="text-sm text-gray-600">Booking ID: {booking.id}</p>
                    </div>
                    <div className="hidden lg:block">
                      {getStatusBadge(booking.status)}
                    </div>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-4">
                    <div className="flex items-center space-x-2 text-sm text-gray-600">
                      <Calendar className="w-4 h-4 text-cyan-600" />
                      <span>{booking.date}</span>
                    </div>
                    <div className="flex items-center space-x-2 text-sm text-gray-600">
                      <Clock className="w-4 h-4 text-cyan-600" />
                      <span>{booking.time}</span>
                    </div>
                    <div className="flex items-start space-x-2 text-sm text-gray-600 sm:col-span-2">
                      <MapPin className="w-4 h-4 text-cyan-600 flex-shrink-0 mt-0.5" />
                      <span>{booking.address}</span>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="flex items-center justify-between lg:flex-col lg:items-end gap-4">
                <div className="lg:hidden">
                  {getStatusBadge(booking.status)}
                </div>
                <div className="text-right">
                  <p className="text-2xl font-bold bg-gradient-to-r from-cyan-600 to-blue-600 bg-clip-text text-transparent">
                    ₹{booking.price}
                  </p>
                  {booking.status === 'completed' && (
                    <Link
                      to="/dashboard/reports"
                      className="inline-flex items-center space-x-1 text-sm text-cyan-600 hover:text-cyan-700 font-medium mt-2"
                    >
                      <Eye className="w-4 h-4" />
                      <span>View Report</span>
                    </Link>
                  )}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );
};

// My Reports Component
const MyReports = () => {
  const reports = [
    {
      id: 'RPT-1003',
      bookingId: 'BK-1003',
      test: 'Thyroid Profile (T3, T4, TSH)',
      date: '2025-10-30',
      uploadDate: '2025-10-30',
      status: 'available',
    },
    {
      id: 'RPT-1004',
      bookingId: 'BK-1004',
      test: 'Diabetes Screening (HbA1c)',
      date: '2025-10-22',
      uploadDate: '2025-10-23',
      status: 'available',
    },
    {
      id: 'RPT-1005',
      bookingId: 'BK-1005',
      test: 'Liver Function Test (LFT)',
      date: '2025-10-15',
      uploadDate: '2025-10-17',
      status: 'available',
    },
    {
      id: 'RPT-1006',
      bookingId: 'BK-1006',
      test: 'Complete Blood Count (CBC)',
      date: '2025-10-08',
      uploadDate: '2025-10-09',
      status: 'available',
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
    >
      <div>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">My Reports</h1>
        <p className="text-gray-600">Download and view your test reports</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {reports.map((report) => (
          <div
            key={report.id}
            className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6 hover:shadow-xl transition-all"
          >
            <div className="flex items-start justify-between mb-4">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500 to-pink-600 flex items-center justify-center">
                <FileText className="w-6 h-6 text-white" />
              </div>
              <span className="inline-flex items-center space-x-2 bg-green-100 text-green-700 px-3 py-1.5 rounded-full text-xs font-semibold">
                <CheckCircle className="w-3 h-3" />
                <span>Available</span>
              </span>
            </div>

            <h3 className="text-lg font-bold text-gray-900 mb-2">{report.test}</h3>
            <div className="space-y-2 mb-4">
              <p className="text-sm text-gray-600">Report ID: {report.id}</p>
              <p className="text-sm text-gray-600">Test Date: {report.date}</p>
              <p className="text-sm text-gray-600">Uploaded: {report.uploadDate}</p>
            </div>

            <div className="flex space-x-3">
              <button className="flex-1 flex items-center justify-center space-x-2 bg-gradient-to-r from-cyan-500 to-blue-600 text-white py-2.5 rounded-xl font-semibold hover:shadow-lg transition-all group">
                <Eye className="w-4 h-4" />
                <span>View</span>
              </button>
              <button className="flex-1 flex items-center justify-center space-x-2 bg-gray-100 text-gray-700 py-2.5 rounded-xl font-semibold hover:bg-gray-200 transition-all group">
                <Download className="w-4 h-4" />
                <span>Download</span>
              </button>
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );
};

// Profile Component
const Profile = () => {
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: 'John Doe',
    email: 'john.doe@example.com',
    phone: '9876543210',
    age: '32',
    gender: 'male',
    address: '123 Main Street',
    city: 'New Delhi',
    pincode: '110001',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSave = () => {
    // Save logic here
    setIsEditing(false);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
    >
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">My Profile</h1>
          <p className="text-gray-600">Manage your account information</p>
        </div>
        {!isEditing ? (
          <button
            onClick={() => setIsEditing(true)}
            className="flex items-center space-x-2 bg-gradient-to-r from-cyan-500 to-blue-600 text-white px-6 py-3 rounded-xl font-semibold hover:shadow-lg transition-all"
          >
            <Edit className="w-5 h-5" />
            <span>Edit Profile</span>
          </button>
        ) : (
          <button
            onClick={handleSave}
            className="flex items-center space-x-2 bg-gradient-to-r from-green-500 to-emerald-600 text-white px-6 py-3 rounded-xl font-semibold hover:shadow-lg transition-all"
          >
            <Save className="w-5 h-5" />
            <span>Save Changes</span>
          </button>
        )}
      </div>

      <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-8">
        {/* Profile Picture */}
        <div className="flex items-center space-x-6 pb-8 border-b border-gray-200 mb-8">
          <div className="w-24 h-24 rounded-full bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center">
            <User className="w-12 h-12 text-white" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-gray-900 mb-1">{formData.name}</h3>
            <p className="text-gray-600 mb-2">{formData.email}</p>
            <button className="text-sm text-cyan-600 hover:text-cyan-700 font-medium">
              Change Photo
            </button>
          </div>
        </div>

        {/* Form */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Full Name */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Full Name
            </label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              disabled={!isEditing}
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-cyan-500 disabled:bg-gray-50 disabled:text-gray-600"
            />
          </div>

          {/* Email */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Email Address
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              disabled={!isEditing}
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-cyan-500 disabled:bg-gray-50 disabled:text-gray-600"
            />
          </div>

          {/* Phone */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Phone Number
            </label>
            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              disabled={!isEditing}
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-cyan-500 disabled:bg-gray-50 disabled:text-gray-600"
            />
          </div>

          {/* Age */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Age
            </label>
            <input
              type="number"
              name="age"
              value={formData.age}
              onChange={handleChange}
              disabled={!isEditing}
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-cyan-500 disabled:bg-gray-50 disabled:text-gray-600"
            />
          </div>

          {/* Gender */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Gender
            </label>
            <select
              name="gender"
              value={formData.gender}
              onChange={handleChange}
              disabled={!isEditing}
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-cyan-500 disabled:bg-gray-50 disabled:text-gray-600"
            >
              <option value="male">Male</option>
              <option value="female">Female</option>
              <option value="other">Other</option>
            </select>
          </div>

          {/* Address */}
          <div className="md:col-span-2">
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Address
            </label>
            <input
              type="text"
              name="address"
              value={formData.address}
              onChange={handleChange}
              disabled={!isEditing}
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-cyan-500 disabled:bg-gray-50 disabled:text-gray-600"
            />
          </div>

          {/* City */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              City
            </label>
            <input
              type="text"
              name="city"
              value={formData.city}
              onChange={handleChange}
              disabled={!isEditing}
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-cyan-500 disabled:bg-gray-50 disabled:text-gray-600"
            />
          </div>

          {/* Pincode */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Pincode
            </label>
            <input
              type="text"
              name="pincode"
              value={formData.pincode}
              onChange={handleChange}
              disabled={!isEditing}
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-cyan-500 disabled:bg-gray-50 disabled:text-gray-600"
            />
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default UserDashboard;
