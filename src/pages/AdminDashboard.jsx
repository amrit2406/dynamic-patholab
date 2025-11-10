import { useState } from 'react';
import { motion } from 'framer-motion';
import { Routes, Route, Link, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard,
  TestTube,
  Calendar,
  Upload,
  TrendingUp,
  LogOut,
  Users,
  DollarSign,
  Activity,
  Plus,
  Edit,
  Trash2,
  Search,
  Filter,
  CheckCircle,
  Clock,
  XCircle,
  Eye,
  Download,
  FileText,
  Mail,
  Phone,
  MapPin,
  Save,
  X
} from 'lucide-react';

const AdminDashboard = () => {
  const location = useLocation();

  const navItems = [
    { path: '/admin/dashboard', label: 'Overview', icon: LayoutDashboard },
    { path: '/admin/dashboard/tests', label: 'Manage Tests', icon: TestTube },
    { path: '/admin/dashboard/bookings', label: 'Bookings', icon: Calendar },
    { path: '/admin/dashboard/reports', label: 'Upload Reports', icon: Upload },
    { path: '/admin/dashboard/analytics', label: 'Analytics', icon: TrendingUp },
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          
          {/* Sidebar */}
          <div className="lg:w-64 flex-shrink-0">
            <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6 sticky top-24">
              
              {/* Admin Info */}
              <div className="text-center pb-6 border-b border-gray-200 mb-6">
                <div className="w-20 h-20 rounded-full bg-gradient-to-br from-purple-500 to-pink-600 flex items-center justify-center mx-auto mb-4">
                  <Users className="w-10 h-10 text-white" />
                </div>
                <h3 className="font-bold text-gray-900 text-lg">Admin Panel</h3>
                <p className="text-sm text-gray-600">admin@diagnohealth.com</p>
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
              <Route index element={<AdminOverview />} />
              <Route path="tests" element={<ManageTests />} />
              <Route path="bookings" element={<ManageBookings />} />
              <Route path="reports" element={<UploadReports />} />
              <Route path="analytics" element={<Analytics />} />
            </Routes>
          </div>
        </div>
      </div>
    </div>
  );
};

// Admin Overview Component
const AdminOverview = () => {
  const stats = [
    { label: 'Total Bookings', value: '2,456', change: '+12%', icon: Calendar, color: 'from-cyan-500 to-blue-600' },
    { label: 'Total Revenue', value: '₹12.5L', change: '+8%', icon: DollarSign, color: 'from-green-500 to-emerald-600' },
    { label: 'Active Users', value: '1,234', change: '+15%', icon: Users, color: 'from-purple-500 to-pink-600' },
    { label: 'Pending Tests', value: '45', change: '-5%', icon: Activity, color: 'from-orange-500 to-red-600' },
  ];

  const recentBookings = [
    { id: 'BK-1001', patient: 'John Doe', test: 'CBC', date: '2025-11-05', status: 'pending' },
    { id: 'BK-1002', patient: 'Jane Smith', test: 'Lipid Profile', date: '2025-11-05', status: 'completed' },
    { id: 'BK-1003', patient: 'Mike Johnson', test: 'Thyroid', date: '2025-11-04', status: 'sample_collected' },
    { id: 'BK-1004', patient: 'Sarah Williams', test: 'Diabetes', date: '2025-11-04', status: 'pending' },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-8"
    >
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Admin Dashboard</h1>
        <p className="text-gray-600">Manage your diagnostic lab operations</p>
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
              <span className={`text-sm font-semibold ${stat.change.startsWith('+') ? 'text-green-600' : 'text-red-600'}`}>
                {stat.change}
              </span>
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
            to="/admin/dashboard/bookings"
            className="text-cyan-600 hover:text-cyan-700 font-medium text-sm"
          >
            View All
          </Link>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Booking ID</th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Patient</th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Test</th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Date</th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Status</th>
              </tr>
            </thead>
            <tbody>
              {recentBookings.map((booking) => (
                <tr key={booking.id} className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="py-3 px-4 text-sm font-medium text-gray-900">{booking.id}</td>
                  <td className="py-3 px-4 text-sm text-gray-700">{booking.patient}</td>
                  <td className="py-3 px-4 text-sm text-gray-700">{booking.test}</td>
                  <td className="py-3 px-4 text-sm text-gray-700">{booking.date}</td>
                  <td className="py-3 px-4">
                    {booking.status === 'pending' && (
                      <span className="inline-flex items-center space-x-1 bg-orange-100 text-orange-700 px-2 py-1 rounded-full text-xs font-semibold">
                        <Clock className="w-3 h-3" />
                        <span>Pending</span>
                      </span>
                    )}
                    {booking.status === 'completed' && (
                      <span className="inline-flex items-center space-x-1 bg-green-100 text-green-700 px-2 py-1 rounded-full text-xs font-semibold">
                        <CheckCircle className="w-3 h-3" />
                        <span>Completed</span>
                      </span>
                    )}
                    {booking.status === 'sample_collected' && (
                      <span className="inline-flex items-center space-x-1 bg-blue-100 text-blue-700 px-2 py-1 rounded-full text-xs font-semibold">
                        <Activity className="w-3 h-3" />
                        <span>Processing</span>
                      </span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </motion.div>
  );
};

// Manage Tests Component
const ManageTests = () => {
  const [showAddModal, setShowAddModal] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const tests = [
    { id: 1, name: 'Complete Blood Count (CBC)', category: 'Blood Tests', price: 299, parameters: 28, active: true },
    { id: 2, name: 'Lipid Profile', category: 'Cardiac', price: 449, parameters: 8, active: true },
    { id: 3, name: 'Thyroid Profile', category: 'Thyroid', price: 599, parameters: 3, active: true },
    { id: 4, name: 'Diabetes Screening', category: 'Diabetes', price: 399, parameters: 2, active: true },
    { id: 5, name: 'Liver Function Test', category: 'Liver', price: 499, parameters: 12, active: false },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
    >
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Manage Tests</h1>
          <p className="text-gray-600">Add, edit, or remove diagnostic tests</p>
        </div>
        <button
          onClick={() => setShowAddModal(true)}
          className="flex items-center space-x-2 bg-gradient-to-r from-cyan-500 to-blue-600 text-white px-6 py-3 rounded-xl font-semibold hover:shadow-lg transition-all"
        >
          <Plus className="w-5 h-5" />
          <span>Add New Test</span>
        </button>
      </div>

      {/* Search & Filter */}
      <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search tests..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-cyan-500"
            />
          </div>
          <button className="flex items-center space-x-2 bg-gray-100 text-gray-700 px-6 py-3 rounded-xl font-semibold hover:bg-gray-200 transition-all">
            <Filter className="w-5 h-5" />
            <span>Filter</span>
          </button>
        </div>
      </div>

      {/* Tests Table */}
      <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="text-left py-4 px-6 text-sm font-semibold text-gray-700">Test Name</th>
                <th className="text-left py-4 px-6 text-sm font-semibold text-gray-700">Category</th>
                <th className="text-left py-4 px-6 text-sm font-semibold text-gray-700">Price</th>
                <th className="text-left py-4 px-6 text-sm font-semibold text-gray-700">Parameters</th>
                <th className="text-left py-4 px-6 text-sm font-semibold text-gray-700">Status</th>
                <th className="text-left py-4 px-6 text-sm font-semibold text-gray-700">Actions</th>
              </tr>
            </thead>
            <tbody>
              {tests.map((test) => (
                <tr key={test.id} className="border-t border-gray-100 hover:bg-gray-50">
                  <td className="py-4 px-6 text-sm font-medium text-gray-900">{test.name}</td>
                  <td className="py-4 px-6 text-sm text-gray-700">{test.category}</td>
                  <td className="py-4 px-6 text-sm font-semibold text-gray-900">₹{test.price}</td>
                  <td className="py-4 px-6 text-sm text-gray-700">{test.parameters}</td>
                  <td className="py-4 px-6">
                    {test.active ? (
                      <span className="inline-flex items-center space-x-1 bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-semibold">
                        <CheckCircle className="w-3 h-3" />
                        <span>Active</span>
                      </span>
                    ) : (
                      <span className="inline-flex items-center space-x-1 bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-xs font-semibold">
                        <XCircle className="w-3 h-3" />
                        <span>Inactive</span>
                      </span>
                    )}
                  </td>
                  <td className="py-4 px-6">
                    <div className="flex items-center space-x-2">
                      <button className="p-2 text-cyan-600 hover:bg-cyan-50 rounded-lg transition-all">
                        <Edit className="w-4 h-4" />
                      </button>
                      <button className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-all">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </motion.div>
  );
};

// Manage Bookings Component
const ManageBookings = () => {
  const [selectedStatus, setSelectedStatus] = useState('all');

  const bookings = [
    {
      id: 'BK-1001',
      patient: 'John Doe',
      phone: '9876543210',
      test: 'Complete Blood Count (CBC)',
      date: '2025-11-05',
      time: '10:00 AM - 12:00 PM',
      status: 'pending',
      address: '123 Main Street, New Delhi - 110001',
    },
    {
      id: 'BK-1002',
      patient: 'Jane Smith',
      phone: '9876543211',
      test: 'Lipid Profile',
      date: '2025-11-05',
      time: '8:00 AM - 10:00 AM',
      status: 'sample_collected',
      address: '456 Park Avenue, Mumbai - 400001',
    },
    {
      id: 'BK-1003',
      patient: 'Mike Johnson',
      phone: '9876543212',
      test: 'Thyroid Profile',
      date: '2025-11-04',
      time: '6:00 AM - 8:00 AM',
      status: 'completed',
      address: '789 Lake Road, Bangalore - 560001',
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
    >
      <div>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Manage Bookings</h1>
        <p className="text-gray-600">View and update booking statuses</p>
      </div>

      {/* Status Filter */}
      <div className="flex space-x-3 overflow-x-auto pb-2">
        {['all', 'pending', 'sample_collected', 'completed'].map((status) => (
          <button
            key={status}
            onClick={() => setSelectedStatus(status)}
            className={`px-6 py-2.5 rounded-xl font-semibold whitespace-nowrap transition-all ${
              selectedStatus === status
                ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-lg'
                : 'bg-white text-gray-700 border-2 border-gray-200 hover:border-cyan-300'
            }`}
          >
            {status.charAt(0).toUpperCase() + status.slice(1).replace('_', ' ')}
          </button>
        ))}
      </div>

      {/* Bookings List */}
      <div className="space-y-4">
        {bookings.map((booking) => (
          <div key={booking.id} className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6">
            <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6">
              <div className="flex-1 space-y-4">
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="text-lg font-bold text-gray-900 mb-1">{booking.test}</h3>
                    <p className="text-sm text-gray-600">Booking ID: {booking.id}</p>
                  </div>
                  {booking.status === 'pending' && (
                    <span className="inline-flex items-center space-x-2 bg-orange-100 text-orange-700 px-3 py-1.5 rounded-full text-xs font-semibold">
                      <Clock className="w-4 h-4" />
                      <span>Pending</span>
                    </span>
                  )}
                  {booking.status === 'sample_collected' && (
                    <span className="inline-flex items-center space-x-2 bg-blue-100 text-blue-700 px-3 py-1.5 rounded-full text-xs font-semibold">
                      <Activity className="w-4 h-4" />
                      <span>Processing</span>
                    </span>
                  )}
                  {booking.status === 'completed' && (
                    <span className="inline-flex items-center space-x-2 bg-green-100 text-green-700 px-3 py-1.5 rounded-full text-xs font-semibold">
                      <CheckCircle className="w-4 h-4" />
                      <span>Completed</span>
                    </span>
                  )}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <div className="flex items-center space-x-2 text-sm">
                      <Users className="w-4 h-4 text-cyan-600" />
                      <span className="text-gray-700 font-medium">{booking.patient}</span>
                    </div>
                    <div className="flex items-center space-x-2 text-sm">
                      <Phone className="w-4 h-4 text-cyan-600" />
                      <span className="text-gray-700">{booking.phone}</span>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center space-x-2 text-sm">
                      <Calendar className="w-4 h-4 text-cyan-600" />
                      <span className="text-gray-700">{booking.date}</span>
                    </div>
                    <div className="flex items-center space-x-2 text-sm">
                      <Clock className="w-4 h-4 text-cyan-600" />
                      <span className="text-gray-700">{booking.time}</span>
                    </div>
                  </div>
                  <div className="md:col-span-2">
                    <div className="flex items-start space-x-2 text-sm">
                      <MapPin className="w-4 h-4 text-cyan-600 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">{booking.address}</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex lg:flex-col gap-2">
                {booking.status === 'pending' && (
                  <button className="flex-1 lg:flex-none flex items-center justify-center space-x-2 bg-gradient-to-r from-cyan-500 to-blue-600 text-white px-4 py-2.5 rounded-xl font-semibold hover:shadow-lg transition-all">
                    <CheckCircle className="w-4 h-4" />
                    <span>Mark Collected</span>
                  </button>
                )}
                {booking.status === 'sample_collected' && (
                  <button className="flex-1 lg:flex-none flex items-center justify-center space-x-2 bg-gradient-to-r from-purple-500 to-pink-600 text-white px-4 py-2.5 rounded-xl font-semibold hover:shadow-lg transition-all">
                    <Upload className="w-4 h-4" />
                    <span>Upload Report</span>
                  </button>
                )}
                <button className="flex-1 lg:flex-none flex items-center justify-center space-x-2 bg-gray-100 text-gray-700 px-4 py-2.5 rounded-xl font-semibold hover:bg-gray-200 transition-all">
                  <Eye className="w-4 h-4" />
                  <span>View Details</span>
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );
};

// Upload Reports Component
const UploadReports = () => {
  const [selectedFile, setSelectedFile] = useState(null);

  const pendingReports = [
    { id: 'BK-1002', patient: 'Jane Smith', test: 'Lipid Profile', date: '2025-11-03' },
    { id: 'BK-1007', patient: 'Robert Brown', test: 'Diabetes Screening', date: '2025-11-02' },
    { id: 'BK-1009', patient: 'Emily Davis', test: 'Liver Function Test', date: '2025-11-01' },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
    >
      <div>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Upload Reports</h1>
        <p className="text-gray-600">Upload test reports for completed bookings</p>
      </div>

      {/* Pending Reports */}
      <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6">
        <h2 className="text-xl font-bold text-gray-900 mb-6">Pending Report Uploads</h2>
        
        <div className="space-y-4">
          {pendingReports.map((report) => (
            <div
              key={report.id}
              className="flex flex-col sm:flex-row sm:items-center justify-between p-4 bg-gray-50 rounded-xl gap-4"
            >
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-purple-500 to-pink-600 flex items-center justify-center">
                  <FileText className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="font-semibold text-gray-900">{report.test}</p>
                  <p className="text-sm text-gray-600">{report.patient} • {report.id}</p>
                  <p className="text-xs text-gray-500 mt-1">Sample collected on {report.date}</p>
                </div>
              </div>
              <button className="flex items-center justify-center space-x-2 bg-gradient-to-r from-cyan-500 to-blue-600 text-white px-6 py-2.5 rounded-xl font-semibold hover:shadow-lg transition-all">
                <Upload className="w-4 h-4" />
                <span>Upload Report</span>
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Upload Form */}
      <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-8">
        <h2 className="text-xl font-bold text-gray-900 mb-6">Upload New Report</h2>
        
        <div className="space-y-6">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Booking ID
            </label>
            <input
              type="text"
              placeholder="Enter booking ID (e.g., BK-1002)"
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-cyan-500"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Upload Report (PDF)
            </label>
            <div className="border-2 border-dashed border-gray-300 rounded-xl p-8 text-center hover:border-cyan-500 transition-all cursor-pointer">
              <Upload className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-700 font-medium mb-2">
                {selectedFile ? selectedFile.name : 'Click to upload or drag and drop'}
              </p>
              <p className="text-sm text-gray-500">PDF files only (Max 10MB)</p>
              <input
                type="file"
                accept=".pdf"
                onChange={(e) => setSelectedFile(e.target.files[0])}
                className="hidden"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Additional Notes (Optional)
            </label>
            <textarea
              rows="4"
              placeholder="Add any notes for the patient..."
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-cyan-500 resize-none"
            />
          </div>

          <button className="w-full flex items-center justify-center space-x-2 bg-gradient-to-r from-green-500 to-emerald-600 text-white py-3 rounded-xl font-semibold hover:shadow-lg transition-all">
            <Save className="w-5 h-5" />
            <span>Upload & Notify Patient</span>
          </button>
        </div>
      </div>
    </motion.div>
  );
};

// Analytics Component
const Analytics = () => {
  const monthlyData = [
    { month: 'Jan', bookings: 145, revenue: 58000 },
    { month: 'Feb', bookings: 167, revenue: 67000 },
    { month: 'Mar', bookings: 189, revenue: 75000 },
    { month: 'Apr', bookings: 201, revenue: 82000 },
    { month: 'May', bookings: 234, revenue: 95000 },
    { month: 'Jun', bookings: 256, revenue: 103000 },
  ];

  const topTests = [
    { name: 'Complete Blood Count', bookings: 245, revenue: 73255 },
    { name: 'Lipid Profile', bookings: 189, revenue: 84861 },
    { name: 'Thyroid Profile', bookings: 156, revenue: 93444 },
    { name: 'Diabetes Screening', bookings: 134, revenue: 53466 },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-8"
    >
      <div>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Analytics</h1>
        <p className="text-gray-600">Monitor your lab's performance metrics</p>
      </div>

      {/* Monthly Overview */}
      <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6">
        <h2 className="text-xl font-bold text-gray-900 mb-6">Monthly Performance</h2>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Month</th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Bookings</th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Revenue</th>
              </tr>
            </thead>
            <tbody>
              {monthlyData.map((data, index) => (
                <tr key={index} className="border-b border-gray-100">
                  <td className="py-3 px-4 text-sm font-medium text-gray-900">{data.month}</td>
                  <td className="py-3 px-4 text-sm text-gray-700">{data.bookings}</td>
                  <td className="py-3 px-4 text-sm font-semibold text-gray-900">₹{data.revenue.toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Top Tests */}
      <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6">
        <h2 className="text-xl font-bold text-gray-900 mb-6">Top Performing Tests</h2>
        <div className="space-y-4">
          {topTests.map((test, index) => (
            <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
              <div className="flex items-center space-x-4">
                <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center text-white font-bold">
                  {index + 1}
                </div>
                <div>
                  <p className="font-semibold text-gray-900">{test.name}</p>
                  <p className="text-sm text-gray-600">{test.bookings} bookings</p>
                </div>
              </div>
              <p className="text-lg font-bold bg-gradient-to-r from-cyan-600 to-blue-600 bg-clip-text text-transparent">
                ₹{test.revenue.toLocaleString()}
              </p>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

export default AdminDashboard;
