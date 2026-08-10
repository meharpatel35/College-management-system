const Notice = require('../models/Notice');

const getNotices = async (req, res) => {
  try {
    const { audience, category } = req.query;
    let query = { isPublished: true };

    if (req.user && req.user.role === 'admin') {
      delete query.isPublished; // Admin sees draft notices as well
    }

    if (audience && audience !== 'All') {
      query.targetAudience = { $in: ['All', audience] };
    }

    if (category) query.category = category;

    const notices = await Notice.find(query).sort({ date: -1, createdAt: -1 });
    res.status(200).json({ success: true, count: notices.length, data: notices });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

const createNotice = async (req, res) => {
  try {
    const notice = await Notice.create({
      ...req.body,
      publishedBy: req.user ? req.user.fullName : 'Admin Office'
    });
    res.status(201).json({ success: true, message: 'Notice published successfully', data: notice });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

const updateNotice = async (req, res) => {
  try {
    const notice = await Notice.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!notice) return res.status(404).json({ success: false, message: 'Notice not found' });
    res.status(200).json({ success: true, message: 'Notice updated successfully', data: notice });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

const deleteNotice = async (req, res) => {
  try {
    const notice = await Notice.findByIdAndDelete(req.params.id);
    if (!notice) return res.status(404).json({ success: false, message: 'Notice not found' });
    res.status(200).json({ success: true, message: 'Notice deleted successfully' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = { getNotices, createNotice, updateNotice, deleteNotice };
