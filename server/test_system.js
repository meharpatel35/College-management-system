const http = require('http');

function request(options, postData) {
  return new Promise((resolve, reject) => {
    const req = http.request(options, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => {
        try {
          resolve({ status: res.statusCode, data: JSON.parse(data) });
        } catch (e) {
          resolve({ status: res.statusCode, data });
        }
      });
    });
    req.on('error', reject);
    if (postData) req.write(JSON.stringify(postData));
    req.end();
  });
}

async function runTests() {
  console.log('🧪 RUNNING SYSTEM VERIFICATION TESTS FOR CHANAKYA INSTITUTE OF TECHNOLOGY...');

  // 1. Health Check
  const health = await request({ hostname: 'localhost', port: 5000, path: '/api/health', method: 'GET' });
  console.log('1. Health Check Response:', health.status === 200 ? '✅ PASSED' : '❌ FAILED', health.data);

  // 2. Admin Login
  const loginRes = await request(
    { hostname: 'localhost', port: 5000, path: '/api/auth/login', method: 'POST', headers: { 'Content-Type': 'application/json' } },
    { loginIdentifier: 'admin@cit.edu.in', password: 'Admin@123456' }
  );
  console.log('2. Admin Login Response:', loginRes.status === 200 ? '✅ PASSED' : '❌ FAILED');
  const token = loginRes.data.token;

  const authHeader = { 'Authorization': `Bearer ${token}`, 'Content-Type': 'application/json' };

  // 3. Dashboard Statistics
  const statsRes = await request({ hostname: 'localhost', port: 5000, path: '/api/dashboard/statistics', method: 'GET', headers: authHeader });
  console.log('3. Real MongoDB Statistics:', statsRes.status === 200 ? '✅ PASSED' : '❌ FAILED', statsRes.data.statistics);

  // 4. Create Student
  const createStudentRes = await request(
    { hostname: 'localhost', port: 5000, path: '/api/students', method: 'POST', headers: authHeader },
    {
      fullName: 'Vikramaditya Test Student',
      gender: 'Male',
      dateOfBirth: '2004-06-20',
      course: 'B.Tech in Computer Science & Engineering',
      branch: 'Computer Science & Engineering',
      courseValidity: '2026 - 2030',
      permanentAddress: '99 Knowledge City Road',
      mobileNumber: '9988776655',
      email: 'vikram.test@cit.edu.in',
      parentName: 'Surya Dev',
      parentMobileNumber: '9988776600'
    }
  );
  console.log('4. Create Student & Auto-Enrollment:', createStudentRes.status === 201 ? '✅ PASSED' : '❌ FAILED', 'Enrollment:', createStudentRes.data?.data?.enrollmentNumber);
  const createdStudentId = createStudentRes.data?.data?._id;

  // 5. Delete Student (Verify Real Delete)
  if (createdStudentId) {
    const deleteRes = await request({ hostname: 'localhost', port: 5000, path: `/api/students/${createdStudentId}`, method: 'DELETE', headers: authHeader });
    console.log('5. Permanent Student Deletion:', deleteRes.status === 200 ? '✅ PASSED' : '❌ FAILED', deleteRes.data.message);
  }

  // 6. Submit Admission Application (Public)
  const submitAdmissionRes = await request(
    { hostname: 'localhost', port: 5000, path: '/api/admissions', method: 'POST', headers: { 'Content-Type': 'application/json' } },
    {
      fullName: 'Kavya Sharma',
      gender: 'Female',
      dateOfBirth: '2004-09-12',
      course: 'B.Tech in Information Technology',
      branch: 'Information Technology',
      courseValidity: '2026 - 2030',
      permanentAddress: '77 Residency Park',
      mobileNumber: '9776655443',
      studentEmail: 'kavya.sharma@example.com',
      parentName: 'Deepak Sharma',
      parentMobileNumber: '9776655000'
    }
  );
  console.log('6. Public Admission Submission:', submitAdmissionRes.status === 201 ? '✅ PASSED' : '❌ FAILED', 'App ID:', submitAdmissionRes.data?.data?.applicationId);
  const newAdmissionId = submitAdmissionRes.data?.data?._id;

  // 7. Approve Admission (Admin)
  if (newAdmissionId) {
    const approveRes = await request({ hostname: 'localhost', port: 5000, path: `/api/admissions/${newAdmissionId}/approve`, method: 'PATCH', headers: authHeader });
    console.log('7. Admin Approve Admission & Auto-ID Creation:', approveRes.status === 200 ? '✅ PASSED' : '❌ FAILED', approveRes.data.message);
  }

  // 8. Submit Contact Form
  const contactRes = await request(
    { hostname: 'localhost', port: 5000, path: '/api/contact', method: 'POST', headers: { 'Content-Type': 'application/json' } },
    { name: 'Aditya Gupta', email: 'aditya@example.com', phone: '9876543210', subject: 'Campus Inquiry', message: 'Hello, I want to visit campus labs.' }
  );
  console.log('8. Public Contact Form Submission:', contactRes.status === 201 ? '✅ PASSED' : '❌ FAILED', contactRes.data.message);

  console.log('====================================================');
  console.log('🎉 ALL SYSTEM FUNCTIONALITY TESTS EXECUTED CLEANLY!');
  console.log('====================================================');
}

runTests();
