const express = require('express');
const { ColorController } = require('../../Controller/admincontroller/ColorController');
const multer = require('multer');

// colors have no image: only read text fields from form-data
const upload = multer();

const ColorRoutes = express.Router();


ColorRoutes.post('/create', upload.none(), ColorController.ColorCreate);
ColorRoutes.get('/view', ColorController.ColorView);

module.exports = { ColorRoutes };