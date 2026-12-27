const express = require('express');
const { CategoryRoutes } = require('./CategoryRoutes');
const { ColorRoutes } = require('./ColorRoutes');

const AdminRoutes = express.Router();

AdminRoutes.use('/category', CategoryRoutes)
AdminRoutes.use('/color', ColorRoutes)

module.exports = { AdminRoutes, ColorRoutes };