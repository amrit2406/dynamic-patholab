// Helper Functions

export const formatDate = (dateString) => {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-IN', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
};

export const formatCurrency = (amount) => {
  return `₹${amount.toLocaleString('en-IN')}`;
};

export const getStatusColor = (status) => {
  const colors = {
    pending: 'bg-orange-100 text-orange-700',
    sample_collected: 'bg-blue-100 text-blue-700',
    completed: 'bg-green-100 text-green-700',
    cancelled: 'bg-red-100 text-red-700',
    available: 'bg-green-100 text-green-700',
  };
  return colors[status] || 'bg-gray-100 text-gray-700';
};

export const validateEmail = (email) => {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
};

export const validatePhone = (phone) => {
  const re = /^[0-9]{10}$/;
  return re.test(phone);
};

export const validatePincode = (pincode) => {
  const re = /^[0-9]{6}$/;
  return re.test(pincode);
};

export const getTimeSlotLabel = (timeSlot) => {
  const slots = {
    '06:00-08:00': '6:00 AM - 8:00 AM',
    '08:00-10:00': '8:00 AM - 10:00 AM',
    '10:00-12:00': '10:00 AM - 12:00 PM',
    '12:00-14:00': '12:00 PM - 2:00 PM',
    '14:00-16:00': '2:00 PM - 4:00 PM',
    '16:00-18:00': '4:00 PM - 6:00 PM',
  };
  return slots[timeSlot] || timeSlot;
};

export const calculateDiscount = (originalPrice, discountedPrice) => {
  return Math.round(((originalPrice - discountedPrice) / originalPrice) * 100);
};
