const router = require('express').Router();
const multer = require('multer');
const { getRooms, getRoomById, createRoom, updateRoom, deleteRoom } = require('../controllers/roomController');
const { protect } = require('../middlewares/authMiddleware');
const { adminOnly } = require('../middlewares/roleMiddleware');
const { roomRules } = require('../validators/roomValidator');
const { validate } = require('../middlewares/validationMiddleware');

const upload = multer({ dest: 'uploads/' });

router.get('/', getRooms);
router.get('/:id', getRoomById);
router.post('/', protect, adminOnly, upload.array('images', 10), roomRules, validate, createRoom);
router.put('/:id', protect, adminOnly, updateRoom);
router.delete('/:id', protect, adminOnly, deleteRoom);

module.exports = router;
