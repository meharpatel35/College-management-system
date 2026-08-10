const PlacementDrive = require('../models/PlacementDrive');

const getDrives = async (req, res) => {
  try {
    const { status, search } = req.query;
    let query = {};
    if (status) query.status = status;
    if (search) {
      query.$or = [
        { companyName: { $regex: search, $options: 'i' } },
        { jobRole: { $regex: search, $options: 'i' } }
      ];
    }
    const drives = await PlacementDrive.find(query).sort({ driveDate: 1 });
    res.status(200).json({ success: true, count: drives.length, data: drives });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

const addDrive = async (req, res) => {
  try {
    const drive = await PlacementDrive.create(req.body);
    res.status(201).json({ success: true, message: 'Placement drive created successfully', data: drive });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

const updateDrive = async (req, res) => {
  try {
    const drive = await PlacementDrive.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!drive) return res.status(404).json({ success: false, message: 'Placement drive not found' });
    res.status(200).json({ success: true, message: 'Placement drive updated', data: drive });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

const deleteDrive = async (req, res) => {
  try {
    const drive = await PlacementDrive.findByIdAndDelete(req.params.id);
    if (!drive) return res.status(404).json({ success: false, message: 'Placement drive not found' });
    res.status(200).json({ success: true, message: `Placement drive '${drive.companyName}' deleted` });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = { getDrives, addDrive, updateDrive, deleteDrive };
