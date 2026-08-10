const HostelRoom = require('../models/HostelRoom');

const getRooms = async (req, res) => {
  try {
    const { blockName, status } = req.query;
    let query = {};
    if (blockName) query.blockName = blockName;
    if (status) query.status = status;

    const rooms = await HostelRoom.find(query).sort({ roomNumber: 1 });
    res.status(200).json({ success: true, count: rooms.length, data: rooms });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

const addRoom = async (req, res) => {
  try {
    const room = await HostelRoom.create(req.body);
    res.status(201).json({ success: true, message: 'Hostel room added successfully', data: room });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

const updateRoom = async (req, res) => {
  try {
    const room = await HostelRoom.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!room) return res.status(404).json({ success: false, message: 'Room not found' });
    res.status(200).json({ success: true, message: 'Room details updated', data: room });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

const deleteRoom = async (req, res) => {
  try {
    const room = await HostelRoom.findByIdAndDelete(req.params.id);
    if (!room) return res.status(404).json({ success: false, message: 'Room not found' });
    res.status(200).json({ success: true, message: `Room '${room.roomNumber}' deleted` });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = { getRooms, addRoom, updateRoom, deleteRoom };
