const Counter = require('../models/Counter');

/**
 * Generates a unique, sequential Enrollment Number for Chanakya Institute of Technology
 * Format: CIT-{YEAR}-{BRANCH}-{COURSE}-{COUNTER}
 * Example: CIT-2026-CSE-BTECH-000001
 */
const generateEnrollmentNumber = async (branch = 'CSE', course = 'BTECH') => {
  const currentYear = new Date().getFullYear();
  const cleanBranch = branch.replace(/[^a-zA-Z0-9]/g, '').toUpperCase() || 'GEN';
  const cleanCourse = course.replace(/[^a-zA-Z0-9]/g, '').toUpperCase() || 'DEGREE';
  
  const seqKey = `enrollment_${currentYear}_${cleanBranch}_${cleanCourse}`;

  const counter = await Counter.findOneAndUpdate(
    { seqName: seqKey },
    { $inc: { seqValue: 1 } },
    { new: true, upsert: true }
  );

  const sequenceFormatted = String(counter.seqValue).padStart(6, '0');
  return `CIT-${currentYear}-${cleanBranch}-${cleanCourse}-${sequenceFormatted}`;
};

/**
 * Generates a unique Application ID for student admission form
 * Format: APP-{YEAR}-{TIMESTAMP_RAND}
 */
const generateApplicationId = () => {
  const currentYear = new Date().getFullYear();
  const randomDigits = Math.floor(100000 + Math.random() * 900000);
  return `APP-${currentYear}-${randomDigits}`;
};

module.exports = {
  generateEnrollmentNumber,
  generateApplicationId
};
