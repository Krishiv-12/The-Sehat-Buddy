const LabTest = require('../models/LabTest');
const Speciality = require('../models/Speciality');
const mongoose = require('mongoose');
const ApiError = require('../utils/ApiError');
const ApiResponse = require('../utils/ApiResponse');

exports.getPublicLabTests = async (req, res, next) => {
  try {
    let page = parseInt(req.query.page, 10);
    if (isNaN(page) || page < 1) page = 1;
    let limit = parseInt(req.query.limit, 10);
    if (isNaN(limit) || limit < 1) limit = 10;
    limit = Math.min(limit, 50);

    const skip = (page - 1) * limit;

    const query = { isActive: true };
    const escapeRegExp = (string) => string.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

    if (req.query.search) {
      const safeSearch = escapeRegExp(req.query.search);
      query.$or = [
        { name: { $regex: safeSearch, $options: 'i' } },
        { category: { $regex: safeSearch, $options: 'i' } }
      ];
    }

    if (req.query.category) {
      const safeCategory = escapeRegExp(req.query.category);
      query.category = { $regex: new RegExp(`^${safeCategory}$`, 'i') };
    }

    if (req.query.isPopular === 'true') {
      query.isPopular = true;
    }

    if (req.query.minPrice !== undefined) {
      const minPrice = Number(req.query.minPrice);
      if (isNaN(minPrice) || minPrice < 0) {
        throw new ApiError(400, 'minPrice must be a valid positive number');
      }
      query.price = { ...query.price, $gte: minPrice };
    }

    if (req.query.maxPrice !== undefined) {
      const maxPrice = Number(req.query.maxPrice);
      if (isNaN(maxPrice) || maxPrice < 0) {
        throw new ApiError(400, 'maxPrice must be a valid positive number');
      }
      query.price = { ...query.price, $lte: maxPrice };
    }

    if (req.query.speciality) {
      const spec = await Speciality.findOne({
        $or: [{ slug: req.query.speciality }, { name: req.query.speciality }],
        isActive: true
      });
      if (spec) {
        query.speciality = spec._id;
      } else {
        return res.status(200).json(
          new ApiResponse(200, { labTests: [], currentPage: page, totalPages: 0, totalLabTests: 0, limit }, 'No lab tests found')
        );
      }
    }

    let sortObj = { createdAt: -1 };
    if (req.query.sort) {
      switch (req.query.sort) {
        case 'name_asc': sortObj = { name: 1 }; break;
        case 'name_desc': sortObj = { name: -1 }; break;
        case 'price_asc': sortObj = { price: 1 }; break;
        case 'price_desc': sortObj = { price: -1 }; break;
        case 'newest':
        default: sortObj = { createdAt: -1 }; break;
      }
    }

    const totalLabTests = await LabTest.countDocuments(query);
    const totalPages = Math.ceil(totalLabTests / limit);

    const labTests = await LabTest.find(query)
      .select('-__v')
      .populate('speciality', 'name slug image')
      .sort(sortObj)
      .skip(skip)
      .limit(limit);

    return res.status(200).json(
      new ApiResponse(200, {
        labTests,
        currentPage: page,
        totalPages,
        totalLabTests,
        limit
      }, 'Lab tests retrieved successfully')
    );
  } catch (error) {
    next(error);
  }
};

exports.getPublicLabTestById = async (req, res, next) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      throw new ApiError(400, 'Invalid lab test ID');
    }

    const labTest = await LabTest.findOne({ _id: req.params.id, isActive: true })
      .select('-__v')
      .populate('speciality', 'name slug image description');

    if (!labTest) {
      throw new ApiError(404, 'Lab test not found');
    }

    return res.status(200).json(
      new ApiResponse(200, labTest, 'Lab test retrieved successfully')
    );
  } catch (error) {
    next(error);
  }
};
