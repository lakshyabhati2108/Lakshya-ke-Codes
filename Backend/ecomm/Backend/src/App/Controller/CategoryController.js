const slugify = require('slugify');
const { CategoryModel } = require('../../Models/Category');
const fs = require('fs');

// multer saves the image before the controller runs: delete it if the create fails
const removeUploadedFile = (req) => {
    if (req.file && req.file.path) {
        fs.unlink(req.file.path, () => { });
    }
};

const CategoryController = {

    CategoryCreate: async (req, res) => {
        try {

            let { CategoryName, order, status } = req.body || {};

            if (!CategoryName) {
                removeUploadedFile(req);
                return res.status(400).json({
                    _status: false,
                    _message: "CategoryName is required"
                })
            }

            let slug = slugify(CategoryName, '-');

            let InsertObj = { CategoryName, order, slug, status };

            if (req.file) {
                if (req.file.filename) {
                    InsertObj['CategoryImage'] = req.file.filename;
                }
            }

            let Data = await CategoryModel.create(InsertObj);

            if (!Data) {
                return res.status(400).json({
                    _message: "Please Enter Require Fields"
                })
            }

            res.status(201).json({
                _status: true,
                _message: "Data Insert Secu.",
                _data: Data
            })


        }
        catch (error) {
            removeUploadedFile(req);
            // wrong input (e.g. order = "abc") is the user's mistake, not a server error
            if (error.name === 'ValidationError' || error.name === 'CastError') {
                return res.status(400).json({
                    _status: false,
                    _message: error.message
                })
            }
            return res.status(500).json({
                _status: false,
                _message: "Internal Error",
                _error: error.message
            })
        }
    },

    CategoryView: async (req, res) => {
        try {
            let page = Math.max(1, parseInt(req.query.page) || 1);
            let limit = Math.max(1, parseInt(req.query.limit) || 10);
            let skip = (page - 1) * limit;

            const allData = await CategoryModel.find()
                .sort({ created_at: -1 })
                .skip(skip)
                .limit(limit);

            let totalRecords = await CategoryModel.countDocuments();

            res.status(200).json({
                _status: true,
                _message: allData.length > 0 ? "Data Found" : "No categories found",
                _imagePath: "http://localhost:" + (process.env.PORT || 4000) + "/uploads/category/",
                _data: allData,
                _total: totalRecords,
                page: page,
                limit: limit,
                totalPages: Math.ceil(totalRecords / limit),
            });
        } catch (error) {
            res.status(500).json({
                _status: false,
                _message: "Internal Error",
                _error: error.message,
            });
        }
    },

}

module.exports = { CategoryController };