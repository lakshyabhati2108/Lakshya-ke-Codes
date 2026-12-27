const express = require('express');
const { CategoryController } = require('../../Controller/admincontroller/CategoryController');
const multer = require('multer');
const fs = require('fs');

const uploadDir = 'src/uploads/category';
fs.mkdirSync(uploadDir, { recursive: true });

const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, uploadDir)
    },

    filename: function (req, file, cb) {
        cb(null, Date.now() + '-' + file.originalname.toLowerCase());
    }
})

const upload = multer({ storage: storage });

const CategoryRoutes = express.Router();


CategoryRoutes.post('/create', upload.single('CategoryImage'), CategoryController.CategoryCreate);
CategoryRoutes.get('/view', CategoryController.CategoryView);

module.exports = { CategoryRoutes };