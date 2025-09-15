const Entry = require('../models/Entry');

// @desc    Get all entries for a user
// @route   GET /api/entries
exports.getEntries = async (req, res) => {
  try {
    const entries = await Entry.find({ userId: req.user.id }).sort({ date: -1 });
    res.json(entries);
  } catch (error) {
    res.status(500).json({ message: 'Server Error' });
  }
};

// @desc    Create a new entry
// @route   POST /api/entries
exports.createEntry = async (req, res) => {
  const { date, content } = req.body;
  try {
    const entry = new Entry({
      userId: req.user.id,
      date,
      content,
    });
    const createdEntry = await entry.save();
    res.status(201).json(createdEntry);
  } catch (error) {
    res.status(500).json({ message: 'Server Error' });
  }
};

// @desc    Update an entry
// @route   PATCH /api/entries/:id
exports.updateEntry = async (req, res) => {
  try {
    const entry = await Entry.findById(req.params.id);
    if (entry && entry.userId.toString() === req.user.id) {
      entry.content = req.body.content || entry.content;
      const updatedEntry = await entry.save();
      res.json(updatedEntry);
    } else {
      res.status(404).json({ message: 'Entry not found or user not authorized' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Server Error' });
  }
};

// @desc    Delete an entry
// @route   DELETE /api/entries/:id
exports.deleteEntry = async (req, res) => {
  try {
    const entry = await Entry.findById(req.params.id);
    if (entry && entry.userId.toString() === req.user.id) {
      await entry.deleteOne();
      res.json({ message: 'Entry removed' });
    } else {
      res.status(404).json({ message: 'Entry not found or user not authorized' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Server Error' });
  }
};