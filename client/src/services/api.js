import axios from 'axios';

const API = axios.create({
  baseURL: '/api',
  headers: {
    'Content-Type': 'application/json'
  }
});

// Interceptor to attach JWT Token from localStorage
API.interceptors.request.use((config) => {
  const token = localStorage.getItem('cit_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
}, (error) => {
  return Promise.reject(error);
});

// Interceptor for API Responses
API.interceptors.response.use(
  (response) => response.data,
  (error) => {
    const message = error.response?.data?.message || error.message || 'An unexpected error occurred';
    return Promise.reject({ message, status: error.response?.status });
  }
);

export default API;

// API Domain Services
export const authService = {
  login: (credentials) => API.post('/auth/login', credentials),
  getMe: () => API.get('/auth/me'),
  forgotPassword: (data) => API.post('/auth/forgot-password', data),
  resetPassword: (data) => API.post('/auth/reset-password', data)
};

export const studentService = {
  getAll: (params) => API.get('/students', { params }),
  getById: (id) => API.get(`/students/${id}`),
  create: (data) => API.post('/students', data),
  update: (id, data) => API.put(`/students/${id}`, data),
  delete: (id) => API.delete(`/students/${id}`)
};

export const admissionService = {
  submit: (data) => API.post('/admissions', data),
  getAll: (params) => API.get('/admissions', { params }),
  approve: (id) => API.patch(`/admissions/${id}/approve`),
  reject: (id, data) => API.patch(`/admissions/${id}/reject`, data)
};

export const facultyService = {
  getAll: (params) => API.get('/faculty', { params }),
  getById: (id) => API.get(`/faculty/${id}`),
  create: (data) => API.post('/faculty', data),
  update: (id, data) => API.put(`/faculty/${id}`, data),
  delete: (id) => API.delete(`/faculty/${id}`)
};

export const courseService = {
  getAll: (params) => API.get('/courses', { params }),
  getById: (id) => API.get(`/courses/${id}`),
  create: (data) => API.post('/courses', data),
  update: (id, data) => API.put(`/courses/${id}`, data),
  delete: (id) => API.delete(`/courses/${id}`)
};

export const departmentService = {
  getAll: (params) => API.get('/departments', { params }),
  getById: (id) => API.get(`/departments/${id}`),
  create: (data) => API.post('/departments', data),
  update: (id, data) => API.put(`/departments/${id}`, data),
  delete: (id) => API.delete(`/departments/${id}`)
};

export const dashboardService = {
  getStatistics: () => API.get('/dashboard/statistics')
};

export const attendanceService = {
  mark: (data) => API.post('/attendance', data),
  getAll: (params) => API.get('/attendance', { params }),
  getMyAttendance: () => API.get('/attendance/my-attendance')
};

export const feeService = {
  getAll: (params) => API.get('/fees', { params }),
  upsert: (data) => API.post('/fees', data),
  recordPayment: (id, data) => API.post(`/fees/${id}/payment`, data),
  getMyFee: () => API.get('/fees/my-fee')
};

export const libraryService = {
  getAll: (params) => API.get('/library', { params }),
  create: (data) => API.post('/library', data),
  update: (id, data) => API.put(`/library/${id}`, data),
  delete: (id) => API.delete(`/library/${id}`)
};

export const hostelService = {
  getAll: (params) => API.get('/hostel', { params }),
  create: (data) => API.post('/hostel', data),
  update: (id, data) => API.put(`/hostel/${id}`, data),
  delete: (id) => API.delete(`/hostel/${id}`)
};

export const transportService = {
  getAll: (params) => API.get('/transport', { params }),
  create: (data) => API.post('/transport', data),
  update: (id, data) => API.put(`/transport/${id}`, data),
  delete: (id) => API.delete(`/transport/${id}`)
};

export const placementService = {
  getAll: (params) => API.get('/placements', { params }),
  create: (data) => API.post('/placements', data),
  update: (id, data) => API.put(`/placements/${id}`, data),
  delete: (id) => API.delete(`/placements/${id}`)
};

export const complaintService = {
  submit: (data) => API.post('/complaints', data),
  getAll: (params) => API.get('/complaints', { params }),
  update: (id, data) => API.put(`/complaints/${id}`, data),
  getMyComplaints: () => API.get('/complaints/my-complaints')
};

export const noticeService = {
  getAll: (params) => API.get('/notices', { params }),
  create: (data) => API.post('/notices', data),
  update: (id, data) => API.put(`/notices/${id}`, data),
  delete: (id) => API.delete(`/notices/${id}`)
};

export const eventService = {
  getAll: (params) => API.get('/events', { params }),
  create: (data) => API.post('/events', data),
  update: (id, data) => API.put(`/events/${id}`, data),
  delete: (id) => API.delete(`/events/${id}`)
};

export const reportService = {
  getData: (params) => API.get('/reports/data', { params })
};

export const backupService = {
  exportBackup: () => API.get('/backup/export', { responseType: 'blob' }),
  restoreBackup: (data) => API.post('/backup/restore', data)
};

export const contactService = {
  submit: (data) => API.post('/contact', data),
  getAll: () => API.get('/contact')
};

export const idCardService = {
  getCard: (studentId) => API.get(`/id-cards/${studentId}`)
};
