const TransportRoute = require('../models/TransportRoute');

const getRoutes = async (req, res) => {
  try {
    const { search } = req.query;
    let query = {};
    if (search) {
      query.$or = [
        { routeName: { $regex: search, $options: 'i' } },
        { routeNumber: { $regex: search, $options: 'i' } },
        { busNumber: { $regex: search, $options: 'i' } }
      ];
    }
    const routes = await TransportRoute.find(query).sort({ routeNumber: 1 });
    res.status(200).json({ success: true, count: routes.length, data: routes });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

const addRoute = async (req, res) => {
  try {
    const route = await TransportRoute.create(req.body);
    res.status(201).json({ success: true, message: 'Transport route added successfully', data: route });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

const updateRoute = async (req, res) => {
  try {
    const route = await TransportRoute.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!route) return res.status(404).json({ success: false, message: 'Route not found' });
    res.status(200).json({ success: true, message: 'Route updated', data: route });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

const deleteRoute = async (req, res) => {
  try {
    const route = await TransportRoute.findByIdAndDelete(req.params.id);
    if (!route) return res.status(404).json({ success: false, message: 'Route not found' });
    res.status(200).json({ success: true, message: `Route '${route.routeNumber}' deleted` });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = { getRoutes, addRoute, updateRoute, deleteRoute };
