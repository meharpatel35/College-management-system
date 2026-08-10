const ContactMessage = require('../models/ContactMessage');

const submitContactForm = async (req, res) => {
  try {
    const { name, email, phone, subject, message } = req.body;

    if (!name || !email || !phone || !subject || !message) {
      return res.status(400).json({ success: false, message: 'Please fill in all required contact form fields.' });
    }

    const contactMsg = await ContactMessage.create({
      name,
      email: email.toLowerCase().trim(),
      phone: phone.trim(),
      subject,
      message,
      status: 'New'
    });

    res.status(201).json({
      success: true,
      message: 'Thank you for reaching out! Your message has been sent to Chanakya Institute of Technology administration.',
      data: contactMsg
    });

  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

const getContactMessages = async (req, res) => {
  try {
    const messages = await ContactMessage.find().sort({ createdAt: -1 });
    res.status(200).json({ success: true, count: messages.length, data: messages });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = { submitContactForm, getContactMessages };
