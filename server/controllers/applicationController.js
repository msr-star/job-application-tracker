const Application = require('../models/Application');

exports.list = async (req, res) => {
  const { status, search } = req.query;
  const filter = {};
  if (status) filter.status = String(status);
  if (search) {
    const safe = String(search).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    filter.company = new RegExp(safe, 'i');
  }
  res.json(await Application.find(filter).sort({ createdAt: -1 }));
};

exports.create = async (req, res) => {
  res.status(201).json(await Application.create(req.body));
};

exports.update = async (req, res) => {
  const item = await Application.findById(req.params.id);
  if (!item) return res.status(404).json({ message: 'Not found' });
  item.set(req.body || {});
  res.json(await item.save());
};

exports.remove = async (req, res) => {
  const item = await Application.findByIdAndDelete(req.params.id);
  if (!item) return res.status(404).json({ message: 'Not found' });
  res.json({ message: 'Deleted' });
};