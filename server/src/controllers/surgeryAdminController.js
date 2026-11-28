const Surgery = require('../models/Surgery');
const Speciality = require('../models/Speciality');
const mongoose = require('mongoose');
const ApiError = require('../utils/ApiError');
const ApiResponse = require('../utils/ApiResponse');
const slugify = require('../utils/slugify');

exports.createSurgery = async (req, res, next) => {
  try {
    const data = req.body;
    
    data.slug = slugify(data.name);

    if (data.speciality) {
      const specExists = await Speciality.findById(data.speciality);
      if (!specExists) {
        throw new ApiError(400, 'Provided speciality is invalid or does not exist');
      }
    }

    const surgery = await Surgery.create(data);

    return res.status(201).json(
      new ApiResponse(201, surgery, 'Surgery created successfully')
    );
  } catch (error) {
    next(error);
  }
};

exports.getAllSurgeries = async (req, res, next) => {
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

    if (req.query.category) {
      const safeCategory = escapeRegExp(req.query.category);
      query.category = { $regex: new RegExp(`^${safeCategory}$`, 'i') };
    }

    if (req.query.speciality) {
      if (mongoose.Types.ObjectId.isValid(req.query.speciality)) {
        query.speciality = req.query.speciality;
      }
    }

    if (req.query.isActive !== undefined) {
      query.isActive = req.query.isActive === 'true';
    }

    if (req.query.isPopular !== undefined) {
      query.isPopular = req.query.isPopular === 'true';
    }

    let sortObj = { createdAt: -1 };
    if (req.query.sort) {
      switch (req.query.sort) {
        case 'name_asc': sortObj = { name: 1 }; break;
        case 'name_desc': sortObj = { name: -1 }; break;
        case 'cost_asc': sortObj = { estimatedCostMin: 1 }; break;
        case 'cost_desc': sortObj = { estimatedCostMax: -1 }; break;
        case 'newest':
        default: sortObj = { createdAt: -1 }; break;
      }
    }

    const totalSurgeries = await Surgery.countDocuments(query);
    const totalPages = Math.ceil(totalSurgeries / limit);

    const surgeries = await Surgery.find(query)
      .populate('speciality', 'name slug')
      .sort(sortObj)
      .skip(skip)
      .limit(limit);

    return res.status(200).json(
      new ApiResponse(200, {
        surgeries,
        currentPage: page,
        totalPages,
        totalSurgeries,
        limit
      }, 'Surgeries retrieved successfully')
    );
  } catch (error) {
    next(error);
  }
};

exports.getSurgeryById = async (req, res, next) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      throw new ApiError(400, 'Invalid surgery ID');
    }

    const surgery = await Surgery.findById(req.params.id)
      .populate('speciality', 'name slug');

    if (!surgery) {
      throw new ApiError(404, 'Surgery not found');
    }

    return res.status(200).json(
      new ApiResponse(200, surgery, 'Surgery retrieved successfully')
    );
  } catch (error) {
    next(error);
  }
};

exports.updateSurgery = async (req, res, next) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      throw new ApiError(400, 'Invalid surgery ID');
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

    const surgery = await Surgery.findById(req.params.id);
    if (!surgery) {
        throw new ApiError(404, 'Surgery not found');
    }

    // Cross-check cost constraints if only one is updated
    let finalCostMin = data.estimatedCostMin !== undefined ? data.estimatedCostMin : surgery.estimatedCostMin;
    let finalCostMax = data.estimatedCostMax !== undefined ? data.estimatedCostMax : surgery.estimatedCostMax;
    
    if (finalCostMin !== undefined && finalCostMax !== undefined && finalCostMax < finalCostMin) {
        throw new ApiError(400, 'estimatedCostMax cannot be less than estimatedCostMin');
    }

    const updatedSurgery = await Surgery.findByIdAndUpdate(
      req.params.id,
      data.$unset ? { $set: data, $unset: data.$unset } : { $set: data },
      { new: true, runValidators: true }
    ).populate('speciality', 'name slug');

    return res.status(200).json(
      new ApiResponse(200, updatedSurgery, 'Surgery updated successfully')
    );
  } catch (error) {
    next(error);
  }
};

exports.updateStatus = async (req, res, next) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      throw new ApiError(400, 'Invalid surgery ID');
    }

    const { isActive } = req.body;
    const surgery = await Surgery.findByIdAndUpdate(
      req.params.id,
      { isActive },
      { new: true, runValidators: true }
    );

    if (!surgery) {
      throw new ApiError(404, 'Surgery not found');
    }

    return res.status(200).json(
      new ApiResponse(200, surgery, `Surgery ${isActive ? 'activated' : 'deactivated'} successfully`)
    );
  } catch (error) {
    next(error);
  }
};

exports.deleteSurgery = async (req, res, next) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      throw new ApiError(400, 'Invalid surgery ID');
    }

    const surgery = await Surgery.findByIdAndUpdate(
      req.params.id,
      { isActive: false },
      { new: true }
    );
    
    if (!surgery) {
      throw new ApiError(404, 'Surgery not found');
    }

    return res.status(200).json(
      new ApiResponse(200, null, 'Surgery deactivated successfully')
    );
  } catch (error) {
    next(error);
  }
};
