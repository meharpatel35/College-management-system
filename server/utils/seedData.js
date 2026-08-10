const User = require('../models/User');
const Student = require('../models/Student');
const Admission = require('../models/Admission');
const Faculty = require('../models/Faculty');
const Course = require('../models/Course');
const Department = require('../models/Department');
const Notice = require('../models/Notice');
const Event = require('../models/Event');
const PlacementDrive = require('../models/PlacementDrive');
const LibraryBook = require('../models/LibraryBook');
const HostelRoom = require('../models/HostelRoom');
const TransportRoute = require('../models/TransportRoute');
const Attendance = require('../models/Attendance');
const Fee = require('../models/Fee');
const Complaint = require('../models/Complaint');
const AcademicCalendar = require('../models/AcademicCalendar');
const { generateEnrollmentNumber } = require('./enrollmentGenerator');

const seedData = async () => {
  try {
    const userCount = await User.countDocuments();
    if (userCount > 0) {
      console.log('🌱 Database already contains data. Skipping initial seeding.');
      return;
    }

    console.log('🌱 Starting automatic seed data insertion for Chanakya Institute of Technology...');

    // 1. Create Core Users
    const adminUser = await User.create({
      fullName: 'Dr. Chanakya Administrator',
      email: 'admin@cit.edu.in',
      phone: '9876543210',
      password: 'Admin@123456',
      role: 'admin'
    });

    const facultyUser = await User.create({
      fullName: 'Prof. Rajesh Sharma',
      email: 'faculty.cse@cit.edu.in',
      phone: '9876543211',
      password: 'Faculty@123456',
      role: 'faculty'
    });

    const studentUser = await User.create({
      fullName: 'Aarav Patel',
      email: 'student.cse@cit.edu.in',
      phone: '9876543212',
      password: 'Student@123456',
      role: 'student'
    });

    // 2. Create Departments
    const depts = await Department.insertMany([
      {
        deptCode: 'CSE',
        deptName: 'Computer Science & Engineering',
        description: 'Department of Computer Science & Engineering focusing on Artificial Intelligence, Software Engineering and Cloud Computing.',
        headOfDepartment: 'Dr. V. K. Raman',
        contactEmail: 'hod.cse@cit.edu.in'
      },
      {
        deptCode: 'IT',
        deptName: 'Information Technology',
        description: 'Focusing on Cyber Security, Data Analytics, and Web Technologies.',
        headOfDepartment: 'Dr. Meena Iyer',
        contactEmail: 'hod.it@cit.edu.in'
      },
      {
        deptCode: 'ECE',
        deptName: 'Electronics & Communication Engineering',
        description: 'Focusing on Embedded Systems, VLSI, and Signal Processing.',
        headOfDepartment: 'Prof. S. K. Gupta',
        contactEmail: 'hod.ece@cit.edu.in'
      },
      {
        deptCode: 'ME',
        deptName: 'Mechanical Engineering',
        description: 'Focusing on Robotics, Thermal Systems, and Mechatronics.',
        headOfDepartment: 'Dr. A. P. Joshi',
        contactEmail: 'hod.me@cit.edu.in'
      },
      {
        deptCode: 'EE',
        deptName: 'Electrical Engineering',
        description: 'Focusing on Smart Grids, Renewable Energy, and Power Electronics.',
        headOfDepartment: 'Dr. N. K. Verma',
        contactEmail: 'hod.ee@cit.edu.in'
      },
      {
        deptCode: 'DOMS',
        deptName: 'Department of Management Studies',
        description: 'Offering MBA and PG Programs in Finance, Marketing, and Operations.',
        headOfDepartment: 'Dr. Ritu Malhotra',
        contactEmail: 'hod.doms@cit.edu.in'
      }
    ]);

    // 3. Create Courses
    const courses = await Course.insertMany([
      {
        courseCode: 'CSE-BTECH',
        courseName: 'B.Tech in Computer Science & Engineering',
        level: 'Engineering',
        branch: 'Computer Science & Engineering',
        duration: '4 Years (8 Semesters)',
        eligibility: '10+2 with Physics, Mathematics & Chemistry (Min 60%)',
        intake: 120,
        description: 'Industry-integrated 4-year undergraduate program covering AI, Cloud & Full Stack Development.',
        careerOpportunities: 'Software Engineer, Data Scientist, System Architect, Cloud Specialist',
        totalFeePerYear: 95000
      },
      {
        courseCode: 'IT-BTECH',
        courseName: 'B.Tech in Information Technology',
        level: 'Engineering',
        branch: 'Information Technology',
        duration: '4 Years (8 Semesters)',
        eligibility: '10+2 with Physics, Mathematics & Chemistry (Min 60%)',
        intake: 60,
        description: 'Focusing on Software Engineering, Information Security and Web Technologies.',
        careerOpportunities: 'Web Developer, Cybersecurity Analyst, Database Administrator',
        totalFeePerYear: 90000
      },
      {
        courseCode: 'ECE-BTECH',
        courseName: 'B.Tech in Electronics & Communication',
        level: 'Engineering',
        branch: 'Electronics & Communication Engineering',
        duration: '4 Years (8 Semesters)',
        eligibility: '10+2 with Physics & Mathematics (Min 55%)',
        intake: 60,
        description: 'Hands-on training in Microcontrollers, Robotics, IoT and Embedded Systems.',
        careerOpportunities: 'Embedded Systems Engineer, Telecom Specialist, VLSI Engineer',
        totalFeePerYear: 85000
      },
      {
        courseCode: 'ME-BTECH',
        courseName: 'B.Tech in Mechanical Engineering',
        level: 'Engineering',
        branch: 'Mechanical Engineering',
        duration: '4 Years (8 Semesters)',
        eligibility: '10+2 with Physics & Mathematics (Min 55%)',
        intake: 60,
        description: 'Comprehensive program in CAD/CAM, Robotics and Thermal Power.',
        careerOpportunities: 'Design Engineer, Automobile Engineer, Plant Specialist',
        totalFeePerYear: 80000
      },
      {
        courseCode: 'MCA-PG',
        courseName: 'Master of Computer Applications (MCA)',
        level: 'Postgraduate',
        branch: 'Computer Applications',
        duration: '2 Years (4 Semesters)',
        eligibility: 'Graduation in BCA/B.Sc/B.Tech with Math at 10+2 or Grad Level (Min 50%)',
        intake: 60,
        description: 'Advanced postgraduate degree in enterprise application architecture and software development.',
        careerOpportunities: 'Senior Full-Stack Developer, Project Lead, IT Consultant',
        totalFeePerYear: 75000
      },
      {
        courseCode: 'MBA-PG',
        courseName: 'Master of Business Administration (MBA)',
        level: 'Postgraduate',
        branch: 'Management Studies',
        duration: '2 Years (4 Semesters)',
        eligibility: 'Bachelor Degree in any discipline with min 50% marks',
        intake: 60,
        description: 'Leadership and management program with dual specialization options.',
        careerOpportunities: 'Marketing Manager, Business Analyst, HR Manager, Financial Consultant',
        totalFeePerYear: 110000
      }
    ]);

    // 4. Create Faculty Profile
    const faculty = await Faculty.create({
      fullName: 'Prof. Rajesh Sharma',
      designation: 'Associate Professor',
      department: 'Computer Science & Engineering',
      qualification: 'Ph.D. in Computer Science, M.Tech (IIT Delhi)',
      graduationDetails: 'B.Tech CSE (2010), M.Tech CSE (2012)',
      experience: '12 Years Teaching & Research',
      phoneNumber: '9876543211',
      emailAddress: 'faculty.cse@cit.edu.in',
      officeLocation: 'Block A, Room 304',
      specialization: 'Distributed Systems & Web Technologies',
      userId: facultyUser._id
    });

    // 5. Create Enrollment Number & Student Profile
    const studentEnrollment = await generateEnrollmentNumber('CSE', 'BTECH');
    
    const student = await Student.create({
      fullName: 'Aarav Patel',
      gender: 'Male',
      dateOfBirth: new Date('2003-05-15'),
      enrollmentNumber: studentEnrollment,
      course: 'B.Tech in Computer Science & Engineering',
      branch: 'Computer Science & Engineering',
      admissionDate: new Date('2024-08-01'),
      courseValidity: '2024 - 2028',
      permanentAddress: '123 University Green Avenue, Tech City, PIN 380001',
      mobileNumber: '9876543212',
      email: 'student.cse@cit.edu.in',
      parentName: 'Ramesh Patel',
      parentMobileNumber: '9876500001',
      parentEmail: 'ramesh.patel@gmail.com',
      aadhaarNumber: '9988-7766-5544',
      bloodGroup: 'O+',
      status: 'Approved',
      userId: studentUser._id
    });

    // 6. Create Admissions (Pending, Approved, Rejected)
    await Admission.insertMany([
      {
        applicationId: 'APP-2026-100201',
        fullName: 'Priya Verma',
        gender: 'Female',
        dateOfBirth: new Date('2004-03-22'),
        course: 'B.Tech in Computer Science & Engineering',
        branch: 'Computer Science & Engineering',
        admissionDate: new Date(),
        courseValidity: '2026 - 2030',
        permanentAddress: '45 Sunshine Enclave, Metro Road, City',
        mobileNumber: '9812345678',
        studentEmail: 'priya.verma@example.com',
        parentName: 'Suresh Verma',
        parentMobileNumber: '9812345000',
        parentEmail: 'suresh.verma@example.com',
        aadhaarNumber: '1122-3344-5566',
        bloodGroup: 'B+',
        status: 'Pending'
      },
      {
        applicationId: 'APP-2026-100202',
        fullName: 'Rohan Mehta',
        gender: 'Male',
        dateOfBirth: new Date('2003-11-10'),
        course: 'B.Tech in Information Technology',
        branch: 'Information Technology',
        admissionDate: new Date(),
        courseValidity: '2026 - 2030',
        permanentAddress: '88 Tech Park Society, Suburb',
        mobileNumber: '9877712345',
        studentEmail: 'rohan.mehta@example.com',
        parentName: 'Vijay Mehta',
        parentMobileNumber: '9877700000',
        parentEmail: 'vijay.mehta@example.com',
        aadhaarNumber: '4455-6677-8899',
        bloodGroup: 'A+',
        status: 'Approved',
        enrollmentNumber: await generateEnrollmentNumber('IT', 'BTECH')
      },
      {
        applicationId: 'APP-2026-100203',
        fullName: 'Ananya Deshmukh',
        gender: 'Female',
        dateOfBirth: new Date('2004-01-05'),
        course: 'Master of Business Administration (MBA)',
        branch: 'Management Studies',
        admissionDate: new Date(),
        courseValidity: '2026 - 2028',
        permanentAddress: '12 Hill View Residency',
        mobileNumber: '9900112233',
        studentEmail: 'ananya.d@example.com',
        parentName: 'Ashok Deshmukh',
        parentMobileNumber: '9900110000',
        parentEmail: 'ashok.d@example.com',
        status: 'Rejected',
        rejectionReason: 'Eligibility criteria not met (Minimum marks requirement incomplete)'
      }
    ]);

    // 7. Seed Notices & Announcements
    await Notice.insertMany([
      {
        title: 'Mid-Semester Examinations Schedule 2026',
        category: 'Examination',
        targetAudience: 'All',
        content: 'The Mid-Semester Examinations for all B.Tech and PG courses will commence from September 15, 2026. Detailed timetable is published on the portal.',
        isPublished: true,
        publishedBy: 'Controller of Examinations',
        date: new Date()
      },
      {
        title: 'Annual Technical Symposium - CHANAKYA TECHFEST 2026',
        category: 'General',
        targetAudience: 'All',
        content: 'Chanakya Institute of Technology announces TECHFEST 2026! Registrations open for hackathons, paper presentations, and robotics competitions.',
        isPublished: true,
        publishedBy: 'Dean Student Affairs',
        date: new Date()
      },
      {
        title: 'Faculty Development Program on Artificial Intelligence',
        category: 'Academic',
        targetAudience: 'Faculty',
        content: 'A 5-day AI FDP sponsored by CIT Research Wing will be organized from August 25 to August 29 in Seminar Hall 1.',
        isPublished: true,
        publishedBy: 'Director R&D',
        date: new Date()
      }
    ]);

    // 8. Seed Events
    await Event.insertMany([
      {
        title: 'Campus Placement Drive 2026 - TCS & Infosys',
        category: 'Placement',
        date: new Date('2026-09-10'),
        location: 'Auditorium Hall A',
        description: 'Mega placement drive for 2026 graduating batch students of CSE, IT, ECE and ME.',
        organizer: 'Training & Placement Cell',
        isPublished: true
      },
      {
        title: 'National Conference on Green Technology',
        category: 'Seminar',
        date: new Date('2026-10-05'),
        location: 'Main Conference Center',
        description: 'Keynote speakers from premier IITs and industry experts on renewable energy innovations.',
        organizer: 'Department of Electrical Engineering',
        isPublished: true
      }
    ]);

    // 9. Seed Placement Drives
    await PlacementDrive.insertMany([
      {
        companyName: 'TechCorp Solutions',
        jobRole: 'Associate Software Engineer',
        packageOffered: '10.5 LPA',
        eligibilityCriteria: 'B.Tech CSE/IT with CPI >= 7.0, No active backlogs',
        driveDate: new Date('2026-09-12'),
        location: 'CIT Main Auditorium',
        status: 'Upcoming',
        selectedStudentsCount: 14
      },
      {
        companyName: 'Global Cloud Systems',
        jobRole: 'Cloud Solutions Analyst',
        packageOffered: '14.0 LPA',
        eligibilityCriteria: 'B.Tech CSE/IT/ECE with CPI >= 7.5',
        driveDate: new Date('2026-09-20'),
        location: 'Online / CIT Virtual Lab',
        status: 'Upcoming',
        selectedStudentsCount: 8
      }
    ]);

    // 10. Seed Library Books
    await LibraryBook.insertMany([
      {
        bookTitle: 'Introduction to Algorithms (4th Edition)',
        author: 'Thomas H. Cormen, Charles E. Leiserson',
        isbn: '978-0262046305',
        category: 'Computer Science',
        totalCopies: 25,
        availableCopies: 18,
        rackNumber: 'Rack CS-01'
      },
      {
        bookTitle: 'Modern Operating Systems',
        author: 'Andrew S. Tanenbaum',
        isbn: '978-0133591620',
        category: 'Computer Science',
        totalCopies: 20,
        availableCopies: 15,
        rackNumber: 'Rack CS-03'
      }
    ]);

    // 11. Seed Hostel Rooms
    await HostelRoom.insertMany([
      { roomNumber: 'A-101', blockName: 'Chanakya Boys Hostel Block A', capacity: 2, occupied: 1, feePerSemester: 25000, status: 'Available' },
      { roomNumber: 'A-102', blockName: 'Chanakya Boys Hostel Block A', capacity: 2, occupied: 2, feePerSemester: 25000, status: 'Full' },
      { roomNumber: 'B-201', blockName: 'Gargi Girls Hostel Block B', capacity: 2, occupied: 1, feePerSemester: 25000, status: 'Available' }
    ]);

    // 12. Seed Transport Routes
    await TransportRoute.insertMany([
      {
        routeNumber: 'R-01',
        routeName: 'Central Bus Station -> CIT Campus',
        busNumber: 'GJ-01-CIT-1001',
        driverName: 'Rameshwar Singh',
        driverContact: '9898989801',
        monthlyFee: 1500,
        totalSeats: 45,
        availableSeats: 12
      },
      {
        routeNumber: 'R-02',
        routeName: 'North Ring Road -> CIT Campus',
        busNumber: 'GJ-01-CIT-1002',
        driverName: 'Sanjay Kumar',
        driverContact: '9898989802',
        monthlyFee: 1600,
        totalSeats: 45,
        availableSeats: 18
      }
    ]);

    // 13. Seed Fees for Student
    await Fee.create({
      studentId: student._id,
      studentName: student.fullName,
      enrollmentNumber: student.enrollmentNumber,
      course: student.course,
      branch: student.branch,
      academicYear: '2024 - 2025',
      totalFee: 95000,
      paidAmount: 60000,
      pendingAmount: 35000,
      dueDate: new Date('2026-10-31'),
      paymentStatus: 'Partial',
      paymentHistory: [
        {
          amount: 60000,
          paymentDate: new Date('2024-08-05'),
          paymentMode: 'Online Banking',
          transactionId: 'TXN99887766',
          receiptNo: 'REC-2024-001'
        }
      ]
    });

    // 14. Seed Attendance
    await Attendance.create({
      studentId: student._id,
      studentName: student.fullName,
      enrollmentNumber: student.enrollmentNumber,
      course: student.course,
      branch: student.branch,
      subject: 'Data Structures & Algorithms',
      date: new Date(),
      status: 'Present',
      markedBy: 'Prof. Rajesh Sharma'
    });

    // 15. Seed Academic Calendar
    await AcademicCalendar.insertMany([
      { title: 'Orientation Program 2026', date: new Date('2026-08-16'), eventType: 'Admission', description: 'Orientation ceremony for new batch students.' },
      { title: 'Mid-Sem Examination Commencement', date: new Date('2026-09-15'), eventType: 'Exam', description: 'Internal evaluation exams.' },
      { title: 'Gandhi Jayanti Holiday', date: new Date('2026-10-02'), eventType: 'Holiday', description: 'College closed.' }
    ]);

    console.log('✅ Automatic Seed Data successfully populated!');
    console.log('----------------------------------------------------');
    console.log('🔑 ADMIN DEMO LOGIN  : admin@cit.edu.in / Admin@123456');
    console.log('🔑 FACULTY DEMO LOGIN: faculty.cse@cit.edu.in / Faculty@123456');
    console.log('🔑 STUDENT DEMO LOGIN: student.cse@cit.edu.in / Student@123456');
    console.log('----------------------------------------------------');

  } catch (error) {
    console.error('❌ Error seeding data:', error.message);
  }
};

module.exports = seedData;
