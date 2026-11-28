const LabTest = require('../models/LabTest');
const Speciality = require('../models/Speciality');
const mongoose = require('mongoose');
const ApiError = require('../utils/ApiError');
const ApiResponse = require('../utils/ApiResponse');
const slugify = require('../utils/slugify');

exports.createLabTest = async (req, res, next) => {
  try { 
    const data = req.body;
    
    data.slug = slugify(data.name);

    if (data.speciality) {
      const specExists = await Speciality.findById(data.speciality);
      if (!specExists) {
        throw new ApiError(400, 'Provided speciality is invalid or does not exist');
      }
    }

    const labTest = await LabTest.create(data);

    return res.status(201).json(
      new ApiResponse(201, labTest, 'Lab test created successfully')
    );
  } catch (error) {
    next(error);
  }
};

exports.getAllLabTests = async (req, res, next) => {
  try {
    let page = parseInt(req.query.page, 10);
    if (isNaN(page) || page < 1) page = 1;
    let limit = parseInt(req.query.limit, 10);
    if (isNaN(limit) || limit < 1) limit = 10;
    limit = Math.min(limit, 50);

    const skip = (page - 1) * limit;

    const query = {};
    const escapeRegExp = (string) => string.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

    if (req.query.search) {
      const safeSearch = escapeRegExp(req.query.search);
      query.$or = [
        { name: { $regex: safeSearch, $options: 'i' } },
        { category: { $regex: safeSearch, $options: 'i' } }
      ];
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
      .populate('speciality', 'name slug')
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

exports.getLabTestById = async (req, res, next) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      throw new ApiError(400, 'Invalid lab test ID');
    }

    const labTest = await LabTest.findById(req.params.id)
      .populate('speciality', 'name slug');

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

exports.updateLabTest = async (req, res, next) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      throw new ApiError(400, 'Invalid lab test ID');
    }

    const data = req.body;
    
    if (data.name) {
      data.slug = slugify(data.name);
    }

    if (data.speciality) {
      const specExists = await Speciality.findById(data.speciality);
      if (!specExists) {
        throw new ApiError(400, 'Provided speciality is invalid or does not exist');
      }
    } else if (data.speciality === null) {
        data.$unset = { speciality: "" };
        delete data.speciality;
    }

    const labTest = await LabTest.findById(req.params.id);
    if (!labTest) {
        throw new ApiError(404, 'Lab test not found');
    }

    // Cross-check price constraints if only one is updated
    let finalPrice = data.price !== undefined ? data.price : labTest.price;
    let finalDiscount = data.discountedPrice !== undefined ? data.discountedPrice : labTest.discountedPrice;
    
    if (finalDiscount !== undefined && finalDiscount > finalPrice) {
        throw new ApiError(400, 'Discounted price cannot be greater than the original price');
    }

    const updatedLabTest = await LabTest.findByIdAndUpdate(
      req.params.id,
      data.$unset ? { $set: data, $unset: data.$unset } : { $set: data },
      { new: true, runValidators: true }
    ).populate('speciality', 'name slug');

    return res.status(200).json(
      new ApiResponse(200, updatedLabTest, 'Lab test updated successfully')
    );
  } catch (error) {
    next(error);
  }
};

exports.updateStatus = async (req, res, next) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      throw new ApiError(400, 'Invalid lab test ID');
    }

    const { isActive } = req.body;
    const labTest = await LabTest.findByIdAndUpdate(
      req.params.id,
      { isActive },
      { new: true, runValidators: true }
    );

    if (!labTest) {
      throw new ApiError(404, 'Lab test not found');
    }

    return res.status(200).json(
      new ApiResponse(200, labTest, `Lab test ${isActive ? 'activated' : 'deactivated'} successfully`)
    );
  } catch (error) {
    next(error);
  }
};

exports.deleteLabTest = async (req, res, next) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      throw new ApiError(400, 'Invalid lab test ID');
    }

    const labTest = await LabTest.findByIdAndUpdate(
      req.params.id,
      { isActive: false },
      { new: true }
    );
    
    if (!labTest) {
      throw new ApiError(404, 'Lab test not found');
    }

    return res.status(200).json(
      new ApiResponse(200, null, 'Lab test deactivated successfully')
    );
  } catch (error) {
    next(error);
  }
};
