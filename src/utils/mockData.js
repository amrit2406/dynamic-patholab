// Mock Data for the Application

export const tests = [
  {
    id: 1,
    name: 'Complete Blood Count (CBC)',
    category: 'blood',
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
  // Add more tests as needed
];

export const users = [
  {
    id: 1,
    name: 'John Doe',
    email: 'john.doe@example.com',
    phone: '9876543210',
    age: 32,
    gender: 'male',
    address: '123 Main Street',
    city: 'New Delhi',
    pincode: '110001',
    role: 'user',
  },
  {
    id: 2,
    name: 'Admin User',
    email: 'admin@diagnohealth.com',
    phone: '9876543211',
    role: 'admin',
  },
];

export const bookings = [
  {
    id: 'BK-1001',
    userId: 1,
    testId: 1,
    patientName: 'John Doe',
    age: 32,
    gender: 'male',
    phone: '9876543210',
    email: 'john.doe@example.com',
    address: '123 Main Street, New Delhi - 110001',
    landmark: 'Near Metro Station',
    city: 'New Delhi',
    pincode: '110001',
    date: '2025-11-05',
    timeSlot: '10:00-12:00',
    status: 'pending', // pending, sample_collected, completed, cancelled
    notes: '',
    createdAt: '2025-11-01T10:30:00',
  },
  // Add more bookings as needed
];

export const reports = [
  {
    id: 'RPT-1003',
    bookingId: 'BK-1003',
    testId: 3,
    userId: 1,
    testName: 'Thyroid Profile (T3, T4, TSH)',
    testDate: '2025-10-28',
    uploadDate: '2025-10-30',
    status: 'available',
    fileUrl: '/reports/sample-report.pdf',
  },
  // Add more reports as needed
];
