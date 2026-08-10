const Student = require('../models/Student');
const Faculty = require('../models/Faculty');
const Admission = require('../models/Admission');
const Course = require('../models/Course');
const Department = require('../models/Department');
const User = require('../models/User');
const Fee = require('../models/Fee');
const Notice = require('../models/Notice');
const Event = require('../models/Event');
const PlacementDrive = require('../models/PlacementDrive');

// Export entire DB collections as structured JSON backup
const exportBackup = async (req, res) => {
  try {
    const backupData = {
      version: '1.0.0',
      timestamp: new Date().toISOString(),
      institution: 'Chanakya Institute of Technology',
      collections: {
        students: await Student.find(),
        faculty: await Faculty.find(),
        admissions: await Admission.find(),
        courses: await Course.find(),
        departments: await Department.find(),
        fees: await Fee.find(),
        notices: await Notice.find(),
        events: await Event.find(),
        placements: await PlacementDrive.find()
      }
    };

    res.setHeader('Content-Type', 'application/json');
    res.setHeader('Content-Disposition', `attachment; filename=cit_database_backup_${Date.now()}.json`);
    res.status(200).send(JSON.stringify(backupData, null, 2));

  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Restore DB collections from validated JSON payload
const restoreBackup = async (req, res) => {
  try {
    const { backupPayload } = req.body;

    if (!backupPayload || !backupPayload.collections) {
      return res.status(400).json({ success: false, message: 'Invalid database backup JSON format.' });
    }

    const { collections } = backupPayload;

    if (collections.students && collections.students.length) {
      await Student.deleteMany({});
      await Student.insertMany(collections.students);
    }
    if (collections.faculty && collections.faculty.length) {
      await Faculty.deleteMany({});
      await Faculty.insertMany(collections.faculty);
    }
    if (collections.admissions && collections.admissions.length) {
      await Admission.deleteMany({});
      await Admission.insertMany(collections.admissions);
    }
    if (collections.courses && collections.courses.length) {
      await Course.deleteMany({});
      await Course.insertMany(collections.courses);
    }
    if (collections.departments && collections.departments.length) {
      await Department.deleteMany({});
      await Department.insertMany(collections.departments);
    }

    res.status(200).json({
      success: true,
      message: 'Database collections successfully restored from backup JSON file.'
    });

  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = { exportBackup, restoreBackup };
