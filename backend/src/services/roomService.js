const Room = require('../models/roomModel');
const Booking = require('../models/bookingModel');

const getRooms = (filters = {}) => Room.find(filters);

const getRoomById = async (id) => {
  const room = await Room.findById(id);
  if (!room) throw Object.assign(new Error('Room not found'), { statusCode: 404 });
  return room;
};

const createRoom = (data) => Room.create(data);

const updateRoom = async (id, data) => {
  const room = await Room.findByIdAndUpdate(id, data, { new: true });
  if (!room) throw Object.assign(new Error('Room not found'), { statusCode: 404 });
  return room;
};

const deleteRoom = async (id) => {
  const room = await Room.findByIdAndDelete(id);
  if (!room) throw Object.assign(new Error('Room not found'), { statusCode: 404 });
};

const checkAvailability = async (roomId, checkIn, checkOut) => {
  const conflict = await Booking.findOne({
    room: roomId,
    status: { $in: ['pending', 'confirmed'] },
    $or: [
      { checkIn: { $lt: new Date(checkOut) }, checkOut: { $gt: new Date(checkIn) } },
    ],
  });
  return !conflict;
};

module.exports = { getRooms, getRoomById, createRoom, updateRoom, deleteRoom, checkAvailability };
