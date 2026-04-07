const roomService = require('../services/roomService');

const getRooms = async (req, res, next) => {
  try {
    const filters = {};
    if (req.query.type) filters.type = req.query.type;
    if (req.query.available) filters.isAvailable = req.query.available === 'true';
    res.json(await roomService.getRooms(filters));
  } catch (err) { next(err); }
};

const getRoomById = async (req, res, next) => {
  try {
    res.json(await roomService.getRoomById(req.params.id));
  } catch (err) { next(err); }
};

const createRoom = async (req, res, next) => {
  try {
    const images = req.files ? req.files.map((f) => f.path) : [];
    res.status(201).json(await roomService.createRoom({ ...req.body, images }));
  } catch (err) { next(err); }
};

const updateRoom = async (req, res, next) => {
  try {
    res.json(await roomService.updateRoom(req.params.id, req.body));
  } catch (err) { next(err); }
};

const deleteRoom = async (req, res, next) => {
  try {
    await roomService.deleteRoom(req.params.id);
    res.json({ message: 'Room deleted' });
  } catch (err) { next(err); }
};

module.exports = { getRooms, getRoomById, createRoom, updateRoom, deleteRoom };
