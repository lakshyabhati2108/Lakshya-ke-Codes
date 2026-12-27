const slugify = require('slugify');
const { ColorModel } = require('../../Models/Color');

const ColorController = {

    ColorCreate: async (req, res) => {
        try {

            let { ColorName, colorcode, order, status } = req.body || {};

            if (!ColorName) {
                return res.status(400).json({
                    _status: false,
                    _message: "ColorName is required"
                })
            }
            if (!colorcode) {
                return res.status(400).json({
                    _status: false,
                    _message: "colorcode is required"
                })
            }

            let slug = slugify(ColorName, '-');

            let InsertObj = { ColorName, colorcode, order, slug, status };


            let Data = await ColorModel.create(InsertObj);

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
            return res.status(500).json({
                _status: false,
                _message: "Internal Error",
                _error: error.message
            })
        }
    },

    ColorView: async (req, res) => {
        try {
            let page = Math.max(1, parseInt(req.query.page) || 1);
            let limit = Math.max(1, parseInt(req.query.limit) || 10);
            let skip = (page - 1) * limit;

            const allData = await ColorModel.find()
                .sort({ created_at: -1 })
                .skip(skip)
                .limit(limit);

            let totalRecords = await ColorModel.countDocuments();

            res.status(200).json({
                _status: true,
                _message: allData.length > 0 ? "Data Found" : "No colors found",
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

module.exports = { ColorController };