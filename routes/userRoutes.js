const express = require('express');
const router = express.Router();
const multer = require('multer');

// This line is missing in your current file
const userController = require('../controllers/userController');

const auth = require('../middleware/authMiddleware');

// Multer setup for file uploads
const storage = multer.diskStorage({
    destination: './uploads',
    filename: (req, file, cb) => {
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);
        cb(null, file.fieldname + '_' + uniqueSuffix + '_' + file.originalname);
    }
});
const upload = multer({ storage });

// Routes
router.post('/', upload.single('image'), userController.createUser);
router.get('/', auth, userController.getAllUsers);
router.get('/:id', userController.getUserById);
router.put('/:id', upload.single('image'), userController.updateUser);
router.delete('/:id', userController.deleteUser);

module.exports = router;
