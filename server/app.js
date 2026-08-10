const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const path = require('path');

dotenv.config();

const { errorHandler } = require('./middleware/errorMiddleware');

const app = express();

// Middlewares
app.use(cors({
  origin: '*',
  credentials: true
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve client build or public assets if needed
app.use('/images', express.static(path.join(__dirname, '../client/public/images')));

// API Routes mounting
app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/students', require('./routes/studentRoutes'));
app.use('/api/admissions', require('./routes/admissionRoutes'));
app.use('/api/faculty', require('./routes/facultyRoutes'));
app.use('/api/courses', require('./routes/courseRoutes'));
app.use('/api/departments', require('./routes/departmentRoutes'));
app.use('/api/dashboard', require('./routes/dashboardRoutes'));
app.use('/api/attendance', require('./routes/attendanceRoutes'));
app.use('/api/fees', require('./routes/feeRoutes'));
app.use('/api/library', require('./routes/libraryRoutes'));
app.use('/api/hostel', require('./routes/hostelRoutes'));
app.use('/api/transport', require('./routes/transportRoutes'));
app.use('/api/placements', require('./routes/placementRoutes'));
app.use('/api/complaints', require('./routes/complaintRoutes'));
app.use('/api/notices', require('./routes/noticeRoutes'));
app.use('/api/events', require('./routes/eventRoutes'));
app.use('/api/reports', require('./routes/reportRoutes'));
app.use('/api/backup', require('./routes/backupRoutes'));
app.use('/api/contact', require('./routes/contactRoutes'));
app.use('/api/id-cards', require('./routes/idCardRoutes'));

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.status(200).json({
    status: 'online',
    institution: 'Chanakya Institute of Technology',
    timestamp: new Date().toISOString()
  });
});

// Centralized error handler
app.use(errorHandler);

module.exports = app;
